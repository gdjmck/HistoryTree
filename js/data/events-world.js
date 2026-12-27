(function () {
  HT.addPeriods([
    { id: 'pw_paleo', region: 'world', name: '旧石器采猎时代', start: -300000, end: -10000, major: true, desc: '智人演化、扩散至各大洲的漫长采猎阶段。' },
    { id: 'pw_neolithic_rev', region: 'world', name: '新石器农业扩散期', start: -10000, end: -3500, desc: '多中心农业独立起源，陶器、磨制石器与定居村落逐步取代单纯采猎。' },
    { id: 'pw_bronze_era', region: 'world', name: '早期青铜文明与城市期', start: -3500, end: -1200, desc: '大河流域出现文字、青铜冶金与城邦国家，跨区域长途交换成形。' },
    { id: 'pw_axial_silk', region: 'world', name: '轴心时代与欧亚古典连线', start: -800, end: 500, desc: '各大文明哲学宗教经典定型，陆海丝绸之路连接四大古典帝国。' },
    { id: 'pw_post_classical', region: 'world', name: '跨区域宗教与商贸交融期', start: 500, end: 1450, desc: '伊斯兰商业网络、丝路驿站、印度洋季风航运与东亚海商连接欧亚非。' },
    { id: 'pw_age_discovery', region: 'world', name: '大航海与全球一体化', start: 1492, end: 1800, major: true, desc: '新旧大陆物种、白银、贸易与帝国体系首次连成一体。' },
    { id: 'pw_industrial_imperial', region: 'world', name: '工业革命与全球现代转型', start: 1800, end: 1945, desc: '蒸汽、电力、铁路与民族国家浪潮伴随殖民扩张与两次世界大战席卷全球。' },
    { id: 'pw_coldwar', region: 'world', name: '冷战两极格局', start: 1947, end: 1991, major: true, desc: '美苏两大阵营在全球展开地缘政治、意识形态与太空竞赛。' },
    { id: 'pw_info', region: 'world', name: '信息与全球化时代', start: 1991, end: 2025, major: true, desc: '互联网、数字经济与多极世界秩序快速演进。' }
  ]);

  HT.addEvents([
    { id: 'ew_sapiens', year: -300000, region: 'world', title: '早期智人出现', desc: '非洲摩洛哥杰贝尔依罗遗址等化石显示，具有现代解剖特征的早期智人开始出现。', importance: 1, category: 'exploration', approx: true },
    { id: 'ew_language_art', year: -100000, region: 'world', title: '象征思维与语言成熟', desc: '复杂语言、装饰品与颜料使用逐渐普及，人类具备跨群体协作的文化基础。', importance: 2, category: 'culture', approx: true },
    { id: 'ew_out_africa', year: -70000, region: 'world', title: '智人走出非洲', desc: '一支智人经东北非跨越红海进入阿拉伯半岛并沿印度洋海岸扩散至欧亚与大洋洲。', importance: 1, category: 'exploration', approx: true },
    { id: 'ew_toba_ice', year: -20000, region: 'world', title: '末次盛冰期', desc: '全球海平面下降百余米，白令陆桥与巽他古陆裸露，为人类跨海与跨洲迁徙提供通道。', importance: 2, category: 'exploration', approx: true },
    { id: 'ew_holocene', year: -10000, region: 'world', title: '末次冰期结束（全新世开始）', desc: '地球气候转暖稳定，多地野生谷物与动物驯化兴起，开启新石器革命。', importance: 1, category: 'exploration', approx: true },
    { id: 'ew_pottery_agri', year: -6500, region: 'world', title: '磨制石器、制陶与定居村落全球兴起', desc: '西亚、东亚、美洲与新几内亚相继独立迈入农耕定居，人口首次进入加速增长轨道。', importance: 2, category: 'economy', approx: true },
    { id: 'ew_42k_event', year: -2200, region: 'world', title: '4.2千年气候干旱事件', desc: '全球性数百年干旱冲击两河、埃及与印度河早期城邦秩序，推动农牧边界重塑。', importance: 2, category: 'exploration', approx: true },
    { id: 'ew_bronze_collapse', year: -1200, region: 'world', title: '青铜时代晚期大崩溃', desc: '东地中海与近东迈锡尼、赫梯等宫殿体系相继瓦解，铁器时代随之全面开启。', importance: 2, category: 'war', approx: true },
    { id: 'ew_axial_age', year: -500, region: 'world', title: '人类思想“轴心时代”', desc: '古希腊哲学、中国百家争鸣、印度佛教及波斯犹太先知几乎同时奠定各文明精神基石。', importance: 2, category: 'religion', approx: true },
    { id: 'ew_eurasian_trade', year: 100, region: 'world', title: '罗马-安息-贵霜-汉朝欧亚商贸联动', desc: '陆上丝路与印度洋季风航线打通，丝绸、香料、玻璃与佛教僧侣频繁往返。', importance: 2, category: 'economy', approx: true },
    { id: 'ew_justinian_plague', year: 541, region: 'world', title: '查士丁尼瘟疫首次横扫地中海', desc: '史上首次有明确文献记载的腺鼠疫大流行，重创拜占庭与萨珊人口及军政实力。', importance: 2, category: 'science' },
    { id: 'ew_little_ice_age', year: 1300, region: 'world', title: '小冰期气候转冷开启', desc: '全球平均气温持续走低并伴随极端气候，加剧十四世纪亚欧多地饥荒与社会动荡。', importance: 3, category: 'exploration', approx: true },
    { id: 'ew_black_death', year: 1347, end: 1353, region: 'world', title: '黑死病席卷欧亚非', desc: '鼠疫沿草原商路与海运港口迅速蔓延，导致欧洲与中东约三分之一以上人口丧生。', importance: 1, category: 'science' },
    { id: 'ew_columbian', year: 1492, region: 'world', title: '哥伦布大交换开启', desc: '欧洲与美洲恢复长期联系，玉米、马铃薯、白银、骏马与传染病在全球剧烈重塑生态与人口。', importance: 1, category: 'economy' },
    { id: 'ew_global_silver', year: 1571, region: 'world', title: '全球白银贸易循环成形', desc: '随着马尼拉大帆船与大西洋航线对接，美洲和日本白银首次构建起全球货币流动网。', importance: 2, category: 'economy' },
    { id: 'ew_sci_republic', year: 1660, region: 'world', title: '皇家学会成立与近代科学共同体', desc: '实验实证、同行刊物与科学学会制度确立，推动近代物理、天文与化学加速累积。', importance: 3, category: 'science' },
    { id: 'ew_ww1', year: 1914, end: 1918, region: 'world', title: '第一次世界大战', desc: '工业化列强卷入全球性总体战，导致四大帝国解体、千万人丧生并改写世界版图。', importance: 1, category: 'war' },
    { id: 'ew_pandemic1918', year: 1918, end: 1920, region: 'world', title: '1918年大流感', desc: '战后全球交通加速病毒传播，造成数千万人死亡，促使现代公共卫生体系建立。', importance: 2, category: 'science' },
    { id: 'ew_depression', year: 1929, end: 1933, region: 'world', title: '大萧条', desc: '华尔街股灾引爆全球性经济危机，推动国家干预经济兴起及多国政治极化。', importance: 2, category: 'economy' },
    { id: 'ew_ww2', year: 1939, end: 1945, region: 'world', title: '第二次世界大战', desc: '人类历史上规模最大的战争，反法西斯同盟获胜后确立联合国与战后国际秩序。', importance: 1, category: 'war' },
    { id: 'ew_un', year: 1945, region: 'world', title: '联合国成立', desc: '《联合国宪章》正式生效，成为维护国际和平、推动非殖民化与全球合作的核心机构。', importance: 1, category: 'politics' },
    { id: 'ew_sputnik', year: 1957, region: 'world', title: '第一颗人造卫星发射', desc: '苏联发射“斯普特尼克1号”，标志着人类正式迈入太空时代。', importance: 2, category: 'science' },
    { id: 'ew_apollo11', year: 1969, region: 'world', title: '阿波罗11号登月', desc: '人类首次踏上月球表面，成为二十世纪航天工程与科学探索的巅峰象征。', importance: 1, category: 'science' },
    { id: 'ew_internet', year: 1989, region: 'world', title: '万维网诞生', desc: '蒂姆·伯纳斯-李提出万维网构想，随后互联网迅速重塑全球信息传播、商业与社会生活。', importance: 1, category: 'science' },
    { id: 'ew_genome', year: 2003, region: 'world', title: '人类基因组计划完成', desc: '多国科学家协作完成人类全基因组测序，推动精准医学与生命科学革命。', importance: 2, category: 'science' },
    { id: 'ew_covid', year: 2020, end: 2023, region: 'world', title: '新冠疫情全球大流行', desc: '新型冠状病毒席卷全球，深刻冲击公共卫生、供应链、远程办公与国际格局。', importance: 1, category: 'science' }
  ]);
})();
