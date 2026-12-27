(function () {
  function verifyData() {
    var regSet = {};
    for (var i = 0; i < HT.regions.length; i++) {
      regSet[HT.regions[i].id] = true;
    }
    var ok = true;
    for (var j = 0; j < HT.events.length; j++) {
      var ev = HT.events[j];
      if (!regSet[ev.region]) {
        console.warn('Event unknown region:', ev.id, ev.region);
        ok = false;
      }
    }
    for (var k = 0; k < HT.periods.length; k++) {
      var p = HT.periods[k];
      if (!regSet[p.region]) {
        console.warn('Period unknown region:', p.id, p.region);
        ok = false;
      }
    }
    return ok;
  }

  function initApp() {
    verifyData();
    HTLayout.initIndexes();
    HTScale.setFullView();
    HTInteraction.init();
    HTPanels.init();
    HTRender.recomputeLayout();
    HTRender.drawAll();

    window.addEventListener('resize', function () {
      HTRender.requestDraw(true);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
