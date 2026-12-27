(function () {
  var SVG_NS = 'http://www.w3.org/2000/svg';

  // Offscreen canvas for fast cached text measurement
  var measureCanvas = document.createElement('canvas');
  var measureCtx = measureCanvas.getContext('2d');
  measureCtx.font = '11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", sans-serif';
  var textWidthCache = {};

  function measureTextWidth(text) {
    if (textWidthCache[text] !== undefined) return textWidthCache[text];
    var w = measureCtx.measureText(text).width;
    textWidthCache[text] = w;
    return w;
  }

  function svgEl(tag, attrs, textContent) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (var k in attrs) {
        if (attrs[k] !== undefined && attrs[k] !== null) {
          el.setAttribute(k, attrs[k]);
        }
      }
    }
    if (textContent !== undefined) {
      el.textContent = textContent;
    }
    return el;
  }

  function clearEl(el) {
    while (el.firstChild) el.removeChild(el.firstChild);
  }

  var Render = {
    scrollY: 0,
    layoutResult: null,
    selectedItem: null, // { type: 'event'|'period', item: obj }
    flashEventId: null,
    cursorX: null,
    rafPending: false,
    dirtyMinimap: true,

    // Injected from interaction/app state
    state: {
      activeCategories: new Set(),
      showLinks: true,
      pins: [] // [{ id, year, color }]
    },

    requestDraw: function (alsoMinimap) {
      if (alsoMinimap) this.dirtyMinimap = true;
      if (this.rafPending) return;
      this.rafPending = true;
      var self = this;
      requestAnimationFrame(function () {
        self.rafPending = false;
        self.drawAll();
      });
    },

    recomputeLayout: function () {
      this.layoutResult = HTLayout.computeLanes(this.state.activeCategories);
      this.clampScrollY();
      this.renderLaneLabels();
      this.dirtyMinimap = true;
    },

    clampScrollY: function () {
      var container = document.getElementById('tree-svg-wrap');
      var viewH = container ? container.clientHeight : 500;
      var totalH = this.layoutResult ? this.layoutResult.totalHeight : 0;
      var maxScroll = Math.max(0, totalH - viewH + 20);
      if (this.scrollY < 0) this.scrollY = 0;
      if (this.scrollY > maxScroll) this.scrollY = maxScroll;
    },

    drawAll: function () {
      if (!this.layoutResult) this.recomputeLayout();
      var svgWrap = document.getElementById('tree-svg-wrap');
      var width = svgWrap.clientWidth || 800;
      var height = svgWrap.clientHeight || 500;
      HTScale.width = width;
      this.clampScrollY();

      this.drawAxis(width);
      this.drawMainTree(width, height);
      this.syncLaneLabelsScroll();
      this.drawMinimap();
    },

    syncLaneLabelsScroll: function () {
      var inner = document.getElementById('lane-labels-inner');
      if (inner) {
        inner.style.transform = 'translateY(' + (-this.scrollY) + 'px)';
      }
    },

    renderLaneLabels: function () {
      var inner = document.getElementById('lane-labels-inner');
      if (!inner || !this.layoutResult) return;
      clearEl(inner);
      var lanes = this.layoutResult.lanes;

      for (var i = 0; i < lanes.length; i++) {
        var lane = lanes[i];
        var r = lane.region;
        var row = document.createElement('div');
        var isSelReg = this.selectedItem && this.selectedItem.type === 'region' && this.selectedItem.item.id === r.id;
        row.className = 'lane-label-row' + (r.parent ? ' is-child' : '') + (r.id === 'world' ? ' is-world' : '') + (isSelReg ? ' selected' : '');
        row.style.height = lane.height + 'px';
        row.dataset.regionId = r.id;
        row.title = '点击查看「' + r.name + '」各时代纵览';

        var bar = document.createElement('span');
        bar.className = 'lane-color-bar';
        bar.style.backgroundColor = r.color;
        row.appendChild(bar);

        if (HTLayout.hasChildren(r.id) && !HTLayout.onlyStarred) {
          var toggleBtn = document.createElement('button');
          toggleBtn.className = 'lane-expand-btn';
          toggleBtn.title = HTLayout.expanded.has(r.id) ? '折叠子区域' : '展开子区域';
          toggleBtn.textContent = HTLayout.expanded.has(r.id) ? '▾' : '▸';
          toggleBtn.dataset.action = 'toggle-expand';
          toggleBtn.dataset.regionId = r.id;
          row.appendChild(toggleBtn);
        } else {
          var spacer = document.createElement('span');
          spacer.className = 'lane-expand-spacer';
          row.appendChild(spacer);
        }

        var nameSpan = document.createElement('span');
        nameSpan.className = 'lane-name';
        nameSpan.textContent = r.name;
        nameSpan.title = r.name;
        row.appendChild(nameSpan);

        if (r.id !== 'world') {
          var starBtn = document.createElement('button');
          var isStarred = HTLayout.starred.has(r.id);
          starBtn.className = 'lane-star-btn' + (isStarred ? ' active' : '');
          starBtn.title = isStarred ? '取消星标' : '标星关注';
          starBtn.textContent = isStarred ? '★' : '☆';
          starBtn.dataset.action = 'toggle-star';
          starBtn.dataset.regionId = r.id;
          row.appendChild(starBtn);
        }

        inner.appendChild(row);
      }
    },

    drawAxis: function (width) {
      var axisSvg = document.getElementById('axis-svg');
      if (!axisSvg) return;
      axisSvg.setAttribute('width', width);
      axisSvg.setAttribute('height', 54);
      clearEl(axisSvg);

      // 1. Era bands (y: 0..22)
      var erasG = svgEl('g');
      for (var i = 0; i < HT.eras.length; i++) {
        var era = HT.eras[i];
        var x1 = HTScale.yearToX(era.start);
        var x2 = HTScale.yearToX(era.end);
        var cx1 = Math.max(0, x1);
        var cx2 = Math.min(width, x2);
        if (cx2 <= cx1) continue;

        var eraRect = svgEl('rect', {
          x: cx1, y: 0, width: cx2 - cx1, height: 20,
          fill: era.band, opacity: 0.22,
          class: 'era-band-hit',
          'data-era-id': era.id,
          style: 'cursor: pointer;'
        });
        eraRect.appendChild(svgEl('title', {}, '点击缩放到「' + era.name + '」时代'));
        erasG.appendChild(eraRect);
        erasG.appendChild(svgEl('line', {
          x1: cx1, y1: 0, x2: cx1, y2: 20,
          stroke: era.band, 'stroke-width': 1, opacity: 0.5
        }));
        if (cx2 - cx1 > 34) {
          erasG.appendChild(svgEl('text', {
            x: (cx1 + cx2) / 2, y: 14,
            'text-anchor': 'middle',
            'font-size': 11,
            'font-weight': 600,
            fill: '#334155',
            'pointer-events': 'none'
          }, era.name));
        }
      }
      axisSvg.appendChild(erasG);

      // 2. Ticks (y: 20..54)
      var ticks = HTScale.getTicks();
      var ticksG = svgEl('g');
      ticksG.appendChild(svgEl('line', { x1: 0, y1: 20, x2: width, y2: 20, stroke: '#cbd5e1', 'stroke-width': 1 }));
      ticksG.appendChild(svgEl('line', { x1: 0, y1: 53.5, x2: width, y2: 53.5, stroke: '#cbd5e1', 'stroke-width': 1 }));

      for (var t = 0; t < ticks.length; t++) {
        var tk = ticks[t];
        if (tk.x < 22 || tk.x > width - 22) continue;
        ticksG.appendChild(svgEl('line', {
          x1: tk.x, y1: 44, x2: tk.x, y2: 53,
          stroke: '#94a3b8', 'stroke-width': 1
        }));
        ticksG.appendChild(svgEl('text', {
          x: tk.x, y: 38,
          'text-anchor': 'middle',
          'font-size': 11,
          fill: '#475569'
        }, tk.label));
      }
      axisSvg.appendChild(ticksG);

      // 3. Pinned year handles on axis
      var pinsG = svgEl('g');
      for (var p = 0; p < this.state.pins.length; p++) {
        var pin = this.state.pins[p];
        var px = HTScale.yearToX(pin.year);
        if (px < -30 || px > width + 30) continue;

        var g = svgEl('g', {
          class: 'pin-handle',
          'data-pin-id': pin.id,
          style: 'cursor: ew-resize;'
        });
        var label = HTScale.formatTickYear(pin.year);
        var bw = Math.max(46, measureTextWidth(label) + 22);
        var bx = Math.max(2, Math.min(width - bw - 2, px - bw / 2));

        g.appendChild(svgEl('line', {
          x1: px, y1: 22, x2: px, y2: 54,
          stroke: pin.color, 'stroke-width': 2
        }));
        g.appendChild(svgEl('rect', {
          x: bx, y: 22, width: bw, height: 18, rx: 4,
          fill: pin.color
        }));
        g.appendChild(svgEl('text', {
          x: bx + 6, y: 34.5,
          'font-size': 10.5, 'font-weight': 600, fill: '#ffffff',
          'pointer-events': 'none'
        }, label));

        var closeBtn = svgEl('text', {
          x: bx + bw - 9, y: 34.5,
          'font-size': 12, 'font-weight': 700, fill: '#ffffff',
          'text-anchor': 'middle',
          class: 'pin-remove-btn',
          'data-pin-remove': pin.id,
          style: 'cursor: pointer;'
        }, '×');
        g.appendChild(closeBtn);
        pinsG.appendChild(g);
      }
      axisSvg.appendChild(pinsG);

      // 4. Cursor badge on axis
      if (this.cursorX !== null && this.cursorX >= 0 && this.cursorX <= width) {
        var cy = Math.round(HTScale.xToYear(this.cursorX));
        if (cy === 0) cy = 1;
        var clabel = HTScale.formatTickYear(cy);
        var cw = measureTextWidth(clabel) + 12;
        var cbx = Math.max(2, Math.min(width - cw - 2, this.cursorX - cw / 2));
        var cg = svgEl('g', { 'pointer-events': 'none' });
        cg.appendChild(svgEl('rect', {
          x: cbx, y: 36, width: cw, height: 16, rx: 3,
          fill: '#1e293b', opacity: 0.85
        }));
        cg.appendChild(svgEl('text', {
          x: cbx + cw / 2, y: 47.5,
          'text-anchor': 'middle', 'font-size': 10.5, fill: '#ffffff'
        }, clabel));
        axisSvg.appendChild(cg);
      }
    },

    drawMainTree: function (width, height) {
      var svg = document.getElementById('tree-svg');
      if (!svg) return;
      svg.setAttribute('width', width);
      svg.setAttribute('height', height);
      clearEl(svg);

      var defs = svgEl('defs');
      svg.appendChild(defs);

      var lanes = this.layoutResult.lanes;
      var laneMap = this.layoutResult.laneMap;
      var scrollY = this.scrollY;
      var totalH = Math.max(height, this.layoutResult.totalHeight);

      // 1. Era alternating background bands (full height, fixed vertically)
      var eraBgG = svgEl('g', { class: 'era-bg' });
      for (var ei = 0; ei < HT.eras.length; ei++) {
        var era = HT.eras[ei];
        var ex1 = Math.max(0, HTScale.yearToX(era.start));
        var ex2 = Math.min(width, HTScale.yearToX(era.end));
        if (ex2 <= ex1) continue;
        eraBgG.appendChild(svgEl('rect', {
          x: ex1, y: 0, width: ex2 - ex1, height: height,
          fill: era.bg
        }));
      }
      // Subtle vertical tick grid lines
      var ticks = HTScale.getTicks();
      for (var ti = 0; ti < ticks.length; ti++) {
        eraBgG.appendChild(svgEl('line', {
          x1: ticks[ti].x, y1: 0, x2: ticks[ti].x, y2: height,
          stroke: '#e2e8f0', 'stroke-width': 1, opacity: 0.6
        }));
      }
      svg.appendChild(eraBgG);

      // World group shifted by -scrollY
      var worldG = svgEl('g', { transform: 'translate(0,' + (-scrollY) + ')' });
      svg.appendChild(worldG);

      // Lane subtle horizontal separators
      var laneBgG = svgEl('g');
      for (var li = 0; li < lanes.length; li++) {
        var ln = lanes[li];
        if (ln.y + ln.height < scrollY || ln.y > scrollY + height) continue;
        if (li % 2 === 1) {
          laneBgG.appendChild(svgEl('rect', {
            x: 0, y: ln.y, width: width, height: ln.height,
            fill: 'rgba(15, 23, 42, 0.018)'
          }));
        }
        laneBgG.appendChild(svgEl('line', {
          x1: 0, y1: ln.y + ln.height, x2: width, y2: ln.y + ln.height,
          stroke: '#f1f5f9', 'stroke-width': 1
        }));
      }
      worldG.appendChild(laneBgG);

      // 2. Branches
      var branchesG = svgEl('g', { class: 'branches' });
      var endX = HTScale.yearToX(2025);
      for (var bi = 0; bi < lanes.length; bi++) {
        var bl = lanes[bi];
        var reg = bl.region;
        var strokeW = reg.id === 'world' ? 8 : (reg.parent ? 3 : 5);
        var startX = HTScale.yearToX(reg.splitYear);
        var clampedEndX = Math.min(width + 40, endX);
        if (clampedEndX < -40 || startX > width + 40) {
          // Even if startX is offscreen left, if clampedEndX > -40 we still draw the horizontal segment!
          if (startX > width + 40 || endX < -40) continue;
        }

        if (reg.id === 'world' || !bl.resolvedBranchFrom || !laneMap[bl.resolvedBranchFrom]) {
          var sx = Math.max(-40, startX);
          if (clampedEndX > sx) {
            branchesG.appendChild(svgEl('line', {
              x1: sx, y1: bl.branchY, x2: clampedEndX, y2: bl.branchY,
              stroke: reg.color, 'stroke-width': strokeW,
              'stroke-linecap': 'round', opacity: 0.88
            }));
          }
        } else {
          var srcLane = laneMap[bl.resolvedBranchFrom];
          var srcY = srcLane.branchY;
          var dstY = bl.branchY;
          var span = Math.max(0, endX - startX);
          var curveDx = Math.min(48, span * 0.35);
          if (curveDx < 12 && span >= 12) curveDx = 12;
          var cxEnd = startX + curveDx;

          var d = 'M ' + startX.toFixed(1) + ' ' + srcY.toFixed(1) +
            ' C ' + (startX + curveDx * 0.55).toFixed(1) + ' ' + srcY.toFixed(1) +
            ', ' + (startX + curveDx * 0.45).toFixed(1) + ' ' + dstY.toFixed(1) +
            ', ' + cxEnd.toFixed(1) + ' ' + dstY.toFixed(1) +
            ' L ' + clampedEndX.toFixed(1) + ' ' + dstY.toFixed(1);

          branchesG.appendChild(svgEl('path', {
            d: d,
            fill: 'none',
            stroke: reg.color,
            'stroke-width': strokeW,
            'stroke-linecap': 'round',
            opacity: 0.85
          }));

          if (startX >= -10 && startX <= width + 10) {
            branchesG.appendChild(svgEl('circle', {
              cx: startX, cy: srcY, r: Math.max(3, strokeW * 0.6),
              fill: reg.color, stroke: '#ffffff', 'stroke-width': 1.2
            }));
          }
        }
      }
      worldG.appendChild(branchesG);

      // 3. Periods
      var periodsG = svgEl('g', { class: 'periods' });
      var clipSeq = 0;
      for (var pi = 0; pi < lanes.length; pi++) {
        var pl = lanes[pi];
        if (pl.y + pl.height < scrollY - 20 || pl.y > scrollY + height + 20) continue;
        var rowTextEnds = [-Infinity, -Infinity, -Infinity];

        for (var pk = 0; pk < pl.packedPeriods.length; pk++) {
          var item = pl.packedPeriods[pk];
          var per = item.period;
          var px1 = HTScale.yearToX(per.start);
          var px2 = HTScale.yearToX(per.end);
          if (px2 < -10 || px1 > width + 10) continue;

          var rx1 = Math.max(-4, px1);
          var rx2 = Math.min(width + 4, px2);
          var rw = Math.max(2, px2 - px1);
          var visW = Math.max(2, rx2 - rx1);
          var py = pl.y + 30 + item.row * 15;
          var isSelP = this.selectedItem && this.selectedItem.type === 'period' && this.selectedItem.item.id === per.id;

          var pColor = HT.regionMap[per.region] ? HT.regionMap[per.region].color : pl.region.color;
          var pRect = svgEl('rect', {
            x: px1, y: py, width: rw, height: 12, rx: 3, ry: 3,
            fill: pColor,
            'fill-opacity': isSelP ? 0.45 : (per.major ? 0.28 : 0.18),
            stroke: isSelP ? '#0f172a' : pColor,
            'stroke-width': isSelP ? 1.5 : 0.7,
            'stroke-opacity': isSelP ? 1 : 0.55,
            class: 'period-bar',
            'data-period-id': per.id,
            style: 'cursor: pointer;'
          });
          periodsG.appendChild(pRect);

          if (visW >= 30) {
            var textX = Math.max(2, px1 + 4);
            if (textX >= rowTextEnds[item.row] + 4) {
              var clipId = 'pclip-' + (++clipSeq);
              var cp = svgEl('clipPath', { id: clipId });
              cp.appendChild(svgEl('rect', { x: Math.max(0, px1) + 2, y: py, width: Math.max(0, visW - 4), height: 12 }));
              defs.appendChild(cp);

              var pTxt = svgEl('text', {
                x: textX, y: py + 9.5,
                'font-size': 9.5,
                'font-weight': per.major ? 600 : 500,
                fill: '#1e293b',
                'clip-path': 'url(#' + clipId + ')',
                'pointer-events': 'none'
              }, per.name);
              periodsG.appendChild(pTxt);

              var labelVisEnd = Math.min(Math.max(0, px1) + visW - 2, textX + measureTextWidth(per.name));
              rowTextEnds[item.row] = labelVisEnd;
            }
          }
        }
      }
      worldG.appendChild(periodsG);

      // 4. Cross-region links
      if (this.state.showLinks) {
        var linksG = svgEl('g', { class: 'links' });
        for (var lki = 0; lki < HT.links.length; lki++) {
          var lk = HT.links[lki];
          var fromLane = this.resolveLane(lk.from.region, laneMap);
          var toLane = this.resolveLane(lk.to.region, laneMap);
          if (!fromLane || !toLane || fromLane === toLane) continue;

          var lx1 = HTScale.yearToX(lk.from.year);
          var lx2 = HTScale.yearToX(lk.to.year);
          var minX = Math.min(lx1, lx2);
          var maxX = Math.max(lx1, lx2);
          if (maxX < -60 || minX > width + 60) continue;

          var ly1 = fromLane.branchY;
          var ly2 = toLane.branchY;
          var dy = ly2 - ly1;
          var ctrlOffset = Math.min(70, Math.max(24, Math.abs(dy) * 0.25));
          var cx = (lx1 + lx2) / 2 + (dy > 0 ? ctrlOffset : -ctrlOffset);
          var cy = (ly1 + ly2) / 2;

          var pathD = 'M ' + lx1.toFixed(1) + ' ' + ly1.toFixed(1) +
            ' Q ' + cx.toFixed(1) + ' ' + cy.toFixed(1) +
            ' ' + lx2.toFixed(1) + ' ' + ly2.toFixed(1);

          linksG.appendChild(svgEl('path', {
            d: pathD,
            fill: 'none',
            stroke: '#64748b',
            'stroke-width': 1.4,
            'stroke-dasharray': '4 3',
            opacity: 0.65,
            class: 'cross-link',
            'data-link-id': lk.id
          }));

          // Endpoint dot & arrow tip
          linksG.appendChild(svgEl('circle', {
            cx: lx2, cy: ly2, r: 2.8,
            fill: '#475569', opacity: 0.75
          }));

          // Midpoint label when vertical/horizontal separation is roomy
          var dist = Math.hypot(lx2 - lx1, ly2 - ly1);
          if (dist > 80) {
            var mx = 0.25 * lx1 + 0.5 * cx + 0.25 * lx2;
            var my = 0.25 * ly1 + 0.5 * cy + 0.25 * ly2;
            if (mx > 10 && mx < width - 10) {
              var lw = measureTextWidth(lk.label) + 8;
              linksG.appendChild(svgEl('rect', {
                x: mx - lw / 2, y: my - 8, width: lw, height: 14, rx: 3,
                fill: 'rgba(255,255,255,0.86)', stroke: '#cbd5e1', 'stroke-width': 0.6
              }));
              linksG.appendChild(svgEl('text', {
                x: mx, y: my + 2.5,
                'text-anchor': 'middle',
                'font-size': 9.5,
                fill: '#475569'
              }, lk.label));
            }
          }
        }
        worldG.appendChild(linksG);
      }

      // 5. Events & 6. Labels with LOD & greedy collision avoidance
      var eventsG = svgEl('g', { class: 'events' });
      var labelsG = svgEl('g', { class: 'labels' });

      var bounds = HTScale.getBounds();
      var fullU = bounds.uMax - bounds.uMin;
      var viewU = HTScale.view.u1 - HTScale.view.u0;
      var zoomRatio = viewU / fullU;
      var ypp = HTScale.yearsPerPixel();
      var hideImp3 = HTScale.mode === 'compressed' ? (zoomRatio > 0.55) : (ypp > 15);
      var showImp3Labels = HTScale.mode === 'compressed' ? (zoomRatio < 0.28) : (ypp < 3);

      for (var evLi = 0; evLi < lanes.length; evLi++) {
        var evLane = lanes[evLi];
        if (evLane.y + evLane.height < scrollY - 20 || evLane.y > scrollY + height + 20) continue;

        var visEvents = [];
        for (var ei2 = 0; ei2 < evLane.events.length; ei2++) {
          var ev = evLane.events[ei2];
          if (hideImp3 && ev.importance === 3) continue;
          var ex = HTScale.yearToX(ev.year);
          var eEndX = ev.end ? HTScale.yearToX(ev.end) : ex;
          if (eEndX < -20 || ex > width + 20) continue;
          visEvents.push({ ev: ev, x: ex, endX: eEndX });
        }

        // Draw dots/capsules (sorted so importance 1 draws on top of 3)
        visEvents.sort(function (a, b) {
          if (a.ev.importance !== b.ev.importance) return b.ev.importance - a.ev.importance;
          return a.ev.year - b.ev.year;
        });

        for (var dIdx = 0; dIdx < visEvents.length; dIdx++) {
          var itemEv = visEvents[dIdx];
          var e = itemEv.ev;
          var cat = HT.categories[e.category] || { color: '#64748b' };
          var rad = e.importance === 1 ? 6 : (e.importance === 2 ? 4.5 : 3.5);
          var isSel = this.selectedItem && this.selectedItem.type === 'event' && this.selectedItem.item.id === e.id;
          var isFlash = this.flashEventId === e.id;

          if (isSel || isFlash) {
            eventsG.appendChild(svgEl('circle', {
              cx: itemEv.x, cy: evLane.branchY, r: rad + 5,
              fill: 'none',
              stroke: isFlash ? '#f59e0b' : '#0f172a',
              'stroke-width': isFlash ? 2.5 : 2,
              class: isFlash ? 'flash-ring' : ''
            }));
          }

          if (e.end && itemEv.endX - itemEv.x > rad * 2) {
            eventsG.appendChild(svgEl('rect', {
              x: itemEv.x - rad,
              y: evLane.branchY - rad,
              width: (itemEv.endX - itemEv.x) + rad * 2,
              height: rad * 2,
              rx: rad, ry: rad,
              fill: cat.color,
              stroke: '#ffffff',
              'stroke-width': 1.4,
              class: 'event-node',
              'data-event-id': e.id,
              style: 'cursor: pointer;'
            }));
          } else {
            eventsG.appendChild(svgEl('circle', {
              cx: itemEv.x, cy: evLane.branchY, r: rad,
              fill: cat.color,
              stroke: '#ffffff',
              'stroke-width': 1.4,
              class: 'event-node',
              'data-event-id': e.id,
              style: 'cursor: pointer;'
            }));
          }
        }

        // Greedy label placement: sort by importance asc (1 first), then year asc
        visEvents.sort(function (a, b) {
          if (a.ev.importance !== b.ev.importance) return a.ev.importance - b.ev.importance;
          return a.ev.year - b.ev.year;
        });

        var placedIntervals = [];
        for (var lbIdx = 0; lbIdx < visEvents.length; lbIdx++) {
          var le = visEvents[lbIdx];
          var lev = le.ev;
          if (lev.importance === 3 && !showImp3Labels) continue;
          if (le.x < -10 || le.x > width + 10) continue;

          var radL = lev.importance === 1 ? 6 : (lev.importance === 2 ? 4.5 : 3.5);
          var tw = measureTextWidth(lev.title);
          var lx = le.x + radL + 4;
          if (lx + tw > width - 4) {
            lx = le.x - radL - 4 - tw;
          }
          if (lx < 2) continue;

          var intStart = lx - 4;
          var intEnd = lx + tw + 4;
          var overlaps = false;
          for (var pIdx = 0; pIdx < placedIntervals.length; pIdx++) {
            var iv = placedIntervals[pIdx];
            if (intStart < iv[1] && intEnd > iv[0]) {
              overlaps = true;
              break;
            }
          }
          if (!overlaps) {
            placedIntervals.push([intStart, intEnd]);
            // Subtle white halo for readability over lines
            labelsG.appendChild(svgEl('text', {
              x: lx, y: evLane.branchY - radL - 3,
              'font-size': lev.importance === 1 ? 11.5 : 10.5,
              'font-weight': lev.importance === 1 ? 600 : 400,
              fill: '#0f172a',
              stroke: 'rgba(255,255,255,0.9)',
              'stroke-width': 3,
              'paint-order': 'stroke',
              class: 'event-label',
              'data-event-id': lev.id,
              style: 'cursor: pointer;'
            }, lev.title));
          }
        }
      }
      worldG.appendChild(eventsG);
      worldG.appendChild(labelsG);

      // 7. Pinned year vertical lines (fixed vertically spanning viewport)
      var pinLinesG = svgEl('g', { 'pointer-events': 'none' });
      for (var pinIdx = 0; pinIdx < this.state.pins.length; pinIdx++) {
        var pn = this.state.pins[pinIdx];
        var pxLine = HTScale.yearToX(pn.year);
        if (pxLine < -5 || pxLine > width + 5) continue;
        pinLinesG.appendChild(svgEl('line', {
          x1: pxLine, y1: 0, x2: pxLine, y2: height,
          stroke: pn.color, 'stroke-width': 1.8, 'stroke-dasharray': '5 3', opacity: 0.85
        }));
      }
      svg.appendChild(pinLinesG);

      // 8. Cursor vertical line
      if (this.cursorX !== null && this.cursorX >= 0 && this.cursorX <= width) {
        svg.appendChild(svgEl('line', {
          x1: this.cursorX, y1: 0, x2: this.cursorX, y2: height,
          stroke: '#334155', 'stroke-width': 1, 'stroke-dasharray': '2 3', opacity: 0.55,
          'pointer-events': 'none'
        }));
      }
    },

    resolveLane: function (regionId, laneMap) {
      if (laneMap[regionId]) return laneMap[regionId];
      var r = HT.regionMap[regionId];
      if (r && r.parent && laneMap[r.parent]) return laneMap[r.parent];
      return null;
    },

    drawMinimap: function () {
      var mmSvg = document.getElementById('minimap-svg');
      if (!mmSvg || !this.layoutResult) return;
      var width = mmSvg.parentElement.clientWidth || 800;
      var height = 64;
      mmSvg.setAttribute('width', width);
      mmSvg.setAttribute('height', height);

      // Map compressed u [0..9.2] onto [0..width]
      var uMin = HTScale.toU(HTScale.MIN_YEAR, 'compressed');
      var uMax = HTScale.toU(HTScale.MAX_YEAR, 'compressed');
      var uSpan = uMax - uMin;
      function yearToMiniX(y) {
        var u = HTScale.toU(y, 'compressed');
        return ((u - uMin) / uSpan) * width;
      }

      var baseLayer = document.getElementById('minimap-base');
      var brushLayer = document.getElementById('minimap-brush');

      if (!baseLayer) {
        clearEl(mmSvg);
        baseLayer = svgEl('g', { id: 'minimap-base' });
        brushLayer = svgEl('g', { id: 'minimap-brush' });
        mmSvg.appendChild(baseLayer);
        mmSvg.appendChild(brushLayer);
        this.dirtyMinimap = true;
      }

      if (this.dirtyMinimap) {
        this.dirtyMinimap = false;
        clearEl(baseLayer);

        // Era strips at very bottom of minimap
        for (var ei = 0; ei < HT.eras.length; ei++) {
          var era = HT.eras[ei];
          var ex1 = Math.max(0, yearToMiniX(era.start));
          var ex2 = Math.min(width, yearToMiniX(era.end));
          if (ex2 > ex1) {
            baseLayer.appendChild(svgEl('rect', {
              x: ex1, y: height - 5, width: ex2 - ex1, height: 5,
              fill: era.band, opacity: 0.55
            }));
          }
        }

        var lanes = this.layoutResult.lanes;
        var rowH = Math.max(2, (height - 10) / Math.max(1, lanes.length));
        for (var li = 0; li < lanes.length; li++) {
          var ln = lanes[li];
          var ly = 4 + li * rowH + rowH * 0.5;
          var sx = Math.max(0, yearToMiniX(ln.region.splitYear));
          var ex = yearToMiniX(2025);
          baseLayer.appendChild(svgEl('line', {
            x1: sx, y1: ly, x2: ex, y2: ly,
            stroke: ln.region.color, 'stroke-width': 1.2, opacity: 0.65
          }));
          for (var evi = 0; evi < ln.events.length; evi++) {
            var ev = ln.events[evi];
            if (ev.importance !== 1) continue;
            var px = yearToMiniX(ev.year);
            baseLayer.appendChild(svgEl('circle', {
              cx: px, cy: ly, r: 1.8,
              fill: (HT.categories[ev.category] || { color: '#334155' }).color
            }));
          }
        }
      }

      // Update brush overlay every frame
      clearEl(brushLayer);
      var visY0 = Math.max(HTScale.MIN_YEAR, HTScale.fromU(HTScale.view.u0));
      var visY1 = Math.min(HTScale.MAX_YEAR, HTScale.fromU(HTScale.view.u1));
      var bx1 = Math.max(0, yearToMiniX(visY0));
      var bx2 = Math.min(width, yearToMiniX(visY1));
      var bw = Math.max(8, bx2 - bx1);

      // Dim outside brush
      if (bx1 > 0) {
        brushLayer.appendChild(svgEl('rect', {
          x: 0, y: 0, width: bx1, height: height,
          fill: 'rgba(15, 23, 42, 0.14)', 'pointer-events': 'none'
        }));
      }
      if (bx1 + bw < width) {
        brushLayer.appendChild(svgEl('rect', {
          x: bx1 + bw, y: 0, width: width - (bx1 + bw), height: height,
          fill: 'rgba(15, 23, 42, 0.14)', 'pointer-events': 'none'
        }));
      }

      brushLayer.appendChild(svgEl('rect', {
        x: bx1, y: 1, width: bw, height: height - 2,
        fill: 'rgba(59, 130, 246, 0.10)',
        stroke: '#2563eb', 'stroke-width': 1.5,
        class: 'minimap-window',
        style: 'cursor: grab;'
      }));

      // Left & right resize handles
      brushLayer.appendChild(svgEl('rect', {
        x: bx1 - 3, y: 1, width: 6, height: height - 2, rx: 2,
        fill: '#2563eb', class: 'minimap-handle-left',
        style: 'cursor: ew-resize;'
      }));
      brushLayer.appendChild(svgEl('rect', {
        x: bx1 + bw - 3, y: 1, width: 6, height: height - 2, rx: 2,
        fill: '#2563eb', class: 'minimap-handle-right',
        style: 'cursor: ew-resize;'
      }));
    }
  };

  window.HTRender = Render;
})();
