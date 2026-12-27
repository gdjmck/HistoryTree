(function () {
  HT.regions = [
    { id: 'world', name: '世界主干', parent: null, branchFrom: null, splitYear: -300000, color: '#475569' },

    { id: 'africa', name: '非洲', parent: null, branchFrom: 'world', splitYear: -250000, color: '#d4a24c' },
    { id: 'north_africa', name: '北非·埃及', parent: 'africa', branchFrom: 'africa', splitYear: -10000 },
    { id: 'west_africa', name: '西非', parent: 'africa', branchFrom: 'africa', splitYear: -10000 },
    { id: 'east_africa', name: '东非·埃塞俄比亚', parent: 'africa', branchFrom: 'africa', splitYear: -10000 },
    { id: 'southern_africa', name: '中南部非洲', parent: 'africa', branchFrom: 'africa', splitYear: -10000 },

    { id: 'europe', name: '欧洲', parent: null, branchFrom: 'westasia', splitYear: -45000, color: '#4f7cac' },
    { id: 'greece', name: '希腊·巴尔干', parent: 'europe', branchFrom: 'europe', splitYear: -10000 },
    { id: 'italy', name: '意大利·罗马', parent: 'europe', branchFrom: 'europe', splitYear: -10000 },
    { id: 'western_europe', name: '西欧(法·伊比利亚·低地)', parent: 'europe', branchFrom: 'europe', splitYear: -10000 },
    { id: 'british', name: '不列颠', parent: 'europe', branchFrom: 'europe', splitYear: -10000 },
    { id: 'central_europe', name: '中欧·德意志', parent: 'europe', branchFrom: 'europe', splitYear: -10000 },
    { id: 'nordic_east', name: '北欧·东欧·俄罗斯', parent: 'europe', branchFrom: 'europe', splitYear: -10000 },

    { id: 'westasia', name: '西亚', parent: null, branchFrom: 'africa', splitYear: -70000, color: '#c8553d' },
    { id: 'mesopotamia', name: '美索不达米亚', parent: 'westasia', branchFrom: 'westasia', splitYear: -12000 },
    { id: 'levant', name: '黎凡特·阿拉伯', parent: 'westasia', branchFrom: 'westasia', splitYear: -12000 },
    { id: 'anatolia', name: '安纳托利亚', parent: 'westasia', branchFrom: 'westasia', splitYear: -12000 },
    { id: 'iran', name: '伊朗高原', parent: 'westasia', branchFrom: 'westasia', splitYear: -12000 },

    { id: 'steppe', name: '中亚·草原', parent: null, branchFrom: 'westasia', splitYear: -40000, color: '#8d6e63' },

    { id: 'southasia', name: '南亚', parent: null, branchFrom: 'westasia', splitYear: -65000, color: '#e08e45' },
    { id: 'north_india', name: '北印度·印度河-恒河', parent: 'southasia', branchFrom: 'southasia', splitYear: -10000 },
    { id: 'south_india', name: '南印度·斯里兰卡', parent: 'southasia', branchFrom: 'southasia', splitYear: -10000 },

    { id: 'sea', name: '东南亚', parent: null, branchFrom: 'southasia', splitYear: -60000, color: '#2a9d8f' },
    { id: 'mainland_sea', name: '中南半岛', parent: 'sea', branchFrom: 'sea', splitYear: -10000 },
    { id: 'island_sea', name: '海岛东南亚', parent: 'sea', branchFrom: 'sea', splitYear: -10000 },

    { id: 'oceania', name: '大洋洲', parent: null, branchFrom: 'sea', splitYear: -55000, color: '#48a9a6' },
    { id: 'australia', name: '澳大利亚', parent: 'oceania', branchFrom: 'oceania', splitYear: -10000 },
    { id: 'pacific', name: '太平洋岛屿', parent: 'oceania', branchFrom: 'oceania', splitYear: -10000 },

    { id: 'eastasia', name: '东亚', parent: null, branchFrom: 'sea', splitYear: -50000, color: '#b8336a' },
    { id: 'china', name: '中国', parent: 'eastasia', branchFrom: 'eastasia', splitYear: -10000 },
    { id: 'korea', name: '朝鲜半岛', parent: 'eastasia', branchFrom: 'eastasia', splitYear: -10000 },
    { id: 'japan', name: '日本', parent: 'eastasia', branchFrom: 'eastasia', splitYear: -10000 },

    { id: 'americas', name: '美洲', parent: null, branchFrom: 'eastasia', splitYear: -16000, color: '#6a994e' },
    { id: 'north_america', name: '北美', parent: 'americas', branchFrom: 'americas', splitYear: -10000 },
    { id: 'mesoamerica', name: '中美洲', parent: 'americas', branchFrom: 'americas', splitYear: -10000 },
    { id: 'andes', name: '南美·安第斯', parent: 'americas', branchFrom: 'americas', splitYear: -10000 }
  ];

  // Fill inherited colors and build lookup maps
  HT.regionMap = {};
  HT.childrenMap = {};
  for (var i = 0; i < HT.regions.length; i++) {
    var r = HT.regions[i];
    HT.regionMap[r.id] = r;
    HT.childrenMap[r.id] = [];
  }
  for (var j = 0; j < HT.regions.length; j++) {
    var reg = HT.regions[j];
    if (reg.parent) {
      var p = HT.regionMap[reg.parent];
      if (p) {
        HT.childrenMap[reg.parent].push(reg);
        if (!reg.color) reg.color = p.color;
      }
    }
  }

  HT.eras = [
    { id: 'paleolithic', name: '旧石器', start: -300000, end: -10000, bg: 'rgba(148, 163, 184, 0.08)', band: '#94a3b8' },
    { id: 'neolithic', name: '新石器', start: -10000, end: -3500, bg: 'rgba(132, 204, 22, 0.08)', band: '#84cc16' },
    { id: 'ancient', name: '古代文明', start: -3500, end: -800, bg: 'rgba(245, 158, 11, 0.09)', band: '#f59e0b' },
    { id: 'classical', name: '古典时代', start: -800, end: 500, bg: 'rgba(239, 68, 68, 0.07)', band: '#ef4444' },
    { id: 'medieval', name: '中世纪', start: 500, end: 1450, bg: 'rgba(168, 85, 247, 0.07)', band: '#a855f7' },
    { id: 'early_modern', name: '近代早期', start: 1450, end: 1800, bg: 'rgba(14, 165, 233, 0.08)', band: '#0ea5e9' },
    { id: 'modern', name: '近现代', start: 1800, end: 2025, bg: 'rgba(16, 185, 129, 0.08)', band: '#10b981' }
  ];

  HT.categories = {
    politics: { name: '政治', color: '#e15759' },
    war: { name: '战争', color: '#7f3c8d' },
    religion: { name: '宗教思想', color: '#f2b701' },
    science: { name: '科技', color: '#3969ac' },
    culture: { name: '文化艺术', color: '#e68310' },
    economy: { name: '经济贸易', color: '#11a579' },
    exploration: { name: '迁徙探索', color: '#80ba5a' }
  };

  HT.milestones = {
    agriculture: { name: '农业起源', short: '农业' },
    city: { name: '城市出现', short: '城市' },
    writing: { name: '文字系统', short: '文字' },
    bronze: { name: '青铜冶炼', short: '青铜' },
    iron: { name: '铁器使用', short: '铁器' },
    state: { name: '早期国家', short: '国家' },
    empire: { name: '大一统帝国', short: '帝国' },
    printing: { name: '印刷术', short: '印刷' },
    industrialization: { name: '工业化', short: '工业' },
    modern_state: { name: '现代民族国家', short: '现代国家' }
  };
})();
