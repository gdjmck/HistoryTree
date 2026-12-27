(function () {
  var BREAKS = [-300000, -12000, -3500, -500, 500, 1500, 1800, 2030];
  var WIDTHS = [1, 1, 2, 1.5, 1.5, 1, 1.2];
  var CUM_U = [0];
  for (var i = 0; i < WIDTHS.length; i++) {
    CUM_U.push(CUM_U[i] + WIDTHS[i]);
  }
  var U_TOTAL = CUM_U[CUM_U.length - 1];

  var TICK_STEPS = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000];
  var MIN_YEAR = -300000;
  var MAX_YEAR = 2030;

  var Scale = {
    mode: 'compressed', // 'compressed' | 'linear'
    view: { u0: 0, u1: U_TOTAL },
    width: 1000,
    MIN_YEAR: MIN_YEAR,
    MAX_YEAR: MAX_YEAR,
    BREAKS: BREAKS,

    getBounds: function () {
      if (this.mode === 'linear') {
        return { uMin: MIN_YEAR, uMax: MAX_YEAR };
      }
      return { uMin: 0, uMax: U_TOTAL };
    },

    toU: function (year, modeOverride) {
      var m = modeOverride || this.mode;
      if (m === 'linear') return year;
      if (year <= BREAKS[0]) {
        var slope0 = WIDTHS[0] / (BREAKS[1] - BREAKS[0]);
        return CUM_U[0] + (year - BREAKS[0]) * slope0;
      }
      var last = BREAKS.length - 1;
      if (year >= BREAKS[last]) {
        var slopeLast = WIDTHS[last - 1] / (BREAKS[last] - BREAKS[last - 1]);
        return CUM_U[last] + (year - BREAKS[last]) * slopeLast;
      }
      for (var i = 0; i < last; i++) {
        if (year <= BREAKS[i + 1]) {
          var t = (year - BREAKS[i]) / (BREAKS[i + 1] - BREAKS[i]);
          return CUM_U[i] + t * WIDTHS[i];
        }
      }
      return U_TOTAL;
    },

    fromU: function (u, modeOverride) {
      var m = modeOverride || this.mode;
      if (m === 'linear') return u;
      if (u <= CUM_U[0]) {
        var slope0 = (BREAKS[1] - BREAKS[0]) / WIDTHS[0];
        return BREAKS[0] + (u - CUM_U[0]) * slope0;
      }
      var last = CUM_U.length - 1;
      if (u >= CUM_U[last]) {
        var slopeLast = (BREAKS[last] - BREAKS[last - 1]) / WIDTHS[last - 1];
        return BREAKS[last] + (u - CUM_U[last]) * slopeLast;
      }
      for (var i = 0; i < last; i++) {
        if (u <= CUM_U[i + 1]) {
          var t = (u - CUM_U[i]) / WIDTHS[i];
          return BREAKS[i] + t * (BREAKS[i + 1] - BREAKS[i]);
        }
      }
      return MAX_YEAR;
    },

    uToX: function (u) {
      return ((u - this.view.u0) / (this.view.u1 - this.view.u0)) * this.width;
    },

    xToU: function (x) {
      return this.view.u0 + (x / this.width) * (this.view.u1 - this.view.u0);
    },

    yearToX: function (year) {
      return this.uToX(this.toU(year));
    },

    xToYear: function (x) {
      return this.fromU(this.xToU(x));
    },

    yearsPerPixel: function () {
      var y0 = this.fromU(this.view.u0);
      var y1 = this.fromU(this.view.u1);
      return Math.abs(y1 - y0) / Math.max(1, this.width);
    },

    clampView: function (u0, u1) {
      var b = this.getBounds();
      var full = b.uMax - b.uMin;
      var pad = full * 0.05;
      var minBound = b.uMin - pad;
      var maxBound = b.uMax + pad;
      var maxSpan = full * 1.1;

      var span = u1 - u0;
      if (span > maxSpan) {
        u0 = minBound;
        u1 = maxBound;
        span = maxSpan;
      }

      // Enforce minimum ~5 years visible
      var y0 = this.fromU(u0);
      var y1 = this.fromU(u1);
      if (y1 - y0 < 5) {
        var midU = (u0 + u1) / 2;
        var midY = this.fromU(midU);
        var halfU = Math.max(1e-7, (this.toU(midY + 2.5) - this.toU(midY - 2.5)) / 2);
        u0 = midU - halfU;
        u1 = midU + halfU;
        span = u1 - u0;
      }

      if (u0 < minBound) {
        u0 = minBound;
        u1 = minBound + span;
      }
      if (u1 > maxBound) {
        u1 = maxBound;
        u0 = maxBound - span;
      }
      if (u0 < minBound) u0 = minBound;
      return { u0: u0, u1: u1 };
    },

    setFullView: function () {
      var b = this.getBounds();
      var pad = (b.uMax - b.uMin) * 0.02;
      this.view = { u0: b.uMin - pad, u1: b.uMax + pad };
    },

    zoomAt: function (factor, px) {
      var ratio = this.width > 0 ? px / this.width : 0.5;
      var uCursor = this.view.u0 + ratio * (this.view.u1 - this.view.u0);
      var newU0 = uCursor - (uCursor - this.view.u0) * factor;
      var newU1 = uCursor + (this.view.u1 - uCursor) * factor;

      // Check min span around cursor
      var y0 = this.fromU(newU0);
      var y1 = this.fromU(newU1);
      if (y1 - y0 < 5 && factor < 1) {
        var yC = this.fromU(uCursor);
        var targetU0 = this.toU(yC - 5 * ratio);
        var targetU1 = this.toU(yC + 5 * (1 - ratio));
        newU0 = targetU0;
        newU1 = targetU1;
      }
      this.view = this.clampView(newU0, newU1);
    },

    panByPx: function (dx) {
      var du = (-dx / Math.max(1, this.width)) * (this.view.u1 - this.view.u0);
      this.view = this.clampView(this.view.u0 + du, this.view.u1 + du);
    },

    setMode: function (newMode) {
      if (newMode === this.mode) return;
      var y0 = this.fromU(this.view.u0);
      var y1 = this.fromU(this.view.u1);
      this.mode = newMode;
      var u0 = this.toU(y0);
      var u1 = this.toU(y1);
      this.view = this.clampView(u0, u1);
    },

    getTicks: function () {
      var ticks = [];
      var seenYears = {};
      var visStartY = Math.max(MIN_YEAR - 20000, this.fromU(this.view.u0));
      var visEndY = Math.min(MAX_YEAR + 50, this.fromU(this.view.u1));

      var segments;
      if (this.mode === 'linear') {
        segments = [{ start: visStartY, end: visEndY }];
      } else {
        segments = [];
        for (var i = 0; i < BREAKS.length - 1; i++) {
          var s = Math.max(BREAKS[i], visStartY);
          var e = Math.min(BREAKS[i + 1], visEndY);
          if (e > s) segments.push({ start: s, end: e, segIndex: i });
        }
      }

      for (var si = 0; si < segments.length; si++) {
        var seg = segments[si];
        var segPx = this.yearToX(seg.end) - this.yearToX(seg.start);
        if (segPx < 10) continue;
        var segYears = seg.end - seg.start;
        var pxPerYear = segPx / Math.max(1e-6, segYears);

        var step = TICK_STEPS[TICK_STEPS.length - 1];
        for (var ti = 0; ti < TICK_STEPS.length; ti++) {
          if (TICK_STEPS[ti] * pxPerYear >= 70) {
            step = TICK_STEPS[ti];
            break;
          }
        }

        var firstTick = Math.ceil(seg.start / step) * step;
        for (var y = firstTick; y <= seg.end; y += step) {
          var labelYear = y === 0 ? (step === 1 ? null : 1) : Math.round(y);
          if (labelYear === null) continue;
          if (seenYears[labelYear]) continue;
          var x = this.yearToX(labelYear);
          if (x < -10 || x > this.width + 10) continue;
          // Ensure ticks across segment boundary don't collide tightly
          if (ticks.length > 0 && Math.abs(x - ticks[ticks.length - 1].x) < 68) continue;
          seenYears[labelYear] = true;
          ticks.push({ year: labelYear, x: x, label: this.formatTickYear(labelYear) });
        }
      }
      return ticks;
    },

    formatTickYear: function (y) {
      if (y <= -10000) {
        var wan = (2025 - y) / 10000;
        return wan.toFixed(1).replace(/\.0$/, '') + '万年前';
      }
      if (y < 0) {
        return '前' + Math.abs(Math.round(y));
      }
      return Math.round(y) + '年';
    },

    formatYear: function (y, approx) {
      var r = Math.round(y);
      if (r === 0) r = 1;
      if (r < -10000) {
        var wan = ((2025 - r) / 10000).toFixed(1);
        return '约 ' + wan + ' 万年前';
      }
      var prefix = approx ? '约 ' : '';
      if (r < 0) {
        return prefix + '公元前 ' + Math.abs(r) + ' 年';
      }
      return prefix + r + ' 年';
    },

    formatRange: function (start, end, approx) {
      if (end === undefined || end === null || end === start) {
        return this.formatYear(start, approx);
      }
      return this.formatYear(start, approx) + ' — ' + this.formatYear(end, false);
    }
  };

  window.HTScale = Scale;
})();
