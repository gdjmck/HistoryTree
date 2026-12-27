(function () {
  var SVG_NS = 'http://www.w3.org/2000/svg';

  var DEFAULT_MILESTONE_REGIONS = [
    'north_africa', 'mesopotamia', 'greece', 'italy', 'north_india',
    'china', 'mesoamerica', 'andes', 'western_europe', 'japan'
  ];

  // Distinct palette for milestone dot plot
  var MS_COLORS = [
    '#e15759', '#4e79a7', '#f28e2b', '#76b7b2', '#59a14f',
    '#edc948', '#b07aa1', '#ff9da7', '#9c755f', '#bab0ac',
    '#1f77b4', '#d62728', '#2ca02c', '#9467bd'
  ];

  var Panels = {
    activeTab: 'detail', // 'detail' | 'compare' | 'milestones'
    drawerOpen: true,
    compareWindow: 50,
    milestoneRegions: new Set(DEFAULT_MILESTONE_REGIONS),
    milestoneLookup: null, // { regionId: { milestoneKey: event } }

    init: function () {
      this.buildMilestoneLookup();
      this.bindTabButtons();
      this.render();
    },

    buildMilestoneLookup: function () {
      this.milestoneLookup = {};
      for (var i = 0; i < HT.events.length; i++) {
        var ev = HT.events[i];
        if (!ev.milestone) continue;
        if (!this.milestoneLookup[ev.region]) {
          this.milestoneLookup[ev.region] = {};
        }
        // Keep earliest if duplicates ever exist
        var existing = this.milestoneLookup[ev.region][ev.milestone];
        if (!existing || ev.year < existing.year) {
          this.milestoneLookup[ev.region][ev.milestone] = ev;
        }
      }
    },

    bindTabButtons: function () {
      var self = this;
      var btns = document.querySelectorAll('.drawer-tab-btn');
      for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', function () {
          self.setTab(this.dataset.tab);
        });
      }
      var toggleBtn = document.getElementById('drawer-toggle-btn');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', function () {
          self.setDrawerOpen(!self.drawerOpen);
        });
      }
      var openBtn = document.getElementById('drawer-open-btn');
      if (openBtn) {
        openBtn.addEventListener('click', function () {
          self.setDrawerOpen(true);
        });
      }
    },

    setDrawerOpen: function (open) {
      this.drawerOpen = open;
      var drawer = document.getElementById('right-drawer');
      var openBtn = document.getElementById('drawer-open-btn');
      if (drawer) drawer.classList.toggle('collapsed', !open);
      if (openBtn) openBtn.style.display = open ? 'none' : 'inline-flex';
      // Trigger resize/redraw after layout shift
      setTimeout(function () {
        HTRender.requestDraw(true);
      }, 40);
    },

    setTab: function (tab) {
      this.activeTab = tab;
      if (!this.drawerOpen) this.setDrawerOpen(true);
      var btns = document.querySelectorAll('.drawer-tab-btn');
      for (var i = 0; i < btns.length; i++) {
        btns[i].classList.toggle('active', btns[i].dataset.tab === tab);
      }
      this.render();
    },

    render: function () {
      var body = document.getElementById('drawer-body');
      if (!body) return;
      if (this.activeTab === 'detail') {
        this.renderDetail(body);
      } else if (this.activeTab === 'compare') {
        this.renderCompare(body);
      } else if (this.activeTab === 'milestones') {
        this.renderMilestones(body);
      }
    },

    renderDetail: function (body) {
      var sel = HTRender.selectedItem;
      if (!sel) {
        body.innerHTML =
          '<div class="empty-hint">' +
            '<div class="empty-title">点击事件、时期或区域查看详情</div>' +
            '<p>在时间树上点击任意圆点或时期色带，可在此查看完整介绍与同一时期的世界各地发展概况。</p>' +
            '<p>点击左侧任意<strong>区域名称</strong>，可查看该区域按时代分列的完整历史纵览；点击顶部<strong>时代色带</strong>可一键缩放到该时代。</p>' +
            '<p>在时间轴空白处单击，可钉住最多 <strong>4 个年份</strong>，切换到「同期对比」页横向比较各区域。</p>' +
          '</div>';
        return;
      }

      if (sel.type === 'event') {
        this.renderEventDetail(body, sel.item);
      } else if (sel.type === 'period') {
        this.renderPeriodDetail(body, sel.item);
      } else if (sel.type === 'region') {
        this.renderRegionDetail(body, sel.item);
      }
    },

    findEraForYear: function (y) {
      for (var i = 0; i < HT.eras.length; i++) {
        var era = HT.eras[i];
        if (era.end === 2025 ? (y >= era.start && y <= era.end) : (y >= era.start && y < era.end)) {
          return era;
        }
      }
      return null;
    },

    renderRegionDetail: function (body, reg) {
      var self = this;
      var regionPath = HTLayout.getRegionPath(reg.id);
      var hasChildren = HTLayout.hasChildren(reg.id);
      var targetRegions = [reg.id];
      if (hasChildren) {
        var desc = HTLayout.getDescendants(reg.id);
        for (var di = 0; di < desc.length; di++) targetRegions.push(desc[di].id);
      }

      var allEvents = [];
      var allPeriods = [];
      for (var ri = 0; ri < targetRegions.length; ri++) {
        var rid = targetRegions[ri];
        var evs = HTLayout.eventsByRegion[rid] || [];
        for (var ei = 0; ei < evs.length; ei++) allEvents.push(evs[ei]);
        var pers = HTLayout.periodsByRegion[rid] || [];
        for (var pi = 0; pi < pers.length; pi++) allPeriods.push(pers[pi]);
      }

      var html = '<div class="detail-card">';
      html += '<div class="detail-meta-row">';
      html += '<span class="cat-badge" style="background:' + reg.color + '">区域时代纵览</span>';
      if (hasChildren) html += '<span class="ms-badge">含子区域汇总</span>';
      html += '</div>';
      html += '<h3 class="detail-title">' + escapeHtml(reg.name) + '</h3>';
      html += '<div class="detail-sub">' + escapeHtml(regionPath) + ' · 起源分支：' + escapeHtml(HTScale.formatYear(reg.splitYear, true)) + '</div>';
      html += '<div class="region-stats">共 <strong>' + allEvents.length + '</strong> 条事件 · <strong>' + allPeriods.length + '</strong> 个政权/时期</div>';

      if (allPeriods.length >= 5) {
        var sortedPeriods = allPeriods.slice().sort(function (a, b) {
          if (a.start !== b.start) return a.start - b.start;
          return a.end - b.end;
        });
        html += '<div class="region-dynasty-strip">';
        html += '<div class="dynasty-strip-title">朝代 / 时期脉络（点击查看详情并聚焦）：</div>';
        html += '<div class="dynasty-strip-pills">';
        for (var dpi = 0; dpi < sortedPeriods.length; dpi++) {
          var dp = sortedPeriods[dpi];
          html += '<span class="period-chip' + (dp.major ? ' is-major' : '') + '" data-jump-period="' + dp.id + '" title="' + escapeHtml(HTScale.formatRange(dp.start, dp.end, false) + (dp.desc ? ' · ' + dp.desc : '')) + '">' + escapeHtml(dp.name) + '</span>';
        }
        html += '</div></div>';
      }
      html += '</div>';

      // Collect era buckets first for quick-nav bar
      var eraBuckets = [];
      for (var eraIdx = 0; eraIdx < HT.eras.length; eraIdx++) {
        var era = HT.eras[eraIdx];
        var eraEvents = allEvents.filter(function (e) {
          return era.end === 2025 ? (e.year >= era.start && e.year <= era.end) : (e.year >= era.start && e.year < era.end);
        }).sort(function (a, b) { return a.year - b.year; });

        if (era.end <= reg.splitYear && eraEvents.length === 0) continue;

        var eraPeriods = allPeriods.filter(function (p) {
          return p.start < era.end && p.end > era.start;
        }).sort(function (a, b) { return a.start - b.start; });

        eraBuckets.push({ era: era, events: eraEvents, periods: eraPeriods });
      }

      if (eraBuckets.length > 0) {
        html += '<div class="era-quick-nav">';
        for (var qni = 0; qni < eraBuckets.length; qni++) {
          var qb = eraBuckets[qni];
          html += '<button class="era-nav-pill" data-scroll-era="' + qb.era.id + '"><span class="dot" style="background:' + qb.era.band + '"></span>' + escapeHtml(qb.era.name) + ' (' + qb.events.length + ')</button>';
        }
        html += '<div class="era-nav-actions">';
        html += '<button class="btn-xs" id="era-expand-all">展开全部</button>';
        html += '<button class="btn-xs" id="era-collapse-all">收起全部</button>';
        html += '</div></div>';
      }

      html += '<div class="region-eras-wrap">';
      for (var bIdx = 0; bIdx < eraBuckets.length; bIdx++) {
        var b = eraBuckets[bIdx];
        var bEra = b.era;
        var bEvents = b.events;
        var bPeriods = b.periods;

        html += '<div class="region-era-card" id="region-era-' + bEra.id + '">';
        html += '<div class="region-era-head" title="点击折叠或展开此时段">';
        html += '<span class="era-caret">▾</span>';
        html += '<span class="dot" style="background:' + bEra.band + '"></span>';
        html += '<span class="era-card-title">' + escapeHtml(bEra.name) + '</span>';
        html += '<span class="era-card-range">' + escapeHtml(HTScale.formatTickYear(bEra.start) + '~' + HTScale.formatTickYear(bEra.end)) + '</span>';
        html += '<span class="era-card-count">' + bEvents.length + '</span>';
        html += '<button class="btn-xs era-focus-btn" data-focus-era="' + bEra.id + '" data-region-id="' + reg.id + '">聚焦</button>';
        html += '</div>';

        html += '<div class="region-era-body">';
        if (bPeriods.length > 0) {
          html += '<div class="contemp-periods" style="padding-left:0;margin-bottom:6px;">';
          for (var epi = 0; epi < bPeriods.length; epi++) {
            var ep = bPeriods[epi];
            html += '<span class="period-chip" data-jump-period="' + ep.id + '">' + escapeHtml(ep.name) + '</span>';
          }
          html += '</div>';
        }
        if (bEvents.length === 0) {
          html += '<div class="muted-text">此时段暂无记录</div>';
        } else {
          html += '<ul class="contemp-events" style="padding-left:0;">';
          for (var eei = 0; eei < bEvents.length; eei++) {
            var ee = bEvents[eei];
            var cat = HT.categories[ee.category] || { color: '#64748b' };
            html += '<li class="contemp-ev-item" data-jump-event="' + ee.id + '">';
            html += '<span class="imp-dot imp-' + ee.importance + '" style="background:' + cat.color + '" title="重要度 ' + ee.importance + '"></span>';
            html += '<span class="ce-year">' + escapeHtml(HTScale.formatTickYear(ee.year)) + '</span>';
            html += '<span class="ce-title">' + escapeHtml(ee.title) + '</span>';
            html += '</li>';
          }
          html += '</ul>';
        }
        html += '</div></div>';
      }
      html += '</div>';

      body.innerHTML = html;

      var eraHeads = body.querySelectorAll('.region-era-head');
      for (var ehi = 0; ehi < eraHeads.length; ehi++) {
        eraHeads[ehi].addEventListener('click', function () {
          var card = this.parentElement;
          if (card) card.classList.toggle('collapsed');
        });
      }

      var navPills = body.querySelectorAll('[data-scroll-era]');
      for (var npi = 0; npi < navPills.length; npi++) {
        navPills[npi].addEventListener('click', function () {
          var targetCard = document.getElementById('region-era-' + this.dataset.scrollEra);
          if (targetCard) {
            targetCard.classList.remove('collapsed');
            targetCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      }

      var expBtn = document.getElementById('era-expand-all');
      if (expBtn) {
        expBtn.addEventListener('click', function () {
          var cards = body.querySelectorAll('.region-era-card');
          for (var i = 0; i < cards.length; i++) cards[i].classList.remove('collapsed');
        });
      }
      var colBtn = document.getElementById('era-collapse-all');
      if (colBtn) {
        colBtn.addEventListener('click', function () {
          var cards = body.querySelectorAll('.region-era-card');
          for (var i = 0; i < cards.length; i++) cards[i].classList.add('collapsed');
        });
      }

      var focusBtns = body.querySelectorAll('[data-focus-era]');
      for (var fi = 0; fi < focusBtns.length; fi++) {
        focusBtns[fi].addEventListener('click', function (e) {
          e.stopPropagation();
          var eraId = this.dataset.focusEra;
          var rId = this.dataset.regionId;
          var targetEra = HT.eras.find(function (er) { return er.id === eraId; });
          if (targetEra) {
            HTInteraction.ensureRegionVisible(rId);
            var span = targetEra.end - targetEra.start;
            HTInteraction.animateToYears(targetEra.start - span * 0.04, targetEra.end + span * 0.04);
            HTRender.requestDraw();
          }
        });
      }
      this.bindJumpHandlers(body);
    },

    renderEventDetail: function (body, ev) {
      var cat = HT.categories[ev.category] || { name: ev.category, color: '#64748b' };
      var regionPath = HTLayout.getRegionPath(ev.region);
      var msText = ev.milestone && HT.milestones[ev.milestone] ? HT.milestones[ev.milestone].name : '';
      var era = this.findEraForYear(ev.year);

      var html = '<div class="detail-card">';
      html += '<div class="detail-meta-row">';
      html += '<span class="cat-badge" style="background:' + cat.color + '">' + escapeHtml(cat.name) + '</span>';
      if (era) {
        html += '<span class="era-badge">' + escapeHtml(era.name) + '</span>';
      }
      if (msText) {
        html += '<span class="ms-badge">里程碑：' + escapeHtml(msText) + '</span>';
      }
      html += '<span class="imp-badge">重要度 ' + ev.importance + '</span>';
      html += '</div>';
      html += '<h3 class="detail-title">' + escapeHtml(ev.title) + '</h3>';
      html += '<div class="detail-sub">' + escapeHtml(HTScale.formatRange(ev.year, ev.end, ev.approx)) + ' · ' + escapeHtml(regionPath) + '</div>';
      html += '<p class="detail-desc">' + escapeHtml(ev.desc) + '</p>';
      html += '<div class="detail-actions">';
      html += '<button class="btn-sm" id="detail-zoom-btn">聚焦此时段</button>';
      html += '<button class="btn-sm" id="detail-pin-btn">钉住此年份对比</button>';
      html += '</div>';
      html += '</div>';

      // Contemporaneous world
      var visSpan = Math.abs(HTScale.fromU(HTScale.view.u1) - HTScale.fromU(HTScale.view.u0));
      var w = Math.max(10, Math.round(visSpan * 0.03));

      html += '<div class="contemp-section">';
      html += '<div class="section-header">同期世界（±' + w + ' 年内，及当年存续政权）</div>';

      var groups = this.collectContemporaneous(ev.year, ev.region, w);
      if (groups.length === 0) {
        html += '<div class="muted-text">当前 ±' + w + ' 年窗口内暂无其他区域记录，尝试缩放视图或切换到「同期对比」调整窗口。</div>';
      } else {
        for (var i = 0; i < groups.length; i++) {
          var g = groups[i];
          html += '<div class="contemp-group">';
          html += '<div class="contemp-region"><span class="dot" style="background:' + g.region.color + '"></span>' + escapeHtml(HTLayout.getRegionPath(g.region.id)) + '</div>';
          if (g.periods.length > 0) {
            html += '<div class="contemp-periods">';
            for (var pi = 0; pi < g.periods.length; pi++) {
              var p = g.periods[pi];
              html += '<span class="period-chip" data-jump-period="' + p.id + '">' + escapeHtml(p.name) + ' (' + HTScale.formatTickYear(p.start) + '~' + HTScale.formatTickYear(p.end) + ')</span>';
            }
            html += '</div>';
          }
          if (g.events.length > 0) {
            html += '<ul class="contemp-events">';
            for (var ei = 0; ei < g.events.length; ei++) {
              var ce = g.events[ei];
              html += '<li class="contemp-ev-item" data-jump-event="' + ce.id + '">';
              html += '<span class="ce-year">' + escapeHtml(HTScale.formatTickYear(ce.year)) + '</span>';
              html += '<span class="ce-title">' + escapeHtml(ce.title) + '</span>';
              html += '</li>';
            }
            html += '</ul>';
          }
          html += '</div>';
        }
      }
      html += '</div>';

      body.innerHTML = html;

      var zoomBtn = document.getElementById('detail-zoom-btn');
      if (zoomBtn) {
        zoomBtn.addEventListener('click', function () {
          HTInteraction.focusOnEvent(ev);
        });
      }
      var pinBtn = document.getElementById('detail-pin-btn');
      if (pinBtn) {
        pinBtn.addEventListener('click', function () {
          HTInteraction.addPin(ev.year);
          Panels.setTab('compare');
        });
      }
      this.bindJumpHandlers(body);
    },

    renderPeriodDetail: function (body, per) {
      var regionPath = HTLayout.getRegionPath(per.region);
      var reg = HT.regionMap[per.region];
      var color = reg ? reg.color : '#475569';
      var era = this.findEraForYear(Math.round((per.start + per.end) / 2));

      var html = '<div class="detail-card">';
      html += '<div class="detail-meta-row">';
      html += '<span class="cat-badge" style="background:' + color + '">政权 / 时期</span>';
      if (era) html += '<span class="era-badge">' + escapeHtml(era.name) + '</span>';
      if (per.major) html += '<span class="ms-badge">主要政权</span>';
      html += '</div>';
      html += '<h3 class="detail-title">' + escapeHtml(per.name) + '</h3>';
      html += '<div class="detail-sub">' + escapeHtml(HTScale.formatRange(per.start, per.end, false)) + ' · ' + escapeHtml(regionPath) + '</div>';
      if (per.desc) {
        html += '<p class="detail-desc">' + escapeHtml(per.desc) + '</p>';
      }
      html += '<div class="detail-actions">';
      html += '<button class="btn-sm" id="period-zoom-btn">缩放到此时期</button>';
      html += '<button class="btn-sm" id="period-pin-btn">钉住起始年份</button>';
      html += '</div>';
      html += '</div>';

      // Events inside this period
      var regEvents = (HTLayout.eventsByRegion[per.region] || []).filter(function (e) {
        return e.year >= per.start && e.year <= per.end;
      }).sort(function (a, b) { return a.year - b.year; });

      html += '<div class="contemp-section">';
      html += '<div class="section-header">时期内主要事件（' + regEvents.length + ' 条）</div>';
      if (regEvents.length === 0) {
        html += '<div class="muted-text">此时期内暂无事件记录。</div>';
      } else {
        html += '<ul class="contemp-events">';
        for (var i = 0; i < regEvents.length; i++) {
          var ev = regEvents[i];
          html += '<li class="contemp-ev-item" data-jump-event="' + ev.id + '">';
          html += '<span class="ce-year">' + escapeHtml(HTScale.formatTickYear(ev.year)) + '</span>';
          html += '<span class="ce-title">' + escapeHtml(ev.title) + '</span>';
          html += '</li>';
        }
        html += '</ul>';
      }
      html += '</div>';

      body.innerHTML = html;

      var zBtn = document.getElementById('period-zoom-btn');
      if (zBtn) {
        zBtn.addEventListener('click', function () {
          var span = Math.max(20, per.end - per.start);
          HTInteraction.animateToYears(per.start - span * 0.15, per.end + span * 0.15);
        });
      }
      var pBtn = document.getElementById('period-pin-btn');
      if (pBtn) {
        pBtn.addEventListener('click', function () {
          HTInteraction.addPin(per.start);
          Panels.setTab('compare');
        });
      }
      this.bindJumpHandlers(body);
    },

    collectContemporaneous: function (targetYear, excludeRegionId, w) {
      var groups = [];
      for (var i = 0; i < HT.regions.length; i++) {
        var r = HT.regions[i];
        if (r.id === excludeRegionId) continue;
        // Skip continent containers unless it's world or steppe (or has own events)
        var periods = (HTLayout.periodsByRegion[r.id] || []).filter(function (p) {
          return p.start <= targetYear && targetYear <= p.end;
        });
        var events = (HTLayout.eventsByRegion[r.id] || []).filter(function (e) {
          return Math.abs(e.year - targetYear) <= w;
        }).sort(function (a, b) {
          if (a.importance !== b.importance) return a.importance - b.importance;
          return Math.abs(a.year - targetYear) - Math.abs(b.year - targetYear);
        });

        if (periods.length === 0 && events.length === 0) continue;
        groups.push({
          region: r,
          periods: periods,
          events: events.slice(0, 4)
        });
      }
      return groups;
    },

    bindJumpHandlers: function (container) {
      var evEls = container.querySelectorAll('[data-jump-event]');
      for (var i = 0; i < evEls.length; i++) {
        evEls[i].addEventListener('click', function () {
          var id = this.dataset.jumpEvent;
          var ev = HTInteraction.findEventById(id);
          if (ev) HTInteraction.jumpToEvent(ev, true);
        });
      }
      var pEls = container.querySelectorAll('[data-jump-period]');
      for (var j = 0; j < pEls.length; j++) {
        pEls[j].addEventListener('click', function () {
          var id = this.dataset.jumpPeriod;
          var per = HTInteraction.findPeriodById(id);
          if (per) {
            HTInteraction.ensureRegionVisible(per.region);
            HTRender.selectedItem = { type: 'period', item: per };
            var span = Math.max(20, per.end - per.start);
            HTInteraction.animateToYears(per.start - span * 0.15, per.end + span * 0.15);
            Panels.render();
          }
        });
      }
    },

    renderCompare: function (body) {
      var pins = HTRender.state.pins;
      var w = this.compareWindow;

      var html = '<div class="compare-controls">';
      html += '<label class="slider-label">事件时间窗口：<strong>±' + w + ' 年</strong></label>';
      html += '<input type="range" id="compare-window-slider" min="5" max="500" step="5" value="' + w + '">';
      if (pins.length > 0) {
        html += '<button class="btn-xs" id="clear-pins-btn">清空钉住</button>';
      }
      html += '</div>';

      if (pins.length === 0) {
        html += '<div class="empty-hint">' +
          '<div class="empty-title">尚未钉住任何年份</div>' +
          '<p>在时间轴空白处<strong>单击</strong>，即可钉住该年份（最多 4 个）。</p>' +
          '<p>或者试试快速钉住经典对比年份：</p>' +
          '<div class="quick-pin-group">' +
            '<button class="btn-sm" id="preset-pins-ancient">公元前 500 年 · 公元 100 年 · 1000 年 · 1500 年</button>' +
            '<button class="btn-sm" id="preset-pins-modern">1500 年 · 1789 年 · 1914 年 · 1945 年</button>' +
          '</div>' +
        '</div>';
        body.innerHTML = html;
        this.bindCompareEvents(body);
        return;
      }

      var lanes = HTRender.layoutResult ? HTRender.layoutResult.lanes : [];
      html += '<div class="compare-table-wrap"><table class="compare-table">';
      html += '<thead><tr><th class="sticky-col">区域</th>';
      for (var pi = 0; pi < pins.length; pi++) {
        var pin = pins[pi];
        html += '<th>';
        html += '<div class="pin-col-head">';
        html += '<span class="pin-dot" style="background:' + pin.color + '"></span>';
        html += '<input type="number" class="pin-year-input" data-pin-edit="' + pin.id + '" value="' + pin.year + '" min="-300000" max="2025" title="输入年份按回车更新（负数表示公元前）">';
        html += '<button class="pin-del-x" data-pin-del="' + pin.id + '" title="移除">×</button>';
        html += '</div>';
        html += '<div class="pin-col-sub">' + escapeHtml(HTScale.formatYear(pin.year, false)) + '</div>';
        html += '</th>';
      }
      html += '</tr></thead><tbody>';

      for (var li = 0; li < lanes.length; li++) {
        var ln = lanes[li];
        html += '<tr>';
        html += '<td class="sticky-col region-cell"><span class="dot" style="background:' + ln.region.color + '"></span>' + escapeHtml(ln.region.name) + '</td>';

        for (var ci = 0; ci < pins.length; ci++) {
          var pyear = pins[ci].year;
          var activePeriods = ln.periods.filter(function (p) {
            return p.start <= pyear && pyear <= p.end;
          });
          var nearEvents = ln.events.filter(function (e) {
            return Math.abs(e.year - pyear) <= w;
          }).sort(function (a, b) {
            if (a.importance !== b.importance) return a.importance - b.importance;
            return Math.abs(a.year - pyear) - Math.abs(b.year - pyear);
          }).slice(0, 4);

          html += '<td class="compare-cell">';
          if (activePeriods.length === 0 && nearEvents.length === 0) {
            html += '<span class="muted-dash">—</span>';
          } else {
            for (var api = 0; api < activePeriods.length; api++) {
              html += '<div class="cmp-period" data-jump-period="' + activePeriods[api].id + '">' + escapeHtml(activePeriods[api].name) + '</div>';
            }
            for (var nei = 0; nei < nearEvents.length; nei++) {
              var ne = nearEvents[nei];
              html += '<div class="cmp-event" data-jump-event="' + ne.id + '"><span class="cmp-y">' + escapeHtml(HTScale.formatTickYear(ne.year)) + '</span> ' + escapeHtml(ne.title) + '</div>';
            }
          }
          html += '</td>';
        }
        html += '</tr>';
      }

      html += '</tbody></table></div>';
      body.innerHTML = html;
      this.bindCompareEvents(body);
      this.bindJumpHandlers(body);
    },

    bindCompareEvents: function (body) {
      var self = this;
      var slider = document.getElementById('compare-window-slider');
      if (slider) {
        slider.addEventListener('input', function () {
          self.compareWindow = parseInt(this.value, 10) || 50;
          self.renderCompare(body);
        });
      }
      var clearBtn = document.getElementById('clear-pins-btn');
      if (clearBtn) {
        clearBtn.addEventListener('click', function () {
          HTRender.state.pins = [];
          HTRender.requestDraw();
          self.renderCompare(body);
        });
      }
      var p1 = document.getElementById('preset-pins-ancient');
      if (p1) {
        p1.addEventListener('click', function () {
          HTInteraction.setPins([-500, 100, 1000, 1500]);
        });
      }
      var p2 = document.getElementById('preset-pins-modern');
      if (p2) {
        p2.addEventListener('click', function () {
          HTInteraction.setPins([1500, 1789, 1914, 1945]);
        });
      }

      var inputs = body.querySelectorAll('.pin-year-input');
      for (var i = 0; i < inputs.length; i++) {
        inputs[i].addEventListener('change', function () {
          var val = parseInt(this.value, 10);
          if (isNaN(val)) return;
          if (val === 0) val = 1;
          val = Math.max(-300000, Math.min(2025, val));
          HTInteraction.updatePinYear(this.dataset.pinEdit, val);
        });
      }
      var dels = body.querySelectorAll('.pin-del-x');
      for (var j = 0; j < dels.length; j++) {
        dels[j].addEventListener('click', function () {
          HTInteraction.removePin(this.dataset.pinDel);
        });
      }
    },

    renderMilestones: function (body) {
      var self = this;
      var leafRegions = HT.regions.filter(function (r) {
        return r.id !== 'world' && !HTLayout.hasChildren(r.id);
      });

      var selectedRegions = leafRegions.filter(function (r) {
        return self.milestoneRegions.has(r.id);
      });

      var html = '<div class="ms-picker-wrap">';
      html += '<div class="section-header">选择对比区域（点击切换）</div>';
      html += '<div class="ms-region-chips">';
      for (var ri = 0; ri < leafRegions.length; ri++) {
        var reg = leafRegions[ri];
        var checked = this.milestoneRegions.has(reg.id);
        html += '<label class="ms-chip' + (checked ? ' active' : '') + '">';
        html += '<input type="checkbox" class="ms-region-cb" value="' + reg.id + '"' + (checked ? ' checked' : '') + '>';
        html += '<span>' + escapeHtml(reg.name) + '</span>';
        html += '</label>';
      }
      html += '</div></div>';

      // Dot plot SVG container
      html += '<div class="ms-plot-wrap" id="ms-plot-wrap"></div>';

      // Matrix table
      var msKeys = Object.keys(HT.milestones);
      html += '<div class="compare-table-wrap"><table class="ms-table">';
      html += '<thead><tr><th class="sticky-col">里程碑</th>';
      for (var ci = 0; ci < selectedRegions.length; ci++) {
        var sr = selectedRegions[ci];
        var colColor = MS_COLORS[ci % MS_COLORS.length];
        html += '<th><span class="dot" style="background:' + colColor + '"></span>' + escapeHtml(sr.name) + '</th>';
      }
      html += '</tr></thead><tbody>';

      for (var mi = 0; mi < msKeys.length; mi++) {
        var mk = msKeys[mi];
        var mDef = HT.milestones[mk];
        // Find earliest year across selected regions
        var minYear = Infinity;
        for (var sj = 0; sj < selectedRegions.length; sj++) {
          var evMin = this.milestoneLookup[selectedRegions[sj].id] && this.milestoneLookup[selectedRegions[sj].id][mk];
          if (evMin && evMin.year < minYear) minYear = evMin.year;
        }

        html += '<tr>';
        html += '<td class="sticky-col ms-row-name">' + escapeHtml(mDef.name) + '</td>';
        for (var sk = 0; sk < selectedRegions.length; sk++) {
          var rId = selectedRegions[sk].id;
          var ev = this.milestoneLookup[rId] && this.milestoneLookup[rId][mk];
          if (!ev) {
            html += '<td class="ms-cell muted-dash">—</td>';
          } else {
            var isEarliest = ev.year === minYear;
            html += '<td class="ms-cell clickable' + (isEarliest ? ' earliest-cell' : '') + '" data-jump-event="' + ev.id + '" title="' + escapeHtml(ev.title) + '">';
            html += escapeHtml(HTScale.formatTickYear(ev.year));
            html += '</td>';
          }
        }
        html += '</tr>';
      }
      html += '</tbody></table></div>';

      body.innerHTML = html;

      // Render SVG dot plot
      this.renderMilestonePlot(selectedRegions, msKeys);

      // Bind checkboxes
      var cbs = body.querySelectorAll('.ms-region-cb');
      for (var bi = 0; bi < cbs.length; bi++) {
        cbs[bi].addEventListener('change', function () {
          if (this.checked) {
            self.milestoneRegions.add(this.value);
          } else {
            self.milestoneRegions.delete(this.value);
          }
          self.renderMilestones(body);
        });
      }
      this.bindJumpHandlers(body);
    },

    renderMilestonePlot: function (selectedRegions, msKeys) {
      var wrap = document.getElementById('ms-plot-wrap');
      if (!wrap) return;
      var w = Math.max(320, wrap.clientWidth || 340);
      var padL = 62;
      var padR = 12;
      var padT = 16;
      var rowH = 18;
      var h = padT + msKeys.length * rowH + 20;

      var u0 = HTScale.toU(-12000, 'compressed');
      var u1 = HTScale.toU(2025, 'compressed');
      function yToX(year) {
        var cy = Math.max(-12000, Math.min(2025, year));
        var u = HTScale.toU(cy, 'compressed');
        return padL + ((u - u0) / (u1 - u0)) * (w - padL - padR);
      }

      var svg = document.createElementNS(SVG_NS, 'svg');
      svg.setAttribute('width', w);
      svg.setAttribute('height', h);
      svg.setAttribute('class', 'ms-dot-svg');

      // Axis ticks for -12000..2025 (spaced to avoid label overlap)
      var plotTicks = [-10000, -2000, 500, 1500, 1950];
      var lastTickX = -Infinity;
      for (var ti = 0; ti < plotTicks.length; ti++) {
        var tx = yToX(plotTicks[ti]);
        if (tx - lastTickX < 46) continue;
        lastTickX = tx;
        var l = document.createElementNS(SVG_NS, 'line');
        l.setAttribute('x1', tx); l.setAttribute('y1', padT - 4);
        l.setAttribute('x2', tx); l.setAttribute('y2', h - 16);
        l.setAttribute('stroke', '#e2e8f0'); l.setAttribute('stroke-width', 1);
        svg.appendChild(l);

        var ttxt = document.createElementNS(SVG_NS, 'text');
        ttxt.setAttribute('x', tx); ttxt.setAttribute('y', h - 4);
        ttxt.setAttribute('text-anchor', 'middle');
        ttxt.setAttribute('font-size', 9); ttxt.setAttribute('fill', '#64748b');
        ttxt.textContent = HTScale.formatTickYear(plotTicks[ti]);
        svg.appendChild(ttxt);
      }

      for (var mi = 0; mi < msKeys.length; mi++) {
        var mk = msKeys[mi];
        var cy = padT + mi * rowH + rowH / 2;

        var rowLine = document.createElementNS(SVG_NS, 'line');
        rowLine.setAttribute('x1', padL); rowLine.setAttribute('y1', cy);
        rowLine.setAttribute('x2', w - padR); rowLine.setAttribute('y2', cy);
        rowLine.setAttribute('stroke', '#f1f5f9'); rowLine.setAttribute('stroke-width', 1);
        svg.appendChild(rowLine);

        var rowLbl = document.createElementNS(SVG_NS, 'text');
        rowLbl.setAttribute('x', padL - 6); rowLbl.setAttribute('y', cy + 3.5);
        rowLbl.setAttribute('text-anchor', 'end');
        rowLbl.setAttribute('font-size', 10); rowLbl.setAttribute('fill', '#334155');
        rowLbl.textContent = HT.milestones[mk].short;
        svg.appendChild(rowLbl);

        for (var ri = 0; ri < selectedRegions.length; ri++) {
          var reg = selectedRegions[ri];
          var ev = this.milestoneLookup[reg.id] && this.milestoneLookup[reg.id][mk];
          if (!ev) continue;
          var cx = yToX(ev.year);
          var dot = document.createElementNS(SVG_NS, 'circle');
          dot.setAttribute('cx', cx);
          dot.setAttribute('cy', cy);
          dot.setAttribute('r', 4);
          dot.setAttribute('fill', MS_COLORS[ri % MS_COLORS.length]);
          dot.setAttribute('stroke', '#ffffff');
          dot.setAttribute('stroke-width', 1);
          dot.setAttribute('style', 'cursor: pointer;');
          dot.setAttribute('data-jump-event', ev.id);

          var titleEl = document.createElementNS(SVG_NS, 'title');
          titleEl.textContent = reg.name + ' · ' + HT.milestones[mk].name + '：' + HTScale.formatYear(ev.year, ev.approx) + '（' + ev.title + '）';
          dot.appendChild(titleEl);
          svg.appendChild(dot);
        }
      }

      wrap.innerHTML = '';
      wrap.appendChild(svg);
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

  window.HTPanels = Panels;
})();
