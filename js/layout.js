(function () {
  var Layout = {
    expanded: new Set(),
    starred: new Set(),
    onlyStarred: false,

    // Built indexes by app.js
    eventsByRegion: {},
    periodsByRegion: {},

    initIndexes: function () {
      this.eventsByRegion = {};
      this.periodsByRegion = {};
      for (var i = 0; i < HT.regions.length; i++) {
        var id = HT.regions[i].id;
        this.eventsByRegion[id] = [];
        this.periodsByRegion[id] = [];
      }
      for (var j = 0; j < HT.events.length; j++) {
        var ev = HT.events[j];
        if (this.eventsByRegion[ev.region]) {
          this.eventsByRegion[ev.region].push(ev);
        }
      }
      for (var k = 0; k < HT.periods.length; k++) {
        var p = HT.periods[k];
        if (this.periodsByRegion[p.region]) {
          this.periodsByRegion[p.region].push(p);
        }
      }
    },

    hasChildren: function (regionId) {
      var children = HT.childrenMap[regionId];
      return children && children.length > 0;
    },

    visibleLanes: function () {
      var list = [];
      for (var i = 0; i < HT.regions.length; i++) {
        var r = HT.regions[i];
        if (this.onlyStarred) {
          if (r.id === 'world' || this.starred.has(r.id)) {
            list.push(r);
          }
        } else {
          if (!r.parent || this.expanded.has(r.parent)) {
            list.push(r);
          }
        }
      }
      return list;
    },

    getDescendants: function (regionId) {
      var result = [];
      var children = HT.childrenMap[regionId] || [];
      for (var i = 0; i < children.length; i++) {
        result.push(children[i]);
        var sub = this.getDescendants(children[i].id);
        for (var j = 0; j < sub.length; j++) result.push(sub[j]);
      }
      return result;
    },

    getLaneData: function (region, visibleIdSet, activeCategories) {
      var isCollapsedParent = false;
      var children = HT.childrenMap[region.id] || [];
      if (children.length > 0) {
        var anyChildVisible = false;
        for (var c = 0; c < children.length; c++) {
          if (visibleIdSet[children[c].id]) {
            anyChildVisible = true;
            break;
          }
        }
        if (!anyChildVisible) isCollapsedParent = true;
      }

      var events = [];
      var periods = [];

      var ownEvents = this.eventsByRegion[region.id] || [];
      for (var i = 0; i < ownEvents.length; i++) {
        var ev = ownEvents[i];
        if (!activeCategories || activeCategories.has(ev.category)) {
          events.push(ev);
        }
      }
      var ownPeriods = this.periodsByRegion[region.id] || [];
      for (var j = 0; j < ownPeriods.length; j++) {
        periods.push(ownPeriods[j]);
      }

      if (isCollapsedParent) {
        var desc = this.getDescendants(region.id);
        for (var d = 0; d < desc.length; d++) {
          var dId = desc[d].id;
          var dEvents = this.eventsByRegion[dId] || [];
          for (var ei = 0; ei < dEvents.length; ei++) {
            var dev = dEvents[ei];
            if (dev.importance <= 2 && (!activeCategories || activeCategories.has(dev.category))) {
              events.push(dev);
            }
          }
          var dPeriods = this.periodsByRegion[dId] || [];
          for (var pi = 0; pi < dPeriods.length; pi++) {
            if (dPeriods[pi].major) {
              periods.push(dPeriods[pi]);
            }
          }
        }
      }

      return { events: events, periods: periods, isCollapsedParent: isCollapsedParent };
    },

    packPeriods: function (periods) {
      if (!periods || periods.length === 0) {
        return { packed: [], rows: 0 };
      }
      var sorted = periods.slice().sort(function (a, b) {
        if (a.start !== b.start) return a.start - b.start;
        return b.end - a.end;
      });
      var rowEnds = [-Infinity, -Infinity, -Infinity];
      var packed = [];
      var maxRow = 0;

      for (var i = 0; i < sorted.length; i++) {
        var p = sorted[i];
        var placedRow = -1;
        for (var r = 0; r < 3; r++) {
          if (rowEnds[r] <= p.start) {
            placedRow = r;
            rowEnds[r] = p.end;
            break;
          }
        }
        if (placedRow === -1) {
          placedRow = 2;
          if (p.end > rowEnds[2]) rowEnds[2] = p.end;
        }
        if (placedRow > maxRow) maxRow = placedRow;
        packed.push({ period: p, row: placedRow });
      }
      return { packed: packed, rows: maxRow + 1 };
    },

    computeLanes: function (activeCategories) {
      var regs = this.visibleLanes();
      var visibleIdSet = {};
      for (var i = 0; i < regs.length; i++) {
        visibleIdSet[regs[i].id] = true;
      }

      var lanes = [];
      var laneMap = {};
      var curY = 0;

      for (var j = 0; j < regs.length; j++) {
        var r = regs[j];
        var data = this.getLaneData(r, visibleIdSet, activeCategories);
        var pack = this.packPeriods(data.periods);
        var rows = Math.max(1, Math.min(3, pack.rows));
        var height = 30 + rows * 15;

        var lane = {
          region: r,
          y: curY,
          height: height,
          branchY: curY + 22,
          events: data.events,
          packedPeriods: pack.packed,
          periods: data.periods,
          isCollapsedParent: data.isCollapsedParent
        };
        lanes.push(lane);
        laneMap[r.id] = lane;
        curY += height;
      }

      // Resolve visible branchFrom ancestor for each lane
      for (var k = 0; k < lanes.length; k++) {
        var ln = lanes[k];
        var srcId = ln.region.branchFrom;
        var guard = 0;
        while (srcId && !laneMap[srcId] && guard < 20) {
          var srcReg = HT.regionMap[srcId];
          srcId = srcReg ? srcReg.branchFrom : 'world';
          guard++;
        }
        if (ln.region.id !== 'world' && (!srcId || !laneMap[srcId])) {
          srcId = 'world';
        }
        ln.resolvedBranchFrom = srcId;
      }

      return {
        lanes: lanes,
        laneMap: laneMap,
        totalHeight: curY
      };
    },

    getRegionPath: function (regionId) {
      var r = HT.regionMap[regionId];
      if (!r) return regionId;
      if (r.parent && HT.regionMap[r.parent]) {
        return HT.regionMap[r.parent].name + ' › ' + r.name;
      }
      return r.name;
    }
  };

  window.HTLayout = Layout;
})();
