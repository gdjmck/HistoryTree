(function () {
  HT.addPeriods([
    // Mainland SEA
    { id: 'pse_funan_chenla', region: 'mainland_sea', name: '扶南与真腊早期王国', start: 50, end: 802, desc: '湄公河下游印度化航海贸易古国，开启东南亚印度教与佛教传统。' },
    { id: 'pse_dongson_period', region: 'mainland_sea', name: '东山铜鼓与文郎古国时期', start: -700, end: 50, desc: '红河三角洲青铜冶铸与稻作灌溉社会，构筑中南半岛早期社会秩序。' },
    { id: 'pse_angkor', region: 'mainland_sea', name: '吴哥（高棉）帝国', start: 802, end: 1431, major: true, desc: '修建吴哥窟与宏大水利灌溉城池，称雄中南半岛数百年。' },
    { id: 'pse_pagan_ayutthaya', region: 'mainland_sea', name: '蒲甘、大城与大越王朝', start: 1044, end: 1782, desc: '缅甸蒲甘、暹罗阿瑜陀耶与越南李陈黎朝塑造中南半岛宗教与政治版图。' },
    { id: 'pse_chakri_nguyen', region: 'mainland_sea', name: '曼谷王朝与阮朝前期', start: 1782, end: 1858, desc: '暹罗却克里王朝稳步推进早期改革并成为东南亚唯一未被殖民的国家。' },
    { id: 'pse_mainland_mod', region: 'mainland_sea', name: '殖民抗争与中南半岛现代国家', start: 1858, end: 2025, desc: '历经法属印度支那与英属缅甸时期，战后越南、泰国、缅甸、柬埔寨走向独立发展。' },

    // Island SEA
    { id: 'pse_srivijaya', region: 'island_sea', name: '三佛齐海上帝国', start: 650, end: 1275, major: true, desc: '控制马六甲与巽他海峡的苏门答腊佛教航海强权，连接印度与中国贸易。' },
    { id: 'pse_majapahit', region: 'island_sea', name: '满者伯夷帝国', start: 1293, end: 1527, major: true, desc: '以爪哇为中心掌控群岛香料航道的印度教-佛教大帝国。' },
    { id: 'pse_voc_spice', region: 'island_sea', name: '香料群岛殖民与荷属东印度', start: 1602, end: 1945, desc: '葡萄牙、荷兰与西班牙争夺摩鹿加丁香豆蔻，形成荷属东印度与西属菲律宾。' },
    { id: 'pse_malacca_sultanate', region: 'island_sea', name: '马六甲苏丹国时代', start: 1400, end: 1511, desc: '马来半岛国际自由贸易港鼎盛时期，推动伊斯兰教与马来语成为群岛通用文化。' },
    { id: 'pse_island_mod', region: 'island_sea', name: '印尼、马来与新加坡现代崛起', start: 1945, end: 2025, desc: '群岛各国独立后于1967年组建东盟，成为亚太重要制造与航运枢纽。' },
    { id: 'pse_taruma_kutai', region: 'island_sea', name: '古泰与塔鲁玛早期印度化王国', start: 350, end: 670, desc: '婆罗洲与西爪哇最早出现梵文碑铭的沿海王权，开启群岛印度教文化交融。' },

    // Australia
    { id: 'poc_dreamtime', region: 'australia', name: '原住民漫长采猎与火耕生态', start: -10000, end: 1788, desc: '数百个原住民语言群体与陆地共生，发展出精细的口传神话与控火生态管理。' },
    { id: 'poc_pama_nyungan', region: 'australia', name: '帕马-恩永甘语言与岩画扩散期', start: -3000, end: 1606, desc: '跨大陆歌谣线礼仪交换网、火棒耕作与背琢细石器工具成熟阶段。' },
    { id: 'poc_maritime_contact', region: 'australia', name: '北澳望加锡海参贸易与欧船测绘', start: 1606, end: 1788, desc: '荷兰船队与印尼望加锡渔民先后抵达澳洲海岸，打破大陆孤立状态。' },
    { id: 'poc_british_aus', region: 'australia', name: '英属殖民地与淘金热', start: 1788, end: 1901, desc: '从新南威尔士流放地演变为羊毛、小麦与黄金出口繁荣的自治殖民地。' },
    { id: 'poc_aus_fed', region: 'australia', name: '澳大利亚联邦', start: 1901, end: 2025, major: true, desc: '六个殖民地联合为民主联邦国家，战后逐步融入亚太经贸体系。' },
    { id: 'poc_aus_apac', region: 'australia', name: '多元文化与亚太经贸整合期', start: 1973, end: 2025, desc: '废除白澳政策后深化亚太资源与服务贸易合作，承认原住民传统土地权利。' },

    // Pacific Islands
    { id: 'poc_neolithic_png', region: 'pacific', name: '新几内亚早期高地园艺时代', start: -7000, end: -1500, desc: '巴布亚高地居民独立开展芋头、甘蔗排水耕作并演化出数百种本土语言。' },
    { id: 'poc_lapita_polynesia', region: 'pacific', name: '拉皮塔与波利尼西亚航海时代', start: -1500, end: 1300, desc: '南岛航海家凭借双体独木舟与星象导航完成太平洋诸岛定居。' },
    { id: 'poc_tui_tonga', region: 'pacific', name: '图伊汤加海上影响圈', start: 950, end: 1600, desc: '以汤加为核心的波利尼西亚航海酋邦贡赋与远洋交换网络。' },
    { id: 'poc_early_eu_pacific', region: 'pacific', name: '大帆船航线与太平洋早期欧岛接触', start: 1521, end: 1840, desc: '西班牙、荷兰、英法探险家测绘太平洋群岛，传播铁器作物并伴随疫情冲击。' },
    { id: 'poc_pacific_kingdoms', region: 'pacific', name: '夏威夷、汤加与毛利酋邦时期', start: 1300, end: 1840, desc: '太平洋各地发展出高度组织的酋邦、航海王权与独特雕刻仪式文化。' },
    { id: 'poc_pacific_mod', region: 'pacific', name: '殖民瓜分与太平洋岛国独立', start: 1840, end: 2025, desc: '新西兰自治、列强瓜分诸岛，二战后新西兰与众多太平洋岛国走向主权独立。' }
  ]);

  HT.addEvents([
    // SEA pre-split
    { id: 'ese_sunda_narmada', year: -45000, region: 'sea', title: '东南亚早期洞穴艺术与航海渡海', desc: '苏拉威西岛发现4万余年前洞穴手印与野猪壁画，证明早期智人已具备跨海航行能力。', importance: 2, category: 'culture', approx: true },
    { id: 'ese_niah_cave', year: -40000, region: 'sea', title: '婆罗洲尼亚洞穴智人与热带采集', desc: '加里曼丹北部尼亚洞穴留存近4万年前现代智人头骨与雨林薯蓣块茎加工痕迹。', importance: 3, category: 'exploration', approx: true },

    // Mainland SEA
    { id: 'ese_hoabinhian', year: -8000, region: 'mainland_sea', title: '和平文化磨刃石器与早期园艺', desc: '越南北部至马来半岛洞穴先民磨制砾石斧并驯化豆类与根茎植物，开启中南半岛定居。', importance: 2, category: 'science', approx: true },
    { id: 'ese_phung_nguyen', year: -4500, region: 'mainland_sea', title: '红河-湄公河谷新石器稻作聚落', desc: '来自华南与本土演化的水稻栽培沿着大河三角洲扩展，形成定居彩陶村落。', importance: 3, category: 'economy', approx: true },
    { id: 'ese_ban_chiang', year: -2500, region: 'mainland_sea', title: '班清文化稻作与早期青铜', desc: '泰国东北部班清遗址展现稻米栽培、彩陶与东南亚独立青铜冶炼工艺。', importance: 2, category: 'economy', milestone: 'agriculture', approx: true },
    { id: 'ese_sea_bronze_spread', year: -1500, region: 'mainland_sea', title: '中南半岛青铜铸造砂模网络成形', desc: '湄公河与红河流域熟练使用双合石范冶炼铜斧与礼器，铜锡矿产跨区流通。', importance: 3, category: 'science', approx: true },
    { id: 'ese_dong_son', year: -600, region: 'mainland_sea', title: '东山文化大型青铜鼓', desc: '红河流域发展出精致复杂的青铜铜鼓与稻作灌溉社会，影响广及华南与马来群岛。', importance: 2, category: 'culture', milestone: 'bronze', approx: true },
    { id: 'ese_champa_192', year: 192, region: 'mainland_sea', title: '占婆（林邑）建国与南海港口贸易', desc: '越南中部沿海兴起印度化占婆王国，以优质沉香与海上航运活跃于东亚南海。', importance: 3, category: 'politics' },
    { id: 'ese_funan_port', year: 200, region: 'mainland_sea', title: '扶南俄厄港与早期印度化国家', desc: '湄公河三角洲出土罗马金币与中国铜镜，见证中南半岛最早国家与跨洋贸易。', importance: 2, category: 'politics', milestone: 'state', approx: true },
    { id: 'ese_angkor_wat', year: 1113, region: 'mainland_sea', title: '吴哥窟修建与高棉水利帝国', desc: '苏耶跋摩二世兴建宏伟吴哥寺庙群，依托人工蓄水湖（巴莱）供养百万人口都城。', importance: 2, category: 'culture', milestone: 'city' },
    { id: 'ese_viet_ind_ly', year: 1010, region: 'mainland_sea', title: '越南李朝定都升龙与喃字萌芽', desc: '大越政权迁都河内确立独立王朝格局，吸收汉字创制本土喃字。', importance: 2, category: 'politics', milestone: 'writing' },
    { id: 'ese_bagan_temples', year: 1057, region: 'mainland_sea', title: '缅甸蒲甘王朝兴建万塔之城', desc: '阿奴律陀统一伊洛瓦底江流域并奉上座部佛教为国教，修建数千座砖佛塔。', importance: 3, category: 'religion' },
    { id: 'ese_ayutthaya', year: 1351, region: 'mainland_sea', title: '暹罗阿瑜陀耶王国建立', desc: '成为中南半岛核心佛教王国与东亚-印度洋重要转口贸易港。', importance: 2, category: 'politics' },
    { id: 'ese_toungoo_1551', year: 1551, region: 'mainland_sea', title: '缅甸东吁王朝勃印囊统一大陆霸业', desc: '运用葡萄牙雇佣火枪兵一度统一缅甸、兰纳并攻克阿瑜陀耶，震撼中南半岛。', importance: 2, category: 'war' },
    { id: 'ese_tay_son_1771', year: 1771, region: 'mainland_sea', title: '越南西山起义与阮朝统一奠基', desc: '西山三兄弟起兵推翻南北割据阮郑政权并击退清军与暹罗，为阮福映统一越南前奏。', importance: 3, category: 'war' },
    { id: 'ese_chulalongkorn', year: 1868, region: 'mainland_sea', title: '暹罗朱拉隆功大帝近代改革', desc: '废除奴隶制并兴办铁路邮电与现代行政，巧妙利用英法均势保全泰国独立。', importance: 3, category: 'politics' },
    { id: 'ese_dien_bien_phu', year: 1954, region: 'mainland_sea', title: '奠边府战役与法属印支解体', desc: '越盟击败法军，《日内瓦协议》结束法国在中南半岛殖民统治。', importance: 2, category: 'war', milestone: 'modern_state' },
    { id: 'ese_asean_main', year: 1975, region: 'mainland_sea', title: '越南战争结束与半岛战后重建', desc: '美军撤离后越南实现统一，随后东南亚多国先后加入东盟实现经济转型。', importance: 2, category: 'politics' },
    { id: 'ese_ramkhamhaeng_1283', year: 1283, region: 'mainland_sea', title: '素可泰蓝甘亨创制泰文字母', desc: '素可泰王朝借鉴高棉与孟文创制泰语书写系统，确立泰国文化与上座部佛教传统。', importance: 3, category: 'culture' },
    { id: 'ese_doi_moi_1986', year: 1986, region: 'mainland_sea', title: '越南“革新开放”与湄公河次区域增长', desc: '越南引入市场经济并吸引外资，中南半岛制造与跨国基础设施互联加速。', importance: 3, category: 'economy' },

    // Island SEA
    { id: 'ese_dapenkeng', year: -4000, region: 'island_sea', title: '台湾大坌坑文化与南岛语族启航', desc: '绳纹陶、树皮布拍与稻粟栽培在台湾成熟，成为南岛语先民远航菲律宾与南洋起点。', importance: 2, category: 'exploration', approx: true },
    { id: 'ese_luzon_neolithic', year: -3600, region: 'island_sea', title: '菲律宾吕宋早新石器航海定居', desc: '南岛航海者跨越巴士海峡抵达吕宋岛，建立红衣陶器定居点并饲养猪犬。', importance: 3, category: 'exploration', approx: true },
    { id: 'ese_austronesian_sea', year: -2000, region: 'island_sea', title: '南岛语族经菲律宾扩散入群岛', desc: '携带水稻、芋头、猪犬与支架独木舟的南岛语先民遍布印度尼西亚与马来群岛。', importance: 1, category: 'exploration', milestone: 'agriculture', approx: true },
    { id: 'ese_lingling_o', year: -1000, region: 'island_sea', title: '南海“三叉形玉耳饰”海上交换网', desc: '台湾丰坪玉料制成的精美玉耳饰（Lingling-o）跨海流通至菲律宾、婆罗洲与中南半岛。', importance: 3, category: 'economy', approx: true },
    { id: 'ese_maluku_spices_100', year: 100, region: 'island_sea', title: '摩鹿加丁香与爪哇商船接入印度洋航线', desc: '仅产于东印尼群岛的丁香和肉豆蔻经马来水手运往印度，并见于罗马帝国文献记载。', importance: 2, category: 'economy', approx: true },
    { id: 'ese_kutai_taruma', year: 400, region: 'island_sea', title: '古泰与塔鲁玛梵文碑铭早期王国', desc: '婆罗洲东加里曼丹与西爪哇出现最古老的梵文石柱，标志着群岛印度化国家萌芽。', importance: 2, category: 'culture', milestone: 'writing', approx: true },
    { id: 'ese_srivijaya_palembang', year: 683, region: 'island_sea', title: '三佛齐立碑与马六甲海权兴起', desc: '巨港古马来语碑铭标志早期群岛国家成形，掌控南海与印度洋咽喉航道。', importance: 2, category: 'politics', milestone: 'state' },
    { id: 'ese_borobudur', year: 800, region: 'island_sea', title: '爪哇婆罗浮屠大佛塔建成', desc: '夏连特拉王朝建造世界最大佛教建筑遗址，反映群岛与南亚深厚宗教交流。', importance: 2, category: 'religion', approx: true },
    { id: 'ese_majapahit_gajah', year: 1336, region: 'island_sea', title: '满者伯夷名相伽查·玛达统一群岛', desc: '宣誓统合努山塔拉群岛商业网络，奠定现代印尼疆域历史记忆。', importance: 3, category: 'politics' },
    { id: 'ese_malacca_islam', year: 1414, region: 'island_sea', title: '马六甲苏丹国改信伊斯兰教', desc: '成为东南亚最繁华的国际香料集散港，推动伊斯兰教与马来语在群岛广泛传播。', importance: 2, category: 'religion' },
    { id: 'ese_portugal_malacca', year: 1511, region: 'island_sea', title: '葡萄牙攻占马六甲', desc: '欧洲殖民势力首次在东南亚建立军事据点，开启四百余年欧美殖民竞争。', importance: 2, category: 'war' },
    { id: 'ese_manila_galleon', year: 1565, region: 'island_sea', title: '马尼拉大帆船贸易航线开通', desc: '西班牙打通美洲阿卡普尔科至马尼拉的跨太平洋航线，美洲白银大量流入东亚。', importance: 1, category: 'economy' },
    { id: 'ese_batavia_1619', year: 1619, region: 'island_sea', title: '荷兰东印度公司建立巴达维亚城', desc: '科恩在雅加达旧址筑城作为亚洲总部，逐步确立荷兰对香料群岛与爪哇的垄断。', importance: 3, category: 'economy' },
    { id: 'ese_java_war_1825', year: 1825, end: 1830, region: 'island_sea', title: '蒂博尼哥罗爪哇抗荷战争', desc: '印尼民族英雄蒂博尼哥罗号召圣战反抗荷兰殖民强迫种植制，奠定反殖记忆。', importance: 3, category: 'war' },
    { id: 'ese_philippine_1898', year: 1898, region: 'island_sea', title: '菲律宾革命与亚洲最早共和宪法尝试', desc: '黎刹启蒙与阿吉纳尔多反抗西班牙统治宣布独立，随后进入美属过渡时期。', importance: 3, category: 'politics' },
    { id: 'ese_indonesia_ind', year: 1945, region: 'island_sea', title: '印度尼西亚宣布独立', desc: '苏加诺宣读独立宣言，经过四年独立战争于1949年获荷兰承认。', importance: 2, category: 'politics', milestone: 'modern_state' },
    { id: 'ese_bandung_1955', year: 1955, region: 'island_sea', title: '万隆会议（亚非会议）召开', desc: '29个亚非独立国家在印尼提出和平共处十项原则，标志着第三世界不结盟力量觉醒。', importance: 2, category: 'politics' },
    { id: 'ese_singapore_1965', year: 1965, region: 'island_sea', title: '新加坡独立与马六甲金融航运腾飞', desc: '李光耀领导新加坡凭借自由港、法治与高新制造业在战后跻身亚洲四小龙。', importance: 3, category: 'economy', milestone: 'industrialization' },
    { id: 'ese_asean_1967', year: 1967, region: 'island_sea', title: '东南亚国家联盟（东盟）成立', desc: '印尼、马来、新加坡、泰国、菲律宾签署《曼谷宣言》，促进地区和平与经济腾飞。', importance: 2, category: 'economy' },

    // Oceania pre-split
    { id: 'eoc_sahul', year: -50000, region: 'oceania', title: '人类跨越华莱士线抵达澳大利亚（萨胡尔大陆）', desc: '智人借助竹筏或独木舟完成世界最早一批远距离跨海迁徙，进入澳大利亚与新几内亚。', importance: 1, category: 'exploration', approx: true },
    { id: 'eoc_lake_mungo', year: -42000, region: 'oceania', title: '蒙哥湖人类葬礼与赭石仪式', desc: '新南威尔士西部出土四万余年前撒涂红赭石的火葬与土葬遗骸，见证最古老精神仪式。', importance: 2, category: 'religion', approx: true },

    // Australia
    { id: 'eoc_mungo', year: -9000, region: 'australia', title: '原住民石器磨制与区域火耕生态成熟', desc: '全新世海平面上升使塔斯马尼亚与新几内亚分离，原住民发展出精密的控火狩猎与鳗鱼养殖渠。', importance: 2, category: 'economy', approx: true },
    { id: 'eoc_budj_bim', year: -4600, region: 'australia', title: '布吉毕姆火山岩鳗鱼养殖水系', desc: '维多利亚州原住民开凿玄武岩水渠系统驯养与收获淡水鳗鱼，展现古老生态工程。', importance: 2, category: 'science', milestone: 'agriculture', approx: true },
    { id: 'eoc_pama_nyungan', year: -3000, region: 'australia', title: '帕马-恩永甘语系扩散澳洲全境', desc: '单一语系伴随新型磨制石斧与社会婚姻交换网络覆盖澳大利亚十分之九领土。', importance: 2, category: 'culture', approx: true },
    { id: 'eoc_dingo_backed', year: -2000, region: 'australia', title: '澳洲野犬传入与背琢细石器普及', desc: '伴随海上来客引入澳洲野犬，原住民发展出更高效的小型投枪器与复合石矛头。', importance: 3, category: 'science', approx: true },
    { id: 'eoc_wandjina_art', year: -500, region: 'australia', title: '金伯利旺吉纳岩画与梦幻时代祭祀网', desc: '西澳北部氏族绘制雨神旺吉纳壁画，通过歌谣线（Songlines）跨越荒漠传递地理与法典。', importance: 2, category: 'religion', approx: true },
    { id: 'eoc_pituri_trade', year: 200, region: 'australia', title: '澳洲内陆赭石与皮图里跨区贸易网', desc: '昆士兰草药皮图里与南澳红赭石沿数千公里传统商道在部落聚会期间定期交换。', importance: 3, category: 'economy', approx: true },
    { id: 'eoc_torres_canoes', year: 800, region: 'australia', title: '托雷斯海峡岛民跨海独木舟贸易', desc: '利用双支腿独木舟在昆士兰约克角与新几内亚南岸间交易贝壳、羽毛与竹弓。', importance: 2, category: 'exploration', approx: true },
    { id: 'eoc_firestick_1200', year: 1200, region: 'australia', title: '全澳系统性“火棒耕作”与水草管理', desc: '原住民定期低温烧荒清理林下灌木、促进袋鼠牧草再生并抑制灾难性山火。', importance: 3, category: 'economy', approx: true },
    { id: 'eoc_janszoon_1606', year: 1606, region: 'australia', title: '荷兰船长扬松首次目击澳洲约克角', desc: '“小鸽号”帆船首次留下欧洲人确切登陆澳大利亚海岸并绘制海图的记录。', importance: 3, category: 'exploration' },
    { id: 'eoc_macassan', year: 1700, region: 'australia', title: '望加锡海参捕捞船队造访北澳', desc: '来自苏拉威西的马来渔民每年乘季风抵阿纳姆地与原住民交易铁器与海参。', importance: 3, category: 'economy', approx: true },
    { id: 'eoc_cook_botany', year: 1770, region: 'australia', title: '库克船长测绘澳洲东岸', desc: '英国皇家海军登陆植物学湾并宣称主权，打破澳大利亚与欧亚长期隔离状态。', importance: 2, category: 'exploration' },
    { id: 'eoc_first_fleet', year: 1788, region: 'australia', title: '第一舰队抵悉尼湾建立殖民地', desc: '英国在杰克逊港建立首个欧洲殖民定居点，对原住民社会与生态带来剧烈冲击。', importance: 2, category: 'politics' },
    { id: 'eoc_gold_rush_aus', year: 1851, region: 'australia', title: '澳大利亚维多利亚淘金热', desc: '金矿发现吸引欧洲与华人矿工大量涌入，墨尔本等地迅速城市化并推动自治。', importance: 2, category: 'economy', milestone: 'city' },
    { id: 'eoc_aus_1901', year: 1901, region: 'australia', title: '澳大利亚联邦成立', desc: '六州合并制定联邦宪法成为大英帝国自治领，随后推进工业化与矿产农业现代化。', importance: 2, category: 'politics', milestone: 'modern_state' },
    { id: 'eoc_snowy_hydro', year: 1949, region: 'australia', title: '雪山大型水利与战后移民工业化', desc: '大型水电工程吸纳大批战后欧洲移民，助力澳大利亚建立现代制造与基建体系。', importance: 3, category: 'science', milestone: 'industrialization' },
    { id: 'eoc_mabo_1992', year: 1992, region: 'australia', title: '马博案判决承认原住民土地权', desc: '澳大利亚高等法院推翻“无主地”殖民法律虚构，确立原住民传统土地所有权。', importance: 2, category: 'politics' },
    { id: 'eoc_white_aus_end_1973', year: 1973, region: 'australia', title: '正式废除“白澳政策”走向多元文化', desc: '澳政府全面取消种族移民限制，转向亚太资源贸易与多元文化社会建设。', importance: 3, category: 'politics' },

    // Pacific Islands
    { id: 'eoc_png_drainage_7000', year: -7000, region: 'pacific', title: '新几内亚高地早期园艺与磨石斧', desc: '瓦吉河谷先民在全新世初清理森林开辟高地芋头与甘蔗园艺，早于南岛人东来。', importance: 2, category: 'economy', approx: true },
    { id: 'eoc_kuk_swamp', year: -5000, region: 'pacific', title: '新几内亚库克沼泽早期芋头香蕉种植', desc: '巴布亚高地居民独立驯化芋头、甘蔗与香蕉，是世界上鲜为人知的独立农业起源地之一。', importance: 1, category: 'economy', milestone: 'agriculture', approx: true },
    { id: 'eoc_lapita', year: -1500, region: 'pacific', title: '拉皮塔文化向斐济、汤加与萨摩亚扩散', desc: '携带齿印陶器的南岛语航海者跨越数千公里开放大洋，奠定波利尼西亚文化源头。', importance: 2, category: 'exploration', approx: true },
    { id: 'eoc_tonga_samoa_900', year: -900, region: 'pacific', title: '汤加与萨摩亚定居并停止制陶转型', desc: '远大洋岛屿缺乏制陶黏土而转向木雕器皿与地炉烘焙，孕育祖波利尼西亚文化。', importance: 3, category: 'culture', approx: true },
    { id: 'eoc_proto_polynesian', year: -500, region: 'pacific', title: '祖波利尼西亚航海星图与双体舟成熟', desc: '在汤加-萨摩亚水域完善双体远洋帆舟与海浪涌向导航术，为向东大航行蓄势。', importance: 2, category: 'science', approx: true },
    { id: 'eoc_marquesas_300', year: 300, region: 'pacific', title: '波利尼西亚人东进马克萨斯与社会群岛', desc: '打破近千年停顿再次跨越数千公里逆风海域，建立中东太平洋航海中继站。', importance: 2, category: 'exploration', approx: true },
    { id: 'eoc_tui_tonga_950', year: 950, region: 'pacific', title: '图伊汤加海上贡赋帝国兴起', desc: '汤加王室以双体战舟连通萨摩亚、斐济与纽埃等邻近岛群，修建巨型珊瑚石门。', importance: 2, category: 'politics', approx: true },
    { id: 'eoc_easter_island', year: 1200, region: 'pacific', title: '波利尼西亚人抵达复活节岛与新西兰', desc: '航海家完成“波利尼西亚三角”最远端定居，雕刻摩艾石像并形成毛利文化。', importance: 2, category: 'exploration', approx: true },
    { id: 'eoc_nan_madol', year: 1200, region: 'pacific', title: '密克罗尼西亚南马都尔玄武岩水上城邦', desc: '波纳佩岛绍德雷尔王朝在珊瑚礁上用巨型柱状玄武岩建起近百座人工岛礼仪城市。', importance: 2, category: 'culture', milestone: 'city', approx: true },
    { id: 'eoc_magellan_guam', year: 1521, region: 'pacific', title: '麦哲伦船队横渡太平洋抵达关岛', desc: '欧洲船队首次跨越太平洋并接触查莫罗人，关岛随即成为马尼拉大帆船关键补给站。', importance: 2, category: 'exploration' },
    { id: 'eoc_tupaia_cook', year: 1769, region: 'pacific', title: '塔希提航海师图帕亚引航库克考察南太平洋', desc: '波利尼西亚传统无罗盘星象导航知识绘制出涵盖百余岛屿的太平洋海图。', importance: 3, category: 'exploration' },
    { id: 'eoc_kamehameha', year: 1810, region: 'pacific', title: '卡美哈梅哈一世统一夏威夷王国', desc: '建立统一的夏威夷君主制国家并与欧美开展外交贸易。', importance: 2, category: 'politics', milestone: 'state' },
    { id: 'eoc_waitangi', year: 1840, region: 'pacific', title: '《怀唐伊条约》签署', desc: '英国王室与毛利酋长签署条约，成为新西兰建国宪政基石与土地权益依据。', importance: 2, category: 'politics' },
    { id: 'eoc_nz_suffrage', year: 1893, region: 'pacific', title: '新西兰率先赋予女性全国选举权', desc: '成为世界上首个允许成年女性参加议会选举的自治领，引领现代平权浪潮。', importance: 2, category: 'politics' },
    { id: 'eoc_pacific_ind', year: 1962, region: 'pacific', title: '萨摩亚独立引领太平洋非殖民化', desc: '西萨摩亚成为首个独立的波利尼西亚现代国家，此后斐济、巴新等岛国相继独立。', importance: 2, category: 'politics', milestone: 'modern_state' },
    { id: 'eoc_png_1975', year: 1975, region: 'pacific', title: '巴布亚新几内亚独立与美拉尼西亚崛起', desc: '脱离澳大利亚托管独立，与斐济、瓦努阿图等共同维护太平洋无核区与海洋生态权益。', importance: 3, category: 'politics' },
    { id: 'ese_funan_oc_eo_art', year: 550, region: 'mainland_sea', title: '真腊印度教石窟与高棉早期砖塔', desc: '柬埔寨与老挝瓦普神庙展现东南亚吸收帕拉瓦与笈多雕塑艺术并融入本土神灵崇拜。', importance: 3, category: 'culture', approx: true },
    { id: 'ese_singapore_port_1819', year: 1819, region: 'island_sea', title: '莱佛士开埠新加坡自由港', desc: '英国在马来半岛南端建立自由转口港，迅速汇集华人、马来、印度与欧洲商帮。', importance: 3, category: 'economy' },
    { id: 'eoc_anzac_gallipoli', year: 1915, region: 'australia', title: '澳新军团参与一战加里波利战役', desc: '澳大利亚与新西兰官兵跨洋参战的共同记忆，深刻凝聚了两国的现代民族国家认同。', importance: 3, category: 'war' },
    { id: 'eoc_nz_welfare_1938', year: 1938, region: 'pacific', title: '新西兰《社会保障法》创立现代福利体系', desc: '率先建立涵盖养老、医疗与失业的普惠社会保障网，奠定战后大洋洲福利国家典范。', importance: 3, category: 'politics' }
  ]);
})();
