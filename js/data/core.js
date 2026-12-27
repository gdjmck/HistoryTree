(function () {
  window.HT = {
    regions: [],
    events: [],
    periods: [],
    links: [],
    eras: [],
    categories: {},
    milestones: {},

    addEvents: function (arr) {
      for (var i = 0; i < arr.length; i++) {
        this.events.push(arr[i]);
      }
    },

    addPeriods: function (arr) {
      for (var i = 0; i < arr.length; i++) {
        this.periods.push(arr[i]);
      }
    },

    addLinks: function (arr) {
      for (var i = 0; i < arr.length; i++) {
        this.links.push(arr[i]);
      }
    }
  };
})();
