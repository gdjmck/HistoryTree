(function () {
  HT.addPeriods([
    // Steppe & Central Asia
    { id: 'pst_scythian_xiongnu', region: 'steppe', name: '斯基泰与匈奴草原帝国', start: -700, end: 155, major: true, desc: '游牧骑射军事体系统一欧亚大草原，牵动东西方农耕帝国防务。' },
    { id: 'pst_kushan_ephthalite', region: 'steppe', name: '月氏、贵霜与嚈哒草原时代', start: -130, end: 560, desc: '游牧帝国南下阿姆河谷地，连接丝绸之路中西段与南亚次大陆。' },
    { id: 'pst_gokturk', region: 'steppe', name: '突厥汗国与回鹘汗国', start: 552, end: 840, desc: '游牧帝国控制丝绸之路北道，创制古突厥如尼文并推动粟特商业网络。' },
    { id: 'pst_samanid_khwarazm', region: 'steppe', name: '中亚萨曼与伊斯兰绿洲时代', start: 819, end: 1220, desc: '布哈拉与撒马尔罕成为波斯语复兴与花剌子模科学数学重镇。' },
    { id: 'pst_mongol', region: 'steppe', name: '蒙古帝国与四大汗国', start: 1206, end: 1368, major: true, desc: '成吉思汗与子孙建立人类史上面积最大的连续陆地帝国，打通欧亚交通。' },
    { id: 'pst_timurid', region: 'steppe', name: '帖木儿帝国', start: 1370, end: 1507, desc: '中亚突厥-蒙古帝国，撒马尔罕建筑与波斯艺术进入辉煌文艺复兴。' },
    { id: 'pst_kazakh_bukhara', region: 'steppe', name: '哈萨克汗国与乌兹别克三汗国', start: 1465, end: 1865, desc: '哈萨克草原汗国与布哈拉、希瓦、浩罕绿洲汗国在准噶尔与沙俄夹缝中演进。' },
    { id: 'pst_central_asia_mod', region: 'steppe', name: '俄属突厥斯坦与中亚五国', start: 1865, end: 2025, desc: '19世纪并入沙俄与苏联体系，1991年后成为独立的中亚五国。' },

    // North India
    { id: 'psa_indus', region: 'north_india', name: '印度河（哈拉帕）文明', start: -2600, end: -1900, major: true, desc: '摩亨佐-达罗与哈拉帕规划城市、砖砌排水系统与未破译印章文字。' },
    { id: 'psa_maratha_confed', region: 'north_india', name: '马拉塔同盟与锡克帝国时期', start: 1707, end: 1849, desc: '莫卧儿衰落后马拉塔与旁遮普锡克帝国主导次大陆大部分疆土。' },
    { id: 'psa_vedic', region: 'north_india', name: '吠陀时代与列国时期', start: -1500, end: -321, desc: '雅利安文化与恒河流域城市化并行，奥义书、佛教与耆那教相继诞生。' },
    { id: 'psa_maurya', region: 'north_india', name: '孔雀帝国', start: -321, end: -185, major: true, desc: '旃陀罗笈多与阿育王首次基本统一南亚次大陆并向亚洲推广佛教。' },
    { id: 'psa_gupta', region: 'north_india', name: '笈多帝国', start: 320, end: 550, major: true, desc: '印度古典黄金时代，十进制与零的概念、梵文文学与石窟艺术臻于鼎盛。' },
    { id: 'psa_harsha_rajput', region: 'north_india', name: '戒日王朝与拉其普特诸邦时期', start: 606, end: 1206, desc: '戒日王短暂统一北印后进入波罗、普拉蒂哈拉与拉其普特多雄并立的封建时代。' },
    { id: 'psa_kushan', region: 'north_india', name: '贵霜帝国', start: 30, end: 375, desc: '连接中亚与北印度的丝路帝国，孕育犍陀罗佛教艺术并传入大乘佛教至东亚。' },
    { id: 'psa_delhi_sultanate', region: 'north_india', name: '德里苏丹国', start: 1206, end: 1526, desc: '突厥-阿富汗穆斯林王朝统治北印度，塑造印伊文化融合。' },
    { id: 'psa_mughal', region: 'north_india', name: '莫卧儿帝国', start: 1526, end: 1857, major: true, desc: '阿克巴至奥朗则布时期的南亚大帝国，泰姬陵与早期近代纺织出口繁荣。' },
    { id: 'psa_british_raj', region: 'north_india', name: '英属印度与独立印度/巴基斯坦', start: 1858, end: 2025, major: true, desc: '英国直辖殖民统治至1947年印巴分治，随后印巴孟发展为现代南亚国家。' },

    // South India & Sri Lanka
    { id: 'psa_sangam', region: 'south_india', name: '桑伽姆泰米尔三国时期', start: -300, end: 300, desc: '哲罗、朱罗、潘地亚三国繁荣，泰米尔古典诗歌与罗马海上贸易兴盛。' },
    { id: 'psa_satavahana', region: 'south_india', name: '百乘王朝（案达罗）时期', start: -200, end: 220, desc: '德干高原首个横跨印度东西海岸的大国，赞助阿玛拉瓦蒂与阿旃陀佛教石窟。' },
    { id: 'psa_pallava_chola', region: 'south_india', name: '帕拉瓦与朱罗（注辇）帝国', start: 550, end: 1279, major: true, desc: '南印度海上与神庙建筑强权，朱罗舰队曾远征苏门答腊三佛齐。' },
    { id: 'psa_vijayanagara', region: 'south_india', name: '毗奢耶那伽罗帝国', start: 1336, end: 1646, desc: '南印度最后的印度教大帝国，首府亨比以宏伟石雕神庙和国际商贸著称。' },
    { id: 'psa_maratha_mysore', region: 'south_india', name: '马拉塔与迈索尔邦国时期', start: 1674, end: 1799, desc: '德干高原马拉塔同盟与迈索尔提普苏丹抵抗英国东印度公司扩张。' },
    { id: 'psa_sri_lanka_mod', region: 'south_india', name: '殖民时期与南印/斯里兰卡现代史', start: 1796, end: 2025, desc: '历经英属锡兰与马德拉斯省治理，战后形成独立斯里兰卡与印度南方工业科技重镇。' }
  ]);

  HT.addEvents([
    // Steppe & Central Asia
    { id: 'est_malta_siberia', year: -38000, region: 'steppe', title: '中亚与西伯利亚旧石器晚期石叶技术', desc: '阿尔泰山与中亚草原旧石器晚期人类制造棱柱石核细石叶并向北亚扩散。', importance: 3, category: 'science', approx: true },
    { id: 'est_buret_ivory', year: -24000, region: 'steppe', title: '马尔他-布列季象牙微雕文化', desc: '贝加尔湖西侧定居狩猎营地留存猛犸象牙雕像与骨缝衣物遗存。', importance: 3, category: 'culture', approx: true },
    { id: 'est_jeitun', year: -6000, region: 'steppe', title: '土库曼哲通中亚最早绿洲农业', desc: '科佩特山脉北麓出现中亚最早的小麦种植、泥砖村落与早期驯化山羊。', importance: 2, category: 'economy', approx: true },
    { id: 'est_kelteminar', year: -4500, region: 'steppe', title: '凯尔特米纳尔细石器渔猎定居文化', desc: '咸海与阿姆河三角洲绿洲人群制作尖底陶器并逐步融入草原早期畜牧。', importance: 3, category: 'culture', approx: true },
    { id: 'est_botai_horse', year: -3500, region: 'steppe', title: '波泰文化驯化马匹', desc: '哈萨克斯坦北部草原最早系统驯养与挤马奶的遗存，为人类长距离骑行奠基。', importance: 2, category: 'science', milestone: 'agriculture', approx: true },
    { id: 'est_sintashta', year: -2000, region: 'steppe', title: '辛塔什塔辐条轮战车与青铜', desc: '南乌拉尔草原发明轻便双轮辐条战车与冶炼锡青铜，推动印欧语系人群扩散。', importance: 2, category: 'science', milestone: 'bronze', approx: true },
    { id: 'est_scythian_iron', year: -800, region: 'steppe', title: '斯基泰骑兵与草原铁器时代', desc: '游牧民族结合复合弓、骑射战术与铁制兵器，形成欧亚草原军事生态。', importance: 2, category: 'war', milestone: 'iron', approx: true },
    { id: 'est_xiongnu', year: -209, region: 'steppe', title: '冒顿单于建立匈奴草原帝国', desc: '统一蒙古高原诸部并创立鸣镝军制，迫使秦汉修筑长城并开启和亲与战争。', importance: 2, category: 'politics', milestone: 'state' },
    { id: 'est_sogdian', year: 400, region: 'steppe', title: '粟特商人主导丝绸之路贸易', desc: '来自撒马尔罕的粟特商队把持河西走廊至中亚商贸，在欧亚传播宗教与技术。', importance: 2, category: 'economy', approx: true },
    { id: 'est_gokturk_state', year: 552, region: 'steppe', title: '突厥汗国建立与古突厥文', desc: '土门可汗灭柔然建汗国，后期鄂尔浑碑铭留下最早的系统突厥语文字记录。', importance: 2, category: 'politics', milestone: 'writing' },
    { id: 'est_talas', year: 751, region: 'steppe', title: '怛罗斯战役', desc: '唐朝安西军与阿拔斯阿拉伯军在中亚交锋，战俘中的造纸工匠推动造纸术西传。', importance: 2, category: 'war' },
    { id: 'est_ibn_sina', year: 1025, region: 'steppe', title: '伊本·西那完成《医典》', desc: '中亚布哈拉学者编写集希腊与伊斯兰医学大成的百科全书，在欧洲被奉为教材数百年。', importance: 2, category: 'science' },
    { id: 'est_genghis', year: 1206, region: 'steppe', title: '成吉思汗统一蒙古草原', desc: '铁木真被推举为大汗并实行千户制，随后发动横跨欧亚大陆的蒙古征服。', importance: 1, category: 'war', milestone: 'empire' },
    { id: 'est_pax_mongolica', year: 1270, region: 'steppe', title: '蒙古驿站（站赤）与欧亚和平贸易', desc: '全境统一的驿传牌符制度保障马可·波罗与列班·扫马等旅人安全横穿欧亚大陆。', importance: 3, category: 'economy', approx: true },
    { id: 'est_ulugh_beg', year: 1428, region: 'steppe', title: '乌鲁伯格撒马尔罕天文台', desc: '帖木儿帝国学者测出极其精确的恒星年长度，编制《古尔汗星表》。', importance: 3, category: 'science' },
    { id: 'est_kazakh_bukhara_1500', year: 1500, region: 'steppe', title: '哈萨克汗国与乌兹别克布哈拉汗国鼎立', desc: '昔班尼率乌兹别克人南下河中取代帖木儿，哈萨克草原汗国统合游牧三玉兹。', importance: 2, category: 'politics' },
    { id: 'est_dzungar_1680', year: 1680, region: 'steppe', title: '准噶尔汗国崛起与欧亚腹地角逐', desc: '噶尔丹整合卫拉特蒙古建立最后强大草原汗国，牵动清朝与沙俄中亚地缘格局。', importance: 3, category: 'war' },
    { id: 'est_transcaspian_1888', year: 1888, region: 'steppe', title: '外里海铁路修通至撒马尔罕', desc: '沙俄修建中亚铁路将棉花种植与帝国军事行政深度接入绿洲城市群。', importance: 3, category: 'economy' },
    { id: 'est_baikonur', year: 1957, region: 'steppe', title: '拜科努尔航天发射场启用', desc: '位于哈萨克草原的发射场先后送出首颗卫星与首位宇航员，改变人类太空史。', importance: 3, category: 'science' },
    { id: 'est_kz_uz_1991', year: 1991, region: 'steppe', title: '中亚五国独立', desc: '苏联解体后哈萨克斯坦、乌兹别克斯坦等中亚共和国相继宣告独立。', importance: 2, category: 'politics', milestone: 'modern_state' },

    // South Asia pre-split
    { id: 'esa_jwala_microlith', year: -35000, region: 'southasia', title: '南亚细石器技术与热带森林适应', desc: '印度次大陆出现密集细石叶工具革新，支撑智人人口在季风森林与草原快速增长。', importance: 3, category: 'science', approx: true },
    { id: 'esa_bhimbetka', year: -30000, region: 'southasia', title: '比姆贝特卡岩厦早期壁画', desc: '印度中央邦砂岩岩洞留存旧石器晚期至中石器动物狩猎与舞者岩画序列。', importance: 2, category: 'culture', approx: true },
    { id: 'esa_mehrgarh', year: -7000, region: 'southasia', title: '梅赫尔格尔早期农牧定居', desc: '俾路支山麓出现南亚最早的小麦、大麦种植与瘤牛驯养村落。', importance: 2, category: 'economy', approx: true },

    // North India
    { id: 'esa_lahuradewa', year: -6500, region: 'north_india', title: '恒河中游拉胡拉德瓦早期稻作萌芽', desc: '北方邦遗址出土早期驯化稻谷与陶器，揭示恒河流域本土农业古老源头。', importance: 3, category: 'economy', approx: true },
    { id: 'esa_indus_agri', year: -5500, region: 'north_india', title: '印度河流域农耕聚落扩展', desc: '灌溉农业与棉花早期种植在印度河冲积平原稳步推进。', importance: 2, category: 'economy', milestone: 'agriculture', approx: true },
    { id: 'esa_harappa_city', year: -2600, region: 'north_india', title: '摩亨佐-达罗与哈拉帕城市兴起', desc: '具备棋盘式街道、标准烧砖、公共浴池与下水道的青铜城市文明成形。', importance: 1, category: 'culture', milestone: 'city', approx: true },
    { id: 'esa_indus_bronze', year: -2500, region: 'north_india', title: '印度河青铜失蜡法与印章符号', desc: '《舞女》青铜塑像与数千枚冻石印章展现高超冶金与早期刻符系统。', importance: 2, category: 'science', milestone: 'bronze', approx: true },
    { id: 'esa_sanskrit_brahmi', year: -500, region: 'north_india', title: '梵文典籍编纂与早期文字普及', desc: '波你尼完成《八章书》梵语语法巨著，随后婆罗米文字成为南亚及东南亚母文字。', importance: 2, category: 'culture', milestone: 'writing', approx: true },
    { id: 'esa_buddha', year: -480, region: 'north_india', title: '释迦牟尼创立佛教', desc: '乔达摩·悉达多在鹿野苑初转法轮，提出四圣谛与八正道，深刻影响全亚洲文明。', importance: 1, category: 'religion', approx: true },
    { id: 'esa_sushruta_charaka', year: -300, region: 'north_india', title: '阿育吠陀医学《妙闻集》与外科手术', desc: '北印度古典医学系统总结草药药理与精细外科技艺，包括著名鼻整形重建术。', importance: 3, category: 'science', approx: true },
    { id: 'esa_kalidasa_380', year: 380, region: 'north_india', title: '迦梨陀娑梵语戏剧与阿旃陀石窟', desc: '《沙恭达罗》代表梵语古典诗歌剧作顶峰，阿旃陀洞窟壁画惊艳亚洲佛教艺术史。', importance: 3, category: 'culture', approx: true },
    { id: 'esa_nanak_sikh', year: 1499, region: 'north_india', title: '拿那克上师创立锡克教', desc: '融合印度教与伊斯兰教一神虔诚精神，在旁遮普建立反对种姓歧视的新信仰社群。', importance: 3, category: 'religion' },
    { id: 'esa_ram_mohan_roy', year: 1828, region: 'north_india', title: '拉姆·莫汉·罗伊发起孟加拉文艺复兴', desc: '倡导废除寡妇殉葬（萨蒂）、兴办现代报刊与英语科学教育，开启印度社会启蒙。', importance: 3, category: 'culture' },
    { id: 'esa_ashoka', year: -268, region: 'north_india', title: '阿育王即位与孔雀帝国鼎盛', desc: '羯陵伽之战后改宗佛教，立石柱法敕推行仁政并派使团向斯里兰卡与希腊化世界弘法。', importance: 1, category: 'politics', milestone: 'empire' },
    { id: 'esa_nalanda', year: 427, region: 'north_india', title: '那烂陀寺国际佛教学院创立', desc: '笈多时期建成亚洲著名佛教与逻辑学术中心，玄奘、义净曾万里求法于此。', importance: 3, category: 'religion', approx: true },
    { id: 'esa_zero_aryabhata', year: 499, region: 'north_india', title: '阿耶波多与印度十进制位值法', desc: '《阿耶波多历算书》与笈多数学家完善十进制记数与零的运算，经阿拉伯传遍世界。', importance: 2, category: 'science' },
    { id: 'esa_harsha_606', year: 606, region: 'north_india', title: '戒日王统一北印度与法会盛况', desc: '曲女城成为北印度政治文化都城，玄奘亲历戒日王主持的盛大佛学辩经大会。', importance: 2, category: 'politics' },
    { id: 'esa_khajuraho_950', year: 950, region: 'north_india', title: '克久拉霍神庙与北印三强争霸', desc: '普拉蒂哈拉、波罗与昌德拉王朝兴建精细石雕印度教与耆那教神庙群。', importance: 3, category: 'culture', approx: true },
    { id: 'esa_delhi_1206', year: 1206, region: 'north_india', title: '德里苏丹国建立与顾特卜塔', desc: '库图卜·艾巴克定都德里，开启波斯-突厥文化与印度本土长达三百年的交融。', importance: 2, category: 'politics' },
    { id: 'esa_bhakti_1400', year: 1400, region: 'north_india', title: '巴克提虔诚派与卡比尔诗歌改革', desc: '超越种姓界限、倡导方言布道与心灵虔诚的平民宗教思潮在北印度蓬勃兴起。', importance: 3, category: 'religion', approx: true },
    { id: 'esa_panipat_1526', year: 1526, region: 'north_india', title: '第一次帕尼帕特战役与莫卧儿建国', desc: '巴布尔运用火炮与野战壕垒击败德里苏丹，建立莫卧儿帝国。', importance: 2, category: 'war' },
    { id: 'esa_akbar', year: 1556, region: 'north_india', title: '阿克巴大帝统治莫卧儿帝国', desc: '实行曼萨卜达尔官僚制与宗教宽容政策，使莫卧儿经济占全球重要比重。', importance: 2, category: 'politics' },
    { id: 'esa_taj_mahal', year: 1648, region: 'north_india', title: '泰姬陵主体竣工', desc: '沙贾汗在阿格拉建造白色大理石陵墓，融合波斯、伊斯兰与印度建筑美学。', importance: 2, category: 'culture' },
    { id: 'esa_plassey', year: 1757, region: 'north_india', title: '普拉西战役与英属东印度公司崛起', desc: '克莱武击败孟加拉纳瓦卜，英国逐步将印度纳入殖民帝国体系。', importance: 2, category: 'war' },
    { id: 'esa_sepoy_1857', year: 1857, region: 'north_india', title: '印度民族大起义', desc: '北印度爆发反抗东印度公司起义，导致英国王室直接接管印度殖民统治。', importance: 3, category: 'war' },
    { id: 'esa_india_ind', year: 1947, region: 'north_india', title: '印度与巴基斯坦独立分治', desc: '甘地与国大党非暴力不合作运动后英国结束殖民统治，次大陆分治为印巴两国。', importance: 1, category: 'politics', milestone: 'modern_state' },
    { id: 'esa_green_rev_in', year: 1966, region: 'north_india', title: '印度绿色革命实现粮食自给', desc: '旁遮普等地推广高产矮秆小麦与灌溉化肥技术，显著缓解南亚长期饥荒风险。', importance: 3, category: 'science' },

    // South India & Sri Lanka
    { id: 'esa_ashmound_4500', year: -4500, region: 'south_india', title: '德干高原灰丘牧牛与早期小米农耕', desc: '南印度卡纳塔克地区出现大型牛粪灰丘祭祀遗址与本土绿豆、黍类驯化。', importance: 2, category: 'economy', approx: true },
    { id: 'esa_si_neolithic_3800', year: -3800, region: 'south_india', title: '南印新石器磨制石斧定居村落', desc: '高韦里河与克里希纳河流域出现固定农牧定居与早熟磨石谷物加工。', importance: 3, category: 'culture', approx: true },
    { id: 'esa_deccan_chalco', year: -1800, region: 'south_india', title: '德干铜石并用（乔尔韦-马勒瓦）聚落', desc: '马哈拉施特拉与卡纳塔克出现泥墙防御聚落、红黑彩陶与红铜器物交换。', importance: 2, category: 'culture', approx: true },
    { id: 'esa_si_agri_iron', year: -1000, region: 'south_india', title: '南印度巨石铁器与稻作灌溉', desc: '德干高原与泰米尔地区兴起筑塘蓄水灌溉与铁器墓葬文化。', importance: 2, category: 'science', milestone: 'iron', approx: true },
    { id: 'esa_anuradhapura', year: -250, region: 'south_india', title: '佛教传入斯里兰卡阿努拉德普勒', desc: '阿育王之子摩哂陀渡海传法，上座部佛教成为锡兰延续两千余年的核心信仰。', importance: 2, category: 'religion', milestone: 'state', approx: true },
    { id: 'esa_sangam_lit', year: 100, region: 'south_india', title: '泰米尔桑伽姆文学与印度洋香料贸易', desc: '罗马商船乘季风抵穆济里斯港采购胡椒与宝石，泰米尔古典诗集编纂成书。', importance: 2, category: 'economy', milestone: 'writing', approx: true },
    { id: 'esa_brihadeeswarar', year: 1010, region: 'south_india', title: '坦贾武尔布里哈迪希瓦拉神庙建成', desc: '罗阇罗阇一世修建南印达罗毗荼建筑高峰，花岗岩巨石塔顶重达八十吨。', importance: 3, category: 'culture' },
    { id: 'esa_rajendra_chola', year: 1025, region: 'south_india', title: '朱罗海军远征三佛齐', desc: '拉金德拉一世遣远洋舰队跨越孟加拉湾打击马六甲商业霸权，展现南印海权巅峰。', importance: 2, category: 'war', milestone: 'empire' },
    { id: 'esa_vijayanagara_city', year: 1400, region: 'south_india', title: '毗奢耶那伽罗都城亨比繁盛', desc: '成为15世纪世界最大城市之一，钻石、香料与马匹贸易汇聚南印度高原。', importance: 2, category: 'economy', milestone: 'city', approx: true },
    { id: 'esa_vasco_calicut', year: 1498, region: 'south_india', title: '达·伽马登陆印度卡利卡特', desc: '葡萄牙船队抵达马拉巴尔海岸，直接冲击印度洋传统阿拉伯-印度香料贸易网。', importance: 2, category: 'exploration' },
    { id: 'esa_goa_1510', year: 1510, region: 'south_india', title: '葡萄牙夺取果阿并建立亚洲总督府', desc: '阿尔布克尔克建果阿殖民据点控制印度洋通行证贸易，天主教印刷机随后传入南印。', importance: 3, category: 'politics', milestone: 'printing' },
    { id: 'esa_mysore_rockets', year: 1782, region: 'south_india', title: '迈索尔铁壳军用火箭抗击英军', desc: '海德尔·阿里与提普苏丹在盎格鲁-迈索尔战争中实战使用铁管火箭，启发欧洲火箭研制。', importance: 3, category: 'war' },
    { id: 'esa_ceylon_ind', year: 1948, region: 'south_india', title: '斯里兰卡（锡兰）脱离英国独立', desc: '通过和平宪政谈判获得自治与独立，随后南印度班加罗尔等地崛起为全球软件中心。', importance: 2, category: 'politics', milestone: 'modern_state' },
    { id: 'esa_shankara_800', year: 800, region: 'south_india', title: '商羯罗创立不二论印度教复兴哲学', desc: '喀拉拉出身的哲人游历全印辩经，重新整合奥义书哲学并推动印度教复兴。', importance: 3, category: 'religion', approx: true },
    { id: 'esa_kerala_math_1400', year: 1400, region: 'south_india', title: '喀拉拉天文数学学派发现无穷级数', desc: '玛达瓦在牛顿莱布尼茨前两百余年提出三角函数与圆周率无穷级数展开。', importance: 2, category: 'science', approx: true },
    { id: 'esa_states_reorg_1956', year: 1956, region: 'south_india', title: '印度按语言重组南方各邦', desc: '确立泰米尔纳德、喀拉拉等邦边界，促进地方普及教育与基层公共医疗水平领先全印。', importance: 3, category: 'politics' },
    { id: 'esa_bengaluru_it', year: 1991, region: 'south_india', title: '印度经济自由化与南印科技园区起飞', desc: '1991年市场化改革后班加罗尔、金奈与海得拉巴成为世界重要信息技术外包中心。', importance: 3, category: 'economy' }
  ]);
})();
