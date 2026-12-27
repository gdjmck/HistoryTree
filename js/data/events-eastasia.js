(function () {
  HT.addPeriods([
    // Korea
    { id: 'pea_gojoseon', region: 'korea', name: '古朝鲜与原三国时期', start: -1000, end: -57, desc: '辽东至朝鲜半岛西北部青铜支石墓与早期部族联盟形成时期。' },
    { id: 'pea_three_kingdoms_kr', region: 'korea', name: '朝鲜三国与统一新罗', start: -57, end: 935, desc: '高句丽、百济、新罗并立吸收汉字与佛教，新罗统一大同江以南。' },
    { id: 'pea_goryeo', region: 'korea', name: '高丽王朝', start: 918, end: 1392, desc: '实行科举、雕刻《高丽大藏经》并率先应用金属活字印刷。' },
    { id: 'pea_joseon', region: 'korea', name: '朝鲜王朝', start: 1392, end: 1910, major: true, desc: '以朱子学立国并创制谚文，1592年击退丰臣秀吉侵略，近代沦为日本殖民地。' },
    { id: 'pea_jp_colonial_kr', region: 'korea', name: '日本殖民统治朝鲜半岛时期', start: 1910, end: 1945, desc: '半岛经历三十五年殖民统治与1919年三一独立运动抗争，二战后光复。' },
    { id: 'pea_korea_mod', region: 'korea', name: '南北分治与韩国/朝鲜现代发展', start: 1948, end: 2025, desc: '朝鲜战争后半岛南北分立，韩国自1960年代起缔造“汉江奇迹”。' },

    // Japan
    { id: 'pea_jomon_yayoi', region: 'japan', name: '绳文与弥生时代', start: -10000, end: 250, desc: '由定居采猎陶器社会过渡至水稻农耕、青铜与铁器传入的弥生时代。' },
    { id: 'pea_meiji_taisho', region: 'japan', name: '明治维新至二战前帝国期', start: 1868, end: 1945, desc: '立宪改革与工业化崛起后走向军国主义对外侵略，直至1945年战败。' },
    { id: 'pea_nara_heian', region: 'japan', name: '飞鸟、奈良与平安时代', start: 538, end: 1185, desc: '大化改新仿唐建制，平安京贵族孕育《源氏物语》等和风文化。' },
    { id: 'pea_kamakura_muromachi', region: 'japan', name: '镰仓与室町幕府（含战国）', start: 1185, end: 1603, desc: '武士政权兴起，经历应仁之乱后进入群雄割据的战国时代。' },
    { id: 'pea_edo', region: 'japan', name: '江户（德川）幕府', start: 1603, end: 1868, major: true, desc: '两百余年国内和平与参觐交代体制，町人商业与浮世绘文化繁盛。' },
    { id: 'pea_modern_jp', region: 'japan', name: '明治维新至今现代日本', start: 1868, end: 2025, major: true, desc: '脱亚入欧完成工业化与对外扩张，战败改革后成为世界重要经济科技大国。' },
    { id: 'pea_kofun_jp', region: 'japan', name: '邪马台与古坟时代', start: 250, end: 538, desc: '近畿大和王权兴起前方后圆巨墓，广泛吸纳半岛铁器工艺与汉字书写。' }
  ]);

  HT.addEvents([
    // East Asia pre-split
    { id: 'eea_zhoukoudian', year: -40000, region: 'eastasia', title: '山顶洞人与东亚早期装饰品', desc: '华北周口店山顶洞人遗址出现穿孔兽牙与骨针，体现早期东亚智人缝纫与审美。', importance: 2, category: 'culture', approx: true },
    { id: 'eea_zhiyu_28000', year: -28000, region: 'eastasia', title: '山西峙峪细石器与早期弓箭遗存', desc: '华北旧石器晚期遗址出土精细石镞与刻划骨片，标志复合远射武器在东亚兴起。', importance: 3, category: 'science', approx: true },
    { id: 'eea_xianrendong', year: -20000, region: 'eastasia', title: '江西仙人洞人类早期陶器萌芽', desc: '末次盛冰期前后华南洞穴遗址烧制出世界最早一批实用粗陶器，用于炖煮野生谷螺。', importance: 2, category: 'science', approx: true },

    // Korea
    { id: 'eea_jeju_gosanri', year: -6000, region: 'korea', title: '济州高山里与半岛栉文陶器聚落', desc: '朝鲜半岛海岸与汉江口（岩寺洞）出现早期定居渔猎村落与尖底栉文陶器。', importance: 2, category: 'culture', approx: true },
    { id: 'eea_kr_agri', year: -3800, region: 'korea', title: '朝鲜半岛早期粟稻农耕', desc: '栉文陶器晚期至无文陶器时代，旱作农业与水稻栽培先后在半岛普及。', importance: 2, category: 'economy', milestone: 'agriculture', approx: true },
    { id: 'eea_cheomseongdae', year: 634, region: 'korea', title: '新罗庆州瞻星台建成', desc: '现存东亚最古老石砌天文观象台之一，反映半岛吸收唐代历算观测技术。', importance: 3, category: 'science', approx: true },
    { id: 'eea_tripitaka_koreana', year: 1251, region: 'korea', title: '高丽雕刻八万大藏经木板', desc: '抗蒙时期历时十六年精雕八万余块经板至今完好，体现高丽佛教与木刻工艺高峰。', importance: 3, category: 'culture' },
    { id: 'eea_korean_rail_1899', year: 1899, region: 'korea', title: '京仁铁路通车与大韩帝国近代尝试', desc: '朝鲜半岛首条铁路与汉城电车开通，推进城市交通与电力现代基础设施。', importance: 3, category: 'economy' },
    { id: 'eea_gojoseon_bronze', year: -1000, region: 'korea', title: '辽东-半岛无文陶器与细形铜剑文化', desc: '青铜冶铸、稻作农田与社会阶层分化在汉江与大同江流域迅速推进。', importance: 3, category: 'culture', approx: true },
    { id: 'eea_mumun_early', year: -1400, region: 'korea', title: '无文陶器早中期聚落扩张与磨制石剑', desc: '半地穴大型长屋村落普及半岛，水田稻作与旱田轮作稳定供养人口。', importance: 3, category: 'economy', approx: true },
    { id: 'eea_kr_bronze', year: -800, region: 'korea', title: '琵琶形铜剑与支石墓文化', desc: '无文陶器时期半岛进入青铜时代，形成庞大的巨石支石墓首领聚落。', importance: 2, category: 'culture', milestone: 'bronze', approx: true },
    { id: 'eea_luelang_108', year: -108, region: 'korea', title: '汉武帝设汉四郡与铁器汉字深入半岛', desc: '卫满朝鲜灭亡后乐浪郡等促进汉字文书、冶铁与漆器工艺在半岛传播。', importance: 3, category: 'politics' },
    { id: 'eea_goguryeo_buddhism', year: 372, region: 'korea', title: '高句丽传入佛教并设立太学', desc: '前秦顺道法师携佛经入高句丽，百济同期立国并逐步向日本列岛输出儒佛经典。', importance: 2, category: 'religion' },
    { id: 'eea_gwanggaeto', year: 414, region: 'korea', title: '好太王碑立碑与高句丽鼎盛', desc: '高句丽在东北亚拓展疆域，同时百济与新罗积极引入汉字律令与佛教。', importance: 3, category: 'politics' },
    { id: 'eea_silla_unify', year: 676, region: 'korea', title: '新罗统一半岛中南部', desc: '新罗联合唐朝灭百济与高句丽后驱逐唐军，实现大同江以南的初步统一。', importance: 2, category: 'politics', milestone: 'state' },
    { id: 'eea_goryeo_metal', year: 1234, region: 'korea', title: '高丽《详定古今礼文》金属活字印刷', desc: '早于欧洲古登堡两百余年，高丽工匠成功铸造金属活字并印行《直指心体要节》（1377年）。', importance: 1, category: 'science', milestone: 'printing', approx: true },
    { id: 'eea_hangul', year: 1443, region: 'korea', title: '世宗大王创制《训民正音》（谚文）', desc: '科学易学的表音韩文字母诞生，极大提升了朝鲜民众的识字率与民族文化认同。', importance: 2, category: 'culture', milestone: 'writing' },
    { id: 'eea_imjin_war', year: 1592, end: 1598, region: 'korea', title: '壬辰倭乱与李舜臣龟船抗倭', desc: '明朝援朝与李舜臣水师联手击退丰臣秀吉大军，深刻牵动东亚三国格局。', importance: 2, category: 'war' },
    { id: 'eea_silhak_1700', year: 1700, region: 'korea', title: '朝鲜实学派与农商改革思潮', desc: '李瀷、丁若镛等学者批判空谈理学，倡导借鉴西洋历算、水利与均田实用之学。', importance: 3, category: 'science', approx: true },
    { id: 'eea_gabo_1894', year: 1894, region: 'korea', title: '东学党起义与甲午更张', desc: '朝鲜宣布废除身份制与科举制并推行近代行政改革，列强角逐随后加剧。', importance: 3, category: 'politics' },
    { id: 'eea_march_first', year: 1919, region: 'korea', title: '三一独立运动', desc: '朝鲜半岛爆发反抗日本殖民统治的全民独立示威，促成韩国临时政府成立。', importance: 3, category: 'politics' },
    { id: 'eea_korean_war', year: 1950, end: 1953, region: 'korea', title: '朝鲜战争', desc: '冷战首场大规模热战爆发，停战线巩固了三八线南北两个截然不同的政权。', importance: 2, category: 'war', milestone: 'modern_state' },
    { id: 'eea_han_river', year: 1962, region: 'korea', title: '韩国经济起飞（汉江奇迹）', desc: '通过出口导向工业化，韩国在数十年间跻身半导体、造船与汽车制造发达国家。', importance: 2, category: 'economy', milestone: 'industrialization' },

    // Japan
    { id: 'eea_jomon_pottery', year: -9500, region: 'japan', title: '绳文文化定居陶艺繁盛', desc: '日本列岛采猎渔民发展出精美的绳纹陶器与定居性贝冢村落。', importance: 2, category: 'culture', approx: true },
    { id: 'eea_sannai_maruyama', year: -4000, region: 'japan', title: '青森三内丸山大型绳文聚落', desc: '日本东北出现种植栗树与长屋的数百人定居中心，维持长达一千五百年稳定社会。', importance: 2, category: 'economy', approx: true },
    { id: 'eea_jomon_jade_trade', year: -2500, region: 'japan', title: '绳文翡翠、黑曜石与漆器跨海网络', desc: '新潟丝鱼川翡翠与北海道黑曜石跨越列岛广泛交换，并出现精巧红黑漆器。', importance: 2, category: 'economy', approx: true },
    { id: 'eea_jomon_late_dogu', year: -1500, region: 'japan', title: '绳文晚期遮光器土偶与祭祀圈', desc: '列岛北部发展出复杂环状列石祭祀场与神秘土偶造型艺术。', importance: 3, category: 'culture', approx: true },
    { id: 'eea_yayoi_rice', year: -500, region: 'japan', title: '弥生时代水稻农耕与铁器传入', desc: '来自大陆的水稻灌溉与青铜、铁器几乎同步传入九州，开启日本农耕分层社会。', importance: 2, category: 'economy', milestone: 'agriculture', approx: true },
    { id: 'eea_himiko_239', year: 239, region: 'japan', title: '邪马台国女王卑弥呼遣使曹魏', desc: '《三国志·魏书·倭人传》首次详载日本列岛早期部落联盟政权与外交往来。', importance: 2, category: 'politics' },
    { id: 'eea_kofun_400', year: 400, region: 'japan', title: '古坟时代前方后圆坟与大和王权', desc: '近畿地区兴建宏伟巨型钥匙孔形皇陵，标志日本列岛初步统一王权成形。', importance: 3, category: 'politics', approx: true },
    { id: 'eea_taika', year: 645, region: 'japan', title: '大化改新与律令制国家确立', desc: '全面效仿唐朝土地、赋税与官僚制度，确立天皇制中央集权国家。', importance: 2, category: 'politics', milestone: 'state' },
    { id: 'eea_nara_todaiji', year: 752, region: 'japan', title: '奈良东大寺大佛开眼与正仓院宝物', desc: '圣武天皇建造巨型镀金青铜佛像，正仓院至今保存唐代丝路乐器玻璃器珍宝。', importance: 3, category: 'culture' },
    { id: 'eea_zen_tea_1191', year: 1191, region: 'japan', title: '荣西传入临济禅宗与茶道普及', desc: '宋代点茶法与禅宗美学结合，随后演化出日本茶道、枯山水庭园与水墨画传统。', importance: 3, category: 'religion' },
    { id: 'eea_jp_bubble_1985', year: 1985, region: 'japan', title: '《广场协议》与日本高科技制造顶峰', desc: '日元升值推动海外投资与产业升级，日本一度在半导体、精密光学与汽车领域领跑全球。', importance: 3, category: 'economy' },
    { id: 'eea_kana_genji', year: 1008, region: 'japan', title: '假名成熟与《源氏物语》成书', desc: '紫式部以平假名写出世界最早的长篇写实小说之一，标志日本国风文化高峰。', importance: 2, category: 'culture', milestone: 'writing', approx: true },
    { id: 'eea_kamakura', year: 1192, region: 'japan', title: '源赖朝建立镰仓幕府', desc: '武士阶层登上日本政治中心，开启延续近七百年的幕府统治时代。', importance: 2, category: 'politics' },
    { id: 'eea_mongol_jp', year: 1274, end: 1281, region: 'japan', title: '元日战争（文永·弘安之役）', desc: '镰仓武士与台风联手阻挡元朝跨海远征，深刻影响日本神国观念与幕府财政。', importance: 3, category: 'war' },
    { id: 'eea_tanegashima_1543', year: 1543, region: 'japan', title: '铁炮传入种子岛与战国火枪战术', desc: '葡萄牙船员带来火绳枪后日本迅速仿制量产，彻底改变战国合战形态与城郭建筑。', importance: 3, category: 'war' },
    { id: 'eea_sekigahara', year: 1600, region: 'japan', title: '关原之战与德川幕府统一', desc: '德川家康结束战国乱世，江户都市文化、浮世绘与木版印刷高度繁荣。', importance: 2, category: 'war', milestone: 'printing' },
    { id: 'eea_sakoku_1639', year: 1639, region: 'japan', title: '德川幕府“锁国”体制与长崎出岛兰学', desc: '严控海外贸易仅留长崎荷兰与清朝商馆，同时孕育了研究西洋医学物理的“兰学”。', importance: 2, category: 'politics' },
    { id: 'eea_genroku_1690', year: 1690, region: 'japan', title: '元禄町人文化与浮世绘兴起', desc: '江户、大阪市民阶层推动歌舞伎、俳句（松尾芭蕉）及彩色木版浮世绘蓬勃发展。', importance: 3, category: 'culture', approx: true },
    { id: 'eea_perry_1853', year: 1853, region: 'japan', title: '黑船来航与日本开国', desc: '佩里舰队迫使德川幕府开放口岸，引发尊王攘夷与倒幕维新浪潮。', importance: 3, category: 'exploration' },
    { id: 'eea_meiji', year: 1868, region: 'japan', title: '明治维新', desc: '废藩置县、殖产兴业与立宪改革，使日本成为亚洲首个完成工业化的现代化强国。', importance: 1, category: 'politics', milestone: 'industrialization' },
    { id: 'eea_jp_1945', year: 1945, region: 'japan', title: '战败投降与和平宪法重建', desc: '广岛长崎核爆后日本无条件投降，战后凭借技术出口奇迹崛起为全球经济巨头。', importance: 1, category: 'politics', milestone: 'modern_state' },
    { id: 'eea_shinkansen_1964', year: 1964, region: 'japan', title: '东海道新干线通车与东京奥运会', desc: '世界首条商业高速铁路开通，成为战后日本高速经济增长与精密制造的亮眼名片。', importance: 3, category: 'science' },
    { id: 'eea_joseon_baekja', year: 1650, region: 'korea', title: '朝鲜白瓷与《东医宝鉴》东亚影响', desc: '许浚医学典籍与朝鲜官窑白瓷代表朝鲜王朝中期工艺与科技成就。', importance: 3, category: 'culture', approx: true },
    { id: 'eea_kpop_semicon', year: 1995, region: 'korea', title: '韩国半导体崛起与韩流文化出海', desc: '三星、SK海力士跃居存储芯片龙头，影视音乐“韩流”风靡全球市场。', importance: 3, category: 'economy' },
    { id: 'eea_heian_tale_ukiyo', year: 1794, region: 'japan', title: '东洲斋写乐与葛饰北斋浮世绘盛期', desc: '江户出版商推动木版彩色锦绘大量流通，日后在19世纪深刻启发欧洲印象派绘画。', importance: 3, category: 'culture', approx: true }
  ]);
})();
