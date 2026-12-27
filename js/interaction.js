(function () {
  var PIN_COLORS = ['#dc2626', '#2563eb', '#059669', '#7c3aed'];
  var pinCounter = 0;

  var ERA_PRESETS = {
    all: { label: '全部', start: -300000, end: 2030, full: true },
    prehistory: { label: '史前', start: -300000, end: -3500 },
    ancient: { label: '古代文明', start: -3600, end: -750 },
    classical: { label: '古典', start: -850, end: 550 },
    medieval: { label: '中世纪', start: 450, end: 1480 },
    early_modern: { label: '近代早期', start: 1420, end: 1815 },
    modern: { label: '近现代', start: 1780, end: 2030 },
    c20: { label: '20世纪', start: 1895, end: 2025 }
  };

  var Interaction = {
    animId: null,
    flashTimer: null,
    eventMap: {},
    periodMap: {},

    init: function () {
      this.buildMaps();
      this.initCategories();
      this.bindTreeEvents();
      this.bindAxisPinEvents();
      this.bindMinimapEvents();
      this.bindLaneLabelEvents();
      this.bindToolbarEvents();
      this.bindKeyboard();
    },

    buildMaps: function () {
      this.eventMap = {};
      this.periodMap = {};
      for (var i = 0; i < HT.events.length; i++) {
        this.eventMap[HT.events[i].id] = HT.events[i];
      }
      for (var j = 0; j < HT.periods.length; j++) {
        this.periodMap[HT.periods[j].id] = HT.periods[j];
      }
    },

    findEventById: function (id) {
      return this.eventMap[id] || null;
    },

    findPeriodById: function (id) {
      return this.periodMap[id] || null;
    },

    initCategories: function () {
      var cats = Object.keys(HT.categories);
      for (var i = 0; i < cats.length; i++) {
        HTRender.state.activeCategories.add(cats[i]);
      }
      var wrap = document.getElementById('category-filters');
      if (!wrap) return;
      wrap.innerHTML = '';
      var self = this;
      for (var j = 0; j < cats.length; j++) {
        var key = cats[j];
        var def = HT.categories[key];
        var lbl = document.createElement('label');
        lbl.className = 'cat-filter-chip';
        var cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = true;
        cb.value = key;
        cb.addEventListener('change', function () {
          if (this.checked) {
            HTRender.state.activeCategories.add(this.value);
          } else {
            HTRender.state.activeCategories.delete(this.value);
          }
          HTRender.recomputeLayout();
          HTRender.requestDraw(true);
          if (HTPanels.activeTab === 'compare') HTPanels.render();
        });
        var dot = document.createElement('span');
        dot.className = 'cat-dot';
        dot.style.backgroundColor = def.color;
        var txt = document.createElement('span');
        txt.textContent = def.name;
        lbl.appendChild(cb);
        lbl.appendChild(dot);
        lbl.appendChild(txt);
        wrap.appendChild(lbl);
      }
    },

    animateToU: function (targetU0, targetU1, duration) {
      if (this.animId) {
        cancelAnimationFrame(this.animId);
        this.animId = null;
      }
      var clamped = HTScale.clampView(targetU0, targetU1);
      var startU0 = HTScale.view.u0;
      var startU1 = HTScale.view.u1;
      var endU0 = clamped.u0;
      var endU1 = clamped.u1;
      var dur = duration || 300;
      var t0 = performance.now();
      var self = this;

      function step(now) {
        var p = Math.min(1, (now - t0) / dur);
        // easeOutCubic
        var ease = 1 - Math.pow(1 - p, 3);
        HTScale.view.u0 = startU0 + (endU0 - startU0) * ease;
        HTScale.view.u1 = startU1 + (endU1 - startU1) * ease;
        HTRender.requestDraw();
        if (p < 1) {
          self.animId = requestAnimationFrame(step);
        } else {
          self.animId = null;
        }
      }
      this.animId = requestAnimationFrame(step);
    },

    animateToYears: function (y0, y1) {
      var u0 = HTScale.toU(y0);
      var u1 = HTScale.toU(y1);
      this.animateToU(u0, u1, 300);
    },

    focusOnEvent: function (ev) {
      var span = ev.end ? Math.max(20, ev.end - ev.year) : 20;
      var center = ev.end ? (ev.year + ev.end) / 2 : ev.year;
      if (ev.year < -10000) {
        span = Math.max(span, Math.abs(ev.year) * 0.15);
      }
      this.animateToYears(center - span, center + span);
    },

    ensureRegionVisible: function (regionId) {
      var reg = HT.regionMap[regionId];
      if (!reg) return;
      var changed = false;
      if (HTLayout.onlyStarred) {
        if (reg.id !== 'world' && !HTLayout.starred.has(reg.id)) {
          HTLayout.starred.add(reg.id);
          changed = true;
        }
      } else if (reg.parent && !HTLayout.expanded.has(reg.parent)) {
        HTLayout.expanded.add(reg.parent);
        changed = true;
      }
      if (changed) {
        HTRender.recomputeLayout();
      }
      // Scroll lane into vertical viewport if needed
      if (HTRender.layoutResult && HTRender.layoutResult.laneMap[regionId]) {
        var lane = HTRender.layoutResult.laneMap[regionId];
        var wrap = document.getElementById('tree-svg-wrap');
        var viewH = wrap ? wrap.clientHeight : 500;
        if (lane.y < HTRender.scrollY || lane.y + lane.height > HTRender.scrollY + viewH) {
          HTRender.scrollY = Math.max(0, lane.y - viewH * 0.35);
          HTRender.clampScrollY();
        }
      }
    },

    jumpToEvent: function (ev, shouldFlash) {
      this.ensureRegionVisible(ev.region);
      var wasRegion = HTRender.selectedItem && HTRender.selectedItem.type === 'region';
      HTRender.selectedItem = { type: 'event', item: ev };
      if (wasRegion) HTRender.renderLaneLabels();
      this.focusOnEvent(ev);
      if (shouldFlash) {
        if (this.flashTimer) clearTimeout(this.flashTimer);
        HTRender.flashEventId = ev.id;
        this.flashTimer = setTimeout(function () {
          HTRender.flashEventId = null;
          HTRender.requestDraw();
        }, 2000);
      }
      HTRender.requestDraw(true);
      HTPanels.setTab('detail');
    },

    addPin: function (year) {
      var y = Math.round(year);
      if (y === 0) y = 1;
      y = Math.max(-300000, Math.min(2025, y));
      var pins = HTRender.state.pins;
      // Pick first unused color or replace oldest
      var usedColors = new Set(pins.map(function (p) { return p.color; }));
      var color = PIN_COLORS[0];
      if (pins.length >= 4) {
        var removed = pins.shift();
        color = removed.color;
      } else {
        for (var i = 0; i < PIN_COLORS.length; i++) {
          if (!usedColors.has(PIN_COLORS[i])) {
            color = PIN_COLORS[i];
            break;
          }
        }
      }
      pins.push({ id: 'pin-' + (++pinCounter), year: y, color: color });
      HTRender.requestDraw();
      if (HTPanels.activeTab === 'compare') HTPanels.render();
    },

    setPins: function (years) {
      HTRender.state.pins = [];
      for (var i = 0; i < Math.min(4, years.length); i++) {
        HTRender.state.pins.push({
          id: 'pin-' + (++pinCounter),
          year: years[i],
          color: PIN_COLORS[i % PIN_COLORS.length]
        });
      }
      HTRender.requestDraw();
      if (HTPanels.activeTab === 'compare') HTPanels.render();
    },

    updatePinYear: function (pinId, newYear) {
      var pins = HTRender.state.pins;
      for (var i = 0; i < pins.length; i++) {
        if (pins[i].id === pinId) {
          pins[i].year = newYear;
          break;
        }
      }
      HTRender.requestDraw();
      if (HTPanels.activeTab === 'compare') HTPanels.render();
    },

    removePin: function (pinId) {
      HTRender.state.pins = HTRender.state.pins.filter(function (p) {
        return p.id !== pinId;
      });
      HTRender.requestDraw();
      if (HTPanels.activeTab === 'compare') HTPanels.render();
    },

    bindTreeEvents: function () {
      var wrap = document.getElementById('tree-svg-wrap');
      var tooltip = document.getElementById('tooltip');
      if (!wrap) return;
      var self = this;

      var dragState = null;

      wrap.addEventListener('wheel', function (e) {
        e.preventDefault();
        if (self.animId) {
          cancelAnimationFrame(self.animId);
          self.animId = null;
        }
        var rect = wrap.getBoundingClientRect();
        var px = e.clientX - rect.left;

        if (e.altKey) {
          HTRender.scrollY += (e.deltaY || e.deltaX);
          HTRender.clampScrollY();
          HTRender.requestDraw();
          return;
        }
        if (!e.ctrlKey && Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 0) {
          HTScale.panByPx(-e.deltaX);
          HTRender.requestDraw();
          return;
        }
        var factor = Math.exp(e.deltaY * 0.002);
        HTScale.zoomAt(factor, px);
        HTRender.requestDraw();
      }, { passive: false });

      wrap.addEventListener('mousedown', function (e) {
        if (e.button !== 0) return;
        if (self.animId) {
          cancelAnimationFrame(self.animId);
          self.animId = null;
        }
        dragState = {
          startX: e.clientX,
          startY: e.clientY,
          lastX: e.clientX,
          lastY: e.clientY,
          moved: 0,
          target: e.target
        };
        wrap.classList.add('dragging');
      });

      window.addEventListener('mousemove', function (e) {
        var rect = wrap.getBoundingClientRect();
        if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
          HTRender.cursorX = e.clientX - rect.left;
          if (!dragState) {
            self.updateTooltip(e, tooltip);
          }
          HTRender.requestDraw();
        } else if (HTRender.cursorX !== null && !dragState) {
          HTRender.cursorX = null;
          if (tooltip) tooltip.style.display = 'none';
          HTRender.requestDraw();
        }

        if (!dragState) return;
        var dx = e.clientX - dragState.lastX;
        var dy = e.clientY - dragState.lastY;
        dragState.moved += Math.hypot(dx, dy);
        dragState.lastX = e.clientX;
        dragState.lastY = e.clientY;

        if (dragState.moved >= 3) {
          if (tooltip) tooltip.style.display = 'none';
          HTScale.panByPx(dx);
          HTRender.scrollY -= dy;
          HTRender.clampScrollY();
          HTRender.requestDraw();
        }
      });

      window.addEventListener('mouseup', function (e) {
        if (!dragState) return;
        wrap.classList.remove('dragging');
        var ds = dragState;
        dragState = null;

        if (ds.moved < 4) {
          self.handleTreeClick(e, ds.target, wrap);
        }
      });

      wrap.addEventListener('dblclick', function (e) {
        var evEl = e.target.closest ? e.target.closest('[data-event-id]') : null;
        if (evEl) {
          var ev = self.findEventById(evEl.getAttribute('data-event-id'));
          if (ev) {
            self.focusOnEvent(ev);
            return;
          }
        }
        var rect = wrap.getBoundingClientRect();
        var px = e.clientX - rect.left;
        var uCursor = HTScale.xToU(px);
        var span = HTScale.view.u1 - HTScale.view.u0;
        var newSpan = span * 0.5;
        var ratio = px / Math.max(1, HTScale.width);
        self.animateToU(uCursor - newSpan * ratio, uCursor + newSpan * (1 - ratio), 260);
      });

      wrap.addEventListener('mouseleave', function () {
        if (tooltip) tooltip.style.display = 'none';
      });
    },

    updateTooltip: function (e, tooltip) {
      if (!tooltip) return;
      var evEl = e.target.closest ? e.target.closest('[data-event-id]') : null;
      if (evEl) {
        var ev = this.findEventById(evEl.getAttribute('data-event-id'));
        if (ev) {
          var cat = HT.categories[ev.category] || { name: '' };
          tooltip.innerHTML =
            '<div class="tt-title">' + escapeHtml(ev.title) + '</div>' +
            '<div class="tt-sub">' + escapeHtml(HTScale.formatRange(ev.year, ev.end, ev.approx)) + ' · ' + escapeHtml(HTLayout.getRegionPath(ev.region)) + '</div>' +
            '<div class="tt-cat">' + escapeHtml(cat.name) + '</div>';
          this.positionTooltip(e, tooltip);
          return;
        }
      }
      var perEl = e.target.closest ? e.target.closest('[data-period-id]') : null;
      if (perEl) {
        var per = this.findPeriodById(perEl.getAttribute('data-period-id'));
        if (per) {
          tooltip.innerHTML =
            '<div class="tt-title">' + escapeHtml(per.name) + '</div>' +
            '<div class="tt-sub">' + escapeHtml(HTScale.formatRange(per.start, per.end, false)) + ' · ' + escapeHtml(HTLayout.getRegionPath(per.region)) + '</div>';
          this.positionTooltip(e, tooltip);
          return;
        }
      }
      var linkEl = e.target.closest ? e.target.closest('[data-link-id]') : null;
      if (linkEl) {
        var lid = linkEl.getAttribute('data-link-id');
        var lk = HT.links.find(function (l) { return l.id === lid; });
        if (lk) {
          tooltip.innerHTML =
            '<div class="tt-title">' + escapeHtml(lk.label) + '</div>' +
            '<div class="tt-sub">' + escapeHtml(HTLayout.getRegionPath(lk.from.region)) + ' (' + HTScale.formatTickYear(lk.from.year) + ') → ' +
            escapeHtml(HTLayout.getRegionPath(lk.to.region)) + ' (' + HTScale.formatTickYear(lk.to.year) + ')</div>';
          this.positionTooltip(e, tooltip);
          return;
        }
      }
      tooltip.style.display = 'none';
    },

    positionTooltip: function (e, tooltip) {
      tooltip.style.display = 'block';
      var x = e.clientX + 14;
      var y = e.clientY + 14;
      var tw = tooltip.offsetWidth || 220;
      var th = tooltip.offsetHeight || 70;
      if (x + tw > window.innerWidth - 10) x = e.clientX - tw - 12;
      if (y + th > window.innerHeight - 10) y = e.clientY - th - 12;
      tooltip.style.left = x + 'px';
      tooltip.style.top = y + 'px';
    },

    handleTreeClick: function (e, target, wrap) {
      var evEl = target.closest ? target.closest('[data-event-id]') : null;
      if (evEl) {
        var ev = this.findEventById(evEl.getAttribute('data-event-id'));
        if (ev) {
          var wasReg1 = HTRender.selectedItem && HTRender.selectedItem.type === 'region';
          HTRender.selectedItem = { type: 'event', item: ev };
          if (wasReg1) HTRender.renderLaneLabels();
          HTRender.requestDraw();
          HTPanels.setTab('detail');
          return;
        }
      }

      var perEl = target.closest ? target.closest('[data-period-id]') : null;
      if (perEl) {
        var per = this.findPeriodById(perEl.getAttribute('data-period-id'));
        if (per) {
          var wasReg2 = HTRender.selectedItem && HTRender.selectedItem.type === 'region';
          HTRender.selectedItem = { type: 'period', item: per };
          if (wasReg2) HTRender.renderLaneLabels();
          HTRender.requestDraw();
          HTPanels.setTab('detail');
          return;
        }
      }

      // Click on empty background -> pin year
      var rect = wrap.getBoundingClientRect();
      var px = e.clientX - rect.left;
      var y = HTScale.xToYear(px);
      this.addPin(y);
    },

    bindAxisPinEvents: function () {
      var axisSvg = document.getElementById('axis-svg');
      if (!axisSvg) return;
      var self = this;
      var draggingPinId = null;

      axisSvg.addEventListener('mousedown', function (e) {
        var remBtn = e.target.closest ? e.target.closest('[data-pin-remove]') : null;
        if (remBtn) {
          e.stopPropagation();
          self.removePin(remBtn.getAttribute('data-pin-remove'));
          return;
        }
        var handle = e.target.closest ? e.target.closest('[data-pin-id]') : null;
        if (handle) {
          e.stopPropagation();
          draggingPinId = handle.getAttribute('data-pin-id');
          return;
        }
        var eraHit = e.target.closest ? e.target.closest('[data-era-id]') : null;
        if (eraHit) {
          var eraId = eraHit.getAttribute('data-era-id');
          var era = HT.eras.find(function (er) { return er.id === eraId; });
          if (era) {
            var span = era.end - era.start;
            self.animateToYears(era.start - span * 0.04, era.end + span * 0.04);
          }
        }
      });

      window.addEventListener('mousemove', function (e) {
        if (!draggingPinId) return;
        var rect = axisSvg.getBoundingClientRect();
        var px = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
        var yr = Math.round(HTScale.xToYear(px));
        if (yr === 0) yr = 1;
        yr = Math.max(-300000, Math.min(2025, yr));
        self.updatePinYear(draggingPinId, yr);
      });

      window.addEventListener('mouseup', function () {
        draggingPinId = null;
      });
    },

    bindMinimapEvents: function () {
      var mmSvg = document.getElementById('minimap-svg');
      if (!mmSvg) return;
      var self = this;
      var dragMode = null; // 'move' | 'left' | 'right'
      var startX = 0;
      var startY0 = 0;
      var startY1 = 0;

      function xToMiniYear(px, width) {
        var uMin = HTScale.toU(HTScale.MIN_YEAR, 'compressed');
        var uMax = HTScale.toU(HTScale.MAX_YEAR, 'compressed');
        var u = uMin + (px / Math.max(1, width)) * (uMax - uMin);
        return HTScale.fromU(u, 'compressed');
      }

      mmSvg.addEventListener('mousedown', function (e) {
        var rect = mmSvg.getBoundingClientRect();
        var px = e.clientX - rect.left;
        startX = px;
        startY0 = HTScale.fromU(HTScale.view.u0);
        startY1 = HTScale.fromU(HTScale.view.u1);

        if (e.target.classList.contains('minimap-handle-left')) {
          dragMode = 'left';
        } else if (e.target.classList.contains('minimap-handle-right')) {
          dragMode = 'right';
        } else if (e.target.classList.contains('minimap-window')) {
          dragMode = 'move';
        } else {
          // Click on empty minimap: center view at clicked year
          var clickedY = xToMiniYear(px, rect.width);
          var clickedU = HTScale.toU(clickedY);
          var halfSpan = (HTScale.view.u1 - HTScale.view.u0) / 2;
          self.animateToU(clickedU - halfSpan, clickedU + halfSpan, 240);
          return;
        }
        e.preventDefault();
      });

      window.addEventListener('mousemove', function (e) {
        if (!dragMode) return;
        var rect = mmSvg.getBoundingClientRect();
        var px = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
        var curY = xToMiniYear(px, rect.width);

        var uMin = HTScale.toU(HTScale.MIN_YEAR, 'compressed');
        var uMax = HTScale.toU(HTScale.MAX_YEAR, 'compressed');
        var miniSpan = uMax - uMin;

        if (dragMode === 'move') {
          var duMini = ((px - startX) / Math.max(1, rect.width)) * miniSpan;
          var newMiniU0 = HTScale.toU(startY0, 'compressed') + duMini;
          var newMiniU1 = HTScale.toU(startY1, 'compressed') + duMini;
          var ny0 = HTScale.fromU(newMiniU0, 'compressed');
          var ny1 = HTScale.fromU(newMiniU1, 'compressed');
          HTScale.view = HTScale.clampView(HTScale.toU(ny0), HTScale.toU(ny1));
          HTRender.requestDraw();
        } else if (dragMode === 'left') {
          var ly0 = Math.min(startY1 - 5, curY);
          HTScale.view = HTScale.clampView(HTScale.toU(ly0), HTScale.toU(startY1));
          HTRender.requestDraw();
        } else if (dragMode === 'right') {
          var ry1 = Math.max(startY0 + 5, curY);
          HTScale.view = HTScale.clampView(HTScale.toU(startY0), HTScale.toU(ry1));
          HTRender.requestDraw();
        }
      });

      window.addEventListener('mouseup', function () {
        dragMode = null;
      });
    },

    bindLaneLabelEvents: function () {
      var labelCol = document.getElementById('lane-labels');
      if (!labelCol) return;

      labelCol.addEventListener('click', function (e) {
        var btn = e.target.closest ? e.target.closest('button') : null;
        if (!btn) {
          var row = e.target.closest ? e.target.closest('.lane-label-row') : null;
          if (row && row.dataset.regionId && HT.regionMap[row.dataset.regionId]) {
            HTRender.selectedItem = { type: 'region', item: HT.regionMap[row.dataset.regionId] };
            HTRender.renderLaneLabels();
            HTRender.requestDraw();
            HTPanels.setTab('detail');
          }
          return;
        }
        var action = btn.dataset.action;
        var regionId = btn.dataset.regionId;
        if (!regionId) return;

        if (action === 'toggle-expand') {
          if (HTLayout.expanded.has(regionId)) {
            HTLayout.expanded.delete(regionId);
          } else {
            HTLayout.expanded.add(regionId);
          }
          HTRender.recomputeLayout();
          HTRender.requestDraw(true);
          if (HTPanels.activeTab === 'compare') HTPanels.render();
        } else if (action === 'toggle-star') {
          if (HTLayout.starred.has(regionId)) {
            HTLayout.starred.delete(regionId);
          } else {
            HTLayout.starred.add(regionId);
          }
          if (HTLayout.onlyStarred) {
            HTRender.recomputeLayout();
            HTRender.requestDraw(true);
            if (HTPanels.activeTab === 'compare') HTPanels.render();
          } else {
            HTRender.renderLaneLabels();
          }
        }
      });

      labelCol.addEventListener('wheel', function (e) {
        e.preventDefault();
        HTRender.scrollY += e.deltaY;
        HTRender.clampScrollY();
        HTRender.requestDraw();
      }, { passive: false });
    },

    bindToolbarEvents: function () {
      var self = this;

      // Era presets
      var presetWrap = document.getElementById('era-presets');
      if (presetWrap) {
        presetWrap.innerHTML = '';
        var keys = Object.keys(ERA_PRESETS);
        for (var i = 0; i < keys.length; i++) {
          var k = keys[i];
          var p = ERA_PRESETS[k];
          var btn = document.createElement('button');
          btn.className = 'era-preset-btn';
          btn.textContent = p.label;
          btn.dataset.preset = k;
          btn.addEventListener('click', function () {
            var ps = ERA_PRESETS[this.dataset.preset];
            if (ps.full) {
              var b = HTScale.getBounds();
              var pad = (b.uMax - b.uMin) * 0.02;
              self.animateToU(b.uMin - pad, b.uMax + pad, 300);
            } else {
              self.animateToYears(ps.start, ps.end);
            }
          });
          presetWrap.appendChild(btn);
        }
      }

      // Scale mode toggle
      var modeBtns = document.querySelectorAll('.scale-mode-btn');
      for (var mi = 0; mi < modeBtns.length; mi++) {
        modeBtns[mi].addEventListener('click', function () {
          var m = this.dataset.mode;
          HTScale.setMode(m);
          for (var j = 0; j < modeBtns.length; j++) {
            modeBtns[j].classList.toggle('active', modeBtns[j].dataset.mode === m);
          }
          HTRender.requestDraw();
        });
      }

      // Cross-region links toggle
      var linksCb = document.getElementById('toggle-links-cb');
      if (linksCb) {
        linksCb.addEventListener('change', function () {
          HTRender.state.showLinks = this.checked;
          HTRender.requestDraw();
        });
      }

      // Expand / collapse all
      var expAllBtn = document.getElementById('expand-all-btn');
      if (expAllBtn) {
        expAllBtn.addEventListener('click', function () {
          for (var i = 0; i < HT.regions.length; i++) {
            if (HTLayout.hasChildren(HT.regions[i].id)) {
              HTLayout.expanded.add(HT.regions[i].id);
            }
          }
          HTLayout.onlyStarred = false;
          var starCb = document.getElementById('only-starred-cb');
          if (starCb) starCb.checked = false;
          HTRender.recomputeLayout();
          HTRender.requestDraw(true);
          if (HTPanels.activeTab === 'compare') HTPanels.render();
        });
      }

      var colAllBtn = document.getElementById('collapse-all-btn');
      if (colAllBtn) {
        colAllBtn.addEventListener('click', function () {
          HTLayout.expanded.clear();
          HTRender.recomputeLayout();
          HTRender.requestDraw(true);
          if (HTPanels.activeTab === 'compare') HTPanels.render();
        });
      }

      // Only starred toggle
      var onlyStarCb = document.getElementById('only-starred-cb');
      if (onlyStarCb) {
        onlyStarCb.addEventListener('change', function () {
          HTLayout.onlyStarred = this.checked;
          HTRender.recomputeLayout();
          HTRender.requestDraw(true);
          if (HTPanels.activeTab === 'compare') HTPanels.render();
        });
      }

      // Search box
      var searchInput = document.getElementById('search-input');
      var searchResults = document.getElementById('search-results');
      if (searchInput && searchResults) {
        searchInput.addEventListener('input', function () {
          var q = this.value.trim().toLowerCase();
          if (!q) {
            searchResults.style.display = 'none';
            searchResults.innerHTML = '';
            return;
          }
          var matches = [];
          for (var i = 0; i < HT.events.length; i++) {
            var ev = HT.events[i];
            if (ev.title.toLowerCase().indexOf(q) !== -1 || ev.desc.toLowerCase().indexOf(q) !== -1) {
              matches.push(ev);
              if (matches.length >= 10) break;
            }
          }
          if (matches.length === 0) {
            searchResults.innerHTML = '<div class="search-empty">未找到匹配事件</div>';
            searchResults.style.display = 'block';
            return;
          }
          var html = '';
          for (var m = 0; m < matches.length; m++) {
            var mev = matches[m];
            html += '<div class="search-item" data-search-id="' + mev.id + '">';
            html += '<div class="si-title">' + escapeHtml(mev.title) + '</div>';
            html += '<div class="si-sub">' + escapeHtml(HTScale.formatTickYear(mev.year)) + ' · ' + escapeHtml(HTLayout.getRegionPath(mev.region)) + '</div>';
            html += '</div>';
          }
          searchResults.innerHTML = html;
          searchResults.style.display = 'block';

          var items = searchResults.querySelectorAll('.search-item');
          for (var k = 0; k < items.length; k++) {
            items[k].addEventListener('click', function () {
              var ev = self.findEventById(this.dataset.searchId);
              if (ev) {
                searchResults.style.display = 'none';
                searchInput.blur();
                self.jumpToEvent(ev, true);
              }
            });
          }
        });

        document.addEventListener('click', function (e) {
          if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.style.display = 'none';
          }
        });
      }
    },

    bindKeyboard: function () {
      var self = this;
      window.addEventListener('keydown', function (e) {
        var tag = document.activeElement ? document.activeElement.tagName : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA') {
          if (e.key === 'Escape') {
            document.activeElement.blur();
            var sr = document.getElementById('search-results');
            if (sr) sr.style.display = 'none';
          }
          return;
        }
        if (e.key === '/') {
          e.preventDefault();
          var si = document.getElementById('search-input');
          if (si) si.focus();
        } else if (e.key === 'Escape') {
          HTPanels.setDrawerOpen(false);
        } else if (e.key === '+' || e.key === '=') {
          HTScale.zoomAt(0.75, HTScale.width * 0.5);
          HTRender.requestDraw();
        } else if (e.key === '-' || e.key === '_') {
          HTScale.zoomAt(1.33, HTScale.width * 0.5);
          HTRender.requestDraw();
        } else if (e.key === 'ArrowLeft') {
          HTScale.panByPx(HTScale.width * 0.18);
          HTRender.requestDraw();
        } else if (e.key === 'ArrowRight') {
          HTScale.panByPx(-HTScale.width * 0.18);
          HTRender.requestDraw();
        }
      });
    }
  };

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  window.HTInteraction = Interaction;
})();
