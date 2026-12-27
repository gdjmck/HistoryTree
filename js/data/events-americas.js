(function () {
  HT.addPeriods([
    // North America
    { id: 'pam_mississippian', region: 'north_america', name: '密西西比河谷土丘文明', start: 800, end: 1600, desc: '以卡霍基亚为核心的北美最大玉米农耕城市与土丘神庙群网络。' },
    { id: 'pam_hopewell_pueblo', region: 'north_america', name: '霍普韦尔与西南普韦布洛文化期', start: -200, end: 1300, desc: '俄亥俄河谷土丘贸易网与西南查科峡谷玉米旱作石砌聚落并进发展。' },
    { id: 'pam_iroquois', region: 'north_america', name: '易洛魁联盟与原住民邦联', start: 1450, end: 1784, desc: '北美东北部原住民建立民主议事邦联，在英法殖民博弈中举足轻重。' },
    { id: 'pam_colonial_na', region: 'north_america', name: '英法西北美殖民地时期', start: 1607, end: 1776, desc: '欧洲殖民者在北美建立定居点，与原住民及彼此围绕毛皮和土地展开角逐。' },
    { id: 'pam_usa_rise', region: 'north_america', name: '美利坚合众国扩张与工业化', start: 1776, end: 1945, major: true, desc: '独立后西进扩张并历经南北战争，于19世纪末跃居世界头号工业强国。' },
    { id: 'pam_canada_dom', region: 'north_america', name: '加拿大联邦自治与北方开发', start: 1867, end: 2025, desc: '英属北美各省联合建立双语联邦自治领，建成太平洋铁路并发展为资源科技强国。' },
    { id: 'pam_usa_super', region: 'north_america', name: '北美现代超级大国与信息时代', start: 1945, end: 2025, major: true, desc: '美国主导战后西方安全与金融体系，推动微电子、互联网与航天科技革命。' },

    // Mesoamerica
    { id: 'pam_olmec', region: 'mesoamerica', name: '奥尔梅克母体文明', start: -1200, end: -400, desc: '墨西哥湾沿岸最早的巨石人头雕像、玉器与美洲早期象形符号文化。' },
    { id: 'pam_zapotec_preclassic', region: 'mesoamerica', name: '前古典萨波特克与早玛雅城邦', start: -500, end: 250, desc: '瓦哈卡蒙特阿尔班山顶古城与佩滕低地早玛雅金字塔兴起。' },
    { id: 'pam_maya_teotihuacan', region: 'mesoamerica', name: '古典玛雅城邦与特奥蒂瓦坎', start: 250, end: 900, major: true, desc: '拥有精密历法、零号概念、象形文字与金字塔神庙的中美洲古典高峰。' },
    { id: 'pam_toltec_postclassic', region: 'mesoamerica', name: '托尔特克与后古典城邦期', start: 900, end: 1428, desc: '图拉与奇琴伊察城邦引入黑曜石武士秩序，重塑墨西哥高地与尤卡坦政治。' },
    { id: 'pam_aztec', region: 'mesoamerica', name: '阿兹特克（墨西加）帝国', start: 1428, end: 1521, major: true, desc: '建都特诺奇蒂特兰的墨西哥谷地强权，直至遭西班牙征服者科尔特斯灭亡。' },
    { id: 'pam_new_spain_mex', region: 'mesoamerica', name: '新西班牙总督区与独立墨西哥', start: 1521, end: 2025, desc: '三百年西班牙白银帝国统治后，1821年独立并经历1910年墨西哥革命。' },
    { id: 'pam_mex_rev_mod', region: 'mesoamerica', name: '现代墨西哥革命与工业化期', start: 1910, end: 2025, desc: '经历1910年革命、土地国有化与工业替代进口，成为拉美主要制造经济体。' },

    // Andes & South America
    { id: 'pam_caral_chavin', region: 'andes', name: '卡拉尔与查文安第斯早期文明', start: -3000, end: -200, desc: '秘鲁海岸与高地出现美洲最早的金字塔城市群、棉花渔网与结绳记事先驱。' },
    { id: 'pam_wari_tiwanaku', region: 'andes', name: '瓦里与蒂瓦纳库中地平线帝国', start: 550, end: 1000, desc: '安第斯南北高地形成梯田水利、青铜榫卯与奇普结绳行政的前印加双雄。' },
    { id: 'pam_moche_tiwanaku', region: 'andes', name: '莫切、蒂瓦纳库与奇穆时期', start: 100, end: 1470, desc: '擅长高海拔梯田、精细金银青铜工艺与沿海灌溉的安第斯多国并立时代。' },
    { id: 'pam_inca', region: 'andes', name: '印加帝国（塔万廷苏尤）', start: 1438, end: 1533, major: true, desc: '纵贯安第斯山脉的南美大帝国，以石砌道路、奇普结绳与再分配经济著称。' },
    { id: 'pam_peru_viceroyalty', region: 'andes', name: '西班牙秘鲁总督区', start: 1542, end: 1824, desc: '波托西银矿支撑西班牙帝国三百年美洲霸业。' },
    { id: 'pam_south_am_mod', region: 'andes', name: '安第斯独立共和国时期', start: 1824, end: 2025, desc: '圣马丁与玻利瓦尔解放南美后，秘鲁、玻利维亚、哥伦比亚等国现代演进。' }
  ]);

  HT.addEvents([
    // Americas pre-split
    { id: 'eam_beringia', year: -15000, region: 'americas', title: '古印第安人跨过白令陆桥进入美洲', desc: '末次冰期海平面降低期间，来自西伯利亚与东亚的人群沿海岸与无冰走廊进入美洲。', importance: 1, category: 'exploration', approx: true },
    { id: 'eam_monte_verde', year: -14500, region: 'americas', title: '智利蒙特维尔德海岸古印第安遗址', desc: '南美南部发现距今约1.45万年前木棚营地与海藻药草遗存，证明人类沿太平洋高速南迁。', importance: 2, category: 'exploration', approx: true },
    { id: 'eam_clovis', year: -11500, region: 'americas', title: '克洛维斯尖状器文化广布北美', desc: '高超的凹槽石矛头迅速传播至北美各地，伴随猛犸象等巨型哺乳动物灭绝。', importance: 2, category: 'science', approx: true },

    // North America
    { id: 'eam_old_copper', year: -5000, region: 'north_america', title: '五大湖古风期天然红铜锤锻文化', desc: '苏必利尔湖周边先民冷锻天然纯铜制作鱼钩与矛头，开启北美最早金属工艺。', importance: 2, category: 'science', approx: true },
    { id: 'eam_shell_mounds', year: -4000, region: 'north_america', title: '北美东南部半定居贝丘聚落', desc: '佐治亚与佛罗里达河海沿岸筑起环形贝丘定居点，出现早期植物纤维陶器雏形。', importance: 3, category: 'culture', approx: true },
    { id: 'eam_na_agri', year: -2500, region: 'north_america', title: '北美东部独立驯化向日葵与南瓜', desc: '密西西比河流域先民在玉米传入前已独立培育南瓜、向日葵与藜属作物。', importance: 2, category: 'economy', milestone: 'agriculture', approx: true },
    { id: 'eam_poverty_point', year: -1500, region: 'north_america', title: '波弗蒂波因特大型同心土堤中心', desc: '路易斯安那出现规模庞大的半圆形土堤与鸟形土丘，汇聚数省燧石与皂石贸易。', importance: 2, category: 'culture', approx: true },
    { id: 'eam_hopewell', year: -100, region: 'north_america', title: '霍普韦尔土丘与跨大陆交换网', desc: '俄亥俄河谷以精美几何土丘为核心，将黄石黑曜石、阿巴拉契亚云母与墨西哥湾海螺串联。', importance: 2, category: 'economy', approx: true },
    { id: 'eam_pueblo_maize', year: 200, region: 'north_america', title: '美国西南编篮期向普韦布洛玉米定居过渡', desc: '新墨西哥与亚利桑那高地适应旱作玉米与豆类，修建半地穴房屋与灌溉沟渠。', importance: 3, category: 'economy', approx: true },
    { id: 'eam_chaco_canyon', year: 1000, region: 'north_america', title: '查科峡谷巨石大屋与梅萨维德崖居', desc: '普韦布洛祖先建造多层砂岩大宅（Pueblo Bonito）及连接百余村落的笔直古道。', importance: 2, category: 'culture', approx: true },
    { id: 'eam_cahokia', year: 1050, region: 'north_america', title: '卡霍基亚土丘城市鼎盛', desc: '密西西比河畔建成拥有数万人口与巨型僧侣土丘的前哥伦布北美最大城市。', importance: 2, category: 'culture', milestone: 'city', approx: true },
    { id: 'eam_haudenosaunee', year: 1450, region: 'north_america', title: '易洛魁五族联盟（长屋联盟）成立', desc: '北美东北部五个部落制定口传大法宪章，成为美洲最具影响力的原住民邦联。', importance: 2, category: 'politics', milestone: 'state', approx: true },
    { id: 'eam_jamestown', year: 1607, region: 'north_america', title: '詹姆斯敦建立与北美英国殖民开端', desc: '弗吉尼亚公司建立英国在北美首个永久定居点，烟草种植与黑奴劳动随后扩张。', importance: 2, category: 'exploration' },
    { id: 'eam_quebec_1608', year: 1608, region: 'north_america', title: '尚普兰建立魁北克与新法兰西毛皮贸易', desc: '法国深入圣劳伦斯河谷与五大湖建立河狸皮贸易网，并与休伦部落结盟。', importance: 3, category: 'economy' },
    { id: 'eam_usa_1776', year: 1776, region: 'north_america', title: '美国《独立宣言》发表', desc: '北美十三州反抗英国殖民统治，1787年制定世界首部成文现代联邦宪法。', importance: 1, category: 'politics', milestone: 'modern_state' },
    { id: 'eam_civil_war_us', year: 1861, end: 1865, region: 'north_america', title: '美国南北战争与废除奴隶制', desc: '林肯领导联邦政府战胜南方邦联，废除黑奴制并扫清美国全面工业化障碍。', importance: 2, category: 'war', milestone: 'industrialization' },
    { id: 'eam_wright_1903', year: 1903, region: 'north_america', title: '莱特兄弟首次动力飞机试飞', desc: '在北卡罗来纳州基蒂霍克完成人类首次持续受控动力飞行，开启航空时代。', importance: 2, category: 'science' },
    { id: 'eam_ford_model_t', year: 1913, region: 'north_america', title: '福特汽车流水线大规模生产', desc: '移动装配线大幅降低工业制造成本，开启现代大众消费与流水线制造模式。', importance: 3, category: 'economy' },
    { id: 'eam_lewis_clark_1804', year: 1804, region: 'north_america', title: '路易斯与克拉克横贯北美大陆考察', desc: '紧随路易斯安那购地后美国探险队抵达太平洋岸，拉开了北美西进与横跨铁路序幕。', importance: 3, category: 'exploration' },
    { id: 'eam_gps_arpanet_1969', year: 1969, region: 'north_america', title: '阿帕网（ARPANET）四节点互联成功', desc: '加州大学洛杉矶分校与斯坦福研究院实现首次分组交换网络通信，成为互联网直接前身。', importance: 2, category: 'science' },
    { id: 'eam_transistor_1947', year: 1947, region: 'north_america', title: '贝尔实验室发明晶体管', desc: '半导体器件取代庞大真空管，引发随后硅谷集成电路与个人计算机革命。', importance: 1, category: 'science' },
    { id: 'eam_civil_rights_us', year: 1964, region: 'north_america', title: '美国《民权法案》签署', desc: '马丁·路德·金等民权运动推动立法废除公共场所种族隔离与投票歧视。', importance: 3, category: 'politics' },

    // Mesoamerica
    { id: 'eam_tehuacan_maize', year: -7000, region: 'mesoamerica', title: '墨西哥谷地驯化玉米、豆类与南瓜', desc: '经数千年选育将野生类蜀黍培育为高产玉米，构成中美洲“三姐妹”农业基石。', importance: 1, category: 'economy', milestone: 'agriculture', approx: true },
    { id: 'eam_meso_pottery_4000', year: -4000, region: 'mesoamerica', title: '中美洲固定农耕村落与早期陶器', desc: '莫卡亚与巴列斯地区出现以玉米和可可为生的大型固定村庄与泥塑人偶。', importance: 2, category: 'culture', approx: true },
    { id: 'eam_olmec_head', year: -1200, region: 'mesoamerica', title: '奥尔梅克圣洛伦索巨石人头与国家萌芽', desc: '墨西哥湾低地出现大型礼仪中心、球赛场与美洲最早象形记号。', importance: 2, category: 'politics', milestone: 'state', approx: true },
    { id: 'eam_monte_alban_early', year: -900, region: 'mesoamerica', title: '瓦哈卡谷地圣何塞莫戈特与早期历法石碑', desc: '萨波特克先民建造石砌神庙平台并刻下中美洲最早的太阳历记日符号。', importance: 3, category: 'science', approx: true },
    { id: 'eam_teotihuacan', year: 200, region: 'mesoamerica', title: '特奥蒂瓦坎日月金字塔城邦鼎盛', desc: '墨西哥高原人口超十万的大都会，以黑曜石贸易与建筑艺术辐射全中美洲。', importance: 2, category: 'culture', milestone: 'city', approx: true },
    { id: 'eam_maya_writing', year: 292, region: 'mesoamerica', title: '玛雅古典象形文字与长纪年历碑铭', desc: '蒂卡尔等玛雅城邦以高度完备的象形文字和独立“零”符号记录王朝历史与天文周期。', importance: 1, category: 'culture', milestone: 'writing' },
    { id: 'eam_tikal_calakmul', year: 400, region: 'mesoamerica', title: '古典玛雅蒂卡尔与卡拉克穆尔争霸', desc: '佩滕热带雨林城邦构建错综复杂的联姻、朝贡与宗教金字塔竞赛网络。', importance: 3, category: 'politics', approx: true },
    { id: 'eam_chichen_itza', year: 900, region: 'mesoamerica', title: '后古典奇琴伊察城邦兴起', desc: '尤卡坦半岛融合玛雅与托尔特克建筑文化，修建羽蛇神金字塔与天文观象台。', importance: 3, category: 'culture', approx: true },
    { id: 'eam_tula_toltec', year: 950, region: 'mesoamerica', title: '托尔特克帝国定都图拉与绿松石商路', desc: '墨西哥中部武士集团向新墨西哥采购绿松石，并将羽蛇神崇拜传向尤卡坦。', importance: 2, category: 'politics', approx: true },
    { id: 'eam_tenochtitlan', year: 1325, region: 'mesoamerica', title: '阿兹特克人建都特诺奇蒂特兰', desc: '在特斯科科湖中修建浮动农田（奇南帕）与运河都市，成为美洲最宏伟都城之一。', importance: 2, category: 'politics', milestone: 'empire' },
    { id: 'eam_palenque_pakal', year: 683, region: 'mesoamerica', title: '帕伦克巴加尔大帝碑铭神庙建成', desc: '古典玛雅铭文神庙墓室展现精湛翡翠面具葬仪与金星天文周期计算。', importance: 3, category: 'culture' },
    { id: 'eam_cortes_1521', year: 1521, region: 'mesoamerica', title: '科尔特斯攻陷特诺奇蒂特兰', desc: '西班牙军与当地反叛城邦结盟，加之天花疫情重创，灭亡阿兹特克帝国。', importance: 2, category: 'war' },
    { id: 'eam_mexico_print', year: 1539, region: 'mesoamerica', title: '墨西哥城建成美洲首座印刷所', desc: '胡安·帕布洛斯在美洲首次引入欧洲活字印刷机印行双语宗教与文化书籍。', importance: 3, category: 'culture', milestone: 'printing' },
    { id: 'eam_guanajuato_silver', year: 1550, region: 'mesoamerica', title: '瓜纳华托与萨卡特卡斯银矿大开发', desc: '混汞炼银法普及使墨西哥成为全球白银核心产地，支撑马尼拉大帆船贸易。', importance: 2, category: 'economy' },
    { id: 'eam_mexico_ind', year: 1821, region: 'mesoamerica', title: '墨西哥独立与1910年墨西哥革命', desc: '脱离西班牙殖民统治建立共和国，20世纪初的革命推动土地改革与宪政现代国家转型。', importance: 2, category: 'politics', milestone: 'modern_state' },
    { id: 'eam_mex_rev_1917', year: 1917, region: 'mesoamerica', title: '墨西哥颁布1917年社会革新宪法', desc: '率先将土地改革、劳工权益与石油资源国有化原则写入现代宪法。', importance: 3, category: 'politics' },
    { id: 'eam_nafta_1994', year: 1994, region: 'mesoamerica', title: '北美自贸协定生效与墨西哥工业化转型', desc: '墨西哥制造业深度融入北美供应链，成为拉美重要汽车与电子组装出口国。', importance: 3, category: 'economy', milestone: 'industrialization' },

    // Andes
    { id: 'eam_andes_agri', year: -6000, region: 'andes', title: '安第斯山驯化马铃薯、藜麦与羊驼', desc: '高海拔族群适应恶劣气候驯化块茎作物与驼类，日后马铃薯深刻改变全球人口。', importance: 1, category: 'economy', milestone: 'agriculture', approx: true },
    { id: 'eam_camelid_herding', year: -4500, region: 'andes', title: '安第斯高地骆马羊驼牧群与织物村落', desc: '秘鲁普纳草原形成专营驮畜羊驼的牧区，并与沿海渔民定期垂直生态交换。', importance: 2, category: 'economy', approx: true },
    { id: 'eam_caral', year: -3000, region: 'andes', title: '卡拉尔-苏佩美洲最早城市文明', desc: '几乎与埃及金字塔同时期，秘鲁海岸出现无陶器却拥有大型阶梯平台与棉花贸易的城市群。', importance: 1, category: 'culture', milestone: 'city', approx: true },
    { id: 'eam_chavin', year: -900, region: 'andes', title: '查文德万塔尔高地宗教与国家萌芽', desc: '安第斯高地神庙祭祀与织锦、金属工艺网络将海岸与山区文明联结起来。', importance: 3, category: 'religion', milestone: 'state', approx: true },
    { id: 'eam_paracas_850', year: -850, region: 'andes', title: '帕拉卡斯精细羊驼毛彩绣与颅骨环锯术', desc: '秘鲁南岸沙漠出土色彩鲜艳的多层毛织斗篷及存活率极高的外科开颅术遗骸。', importance: 2, category: 'science', approx: true },
    { id: 'eam_nazca_100', year: 100, region: 'andes', title: '纳斯卡巨型地画与地下暗渠灌溉', desc: '南美沙漠先民修建螺旋井地下引水渠维持绿洲农业，并在荒原绘出宏伟蜂鸟蜘蛛地画。', importance: 2, category: 'culture', approx: true },
    { id: 'eam_moche_300', year: 300, region: 'andes', title: '莫切文明太阳月亮金字塔与写实彩陶', desc: '秘鲁北岸建设大型泥砖阶梯神庙并制作极具人物肖像神韵的镫形壶彩陶。', importance: 2, category: 'culture', approx: true },
    { id: 'eam_andes_bronze', year: 600, region: 'andes', title: '蒂瓦纳库与安第斯砷/锡青铜冶金', desc: '秘鲁与玻利维亚高原工匠独立掌握青铜合金冶炼与建筑用青铜榫卯技术。', importance: 2, category: 'science', milestone: 'bronze', approx: true },
    { id: 'eam_quipu', year: 900, region: 'andes', title: '瓦里与安第斯奇普（结绳记事）系统普及', desc: '通过不同颜色、材质与结绳位置的十进制记录税收、人口与物资账目。', importance: 2, category: 'science', approx: true },
    { id: 'eam_chanchan_1100', year: 1100, region: 'andes', title: '奇穆王国昌昌泥砖巨城兴起', desc: '秘鲁北部沿海修建占地二十余平方公里的全泥砖迷宫式围城与黄金作坊。', importance: 3, category: 'politics', approx: true },
    { id: 'eam_machu_picchu_1450', year: 1450, region: 'andes', title: '印加建成马丘比丘高山圣城', desc: '帕查库蒂在安第斯云雾山脊修筑严丝合缝的干砌花岗岩天文台与梯田王室庄园。', importance: 2, category: 'culture', approx: true },
    { id: 'eam_inca_1438', year: 1438, region: 'andes', title: '帕查库蒂建立印加帝国', desc: '从库斯科向外扩张，修建数万公里印加石路、驿站与高海拔梯田系统统一安第斯。', importance: 1, category: 'politics', milestone: 'empire' },
    { id: 'eam_pizarro_1533', year: 1533, region: 'andes', title: '皮萨罗俘杀阿塔瓦尔帕灭亡印加', desc: '西班牙殖民者利用印加内战与天花危机夺取库斯科，随即开发波托西巨型银矿。', importance: 2, category: 'war' },
    { id: 'eam_potosi', year: 1545, region: 'andes', title: '波托西银矿大规模开采', desc: '安第斯山脉的白银通过塞维利亚与马尼拉大帆船涌入欧洲与明清中国，重塑全球货币。', importance: 2, category: 'economy' },
    { id: 'eam_tupac_amaru', year: 1780, region: 'andes', title: '图帕克·阿马鲁二世反殖民起义', desc: '安第斯爆发规模宏大的原住民反抗西班牙苛政起义，预示拉美独立浪潮。', importance: 3, category: 'war' },
    { id: 'eam_bolivar_1824', year: 1824, region: 'andes', title: '阿亚库乔战役与南美彻底独立', desc: '玻利瓦尔与苏克雷击败西班牙最后主力，秘鲁、玻利维亚与大哥伦比亚确立独立。', importance: 2, category: 'politics', milestone: 'modern_state' },
    { id: 'eam_pacific_war_1879', year: 1879, end: 1884, region: 'andes', title: '南美太平洋硝石战争', desc: '智利与秘鲁-玻利维亚联盟争夺阿塔卡马沙漠鸟粪与硝石肥矿，玻利维亚失去出海口。', importance: 3, category: 'war' },
    { id: 'eam_andes_modern_1980', year: 1980, region: 'andes', title: '安第斯现代民主转型与铜锂资源开发', desc: '秘鲁、智利与哥伦比亚先后恢复民选宪政并成为全球铜矿、锂矿与农产品重要供应地。', importance: 3, category: 'economy' },
    { id: 'eam_canada_confed_1867', year: 1867, region: 'north_america', title: '加拿大联邦自治领成立', desc: '通过《英属北美法案》联合安大略、魁北克等省建立自治联邦，并修通横贯太平洋铁路。', importance: 3, category: 'politics' },
    { id: 'eam_mayflower_1620', year: 1620, region: 'north_america', title: '《五月花号公约》与新英格兰殖民地', desc: '清教徒移民在新英格兰签署自治契约，孕育了北美早期地方镇民大会自治传统。', importance: 3, category: 'politics' },
    { id: 'eam_sor_juana_1690', year: 1690, region: 'mesoamerica', title: '索尔·胡安娜诗学与新西班牙巴洛克文化', desc: '墨西哥女修道士兼学者捍卫女性受教育权，成为美洲殖民时期最杰出文学思想家。', importance: 3, category: 'culture', approx: true },
    { id: 'eam_andes_potato_export', year: 1570, region: 'andes', title: '安第斯马铃薯与金鸡纳树皮传入旧大陆', desc: '秘鲁块茎高产作物与抗疟疾奎宁树皮经西班牙商船运往欧洲，极大提升人类生存率。', importance: 3, category: 'science', approx: true }
  ]);
})();
