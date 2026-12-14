(async () => {
'use strict';
const pilot = await loadAtlasSnapshot();
const sortedItems = atlas => atlas.items.slice().sort((a,b) => a.id.localeCompare(b.id,'en',{numeric:true}));
let D = publicAtlas(pilot, bandLight), F = D.frames;
let items = sortedItems(D), byId = new Map(items.map(it=>[it.id,it]));
// Audit keys are exact versions, never a nearest size or another family's result.
const reviewedSizes = {"AC04":{"ac04-json-6808fdf9c36e":{"25":["Open","975",false],"28":["Open","1353",false],"32":["Open","1995",false],"34":["Open","2380",false],"36":["Open","2812",false]}},"AC05":{"ac05-json-7c105f4b302a":{"13":["Open","631",false],"14":["Open","1171",false],"17":["Open","7711",false],"21":["Open","99865",false],"22":["Open","190651",false]}},"AC06":{"ac06-json-e4572da49257":{"314":["Open","314",false],"378":["Open","378",false],"408":["Open","408",false],"537":["Open","537",false],"748":["Open","748",false]}},"AC11":{"ac11-json-229630c6be22":{"15":["Open","211",false],"16":["Open","241",false],"18":["Open","307",false],"20":["Open","381",false],"21":["Open","421",false]}},"AC12":{"ac12-json-41b412078bce":{"23":["Open","45",false],"24":["Open","47",false],"29":["Open","57",false],"51":["Open","101",false],"79":["Open","157",false]}},"AC13":{"ac13-json-d7ea24ac60b8":{"529":["Open","529",false],"602":["Open","602",false],"1223":["Open","1223",false],"1900":["Open","1900",false],"2091":["Open","2091",false]}},"AC14":{"ac14-json-e145d1e7539b":{"222":["Open","222",false],"255":["Open","255",false],"400":["Open","400",false],"418":["Open","418",false],"444":["Open","444",false]},"ac14-json-df5128ad500f":{"222":["Open","222",false],"255":["Open","255",false],"400":["Open","400",false],"418":["Open","418",false],"444":["Open","444",false]}},"AN01":{"an01-json-15de0f4c4f9e":{"48":["Open","48/95",false],"56":["Open","56/111",false],"69":["Open","69/137",false],"80":["Open","80/159",false],"124":["Open","124/247",false]},"an01-json-6b919caea768":{"48":["Open","48/95",false],"56":["Open","56/111",false],"69":["Open","69/137",false],"80":["Open","80/159",false],"124":["Open","124/247",false]}},"AN02":{"an02-json-c8874c9973db":{"72":["Near-optimal","28",false],"76":["Near-optimal","29",false],"77":["Solved","30",false],"89":["Near-optimal","34",false],"91":["Near-optimal","35",false]},"an02-json-75f65e01cfd8":{"72":["Near-optimal","28",false],"76":["Near-optimal","29",false],"77":["Solved","30",false],"89":["Near-optimal","34",false],"91":["Near-optimal","35",false]}},"AX11":{"ax11-json-db3624dc0b9b":{"720":["Open","719",false],"1440":["Open","1439",false],"3360":["Open","3359",false],"5280":["Open","5279",false],"10080":["Open","10079",false]}},"CD01":{"cd01-json-6c354f4fd50f":{"15":["Open","255",false],"17":["Open","511",false],"19":["Open","1023",false],"21":["Open","2047",false],"23":["Open","4095",false]}},"CD03":{"cd03-json-56d9e8b722d5":{"10":["Open","24",false],"11":["Open","24",false],"12":["Open","24",false],"31":["Open","24",false],"33":["Open","24",false]}},"CD04":{"cd04-json-f7727203033e":{"16":["Open","16384",false],"17":["Open","32768",false],"18":["Open","65536",false],"19":["Open","131072",false],"20":["Open","262144",false]}},"CD05":{"cd05-json-d093044c20fd":{"15":["Near-optimal","54",false],"17":["Near-optimal","70",false],"19":["Near-optimal","87",false],"21":["Near-optimal","107",false],"23":["Near-optimal","129",false]}},"CD06":{"cd06-json-f708125d5250":{"34":["Open","9537",false],"38":["Open","13357",false],"42":["Open","18081",false],"46":["Open","23805",false],"50":["Open","30625",false]}},"CD07":{"cd07-json-05a68198671f":{"11":["Open","71936",false],"13":["Open","609280",false],"15":["Open","5093888",false],"17":["Open","44601344",false],"19":["Open","385777664",false]}},"CD08":{"cd08-json-445351a23ba4":{"18":["Solved","2553",false],"20":["Solved","8790",false],"22":["Solved","30563",false],"24":["Solved","107786",false],"26":["Solved","383565",false]},"cd08-json-eb5a9f48c5b3":{"18":["Solved","2553",false],"20":["Solved","8790",false],"22":["Solved","30563",false],"24":["Solved","107786",false],"26":["Solved","383565",false]}},"CT09":{"ct09-json-6d168474c58b":{"18":["Open","306",false],"21":["Open","420",false],"24":["Open","552",false],"28":["Open","756",false],"30":["Open","870",false]}},"CT14":{"ct14-json-70c20c981d3c":{"13":["Open","1594323",false],"14":["Open","4782969",false],"18":["Open","387420489",false],"21":["Open","10460353203",false],"23":["Open","94143178827",false]}},"DC03":{"dc03-json-11571fb2ba95":{"140":["Open","1/280",false],"300":["Open","1/600",false],"371":["Open","1/742",false],"499":["Open","1/998",false],"540":["Open","1/1080",false]}},"DG01":{"dg01-json-10d22dbbe13f":{"101":["Open","1/2",false],"103":["Open","1/2",false],"105":["Open","1/2",false],"107":["Open","1/2",false],"109":["Open","1/2",false]}},"DG03":{"dg03-json-b4248559e4c1":{"23":["Open","69",false],"26":["Open","78",false],"29":["Open","87",false],"31":["Open","93",false],"38":["Open","114",false]}},"DG04":{"dg04-json-ea9e080f1bff":{"18":["Open","10514718625759580452520161/1000000000000000000000000",false],"19":["Open","28205505282285320269329/2500000000000000000000",false],"32":["Open","1355393218813231161391129/62500000000000000000000",false],"38":["Open","416737062407061898637641/15625000000000000000000",false],"49":["Open","36",false]}},"DG06":{"dg06-json-7b7232f7eac7":{"43":["Open","5",false],"50":["Open","5",false],"69":["Open","6",false],"72":["Open","6",false],"81":["Open","7",false]}},"DG07":{"dg07-json-v1":{"104":["Open","772",false],"110":["Open","839",false],"111":["Open","851",false],"123":["Open","991",false],"127":["Open","1039",false]}},"DG08":{"dg08-json-838b8258ce6c":{"22":["Open","77",false],"29":["Open","135",false],"32":["Open","165",false],"42":["Open","287",false],"47":["Open","360",false]}},"DG10":{"dg10-json-540aa2efdb85":{"65":["Near-optimal","244828",false],"69":["Near-optimal","312617",false],"81":["Near-optimal","601634",false],"111":["Near-optimal","2165715",false],"117":["Near-optimal","2680908",false]}},"DG11":{"dg11-json-769528969728":{"25":["Open","625",false],"34":["Open","1156",false],"47":["Open","2209",false],"64":["Open","4096",false],"100":["Open","10000",false]}},"DG13":{"dg13-json-35e33fcc912e":{"38":["Open","250",false],"84":["Open","807",false],"93":["Open","939",false],"137":["Open","1666",false],"143":["Open","1775",false]}},"DS01":{"ds01-json-b017a8cc7ed9":{"101":["Near-optimal","8417",false],"103":["Near-optimal","9116",false],"105":["Near-optimal","9468",false],"107":["Open","10219",false],"109":["Open","10610",false]}},"DS02":{"ds02-json-92de455710bf":{"28":["Open","149",false],"33":["Open","242",false],"35":["Open","315",false],"36":["Open","336",false],"47":["Open","791",false]}},"DS03":{"ds03-json-695b14f47466":{"29":["Open","16",false],"33":["Open","16",false],"35":["Open","16",false],"36":["Open","16",false],"37":["Open","16",false]}},"DS09":{"ds09-json-3b4bf4e82eb1":{"22":["Open","27",false],"23":["Solved","28",false],"28":["Solved","34",false],"30":["Near-optimal","37",false],"32":["Open","39",false]},"ds09-json-633dd50a9492":{"22":["Open","27",false],"23":["Solved","28",false],"28":["Solved","34",false],"30":["Near-optimal","37",false],"32":["Open","39",false]}},"DS11":{"ds11-json-3c497adba66a":{"27":["Open","21057694276511798810",false],"33":["Open","11362659903726813024903037",false],"39":["Open","10611086064209977584616137668283",false],"123":["Open","338192796988074821563597768386720317956091767310002179728452843987430563425281196936292513335462808604466571547772516478738044343",false],"131":["Open","4800316419628579452137349823697890619851348945211148977825366149195609221381486197428515792396508614436132316148841796198447691839480780181",false]}},"DS13":{"ds13-json-7cbcff3404dc":{"130":["Open","16",false],"132":["Open","16",false],"177":["Open","19",false],"186":["Open","19",false],"187":["Open","19",false]}},"EG06":{"eg06-json-8be0a5512e1e":{"9":["Open","82",false],"10":["Open","101",false],"13":["Near-optimal","170",false],"22":["Open","485",false],"25":["Open","626",false]}},"EG07":{"eg07-json-3c06fb39f048":{"50":["Near-optimal","187",false],"82":["Near-optimal","389",false],"89":["Near-optimal","440",false],"117":["Near-optimal","659",false],"123":["Near-optimal","710",false]}},"EG08":{"eg08-json-e9707400b854":{"38":["Open","565",false],"42":["Open","666",false],"44":["Open","719",false],"46":["Open","774",false],"50":["Open","888",false]}},"EG10":{"eg10-json-478333569560":{"22":["Open","616",false],"27":["Open","1061",false],"31":["Near-optimal","1413",false],"33":["Near-optimal","1715",false],"40":["Near-optimal","3105",false]}},"EG21":{"eg21-json-74fed976645d":{"13":["Open","39936",false],"14":["Open","86016",false],"15":["Open","184320",false],"16":["Open","393216",false],"17":["Open","835584",false]}},"EG22":{"eg22-json-f58ab442cbf0":{"61":["Open","1830",false],"71":["Open","2485",false],"147":["Open","10731",false],"156":["Open","12090",false],"175":["Open","15225",false]}},"FG04":{"fg04-json-a3a806397d7c":{"71":["Near-optimal","90752",false],"89":["Near-optimal","178240",false],"101":["Near-optimal","260145",false],"103":["Near-optimal","275854",false],"107":["Near-optimal","309144",false]}},"GO03":{"go03-json-12f19a357213":{"28":["Open","196",false],"29":["Open","210",false],"31":["Open","240",false],"34":["Open","289",false],"38":["Open","361",false]}},"GO04":{"go04-json-e345b2e66d76":{"16":["Open","256",false],"18":["Open","324",false],"21":["Open","441",false],"26":["Open","676",false],"28":["Open","784",false]}},"GO05":{"go05-json-777755a47a3c":{"52":["Near-optimal","349362",false],"54":["Near-optimal","391419",false],"68":["Near-optimal","783258",false],"72":["Open","930132",false],"80":["Open","1276680",false]}},"GX01":{"gx01-json-5b714aa342da":{"38":["Open","16",false],"41":["Open","21",false],"44":["Open","29",false],"47":["Open","37",false],"50":["Open","48",false]}},"GX04":{"gx04-json-9f37eee5f17b":{"36":["Open","3725181084175497",false],"38":["Open","31785724316396501",false],"40":["Open","271949916932882953",false],"42":["Open","2332410210317750505",false],"44":["Open","20048541111362157887",false]}},"GX06":{"gx06-json-3922d4c632e9":{"27":["Open","17550",false],"30":["Open","27405",false],"33":["Open","40920",false],"36":["Open","58905",false],"39":["Open","82251",false]}},"GX07":{"gx07-json-bc9f9bcc3e65":{"13":["Open","239500800",false],"14":["Open","3113510400",false],"15":["Open","43589145600",false],"16":["Open","653837184000",false],"17":["Open","10461394944000",false]}},"GX08":{"gx08-json-6780ceac0d25":{"68":["Open","67",false],"72":["Open","71",false],"76":["Open","75",false],"80":["Open","79",false],"84":["Open","83",false]}},"GX09":{"gx09-json-fc06e3620313":{"15":["Open","1",false],"16":["Open","1",false],"17":["Solved","522",false],"18":["Open","1",false],"19":["Open","1",false]},"gx09-json-2f45991eb8b7":{"15":["Open","1",false],"16":["Open","1",false],"17":["Solved","522",false],"18":["Open","1",false],"19":["Open","1",false]}},"GX10":{"gx10-json-ff0cd8979751":{"26":["Open","14950",false],"29":["Open","23751",false],"32":["Open","35960",false],"35":["Open","52360",false],"38":["Open","73815",false]}},"GX11":{"gx11-json-5ab2d557ac34":{"31":["Solved","248",false],"33":["Solved","266",false],"35":["Solved","315",false],"37":["Solved","335",false],"39":["Solved","390",false]}},"GX12":{"gx12-json-d38ecf590d2d":{"27":["Open","23",false],"30":["Open","26",false],"33":["Solved","28",false],"36":["Open","31",false],"39":["Open","33",false]},"gx12-json-f4883de98792":{"27":["Open","23",false],"30":["Open","26",false],"33":["Solved","28",false],"36":["Open","31",false],"39":["Open","33",false]}},"GX13":{"gx13-json-d4b16b236716":{"7":["Open","127",false],"8":["Open","255",false],"9":["Open","511",false],"10":["Open","1023",false],"11":["Open","2047",false]}},"GX14":{"gx14-json-bf00c28f02a7":{"34":["Open","26",false],"36":["Open","27",false],"38":["Open","29",false],"40":["Open","30",false],"42":["Open","32",false]}},"NT03":{"nt03-json-b0024e892e46":{"379":["Near-optimal","379",false],"431":["Near-optimal","431",false],"479":["Near-optimal","479",false],"503":["Near-optimal","503",false],"557":["Near-optimal","557",false]}},"NT04":{"nt04-json-4afaec6a5996":{"71":["Open","135",false],"93":["Open","177",false],"96":["Solved","195",false],"125":["Open","237",false],"142":["Open","269",false]},"nt04-json-b8fe9be39357":{"71":["Open","135",false],"93":["Open","177",false],"96":["Solved","195",false],"125":["Open","237",false],"142":["Open","269",false]}},"NX01":{"nx01-json-6d904172ccf8":{"86":["Open","3740",false],"94":["Open","4464",false],"102":["Open","5252",false],"110":["Open","6104",false],"118":["Open","7020",false]}},"NX05":{"nx05-json-871235dc4964":{"106":["Open","5565",false],"110":["Open","5995",false],"114":["Open","6441",false],"118":["Open","6903",false],"122":["Open","7381",false]}},"NX06":{"nx06-json-575086c13cb6":{"27":["Open","1/28",false],"33":["Open","1/34",false],"39":["Open","1/40",false],"45":["Open","1/46",false],"51":["Open","1/52",false]}},"NX08":{"nx08-json-56591ffb739c":{"257":["Near-optimal","2386",false],"271":["Near-optimal","2583",false],"283":["Near-optimal","2756",false],"307":["Near-optimal","3114",false],"331":["Near-optimal","3485",false]}},"NX09":{"nx09-json-7a98fceadea3":{"21":["Solved","22345/288",false],"25":["Solved","6947/72",false],"29":["Solved","1391/12",false],"33":["Near-optimal","16451/120",false],"37":["Solved","2539/16",false]}},"NX11":{"nx11-json-1779ff0891b1":{"88":["Open","1000000",false],"97":["Open","1000000",false],"106":["Open","1000000",false],"115":["Open","1000000",false],"124":["Open","1000000",false]}},"NX14":{"nx14-json-912fd5ddb6dc":{"23":["Open","21",false],"27":["Open","25",false],"31":["Open","29",false],"35":["Open","33",false],"39":["Open","37",false]}},"PK06":{"pk06-json-v4":{"181":["Open","176466666469903/125000000000",false],"185":["Open","29173172607723/20000000000",false],"207":["Open","86284992901431/50000000000",false],"219":["Open","117346475500971/62500000000",false],"300":["Open","1503749480465413/500000000000",false]},"pk06-json-f4eb291e21bf":{"181":["Open","176466666469903/125000000000",false],"185":["Open","29173172607723/20000000000",false],"207":["Open","86284992901431/50000000000",false],"219":["Open","117346475500971/62500000000",false],"300":["Open","1503749480465413/500000000000",false]}},"PK11":{"pk11-json-dc1ccdf64161":{"19":["Near-optimal","1931/400",false],"28":["Near-optimal","2297/400",false],"30":["Near-optimal","47/8",false],"1001":["Near-optimal","3954823004889/125000000000",false],"1002":["Near-optimal","989199486959/31250000000",false]}},"PK15":{"pk15-json-f8e8e42f5163":{"22":["Near-optimal","293150984989/62500000000",false],"28":["Near-optimal","529150262213/100000000000",false],"43":["Near-optimal","6557438524303/1000000000000",false],"52":["Near-optimal","450693909433/62500000000",false],"77":["Near-optimal","8774964387393/1000000000000",false]}},"PK16":{"pk16-json-d86554eb918f":{"30":["Open","1369306393763/250000000000",false],"31":["Open","5567764362831/1000000000000",false],"41":["Open","6403124237433/1000000000000",false],"101":["Open","10049875621121/1000000000000",false],"103":["Open","10148891565093/1000000000000",false]}},"PK21":{"pk21-json-3e02741f340c":{"126":["Near-optimal","355/452",false],"130":["Near-optimal","355/452",false],"134":["Near-optimal","355/452",false],"138":["Near-optimal","355/452",false],"142":["Near-optimal","355/452",false]}},"R01":{"r01-json-a189bd589085":{"108":["Solved","25",false],"121":["Solved","28",false],"134":["Solved","31",false],"147":["Solved","34",false],"152":["Solved","36",false]},"r01-json-262729792551":{"108":["Solved","25",false],"121":["Solved","28",false],"134":["Solved","31",false],"147":["Solved","34",false],"152":["Solved","36",false]}},"R03":{"r03-json-4760a847c426":{"107":["Solved","25",false],"140":["Solved","28",false],"181":["Solved","39",false],"185":["Solved","39",false],"221":["Solved","45",false]}},"R06":{"r06-json-f6f8c2adc6ca":{"100":["Solved","26",false],"114":["Solved","29",false],"121":["Solved","30",false],"122":["Solved","31",false],"194":["Open","194",false]}},"R16":{"r16-json-be654c6c9973":{"28":["Solved","44498206479506",false],"40":["Solved","63850469065352",false],"41":["Solved","66596367600008",false],"43":["Solved","69131216544260",false],"45":["Solved","73354169107220",false]},"r16-json-562d3973a8a0":{"28":["Solved","44498206479506",false],"40":["Solved","63850469065352",false],"41":["Solved","66596367600008",false],"43":["Solved","69131216544260",false],"45":["Solved","73354169107220",false]}},"R17":{"r17-json-c94a2d30cda6":{"28":["Solved","2246933",false],"35":["Solved","2488020",false],"44":["Solved","2734434",false],"60":["Open","100274",false],"61":["Open","98623",false]},"r17-json-13af04ccb3a3":{"28":["Solved","2246933",false],"35":["Solved","2488020",false],"44":["Solved","2734434",false],"60":["Open","100274",false],"61":["Open","98623",false]}},"R18":{"r18-json-eb30c0ca4739":{"151":["Open","1",false],"173":["Open","1",false],"197":["Open","1",false],"223":["Open","1",false],"251":["Open","1",false]}},"R32":{"r32-json-aea82f9c4d44":{"21":["Open","156",false],"22":["Open","178",false],"32":["Near-optimal","368",false],"33":["Open","376",false],"39":["Open","520",false]}},"R42":{"r42-json-8560af528aec":{"43":["Solved","25",false],"50":["Solved","29",false],"53":["Solved","30",false],"58":["Solved","33",false],"59":["Solved","33",false]}},"R43":{"r43-json-75664ff1bf1d":{"45":["Solved","20",false],"48":["Solved","20",false],"59":["Solved","24",false],"65":["Solved","26",false],"70":["Solved","26",false]}},"R45":{"r45-json-09f32d811846":{"60":["Solved","30",false],"62":["Solved","31",false],"74":["Solved","35",false],"82":["Solved","37",false],"87":["Solved","39",false]},"r45-json-055f8308742c":{"60":["Solved","30",false],"62":["Solved","31",false],"74":["Solved","35",false],"82":["Solved","37",false],"87":["Solved","39",false]}},"R46":{"r46-json-e9da41077602":{"43":["Open","38",false],"55":["Near-optimal","27",false],"56":["Solved","27",false],"57":["Near-optimal","28",false],"74":["Open","45",false]}},"R49":{"r49-json-a2b12a4b5dd7":{"146":["Open","13",false],"158":["Open","14",false],"176":["Solved","15",false],"202":["Open","15",false],"218":["Open","16",false]},"r49-json-0a6b42ba9f3c":{"146":["Open","13",false],"158":["Open","14",false],"176":["Solved","15",false],"202":["Open","15",false],"218":["Open","16",false]}},"R52":{"r52-json-v5":{"82":["Near-optimal","6102",false],"94":["Near-optimal","9300",false],"97":["Near-optimal","10272",false],"118":["Near-optimal","18798",false],"139":["Near-optimal","31050",false]},"r52-json-37503b278b05":{"82":["Near-optimal","6102",false],"94":["Near-optimal","9300",false],"97":["Near-optimal","10272",false],"118":["Near-optimal","18798",false],"139":["Near-optimal","31050",false]}},"R53":{"r53-json-4e711895212f":{"25":["Solved","48157262724770",false],"29":["Solved","57469913376545",false],"34":["Solved","70927866849380",false],"37":["Solved","75290869918225",false],"41":["Open","39999494037164",false]},"r53-json-cc110c346ff3":{"25":["Solved","48157262724770",false],"29":["Solved","57469913376545",false],"34":["Solved","70927866849380",false],"37":["Solved","75290869918225",false],"41":["Open","39999494037164",false]}},"R54":{"r54-json-c02182cfa759":{"81":["Solved","66",false],"85":["Solved","70",false],"104":["Solved","85",false],"113":["Solved","93",false],"119":["Solved","98",false]}},"R58":{"r58-json-7ed09fabc57f":{"62":["Solved","35",false],"77":["Solved","42",false],"94":["Open","63",false],"112":["Open","75",false],"131":["Open","87",false]}},"R61":{"r61-json-ec08d021ab13":{"1190":["Open","17",false],"2162":["Near-optimal","23",false],"2550":["Solved","26",false],"3422":["Near-optimal","29",false],"3906":["Near-optimal","31",false]},"r61-json-328171517dbc":{"1190":["Open","17",false],"2162":["Near-optimal","23",false],"2550":["Solved","26",false],"3422":["Near-optimal","29",false],"3906":["Near-optimal","31",false]}},"R62":{"r62-json-8d0dac58d8fa":{"86":["Solved","9",false],"104":["Solved","10",false],"120":["Solved","10",false],"130":["Solved","11",false],"153":["Solved","12",false]},"r62-json-eac966d25c97":{"86":["Solved","9",false],"104":["Solved","10",false],"120":["Solved","10",false],"130":["Solved","11",false],"153":["Solved","12",false]}},"SP02":{"sp02-json-1a019bc8c68c":{"10":["Open","59049",false],"13":["Open","1594323",false],"14":["Open","4782969",false],"17":["Open","129140163",false],"18":["Open","387420489",false]}},"SP05":{"sp05-json-57e5732a4ff4":{"54":["Near-optimal","1944",true],"64":["Near-optimal","8192/3",true],"67":["Near-optimal","8978/3",true],"69":["Near-optimal","3174",true],"76":["Near-optimal","11552/3",true]}},"SP06":{"sp06-json-b4e14ac61513":{"25":["Near-optimal","5566419/12500000",true],"34":["Near-optimal","38056543/100000000",true],"49":["Near-optimal","3161201/10000000",true],"131":["Near-optimal","9629379/50000000",true],"137":["Near-optimal","9415213/50000000",true]}},"SP08":{"sp08-json-696f49c59e11":{"37":["Near-optimal","359949511/100000000",false],"42":["Near-optimal","366688031/100000000",false],"55":["Near-optimal","189326271/50000000",false],"131":["Near-optimal","401695221/100000000",false],"137":["Near-optimal","100609703/25000000",false]}},"SP11":{"sp11-json-f3b67a3487ba":{"33":["Open","99/128",false],"54":["Open","81/106",false],"55":["Open","55/72",false],"101":["Open","303/400",false],"103":["Open","103/136",false]}},"SP12":{"sp12-json-666ca8a9ba76":{"17":["Open","67507715608338059/125000000000000000",true],"22":["Open","549169647365001409/1000000000000000000",true],"29":["Open","278174320131729629/500000000000000000",true],"53":["Open","283069258535786609/500000000000000000",true],"59":["Open","283654314465248351/500000000000000000",true]}},"SQ01":{"sq01-json-2453e0705fa3":{"450":["Open","225",false],"451":["Open","225",false],"573":["Open","286",false],"642":["Open","321",false],"698":["Open","349",false]}},"SQ02":{"sq02-json-80b3eabb4d01":{"85":["Open","1",false],"97":["Open","1",false],"286":["Open","1",false],"346":["Open","1",false],"373":["Open","1",false]}},"SQ03":{"sq03-json-1a31b0a7e603":{"172":["Open","0",false],"184":["Open","0",false],"200":["Open","0",false],"212":["Open","0",false],"232":["Open","0",false]}},"SQ04":{"sq04-json-ec245b3927e8":{"75":["Open","1",false],"129":["Open","1",false],"161":["Open","1",false],"189":["Open","1",false],"212":["Open","1",false]}},"SQ06":{"sq06-json-94275395dc60":{"18":["Near-optimal","130816",false],"19":["Near-optimal","261632",false],"20":["Solved","519284",false],"21":["Near-optimal","1047552",false],"22":["Near-optimal","2096128",false]},"sq06-json-7545b561cded":{"18":["Near-optimal","130816",false],"19":["Near-optimal","261632",false],"20":["Solved","519284",false],"21":["Near-optimal","1047552",false],"22":["Near-optimal","2096128",false]}},"SQ08":{"sq08-json-ce7be92c5acb":{"44":["Open","0",false],"55":["Open","0",false],"89":["Open","0",false],"94":["Open","0",false],"112":["Open","0",false]}},"NA01":{"na01-json-9be83e63bbd6":{"1051":["Open","33455745418228967124090058379089747483229464692413198543598700872945664200189159259384070509562571529345/13858203009396465240409848592638819602775970843606477954687571298019403419142664713231581313875463013159469056",false],"1801":["Open","348177169491233225370646685888957479758703627467548281014031733163458454855902869549200018426305343500140777345/423505267469075654648904394917888013134149357826554484299424833018085889867370957267411344987063215040965510189613056",false],"3001":["Open","1564475121890872503722838579848433007090321056725860790014722647479506547981959420693305944060007076288443914080054145/5283623458736444938409807496666344441490753580967566918629337960075877621256788339919825743904085643584929858523775809683456",false],"4993":["Open","6717934139479121566956512550501329521580251089433345166332690644767729640583963448897543995049649279463403609710963551427969/62804407079463682445712772609416359137357500004029136913515624026598142326362794340350574818895956532967827284048418951298411462656",false],"8737":["Open","130996235971544288529573292473866861700116258174888057776199976751206152678438851552018706421512039198865673562977510915119410095489/3749857367814906939155764497519670365655518458111247509040338438542077175023450010981388537173901934925817817290462726246575559642552795136",false]},"na01-json-de17c59bacef":{"1051":["Open","33455745418228967124090058379089747483229464692413198543598700872945664200189159259384070509562571529345/13858203009396465240409848592638819602775970843606477954687571298019403419142664713231581313875463013159469056",false],"1801":["Open","348177169491233225370646685888957479758703627467548281014031733163458454855902869549200018426305343500140777345/423505267469075654648904394917888013134149357826554484299424833018085889867370957267411344987063215040965510189613056",false],"3001":["Open","1564475121890872503722838579848433007090321056725860790014722647479506547981959420693305944060007076288443914080054145/5283623458736444938409807496666344441490753580967566918629337960075877621256788339919825743904085643584929858523775809683456",false],"4993":["Open","6717934139479121566956512550501329521580251089433345166332690644767729640583963448897543995049649279463403609710963551427969/62804407079463682445712772609416359137357500004029136913515624026598142326362794340350574818895956532967827284048418951298411462656",false],"8737":["Open","130996235971544288529573292473866861700116258174888057776199976751206152678438851552018706421512039198865673562977510915119410095489/3749857367814906939155764497519670365655518458111247509040338438542077175023450010981388537173901934925817817290462726246575559642552795136",false]}},"QI01":{"qi01-json-390cba37aa97":{"16":["Open","6435",false],"18":["Open","24310",false],"20":["Open","92378",false],"22":["Open","352716",false],"24":["Open","1352078",false]},"qi01-json-aad8f2e5d3d7":{"16":["Open","6435",false],"18":["Open","24310",false],"20":["Open","92378",false],"22":["Open","352716",false],"24":["Open","1352078",false]}},"ST01":{"st01-json-8773a1677330":{"19":["Open","1805076171/10000",false],"27":["Open","15109399071/38416",false],"37":["Open","101103489306/130321",false],"53":["Open","10873082818/6561",false],"73":["Open","6045076765188/1874161",false]},"st01-json-59a849a8ac4e":{"19":["Open","1805076171/10000",false],"27":["Open","15109399071/38416",false],"37":["Open","101103489306/130321",false],"53":["Open","10873082818/6561",false],"73":["Open","6045076765188/1874161",false]}}};
const priorBases = {"NA01":{"entries":{"055159ce0bf1761f8cbcf08b9df2cc1b7dcae8ea5d2d84c632a75aa511687f35":"n-3001","0c273bb72b63da63c795972c35cbfbd619766cec351ccc55bcc6ad90cb757534":"n-1801","2c646b106eed6657bbab1f9931f56a21742facf5e92041d61c85ff3e480266b7":"n-4993","4ad6080336e71c03584b1d0b484acf556bf1702d10bf936c3d903c18889eedec":"n-8737","75704105bcf0bfb6cde60832a5df49be1727b95c5a8721dfe1b2aa866890bee3":"n-4993","9a706b6ed7aef967bd4c0e47bd091b0c85227b37307c8a5f604ecbb72af2aaef":"n-1051"},"version":"na01-json-9be83e63bbd6"},"QI01":{"entries":{"014536fb01405274f7e2f1fa851b7a51f09df6192616cc1448ff3c2831b55c04":"n-18","3d665255357d6592499dcec78124f7623d1ea64e8b2cb301cb611cfc0120f687":"n-16","582fde75a8c2cb2308b47afa71efab022153201527e1849d1236dec1b43d13bc":"n-22","88876e83d98602d343e47a185e27994832ebe004b38ae3cb00c9e03da46b1bc6":"n-24","c4c8a138b43393bc8ec7c9d6ffdaa2a29526263c8aeb4eafca20604841c0351e":"n-20","f6bf5625e8b35d67a7c54ccedf1d342cf11d6e9d2d9ce99f9ae8f6ec2e5ff7ad":"n-22"},"version":"qi01-json-390cba37aa97"},"ST01":{"entries":{"259284edc2e38ee9513c123b8c27e958ffe1c647f8438c0baea76de6e51d8594":"n-53","33dc8c80a3e1d951e76995c7f393b1194c1da275b75fe1785a5c3c84072a0c2e":"n-19","68b9523fc6f34224082379a32ae254c6373d8fc122fcccbe07719f04f78fe48e":"n-53","c32b8963ab772f20c0e768c7bf01409bb6f21eaedcaa31687cbd2d151ce229ca":"n-37","cdfdc05424a5ca0ad483568bc0b9a6f40c73b596c44510bdcfec1239b3e2746a":"n-27","faf3b3f12fee41363510e59b9ea9ed481a4f7f981531345f4c54c387e76c5ae9":"n-73"},"version":"st01-json-8773a1677330"},"AC14":{"entries":{"0c7ef9410f67d2ab191c78a38e7f7230effeef45030df4f3bd2d0b9cab4867d6":"n-444","5e2da92c6e6a78e318c929bd083a5a3bb1a0a77922a229b4948c92cda5bce3a6":"n-222","6dd667d7a8d5467b636dd1bef0c3f12c9b83a422c0068f1110c2db1b26e17761":"n-222","828429cf8e4573788cafc03562e7d4632234051294996a6fa573446d49ab93df":"n-418","9ef97101481b016fe31664e49e2f8be131c0062d0e0c61c5ce1298d8a43232f7":"n-400","a80dae5b79defc172c9479000ee46bd5a12cf9b006acc358b1410a2fce174a92":"n-255","a856051e423258d50dfbd9c5d3e1485ae63b1359f71263a94c34c03f644965b0":"n-400"},"version":"ac14-json-e145d1e7539b"},"AN01":{"entries":{"044d57f02135018f85c05b8c5babb520e51090f26c215ad85e7e141ab0767106":"n-48","6a465c07dce3e52f5d560aed1f73ee6ce3e4bba653705e0f23f50eceace2a748":"n-80","8d8f45215cf0e73a5c4ede608465b623c4af341dc5879a533bf8794b5a707022":"n-124","ad299a6b9b99fe0519e65b8acbd009851e3e172c5a67f51750f8f29c4a4e58b6":"n-56","b76613d9546cc2af3c1f8bfe2bd6fe949a37789569bcac009a57c84811ed56d4":"n-124","c419dea786beb9683c432dd7cb74669e68edc5c049623e9bcf7343ae5c8bc1e2":"n-69","c4668707ac5a269866a4819200c4b16ee13f0e665f1f10e540f06ba89642e92a":"n-48"},"version":"an01-json-15de0f4c4f9e"},"AN02":{"entries":{"2eeb8deb280883c3ed0a76a6b381cfb9dcd1f45a0573728d012b76132f545ce6":"n-72","569c721cfb6ad2b691ad01d871649c2777d8d14b85c6281055e6b837e02dffd9":"n-91","5aaa7d077f4bcd6060844dba41e86d8501be77a86413cd146b8b0178f761132d":"n-77","c938eeec8cbc95a06e43345ed9e41a715485aeb9d03ac0bb992d037ee9eb3616":"n-76","d16de2992c1bb4344d12a3c1c54ebb7d8ca7e5d11777ba6558522826228e82cc":"n-89","fdbe6cf25a03c5d63d25551aaf1e1ce6e08b1825d257c0c34ad311eb721e3ce7":"n-77"},"version":"an02-json-c8874c9973db"},"CD08":{"entries":{"0b406414fb43cc5bf8c469376226aec89f4f9a21beb0d6c949041d06689a9589":"n-18","28b1766b9eb50a495bca602ae50601d1af4232167a0c7205f408ad7bf077b381":"n-26","34f38544bb51744b52aa7450ddb7585ac345890934738fb35ecc0146963e82d3":"n-24","4391651b8148380e572a484459a1926017899003bfba7942984fbed0dfaad843":"n-22","aaf17836d123fc978bc0ecc22f9ff6e7dd2f93cdd52b5de73eccb6cb25c7acbe":"n-20","ba24c3997b27cfb6aa92892d6e7fe1b40e25f6d607c4a7fc74143efc146cbfab":"n-22"},"version":"cd08-json-445351a23ba4"},"DS09":{"entries":{"2d31bb55405f31c4a5a898e614627e5e7d9bb259e0d202784e20e6136e06a5b3":"n-30","2fd7bfd43dd90c88748b070a6d96287ca16a264a3743054fb1b8c3cd79926063":"n-23","490da2c3fa826649faddd99880a7eb7b53c147ccd9f51f4262070a434fa1b338":"n-22","89668e93331827f69e2be7b952197d54d756b1a58fe980bb3c2eb437799ce39c":"n-28","a6bfdf6f0a54d87f2fcdb27c3a8759d276a2f8e746bc07493439b379c57e0ab5":"n-32","cdecf0d0a1b2e801a6789736d3525de40e92d9121ba476b879bf9fdc1ee7d371":"n-28"},"version":"ds09-json-3b4bf4e82eb1"},"GX09":{"entries":{"56cf3b8530707c47866ac81f7ba32edfd35f12fe41429d984c313798c9705146":"n-17","6e431e178858f1ad0161da7343c0f84fdcd671936c708270d968b136b3090808":"n-18","9259985ec0b90de4460d9676ef5650bbe82c01f52f71a755cd022d3716aa934c":"n-17","b9f05cf0ece597f953f86fda009236488d6e7bf2c20cda11c7579b4021e775ba":"n-16","c14ce53c6796eee24189981b7e05198b657c4455e00fb1efd34d2581321e1b10":"n-19","f34a65693c45f679a1247afc8e72bb5c27d1e3704cc1b0b283f153c21024acf9":"n-15"},"version":"gx09-json-fc06e3620313"},"GX12":{"entries":{"1f81dae8c582286c217d3ccf4bcd30ce85839ff7765979cc98a1f638d73f516f":"n-27","73b68b32d2c7e722510cc617ec4284b65d214931fec6281f53c206bb05936b96":"n-33","9aa85cf50eb50fc076b314ddf4980ed9ab1c6be7919e01f8164598b3262a88d7":"n-36","b00d35b69839af60b158a19bf309892e22cdc45c27405fe7251d3a34544a24dd":"n-33","bb2080cc7a14b17cf0ee9c6acbd7c9d238d8dd5db7f4b4fc15e95c5ee30a3e49":"n-39","d9b812a64b6b01b9da2535c934f7d1c2fcbffe53e0849bd8358b2327d0624fe1":"n-30"},"version":"gx12-json-d38ecf590d2d"},"NT04":{"entries":{"3d003bd6cfb291d00cd366cd54bacf9eb1e78d783e818ae266109c8175844f0c":"n-71","455003723d02339621df97e0caac8fd7a7c6ec428bc8398b2538043701e35e2f":"n-125","57e49149546ffabce033a81e7ceade89c2b549c9792b40cdf345511e1415f80d":"n-93","8e1e05eedbceb5f5d970abd2aa0fe0f55434e0f9d75de6c2418e8dff1c00f6f8":"n-142","a0049b065b0be76414f2dd71921b8ffa662e02368310b11af5f55dbf9d2af2e9":"n-96","f26dd6d6243c18cd2f0260a6dfcf661d70a97be7c11109eb28a95f18ad0721c5":"n-96"},"version":"nt04-json-4afaec6a5996"},"PK06":{"entries":{"1d3291c36d4a0418dbe80327988f29075db4c7d7dbe90e5385dfd041d9969a86":"n-207","6b28930c11e785439862c7a0139ec111c82c2b5946860169ca8c3c6cd564a16e":"n-207","a80b8fc8c607807a0621f22b0e3fd55ef7754badad0a509e84b4041cabeb9b6f":"n-219","ba8952795bd4ab7b47dd1417dd406b1e599867acb98c275ca79c8f2985e6445f":"n-300","cd8d40a79ea51033af1625b8dcf451b84be7332304a76ab01f72768bdcc982fb":"n-185","f0825772c6b94fa80cfa5a18d7f91800b676e81542ec31357837320592b397cd":"n-181"},"version":"pk06-json-v4"},"R01":{"entries":{"30e3519b99e8ba6e2fdf585864bd42e9253166925c98287281563bf8b0dad0d5":"n-134","439b8c3596c74ed69b1aa3ec85ecf4c991ede4f002bddd2fbb68bc146a898977":"n-152","aa2791227f75372c0447e47ccfd8b40c553d116e5e781829a3e059d648e73936":"n-134","e035bdee9749f7c09b533bba7c5d95efb5748f62170f4d04391a9061506588ec":"n-108","e61902f2c81d48d98da659a8521d8ba0e5ae05b81be8f6dfb54f8f03fecbf8f7":"n-147","ee0a6826bbbb96b55942fba06fe0138c0883ffa5b16085d3bf46667d15648ca3":"n-121"},"version":"r01-json-a189bd589085"},"R16":{"entries":{"2298b709af8c70fce90772d5aa00dfdba9f441a4603f5a69957c1a6461e2e8f6":"n-41","4cc6fcfda17de1dff3bfb72746db73c01cda36550e5fbcd7902bd3c0b02c85fb":"n-43","4e67f8a8c355efe79a893e443498454d7a5658b1a4bf8e44edd5555e242e9b1b":"n-40","5d2861978f0febff41d520433a67493260ff861f5d601454209a0a58dd8b5c53":"n-28","8a00d865ce58816aef4f78ea5786a06bb2e80062a881ee939af004450a9a0ef9":"n-45","bae7d116783d96a51bb8cf6872855ef5c1f711290dae4123d4e349685b469627":"n-41"},"version":"r16-json-be654c6c9973"},"R17":{"entries":{"292c5dede4349fc21b19148fb62cd4e2dcb010572dc8446bb8bec3b1ca025223":"n-35","3bd8aae6d4a140a65e090b77277a6b1165d2c597b4252280e4fd1de55f4472f5":"n-44","7a2cd9f1ae190fb127e1fb4bcf0100b252a541aa6c797430bb1e1a0c49e5e529":"n-44","d206be4023982ade2e8c771788453ed4b62962dedc4fd80b14ccd1b911e09250":"n-61","e59e996336f86660519f8133f38a5342b4c1da8c54a2f57ea076ac72d33976eb":"n-28","e5c3cfa23851be6fec4f8fb308d8c532b5818b9409470eda8fb6cdbba4a41e68":"n-60"},"version":"r17-json-c94a2d30cda6"},"R45":{"entries":{"264a8db04e01669d32c65d19be97e8b48116c199a4d68c4e9f9293dd99ffafba":"n-62","2a94d6b8ff0887d6b9d1b093466853afaf7346efe76258ab2631c5a60c7de4aa":"n-60","575c3fbcc495278b40a8fb860dd6a137a9049edc7c70fcf6fffbf693d4a0be00":"n-82","845766b39e9092ffd6f51081fbf590b83fb730524a619771fe604517177889c9":"n-87","b6e1d3fff0a331bf7fc1fe18043c2f2ac53bf3ca5bb2fa6af5abdea1262ed86a":"n-74"},"version":"r45-json-09f32d811846"},"R49":{"entries":{"67602e0ece186ce640bad2a588d188eb86c1145ba699ffa4cbc6db329c2606f9":"n-158","7a989925a4434cf4ac495e5217836f9d1a86893b4162ff2a4ed566a71e49ad74":"n-176","85f7dea995525253d161f6f902a5549059ac70ecde47ddd4848089d842574225":"n-218","c5ba6302e49fdfde9060100242000c99732e86c8b68848840644df8e9873bd0d":"n-146","e346c3b9bf7c1c90b16506278973424e35fd70cfc18591275cbca94701fa31ff":"n-176","f339a85915f974a1eecf6515eb869d8f8c9fd332844f98302d2c515b22e3841e":"n-202"},"version":"r49-json-a2b12a4b5dd7"},"R52":{"entries":{"0f2103349ef3b3e49733de8b0dd0647d5678c41e57a211c065a45117570c2991":"n-94","13b38c08d6fa01a1d8b7e09db3c1ac4470b30d7905fea33ee9012e7e708c5962":"n-97","2a5ecb5d6d4e6eec780835e7ed7e66c8edce1f252850aa063759c0b09c49b851":"n-118","3cd637816c1a1d8c3a65ad39e8e88bd7604c3d67e706ded738b09d5f0e7e8faf":"n-118","6a3d262f9277de0b9a2ae0ed842c4d37dac9c561457d4b6f9f481ef113e42be3":"n-97","7371ca2852872af9f55a04224a0c7b3b8f81d7aeab947b5b20dd09ba55b9c929":"n-82","8f0e788537d0792b31742310d0ee1845cdfa6bc33d76e18b76f6149bf71b59dd":"n-82","9cc1a4734c14325794d60964d9501a1819d9c62c2a15590bdd24cc1fc984635e":"n-94","a297fee09e22e8e393555dce338ccee39f0bdffea0579f51d421214abaf32d05":"n-97","fda3fa927ac935122e667d58ece120c5c379d70f817209fff64bbfce36e28cee":"n-139"},"version":"r52-json-v5"},"R53":{"entries":{"27e86f8881435830e0475a1becafe9e8c80d1ec2ef81d12c818bd60406d64f69":"n-29","55d51ffa097b84bed36bfd7e50d3fbc4c22bf2a1d116672c04977a8dcd171283":"n-41","66c3ef3c51469b49a54b27025f627f0efd48f5474f65fa042c5b6afb00fa3e18":"n-34","689efda2b391787eca565bbb344331be0bc2163ca6219d9eae4ad85e89b2e696":"n-37","bad7a16875f6047b13d10a8222cfbd9f7c649301cbcf247f98433184938d4648":"n-25","f5eeb1ab5f3db57049e1c30852ea6f39c6541fc03e1b342b0cd66f2611297f4f":"n-34"},"version":"r53-json-4e711895212f"},"R61":{"entries":{"095b3b56df3e301944f574cb7930393e983aa35532843c43950f72fc0d9831d9":"n-3422","8a9555f8ddd3eeca6e2d43b356a9dbee674480d3b1c8d8d0419d00c8c4647f7a":"n-2550","8bc41da158cb5b458808fc03582a8caa59d07b05ca2f3244eeaf205a6ee7bb44":"n-3906","9467af2cf4d7cbeaf75837f6c0767d4e5dd486224c2bc3fce838b1827075014e":"n-2550","c06846780961c72fcb14875d97a92cddf6b9fc047167ee740c5a1eeb1a82e8ef":"n-1190","dffc3f5020b6d7cd9cec8537de8e34ccc0e2523eb47561ab7e68c66f23a2e498":"n-2162"},"version":"r61-json-ec08d021ab13"},"R62":{"entries":{"0d90d6bf9cd3ec728e0499d28df1c786f81c37f3b9194640f2ac4dcc0aeb270d":"n-86","2b2fd7bc1ec245678cb7403bde93bec9f55858620b1bb466d7feef37827d5784":"n-120","4bbebdf18048666262be0b7217e1699a0a87981bd9118b7638678a4a50a5b385":"n-130","5c1cb7420bcb65b0b270f73d378b68c3d9c53c70a552e24e7064c586e3c1ce4e":"n-104","7f1c3e750a816abf7f117f0b47b1f8904871b2b6fcd9c2499490efb90b907987":"n-153"},"version":"r62-json-8d0dac58d8fa"},"SQ06":{"entries":{"625f1e34ccf086e688272cf4dc29208b3f68d274150b7e4b4f3efe8278441b7b":"n-18","8cacdf82ec3a87d4aa67dc3f362b65f30be46220536566f9d411434c93be202b":"n-22","a3251980927dfe0713cef9fba49549776afa307438ef61e5f329e501cabf7bcc":"n-19","a70ad3fdbb8b7b540b057aab4b0063940ad4adb0343ebb4a3ab24e349cd6cf4c":"n-21","d6174e032aec936ce5e65f208136b4cc72b4a79420adf26100b226dee2f65bc0":"n-20","f493b795de7a56df1b8c4a4ba41f8d891ad5b2764574ae456ac14d08d3cc92aa":"n-20"},"version":"sq06-json-94275395dc60"}};
const statusCache = new WeakMap();
function ratio(s) {
  const m = /^(-?)(\d+)(?:\.(\d+)|\/(\d+))?$/.exec(String(s));
  if (!m || m[4]==='0') throw Error('Unrecognized objective');
  return [BigInt(m[1]+m[2]+(m[3]||'')),m[4]?BigInt(m[4]):10n**BigInt(m[3]?.length||0)];
}
function sizeReview(item,cfg) {
  const row=reviewedSizes[item.id]?.[item.config.protocol_version]?.[cfg.n];
  if (!row) return {label:'Unreviewed'};
  const [known,bound,typed]=row;
  if (typed) return {label:known}; // A rounded objective cannot certify equality.
  try {
    const [b,q]=ratio(bound);
    let near=known==='Near-optimal',hit=false;
    for (const entry of [cfg.base,...configPilotEntries(cfg)]) {
      const [v,p]=ratio(entry.objective);
      const gap=(cfg.direction==='max'?1n:-1n)*(b*p-v*q);
      if (gap<0n) return {label:'Unreviewed'};
      if (gap===0n) hit=true;
      if (b && 20n*gap <= (b<0n?-b:b)*p) near=true;
    }
    if (hit || known==='Solved') return {label:'Solved',hit,bound};
    return {label:near?'Near-optimal':'Open'};
  } catch { return {label:'Unreviewed'}; }
}
function familyReview(item) {
  const feed=item.config;
  if (!feed?.configurations?.length) return null;
  if (!statusCache.has(feed)) {
    const sizes=new Map(feed.configurations.map(c=>[c.id,sizeReview(item,c)]));
    const labels=Array.from(sizes.values(),s=>s.label);
    const label=['Open','Unreviewed','Near-optimal','Solved'].find(s=>labels.includes(s));
    statusCache.set(feed,{label,sizes,solved:labels.filter(s=>s==='Solved').length});
  }
  return statusCache.get(feed);
}
function proofLabel(item) {
  const review=familyReview(item);
  if (!review) return '';
  return review.label+(review.solved && review.solved<review.sizes.size ?
    ' · '+review.solved+'/'+review.sizes.size+' solved' : '');
}
function reviewNote(review,n) {
  if (!review) return '';
  let note;
  if (review.label==='Solved') {
    note='Optimal objective '+review.bound+'. '+(review.hit?
      'A verified public construction attains the bound.':
      'The benchmark audit verified an optimal construction. It is not yet on the public leaderboard.');
  } else if (review.label==='Near-optimal') {
    note='The best verified construction is within 5% of the known bound. Optimality remains unproven.';
  } else if (review.label==='Open') {
    note='The current bounds leave a gap above 5% or are too weak to estimate it. Improvement is not guaranteed.';
  } else note='This size needs a separate bound check.';
  return '<p class="optimality-note" role="status"><strong>n = '+esc(n)+' · '+review.label+'</strong> '+esc(note)+'</p>';
}

const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let reduced = motionPreference.matches;
motionPreference.addEventListener('change', event => { reduced = event.matches; });
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const FRAME_HOLD_MS = 1300, FRAME_TRANSITION_MS = 900;
const FRAME_INTERVAL_MS = FRAME_HOLD_MS + FRAME_TRANSITION_MS;
const atlasPlaybackStart = window.atlasOpening?.end ?? performance.now();
function playbackTiming(now, start = atlasPlaybackStart) {
  const elapsed = Math.max(0, now - start);
  const within = elapsed % FRAME_INTERVAL_MS;
  return {
    beat: Math.floor(elapsed / FRAME_INTERVAL_MS),
    transition: ease(Math.max(0, (within - FRAME_HOLD_MS) / FRAME_TRANSITION_MS))
  };
}
const fmt = v => v == null ? '—' : v.toFixed(2);
let configBoardIndex = 0, configCurveKey = null, configModal = null;
function band(v) { if (v == null) return 'var(--untested)'; if (v < 40) return 'var(--loss)'; if (v < 50) return 'var(--under)'; if (v === 50) return 'var(--tie)'; if (v <= 65) return 'var(--over)'; return 'var(--strong)'; }

/* ---------------- construction renderer ---------------- */
const NUMK = {dot: ['x', 'y', 'r'], seg: ['x1', 'y1', 'x2', 'y2'], arc: ['x1', 'x2', 'y', 'h'], cell: ['x', 'y', 'w', 'h']};
function lerpEl(a, b, t) { const o = {...b}; for (const k of NUMK[b.t] || []) if (k in a) o[k] = a[k] + (b[k] - a[k]) * t; return o; }
const keyedFrames = new WeakMap();
function keyedElements(frame) {
  if (!keyedFrames.has(frame)) keyedFrames.set(frame,new Map(frame.els.map(e => [e.k,e])));
  return keyedFrames.get(frame);
}
function drawPlayback(ctx, seq, p, b, alpha, rs, now) {
  const A = seq[p.i], B = seq[p.next], t = p.t;
  if (A.ghostId) {
    ctx.save(); ctx.translate(b.ox,b.oy); ctx.globalAlpha = alpha;
    drawGhost(ctx,b.W,b.H,A.ghostId,now);
    ctx.restore();
    return;
  }
  if (p.trace < 1) {
    // Trace the published geometry in place when all available methods give the same picture.
    const last = Math.max(1,A.els.length-1);
    A.els.forEach((e,j) => drawEl(ctx,e,b,alpha*(.2+.8*Math.max(0,Math.min(1,3*p.trace-2*j/last))),rs));
    return;
  }
  if (t <= 0 || A === B) { for (const e of A.els) drawEl(ctx, e, b, alpha, rs); return; }
  const keyedComparison = A.keyed && B.keyed;
  if (!A.archived && !A.recorded && !keyedComparison) {
    // Independent witnesses can enumerate their points in different orders. Blend the two actual drawings.
    for (const e of A.els) drawEl(ctx,e,b,alpha*(1-t),rs);
    for (const e of B.els) drawEl(ctx,e,b,alpha*t,rs);
    return;
  }
  const am = keyedElements(A), bm = keyedElements(B);
  for (const [k, e] of am) if (!bm.has(k)) drawEl(ctx, e, b, alpha * (1 - t), rs);
  for (const [k, e] of bm) {
    const a = am.get(k), shape = a ? lerpEl(a,e,t) : e;
    if (keyedComparison && a && a.c !== e.c) {
      drawEl(ctx,{...shape,c:a.c,ink:a.ink},b,alpha*(1-t),rs);
      drawEl(ctx,shape,b,alpha*t,rs);
    } else drawEl(ctx,shape,b,a ? alpha : alpha*t,rs);
  }
}
function player(seq, {traceVerified=false,openingFrame=false,startTime=atlasPlaybackStart} = {}) {
  const indices = seq.map((_,index) => index);
  const archive = indices.filter(i => seq[i].archived);
  const recorded = indices.filter(i => seq[i].recorded);
  const first = seq.find(f => f.configuration_frame || f.official) || seq.find(f => f.reference_current) || seq.find(f => f.resultId);
  const current = indices.filter(i => {
    const f = seq[i];
    const included = f.configuration_frame || (first?.resultId ? f.resultId : f.official || f.reference_current);
    return included && f.public_n === first.public_n &&
      f.aspect === first.aspect && f.objective_label === first.objective_label && (f.configuration_frame || f.note === first.note);
  });
  const atlas = archive.length ? archive : current.length ? current : recorded.length ? recorded : [0];
  let group = atlas, matchingFrames, fixed = null;
  let start = startTime;
  function useGroup(indices) {
    group = indices;
    const drawings = group.map(i => JSON.stringify(seq[i].els));
    matchingFrames = drawings.map((drawing, slot) => drawing === drawings[(slot + 1) % drawings.length]);
  }
  useGroup(atlas);
  return {
    seq,
    get first() { return group[0]; },
    get pinned() { return fixed; },
    restart(mode = 'recorded', firstBeat = 0) {
      const requested = mode === 'examples' ? indices : mode === 'current' ? current : mode === 'recorded' ? recorded : atlas;
      useGroup(requested.length ? requested : atlas);
      start = mode === 'recorded' ? performance.now() : atlasPlaybackStart + firstBeat*FRAME_INTERVAL_MS;
      fixed = null;
    },
    resume() {
      if (fixed === null) return;
      if (!group.includes(fixed)) useGroup([archive,current,recorded].find(list => list.includes(fixed)) || atlas);
      start = atlasPlaybackStart;
      fixed = null;
    },
    pin(i) { fixed = i; },
    at(now) {
      if (fixed !== null || reduced) {
        const i = fixed ?? (seq[group[0]].official || openingFrame ? group[0] : group[group.length-1]);
        return {i,next:i,t:0,shown:i,trace:1};
      }
      const {beat, transition} = playbackTiming(now, start);
      const slot = beat % group.length;
      const i = group[slot], next = group[(slot + 1) % group.length];
      const t = i === next ? 0 : transition;
      const trace = matchingFrames[slot] && (traceVerified || !seq[i].configuration_frame);
      const progress = trace ? Math.abs(1 - 2 * transition) : 1;
      return {i,next,t,shown:t>.5?next:i,trace:progress};
    }
  };
}
const STAGE_NAME = s => ({G: 'Randomized greedy', L: 'Local search', S: 'Structure', M: 'Multi-start search'}[s] || s);

/* ---------------- 1. living sky ---------------- */
const sky = $('sky'), skyEl = document.querySelector('.sky');
let S = fitCanvas(sky);
// Original hero selection, followed by other available public constructions and the rest of the atlas.
function tourOrder(ids) {
  const eligible = new Set(ids);
  const featured = (window.atlasOpening ? Object.keys(window.atlasOpening.scenes) : featuredIds).filter(id => eligible.has(id) && (F[id] || window.atlasOpening?.scenes[id]));
  const active = window.atlasOpening ? null : pilot.config_feed?.family_id;
  return [...new Set([...(eligible.has(active) ? [active] : []), ...featured, ...ids.filter(id => F[id]), ...ids])];
}
const openingFamilies = new Set((pilot.agent_options || []).map(row => row.family_id));
function openForSubmission(it) {
  if (pilot.loadingScores) return openingFamilies.has(it.id);
  if (!pilot.config_feed) return Boolean(it.row.submission_url);
  return Boolean(it.config && it.config.data_kind !== 'evaluation');
}
function submissionStatus(it) { if (pilot.loadingScores) return openForSubmission(it) ? 'Open for JSON submissions' : 'Loading verified results'; return it.config?.data_kind === 'evaluation' ? 'Official evaluation' : it.config ? 'Open for JSON submissions' : it.history ? 'Archived protocol' : openForSubmission(it) ? 'Open for submissions' : 'Closed to submissions'; }
function hasConstruction(it) {
  return Boolean(F[it.id] || it.config?.configurations.some(cfg => cfg.geometry || cfg.base.witness) ||
    (pilot.loadingScores && openingFamilies.has(it.id)));
}
function animationStatus(it) {
  if (it.config && hasConstruction(it)) return 'Verified construction';
  if (pilot.loadingScores) return 'Loading verified results';
  const frames = F[it.id]?.frames;
  if (!frames?.length) return 'Awaiting visualization';
  if (frames.some(frame => frame.official)) return 'Verified official construction';
  return frames.some(frame => frame.recorded) ? 'Public example replay' : 'Public example construction';
}
let tour = tourOrder(items.map(it => it.id));
let skyOpener = null, skyScroll = null;
// Reserve the measured introduction and the space for each caption before placing drawings.
function skyFamily(id) {
  return (pilot.loadingScores && window.atlasOpening?.scenes[id]) || F[id] || {aspect:1, n:null, direction:byId.get(id).direction,
    objective:{zh:'Public example'},note:{zh:'The dotted line marks the position of this topic in the map, and public tectonic animation to be completed.'},
    frames:[{stage:'Unconstructed',value:'—',ghostId:id,els:[]}]};
}
let skyLayoutVersion = 0;
const stars = new Map();   // id -> {seq, play, slot box}
function layout() {
  skyLayoutVersion++;
  S = fitCanvas(sky);
  const sl = skySlots(S.w, S.h, tour.length);
  const visible = tour.slice(0, sl.length);
  for (const id of stars.keys()) if (!visible.includes(id)) stars.delete(id);
  for (const [index, id] of visible.entries()) {
    const s = sl[index];
    const fam = skyFamily(id);
    const prev = stars.get(id);
    const sameFamily = prev?.fam === fam;
    const seq = sameFamily ? prev.seq : order(fam);
    const play = sameFamily ? prev.play : player(seq,{traceVerified:true,
      openingFrame:Boolean(window.atlasOpening),startTime:atlasPlaybackStart});
    const first = seq[play.first];
    const b = boxIn(first.aspect || fam.aspect, s.x, s.y, s.w, s.h);
    if (sameFamily) { prev.box = b; prev.slot = s; continue; }
    const dots = Math.max(1,...seq.map(frame=>frame.els.filter(e=>e.t==='dot').length));
    const dotScale = fam.dotScale ?? Math.min(1,Math.sqrt(40/dots));
    stars.set(id, {id, fam, seq, play, box:b, slot:s, dotScale,
      drift:prev?.drift ?? hash(id)() * 6.28});
  }
}
layout();
window.atlasOpening?.stop();

let focusDrawing = null;
const zoom = {id: null, t: 0, target: 0, from: null, play: null, seq: null, fam: null};
let hover = null, skyVisible = true, modalOpen = false;

function focusBox() {
  if (S.w > 980) return {x: S.w * .42, y: S.h * .14, w: S.w * .53, h: S.h * .66};
  // The mobile focus panel begins at 44svh; fit the whole construction above it.
  const top = Math.max(56, S.h * .08);
  const panelTop = Math.min(innerHeight, document.documentElement.clientHeight) * .44;
  return {x:S.w * .06, y:top, w:S.w * .88, h:Math.max(40, panelTop - top - 14)};
}
function lerpBox(a, b, t) { return {ox: a.ox + (b.ox - a.ox) * t, oy: a.oy + (b.oy - a.oy) * t, W: a.W + (b.W - a.W) * t, H: a.H + (b.H - a.H) * t}; }

function drawSky(now) {
  if (reduced || zoom.target || state.q || state.area || state.scope !== 'all') window.atlasOpening?.finish();
  if (window.atlasOpening?.drawIntro(S,now)) return;
  const {ctx, w, h} = S;
  ctx.clearRect(0, 0, w, h);
  drawSkyBackground(ctx,w,h,reduced ? 0 : now);
  const zt = ease(zoom.t);
  for (const st of stars.values()) {
    if (zt === 1) break;
    if (zoom.id === st.id && zt > 0) continue;
    const dim = 1 - zt;
    const dy = reduced ? 0 : Math.sin(now / 2600 + st.drift) * 4;
    const b = {...st.box, oy: st.box.oy + dy};
    const lit = hover === st.id;
    const p = st.play.at(now);
    if (lit && zt === 0) {
      ctx.save(); ctx.shadowColor = 'rgba(243,201,107,.55)'; ctx.shadowBlur = 18;
      drawPlayback(ctx, st.seq, p, b, 1, st.dotScale*1.15, now); ctx.restore();
    } else drawPlayback(ctx, st.seq, p, b, (lit ? 1 : .86) * dim, st.dotScale, now);
    // label
    if (zt < .6) {
      const it = byId.get(st.id), f = st.seq[p.shown];
      ctx.globalAlpha = (lit ? 1 : .85) * (1 - zt / .6);
      ctx.fillStyle = lit ? '#f3c96b' : 'rgba(230,238,255,.9)';
      ctx.font = `600 ${lit ? 13 : 12}px ${getComputedStyle(document.body).fontFamily}`;
      ctx.textAlign = 'center';
      ctx.fillText(`${st.id} · ${it.zh}`, b.ox + b.W / 2, b.oy + b.H + 20, st.slot.w);
      if (lit) {
        ctx.font = '12px ui-monospace,Menlo,monospace';
        ctx.fillStyle = 'rgba(238,243,255,.75)';
        const description = F[it.id] ? `${STAGE_NAME(f.stage)} · ${f.objective_label || st.fam.objective.zh} ${f.value}` : 'Awaiting visualization. View the definition';
        ctx.fillText(description, b.ox + b.W / 2, b.oy + b.H + 38, st.slot.w);
      }
      ctx.globalAlpha = 1; ctx.textAlign = 'left';
    }
  }
  if (zoom.id && zt > 0) {
    const p = zoom.play.at(now);
    const fb = focusBox(), target = boxIn(zoom.seq[p.shown].aspect || zoom.fam.aspect, fb.x, fb.y, fb.w, fb.h);
    const b = zoom.from ? lerpBox(zoom.from, target, zt) : {...target, oy: target.oy + (1 - zt) * 30};
    const scale = 1 + zt * .25;
    focusDrawing = {box:b, playback:p, scale, now};
    drawPlayback(ctx, zoom.seq, p, b, zoom.from ? 1 : zt, scale, now);
    syncFocusStage(p.shown);
  }
}

let last = performance.now(), lastPaint = -Infinity, lastStill;
function tick(now) {
  const dt = Math.max(0, Math.min(64, now - last)); last = now;
  if (zoom.t !== zoom.target) {
    const step = dt / (reduced ? 1 : 650);
    zoom.t = zoom.target > zoom.t ? Math.min(zoom.target, zoom.t + step) : Math.max(zoom.target, zoom.t - step);
    if (zoom.t === 0 && zoom.target === 0) zoom.id = null;
  }
  if (skyVisible && !modalOpen) {
    const still = reduced ? [skyLayoutVersion,hover,zoom.id,zoom.t,zoom.play?.pinned].join('|') : null;
    if (reduced ? still !== lastStill : now-lastPaint >= 1000/30) {
      drawSky(now);
      lastPaint = now;
      lastStill = still;
    }
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
new IntersectionObserver(es => { skyVisible = es[0].isIntersecting; }).observe(skyEl);
new ResizeObserver(layout).observe($('hero'));
addEventListener('resize', () => { layout(); refitLive(); });

function hit(x, y) {
  for (const st of stars.values()) {
    const b = st.box, pad = 18;
    if (x >= b.ox - pad && x <= b.ox + b.W + pad && y >= b.oy - pad && y <= b.oy + b.H + pad + 24) return st.id;
  }
  return null;
}
sky.addEventListener('pointermove', e => {
  if (zoom.id) { sky.style.cursor = 'default'; return; }
  const r = sky.getBoundingClientRect(); hover = hit(e.clientX - r.left, e.clientY - r.top);
  sky.style.cursor = hover ? 'pointer' : 'default';
});
sky.addEventListener('pointerleave', () => { hover = null; });
// Test only the focused construction. Background stars and fading neighbors are decorative.
function onFocusedDrawing(x, y, padding) {
  if (!focusDrawing) return false;
  const {box,playback,scale,now} = focusDrawing;
  const frame = zoom.seq[playback.shown];
  const container = frame.els.find(e => e.t === 'circle' && e.k === 'container');
  if (container && Math.hypot(x-box.ox-container.x*box.W, y-box.oy-container.y*box.H) <= container.r*box.H+padding) return true;
  if (x < box.ox-padding || x > box.ox+box.W+padding || y < box.oy-padding || y > box.oy+box.H+padding) return false;

  // Replay the displayed frame into a fingertip-sized patch only when the user clicks.
  const patch = document.createElement('canvas');
  const side = 2*padding+1;
  patch.width = patch.height = side;
  const ctx = patch.getContext('2d');
  ctx.translate(padding-x, padding-y);
  drawPlayback(ctx,zoom.seq,playback,box,1,scale,now);
  return ctx.getImageData(0,0,side,side).data.some((v,i) => i%4 === 3 && v > 0);
}
sky.addEventListener('click', e => {
  const r = sky.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  if (zoom.id) {
    if (zoom.target && !onFocusedDrawing(x,y,e.pointerType === 'touch' ? 10 : 5)) unzoom();
    return;
  }
  const id = hit(x,y);
  if (id) zoomTo(id);
});
document.addEventListener('click', e => {
  if (zoom.target && !modalOpen && !e.target.closest('#sky,#focus,dialog,a,button,input,select,textarea,label,summary')) unzoom();
});

/* focus (zoomed) mode */
let focusStageShown = -1, focusPlayButton = null;
function zoomTo(id) {
  const it = byId.get(id);
  if (!it) return;
  skyEl.dispatchEvent(new Event('atlas-tour'));
  const fam = skyFamily(id);
  if (!zoom.target) {
    skyOpener = document.activeElement instanceof HTMLElement && document.activeElement !== document.body
      ? document.activeElement : document.querySelector('button[data-tour]');
    skyScroll = scrollY;
    if (S.w <= 980) skyEl.scrollIntoView({block:'start', behavior:'instant'});
  }
  selectFamily(id);
  const st = stars.get(id);
  zoom.from = zoom.id && zoom.id !== id ? null : (st ? {...st.box} : null);
  if (zoom.id && zoom.id !== id) { zoom.t = .0001; }
  focusDrawing = null;
  zoom.id = id; zoom.fam = fam; zoom.seq = order(fam); zoom.play = player(zoom.seq,{traceVerified:true}); zoom.target = 1;
  hover = null; skyEl.classList.add('zoomed');
  const idx = tour.indexOf(id);
  $('focus').hidden = false;
  $('focus').style.animation = 'none'; void $('focus').offsetWidth; $('focus').style.animation = '';
  $('focus-count').textContent = `${idx + 1} / ${tour.length}`;
  const statuses = [id, it.areaZh, submissionStatus(it), animationStatus(it)];
  if (it.config) statuses.push(proofLabel(it),configCoverageLabel(it.config));
  if (!it.history && !it.config && Number.isFinite(it.official?.score)) statuses.push('Official Sol ' + fmt(it.official.score));
  if (it.score != null) statuses.push('Community best ' + fmt(it.score));
  $('focus-meta').textContent = statuses.join(' · ');
  $('focus-title').textContent = it.zh;
  $('focus-en').textContent = it.en;
  $('focus-en').hidden = !it.en || it.en.trim() === it.zh.trim();
  $('focus-brief').textContent = it.briefZh;
  $('focus-stages').innerHTML = F[id] ? '<button type="button" data-focus-play>Pause playback</button>' +
    zoom.seq.map((f, i) => `<button type="button" data-st="${i}">${esc(STAGE_NAME(f.stage))} ${configObjective(f.value,false)}${f.best ? ' ★' : ''}</button>`).join('') : '';
  focusPlayButton = $('focus-stages').querySelector('[data-focus-play]');
  focusStageShown = -1;
  $('hero').inert = true;
  if (!$('focus').contains(document.activeElement)) $('focus').querySelector('[data-back]').focus({preventScroll:true});
}
function syncFocusStage(i) {
  if (focusPlayButton) {
    const action = reduced ? 'Reduced motion' : zoom.play.pinned === null ? 'Pause playback' : 'Resume playback';
    if (focusPlayButton.textContent !== action) focusPlayButton.textContent = action;
    if (focusPlayButton.disabled !== reduced) focusPlayButton.disabled = reduced;
  }
  if (i === focusStageShown) return; focusStageShown = i;
  const frame = zoom.seq[i], fam = zoom.fam;
  const n = frame.public_n ?? fam.n;
  $('focus-val').innerHTML = configObjective(frame.value,false);
  $('focus-note').textContent = frame.note?.zh || frame.note || fam.note.zh;
  $('focus-obj').textContent = n == null ? 'No public practice' : `${frame.objective_label || fam.objective.zh} · ${fam.direction === 'max' ? 'Maximize' : 'Minimize'} · Public size n = ${n}`;
  for (const b of $('focus-stages').querySelectorAll('[data-st]')) {
    const active = Number(b.dataset.st) === i;
    b.classList.toggle('on',active);
    b.setAttribute('aria-pressed',String(active));
  }
}
function unzoom() {
  if (!zoom.id) return;
  const st = stars.get(zoom.id);
  zoom.from = st ? {...st.box} : null; zoom.target = 0;
  if (zoom.t === 0) zoom.id = null;
  skyEl.classList.remove('zoomed'); $('focus').hidden = true;
  $('hero').inert = false;
  if (skyVisible && skyScroll != null && S.w <= 980) scrollTo({top:skyScroll, behavior:'instant'});
  if (skyOpener?.isConnected && skyVisible) skyOpener.focus({preventScroll:true});
  skyScroll = null;
}
function step(d) { const i = tour.indexOf(zoom.id); if (tour.length) zoomTo(tour[(i + d + tour.length) % tour.length]); }
$('focus').addEventListener('click', e => {
  if (e.target.closest('[data-back]')) unzoom();
  else if (e.target.closest('[data-prev]')) step(-1);
  else if (e.target.closest('[data-next]')) step(1);
  else if (e.target.closest('[data-open-focus]')) openModal(zoom.id);
  else if (e.target.closest('[data-focus-play]')) {
    if (zoom.play.pinned === null) zoom.play.pin(zoom.play.at(performance.now()).shown);
    else zoom.play.resume();
  }
  else { const b = e.target.closest('[data-st]'); if (b) zoom.play.pin(+b.dataset.st); }
});
document.querySelectorAll('[data-tour]').forEach(b => b.addEventListener('click', e => {
  e.preventDefault();
  if (!tour.length) return;
  skyEl.scrollIntoView({behavior: reduced ? 'auto' : 'smooth'});
  zoomTo(tour[0]);
}));
addEventListener('keydown', e => {
  if (!zoom.target || document.querySelector('dialog[open]')) return;
  if (e.key === 'Escape') { unzoom(); return; }
  if (!$('focus').contains(e.target)) return;
  if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1);
});


document.addEventListener('atlas-filter', event => {
  tour = tourOrder(event.detail.filter(id => byId.has(id)));
  if (zoom.target && !tour.includes(zoom.id)) unzoom();
  for (const button of document.querySelectorAll('[data-tour]')) {
    button.setAttribute('aria-disabled', String(!tour.length));
    if (button instanceof HTMLButtonElement) button.disabled = !tour.length;
  }
  layout();
});

/* ---------------- 2. about ---------------- */
function renderAtlasStats() {
  $('n-fam').textContent = items.length;
  $('n-areas').textContent = D.areas.length;
  // Keep the release's four pre-rendered counts until verified scores arrive.
  if (!pilot.loadingScores || !$('stats').childElementCount) {
    const stats = [[items.length,'Problem families'], [D.areas.length,'Mathematical fields']];
    if (pilot.config_feed) {
      const sizes = items.reduce((sum, item) => sum + (item.config?.configurations.length ?? 0), 0);
      stats.push([items.filter(openForSubmission).length,'Families open for submissions'], [sizes,'Public configurations']);
    } else if (!pilot.loadingScores) {
      stats.push([items.filter(it => F[it.id]).length,'Families with public constructions'],
        [items.filter(openForSubmission).length,'Families accepting submissions']);
    }
    $('stats').innerHTML = stats.map(([value, label]) =>
      `<div><dt>${value}</dt><dd>${label}</dd></div>`).join('');
  }
  const trackLabels = {R:'Research candidates', A:'Algorithm benchmarks', C:'Replication controls', E:'Pause'};
  const trackColors = {R:'var(--strong)', A:'var(--over)', C:'var(--gold-d)', E:'var(--ink3)'};
  const tracks = Object.keys(trackLabels).map(key => ({key, count:items.filter(it=>it.row.track===key).length})).filter(t=>t.count);
  document.querySelector('.mix').hidden = !tracks.length;
  $('mix-bar').innerHTML = tracks.map(({key,count},i) =>
    `<span style="flex:${count};--c:${trackColors[key]};animation-delay:${i*.12}s"></span>`).join('');
  $('mix-legend').innerHTML = tracks.map(({key,count}) =>
    `<span><i style="--c:${trackColors[key]}"></i><b>${trackLabels[key]}</b>${count} families</span>`).join('');
}
if (pilot.config_feed) {
  configPilotCopy();
  if (typeof agentPicker !== "undefined") agentPicker.mount(pilot);
}
renderAtlasStats();
if (pilot.data_kind === 'ui_fixture') {
  $('data-notice').hidden = false;
  $('data-notice').textContent = '· Co-test data. Authors and model records are examples of fiction';
  document.querySelector('.foot .wrap').textContent = 'FnBench · Fiction test data';
}

/* ---------------- 3. published model and author results ---------------- */
const mean = values => values.reduce((sum, value) => sum + value, 0) / values.length;
const chartColors = ['#c8911f', '#3b6fe0', '#1b9aa6', '#8a6bd1', '#e07b3c'];
const generationTitle = {historical:'Historical program Retrospect',current:'Current model runs',rerun:'Run again',expansion:'Expansion batch'};
const modelGroups = new Map();
let modelGroup, selectedModel = 0;
function configureModelGroups() {
  modelGroups.clear();
  const cohorts = pilot.official_feed?.model_leaderboard;
  const rows = cohorts ? cohorts.map(cohort => ({
    ...cohort, cohort_id:cohort.generation, model_version:cohort.model + ' · ' + cohort.effort,
    total:Object.keys(cohort.scores).length, coverage:Object.keys(cohort.scores).length
  })) : pilot.model_leaderboard.rows;
  for (const row of rows) {
    const key = row.data_kind === 'historical_reference' ? 'history' : row.cohort_id;
    if (!modelGroups.has(key)) modelGroups.set(key, []);
    modelGroups.get(key).push(row);
  }
  if (!modelGroups.has(modelGroup)) modelGroup = modelGroups.keys().next().value;
  if (!modelGroups.get(modelGroup)?.[selectedModel]) selectedModel = 0;
}
configureModelGroups();
let selectedProgram = null;
let curvePrograms = [];
let currentAuthorFamily = null;

function conditionText(row) {
  const c = row.conditions || {};
  const fields = [
    ['Budget generation', c.agent_wall_seconds, ' sec'], ['Operational budget', c.solver_cpu_seconds, ' CPU sec'],
    ['Memory', c.solver_memory_bytes == null ? null : c.solver_memory_bytes / 2**30, ' GiB'],
    ['Thread', c.solver_threads], ['Every question generated', c.generations_per_family, ' Numbers'],
    ['Seeds per torrent', c.seeds_per_tier], ['Develop tools', c.generation_tools],
    ['Development of networks', c.generation_network], ['Run the network', c.solver_network], ['Score', c.aggregation]
  ];
  return fields.filter(([,v]) => v != null).map(([k,v,unit='']) => k + ' ' + v + unit).join(' · ');
}

const modelStudy = {"groups":{"shared":{"count":97,"t600":[{"model":"Astra","mean":113.04279850594303,"above":48,"wdl":[38,56,3],"cross":68.04123711340206,"rank":1},{"model":"Sol","mean":110.3388196273767,"above":47,"wdl":[3,56,38],"cross":31.95876288659794,"rank":2}],"astra":[{"model":"Astra","mean":117.03444040887872,"above":51,"wdl":[43,53,1],"cross":71.64948453608247,"rank":1},{"model":"Sol","mean":110.3388196273767,"above":47,"wdl":[1,53,43],"cross":28.350515463917525,"rank":2}]},"Open":{"count":62,"t600":[{"model":"Astra","mean":117.36364918245005,"above":35,"wdl":[26,34,2],"cross":69.35483870967742,"rank":1},{"model":"Sol","mean":114.69988193112641,"above":36,"wdl":[2,34,26],"cross":30.64516129032258,"rank":2}],"astra":[{"model":"Astra","mean":120.59905537823943,"above":38,"wdl":[30,31,1],"cross":73.38709677419355,"rank":1},{"model":"Sol","mean":114.69988193112641,"above":36,"wdl":[1,31,30],"cross":26.612903225806452,"rank":2}]},"Near-optimal":{"count":18,"t600":[{"model":"Astra","mean":117.08287554096087,"above":13,"wdl":[10,8,0],"cross":77.77777777777777,"rank":1},{"model":"Sol","mean":114.92477363102165,"above":11,"wdl":[0,8,10],"cross":22.22222222222222,"rank":2}],"astra":[{"model":"Astra","mean":120.8444047894662,"above":13,"wdl":[10,8,0],"cross":77.77777777777777,"rank":1},{"model":"Sol","mean":114.92477363102165,"above":11,"wdl":[0,8,10],"cross":22.22222222222222,"rank":2}]},"Solved":{"count":17,"t600":[{"model":"Astra","mean":93.00667329572204,"above":0,"wdl":[2,14,1],"cross":52.94117647058823,"rank":1},{"model":"Sol","mean":89.5780528686654,"above":0,"wdl":[1,14,2],"cross":47.05882352941177,"rank":2}],"astra":[{"model":"Astra","mean":100.0,"above":0,"wdl":[3,14,0],"cross":58.8235294117647,"rank":1},{"model":"Sol","mean":89.5780528686654,"above":0,"wdl":[0,14,3],"cross":41.1764705882353,"rank":2}]}},"full":{"count":515,"mean":114.30501355758213},"families":{"AC04":{"version":"ac04-json-6808fdf9c36e","sizes":{"25":{"status":"Open","sol":["20131b386ea7a22834c7d4920c409788663fc138dad0a56c46a94c2a4672b168",100.0]},"28":{"status":"Open","sol":["83da461abbedc5527566780cfb1cc21881c0d31e372462de33f27815ab63cc2b",100.0]},"32":{"status":"Open","sol":["6d55670b53e80bc7357d97a1f3ad6755c74a2855227b8e71659281ba746e1c8f",100.0],"astra":["2f9ee3cfdf18f5b162c0a82bce80dd6c784f06cc4c9e5f3ab8e8ed2ab7006828",100.0],"checkpoint":[100.0,"valid"]},"34":{"status":"Open","sol":["79354adeb1cb76d3a6526ec73144d96f82921c69288174496d4a9779b4d35aaa",100.0]},"36":{"status":"Open","sol":["f9acc9fe99487e7d115342276b47705af1dc65b56e92ed3ac1d1333319db4afb",100.0]}}},"AC05":{"version":"ac05-json-7c105f4b302a","sizes":{"13":{"status":"Open","sol":["32226c248cd13072899e5c4485c78c9b3dbb069f6c7475861d4a7f5053397662",100.0]},"14":{"status":"Open","sol":["2599b79dcd7602d6aedff06e4cf4ffa9835d3377efd53e6e91a8acc0edaa351d",100.0]},"17":{"status":"Open","sol":["17172a8e1fcfc90eb718a6e8f73c7a9544386cf4753505bdc362a0a956258edb",104.44279334439935],"astra":["b547bf0bbe02fed1f8d9b4df6a7cadc7579551eb21622f88605168462e9810e7",119.35786107789288],"checkpoint":[115.8708069903698,"valid"]},"21":{"status":"Open","sol":["6df861926b29f9204798c557eb416a05cdb4dc96f56bb3ea7b372267c751f716",114.98766604439624]},"22":{"status":"Open","sol":["407973a624dc7a1cdeb7ef1b019cf4973db1c2018c780f86deb5f00331283250",125.43284087313039]}}},"AC06":{"version":"ac06-json-e4572da49257","sizes":{"314":{"status":"Open","sol":["351e25b0c093ef11ed993731b6e6d13f0a36778be7fe2051cada6482f9fbc32e",100.0]},"378":{"status":"Open","sol":["1ebaa7e480900099a607128b1eaf1341d512d852c9634da851d8c33dbca9f1d4",100.0]},"408":{"status":"Open","sol":["22a39e5b319765e44e61b186c51a7b8f6322710cac59d5e37ff595da8658780a",129.54558835261713],"astra":["fdf17a86b53927d8f6d4382bc2407a1616a0e030f406944d5480ca7a70f07080",129.54558835261713],"checkpoint":[129.54558835261713,"valid"]},"537":{"status":"Open","sol":["6f79aa021d16bfd8c53bd42fcb3309edf3af3c87252acc09ab8634b3b8aa6238",100.0]},"748":{"status":"Open","sol":["f47185ad8c3622efd8b863d1e07e0ba09b8d0ffa4fb61df4939460928ea69996",124.79275134435855]}}},"AC11":{"version":"ac11-json-229630c6be22","sizes":{"15":{"status":"Open","sol":["f3b7621df30898cf5b03c4b283dbb5df9d7097be54aa594c0dfa0edb41e65e5a",119.79393776119089]},"16":{"status":"Open","sol":["375984456023f8723f7a100117f8c52469c7de737afcf5176eea9f307d160fd2",144.763572640001]},"18":{"status":"Open","sol":["71c6856200a9dbf0a04511fa9958cbff2dd558bca8ebb8b905fec054ad12dc9f",116.99250014423123],"astra":["c82af09d878f4236c26e2082b1a448f4660f8cd655f09f77b5b7c3a47591d569",116.99250014423123],"checkpoint":[116.99250014423123,"valid"]},"20":{"status":"Open","sol":["deb07f50e7a811b860ee805c2b9d0fa3049e3fc1679e1d263bbdf2f4fc6c5bbe",121.29937233341984]},"21":{"status":"Open","sol":["c7d6a2769a7c51348698b0e77b6d952436824b9e2b75508239927c2e21a0bcb3",114.2957953842043]}}},"AC12":{"version":"ac12-json-41b412078bce","sizes":{"23":{"status":"Open","sol":["54504e8386024b0765d1a5878b1ca70ca8feeb19de0f4fe54ce8f593c606a994",100.0]},"24":{"status":"Open","sol":["d45257ee9398df3051bea33848506db5d3b22733e1ce7c13328ff4944709a0ee",100.0]},"29":{"status":"Open","sol":["fea045e67afcbea64accb4fe395a34026e5dfa594ecaee009c72affb07f99113",100.0],"astra":["b187aab4fdaeca1bc58119f0213aed0d8fe2a07aa350b9757527d9ff1598e497",100.0],"checkpoint":[100.0,"valid"]},"51":{"status":"Open","sol":["42e0d84458adcb123d19b33a63f66365ad753004a30aac7afa33ae4b65942afa",105.98177743014524]},"79":{"status":"Open","sol":["a353dbc0b51bb3c84d5211ce8cd2e3ee30a5e930e10beb885f1cbb86df73afc8",106.15392236103061]}}},"AC13":{"version":"ac13-json-d7ea24ac60b8","sizes":{"529":{"status":"Open","sol":["1167cfd9ad61c234f58e44f393c5c55ada3dda928e5585fb50161dc1d78b8cdb",100.0]},"602":{"status":"Open","sol":["35146d0afe903c93096a78a7757ec51cad88e628d967749cb1e2557a2ff6cf24",100.0],"astra":["e90edddffc64b632d60ba531040ea432d9400f91e2141ce0e7d2e5f22542da73",100.0],"checkpoint":[100.0,"valid"]},"1223":{"status":"Open","sol":["25e8994df91e3bbeae2e3c9a0291aced6f770da887769f807187f0af12edffdb",100.0]},"1900":{"status":"Open","sol":["df61fac4241f01e07903438186050c538ec14bdbf81f202361b85be50ae4e9eb",100.0]},"2091":{"status":"Open","sol":["63b067ce4a4d5520c7c857d03aea888835e665b1b7361efd5543b5b3d10bcb02",100.0]}}},"AC14":{"version":"ac14-json-df5128ad500f","sizes":{"222":{"status":"Open","sol":["9d83717db440cd58c1bda7eafd9a13fa276c905b4b790f2aa0d11a6065d819e1",80.73549220576041]},"255":{"status":"Open","sol":["a28f61928b628badeb2f63244e606759b43b31c14b3ff1c52560bd74639b0336",216.99250014423123]},"400":{"status":"Open","sol":["2c4e1ccbe1fbdb6055b84349ae1b4e0a1d9b410df20c33ec1747e3ecf37747c7",190.68905956085186],"astra":["427c326eb6913321fb1981a92d6f1856e1dde773f32d6e52ae045634f9a1c820",190.68905956085186],"checkpoint":[190.68905956085186,"valid"]},"418":{"status":"Open","sol":["906f50953c7ea2488361824f0654d6f4145b5d1c677f200528e10bd27f4acb50",258.49625007211563]},"444":{"status":"Open","sol":["e2506153b986e2fef8ec8b507d19253ed2da272aaf5b2a3ba5a59099dfe72e3c",216.99250014423123]}}},"AN01":{"version":"an01-json-6b919caea768","sizes":{"48":{"status":"Open","sol":["79de8a475be5107aac119a39462db26ed7b09a265a5b1e9d995d9d4ab31f14ae",171.18092808887835],"astra":["7b894685ac921523fea286d4cc6f78b34564fd12445525aace7f5e3807885bfe",171.1809282892956],"checkpoint":[171.1809282892829,"valid"]},"56":{"status":"Open","sol":["0c750cc5de8eb55b0ab5bae23c1b0a3ed20c246e5f79d345c1f3bff165c43423",129.445213553408]},"69":{"status":"Open","sol":["5f20693a6f0bfd092b4ccc699812e631436f59e302ca82c953872544c3965e04",164.14390144569555]},"80":{"status":"Open","sol":["20236b4cf97cbfbd7dca7d59f541259e77de44a925c921bcb4a46a472754a48f",242.0177773368951]},"124":{"status":"Open","sol":["4511412e3cd526c8cdfa4bcbfa8b8d84b7e4e662de65109bc4193129f1c19664",99.41029080582206]}}},"AN02":{"version":"an02-json-75f65e01cfd8","sizes":{"72":{"status":"Near-optimal","sol":["c34d8fa9867e8004d89468f61d295bead3179e0ea072f4dcefd9790b7cc98cce",100.0]},"76":{"status":"Near-optimal","sol":["775eade69c8686a5e6010d4c61072cf5846ee26d42906ca2bee57c641547aa74",111.5477217419936]},"77":{"status":"Solved","sol":["c6a019742d84489af31b6385f1fd8fcc96e6f82334d51d32aea0493061906eeb",0.0],"astra":["b62f5da761acced26641155f1d9895ab47cbbabfad7c7489c01a91bea5c53592",100.0],"checkpoint":[0.0,"valid"]},"89":{"status":"Near-optimal","sol":["4d2cffb237f521f97794ff0ff3428910ea00e173576fa0822b6fa06ba283d323",111.5477217419936]},"91":{"status":"Near-optimal","sol":["f1f409cb23528af3d8cfc49128cba522c6d51100fab1d9df86008f005de05aa8",109.95356735509144]}}},"AX11":{"version":"ax11-json-db3624dc0b9b","sizes":{"720":{"status":"Open","sol":["450424fe84bc9cfac572472c397b2490f9215d3da06e53438ef819cf294e424c",100.0]},"1440":{"status":"Open","sol":["b43af0fa8a64b277542f493850436652b66a03a06d73cd3bd5fb36ccc27bdde2",100.0]},"3360":{"status":"Open","sol":["c22de39995b03048e1f0cdde0a97ffbd8f540e7aaa77901ccc8bda3352ae4371",100.0],"astra":["62ff73a01be5f6f9d3954be3c35433b55888521bbb8eb669447ec0c9cd84706b",100.0],"checkpoint":[100.0,"valid"]},"5280":{"status":"Open","sol":["64cbba6243eed41d1b73b0ba3220e300b63c485c4f7a4e196a777ed875464ace",100.0]},"10080":{"status":"Open","sol":["66a08b04a948e3aa2056d2e813937edde82c0df49f1ad0fe8af4453f57f01930",100.0]}}},"CD01":{"version":"cd01-json-6c354f4fd50f","sizes":{"15":{"status":"Open","sol":["dbca09cb66b28c749ed1bd85f47447fb7ac14acbcaa6d63b205be716b79f31bf",102.30836131130413]},"17":{"status":"Open","sol":["0603cd4f9377ce357e2d21f2f40035c4b7d47c6452314399a6c0a8da5803bd75",100.0]},"19":{"status":"Open","sol":["cea6504db75bca9534b3ddffaa22ec26ef1be69cee23b36c294d6aa045ff0d85",100.83634729346267],"astra":["81b66a14f38834add87a77d13272134c480121a5c5d3ea8745754e1446dc76e0",138.10901673555063],"checkpoint":[123.90711624830783,"valid"]},"21":{"status":"Open","sol":["250fb317db09549e68bc6ee6c3d6c3e9bfb223884c0c97bcbae46588b32048a8",102.23678130284546]},"23":{"status":"Open","sol":["4887342e69c0a992997a290ead0d25eaf26b2fc58c18bb93a0eb712db57afd2c",113.30615297915898]}}},"CD03":{"version":"cd03-json-56d9e8b722d5","sizes":{"10":{"status":"Open","sol":["88c52b1759d3f989f71f8368873f69064e4c5528047351a1bf8d6450f21e5157",134.39544012173613]},"11":{"status":"Open","sol":["f206d10fdf1306578b1c97d42da2f3a01c5b431ec546644dd55b28a0532a2b92",131.19440063147402]},"12":{"status":"Open","sol":["847f4fc97fc5df5db678c378e904cdde8ab1039442a2f070e75780bfe9a72d9e",124.57564144019582],"astra":["1137dadcd02ce7c8501fa0b63a6a54132c4d75eb8fe20f29d6274eb5542e6d06",137.85116232537297],"checkpoint":[131.3660478903762,"valid"]},"31":{"status":"Open","sol":["0ee8a23164cef33e13651775db5e579e649972d7e746d69a077257e3bb3dffdb",113.6419198226595]},"33":{"status":"Open","sol":["919e6c539811e6d6e2d87646076beb51e2bd476b13f22115a76a6fae3c8e712b",114.72259531831779]}}},"CD04":{"version":"cd04-json-f7727203033e","sizes":{"16":{"status":"Open","sol":["37772d0275c042b21deeadae6425442b45584821e8bb806e6e25f6153c505b94",100.0]},"17":{"status":"Open","sol":["0fee3da64e71f41b44a9bab8aff9645e707f06c23e14bd768f22a26a3df96d2a",130.3114260405338]},"18":{"status":"Open","sol":["bbc80cbb1463a071a6d680b5869f32b7550ab151b05d7fb586e86d9a27a0da69",120.85706394204468],"astra":["4765060f04f9e786b4714ac9c5976ac9efea743b73f19fcf1d85bda61d1738b7",142.21142664759668],"checkpoint":[130.59058129114644,"valid"]},"19":{"status":"Open","sol":["a9230426192219b0e1b73e224e8bbd57be0adeb8d30c5f94c9b74ea927b8d03f",110.61083274744006]},"20":{"status":"Open","sol":["1ea6279eff2c9a8be111dcbc83aa09e1dca837c2e111d3d804b84f2bba22e422",110.23826306482239]}}},"CD05":{"version":"cd05-json-d093044c20fd","sizes":{"15":{"status":"Near-optimal","sol":["ba58971adf17c354adeaf27049e4f5497ec2294127d0d0fa7e87f587fcb49c42",200.0]},"17":{"status":"Near-optimal","sol":["d0d94abad5306e4e086428ac80e851f211239364d56316101a99c5f64ee2975d",213.7503523749935]},"19":{"status":"Near-optimal","sol":["36489deb6a8aa8c266d01118a827af4c605d222d88904c5a0ed54d626df609b2",226.30344058337937],"astra":["cd144bb3e19372f14961fbf68a36d14fb6d83105a914f4025cc9b533da59f310",226.30344058337937],"checkpoint":[226.30344058337937,"valid"]},"21":{"status":"Near-optimal","sol":["1d2c92e3b33defb2420143003057b37db8e8e83141905cf3f55651e68bf629e7",227.3018494406416]},"23":{"status":"Near-optimal","sol":["74556e2c968c65b6e3e4652eeccf5ef0efc0d5ead7a2935d3810b3a30748b5b2",232.19280948873623]}}},"CD06":{"version":"cd06-json-f708125d5250","sizes":{"34":{"status":"Open","sol":["202e24694ff02be95c81bfe9013d1059de88359417e539be16d9b6e03ff3ea37",111.51121168129289]},"38":{"status":"Open","sol":["d5b1f7351abc84ad100f17267582e0437c36988a2c481f39ea0a188528d4dcbd",122.39140510526026]},"42":{"status":"Open","sol":["e75ca8750c89d0f4ebb68e2eb2cd712dafe85cbcd32f3b37df10a0e2b88f62de",118.9134259145245],"astra":["946042531ce6241ce65d7fb1caff6336b75a01530b53958bbaa0ff5b0cf6c58c",120.90112144590759],"checkpoint":[120.90112144590759,"valid"]},"46":{"status":"Open","sol":["ca8bb0092fe873d87f6c874155fe2c3ecda5749ee411757022258a40a7453497",129.02952645158368]},"50":{"status":"Open","sol":["16114671a0a0eec5926622a5f4d5644cbd15ca35514062feec4e39d59f0c5dcc",120.75180769825455]}}},"CD07":{"version":"cd07-json-05a68198671f","sizes":{"11":{"status":"Open","sol":["793ba0e53039e0734ab0143542c4b067932ebd4250869f1b28b81ddb7118787f",100.0]},"13":{"status":"Open","sol":["ea7f5a42ffa992213721a86136239de5614eca144f40bca7552144af63c826d5",100.0]},"15":{"status":"Open","sol":["685caffdc4b89e3110f3a6546cd95460dca8c392c75b6147f901aacffb9299f8",100.0],"astra":["d51c101e90ee3a131b68416c165d2478253893cf16a0fd13e8c5982d7fa0f7e0",100.0],"checkpoint":[100.0,"valid"]},"17":{"status":"Open","sol":["db201f92c4cc84129b514cbfb76b92ed605cbd1b9a1300d4d991c345949d1e52",100.0]},"19":{"status":"Open","sol":["fe146f6455258e019f5f15e27b0464cd8df5d26b43061e41f59c3d18ce414871",100.0]}}},"CD08":{"version":"cd08-json-eb5a9f48c5b3","sizes":{"18":{"status":"Solved","sol":["9de303200e0e85243540f33d05d18cd6e05469fa167eadcfc5e869b3b09d3ec7",100.0]},"20":{"status":"Solved","sol":["89ec6bc1676ea103a83498d06aaf1bd804cd3d659d81dd3f0cc88cc47dc92e9d",100.0]},"22":{"status":"Solved","sol":["89bc54c419de157616a92a68609d637974b1b7ff43e6ba8e49bfdd60ed99ef5c",100.0],"astra":["07f7db0a97323c190297e129fe472bac94d436454197bd3dde5f7cb6a5ddf94b",100.0],"checkpoint":[100.0,"valid"]},"24":{"status":"Solved","sol":["643bcaed66b75fdacf5ab39208d9556cf5462c7ceed0ae085373403d04034e80",100.0]},"26":{"status":"Solved","sol":["a2246dfc7f3ba6e09f317427099eeecefa031f36d878379ba1314c0d46d31882",100.0]}}},"CT09":{"version":"ct09-json-6d168474c58b","sizes":{"18":{"status":"Open","sol":["0be6dc9244fa4ccdfaf872245ba68b41d8b06895fe9b101d53d8e91d445d9814",118.44245711374275]},"21":{"status":"Open","sol":["54fb27af5dfef5f08abaf4a55a76973c9577eaef31bfa5f59d03deab9d75e236",134.00754415976218]},"24":{"status":"Open","sol":["24d6857d921eefb8964daff93f47ba17e28d7ec06c24bf604ab13319ea6c4a6d",100.0],"astra":["eebc29a0f05d623bcf9706ff5b73c3beb807f19a74bb08a1cb00c73eab844c65",100.0],"checkpoint":[100.0,"valid"]},"28":{"status":"Open","sol":["e64e2062fca7c0fcc0b1a8face340fc4f507b1383f9c12efd23995cef9afc1b4",105.58532347335175]},"30":{"status":"Open","sol":["0ffcf0a7bdedef5449725946f63b64dbb109460a2532e33b8be0846b17b341ba",137.6148485885249]}}},"CT14":{"version":"ct14-json-70c20c981d3c","sizes":{"13":{"status":"Open","sol":["b653db671f7c49a03e9a0741f2b022e5a3db0ca2a36aea458558bcad771fe367",100.0]},"14":{"status":"Open","sol":["7c35dd210d30e0446bc872c4ba2f00da6b6db6d9bdfe2a8f2c70cdc72a839169",100.0]},"18":{"status":"Open","sol":["4e7470695cf0aca6fc7ca7cf4ad10c28ff639eeaa973725c538d2b432f681dcd",100.0],"astra":["f6afda155ad3bf5e228c254f359feccd7dd4dcf2a4c12f47f49080e8c89895bb",100.0],"checkpoint":[100.0,"valid"]},"21":{"status":"Open","sol":["12c497923949badb3cc663244ed344046465ba8b03738e75b5892ae597b5687a",102.56648833933471]},"23":{"status":"Open","sol":["1a1060fc18b6ab6b518ae0b69a7a69094e1d2300a6061182a0a4d45ccafbeb25",126.87783883685977]}}},"DC03":{"version":"dc03-json-11571fb2ba95","sizes":{"140":{"status":"Open","sol":["78477033f496c5b82df1ce5168bf636489fd8c8449c4fe202ea8bcf2401465dd",104.0953390300991]},"300":{"status":"Open","sol":["9d1e9f74560067311d8c11fad5175633fde4c3aad85b8f41b135bac046daac11",114.19547700851585]},"371":{"status":"Open","sol":["685219260386680441f6d0623a29f84497356b2ac306eb802737c5af32416bed",116.18573791548401],"astra":["50f1ea4b527627d2a9ea8c23c6ffe9681907365baeb3c7f39e093ac3ef02785d",117.21007048119709],"checkpoint":[0.0,"invalid"]},"499":{"status":"Open","sol":["d0d24c65c2767b117cab5d5353d621af31e6c7a0bc28e460cadc256ff469400b",115.79725105462182]},"540":{"status":"Open","sol":["724fabd18d7a168727d149c28301bb6aa38ffbabcf4d903bc8de5b0658031167",103.02101169765946]}}},"DG01":{"version":"dg01-json-10d22dbbe13f","sizes":{"101":{"status":"Open","sol":["79acf94eb455fd61d766cac17dbcdfb1648c5d6bf59fb6f27e8f1af96fafd749",100.00000000683035]},"103":{"status":"Open","sol":["cfdd7e242d666f1e8a235d66f948ba111de2ecc7499449fee17693f9e368b36f",106.64143045187082]},"105":{"status":"Open","sol":["955a0a01df70b5c9ee1833cf229485704cefd0ef2c1e13cf31dbe2e346efd030",101.81701553945359],"astra":["dc79e2188bddade0d5891c36e3df72aea8f196f95198699d6a2712828cf9e949",111.02194492782117],"checkpoint":[108.97275231974729,"valid"]},"107":{"status":"Open","sol":["402465ac68328e8af063441511bcca36d9bdba29ad1d5afc5e42681a251b54f0",100.17274693290275]},"109":{"status":"Open","sol":["84b432b18acef8d67a80e4549ae3e364849ce0a5a2b569dbfe622e5f7c150d7e",110.7469216972981]}}},"DG03":{"version":"dg03-json-b4248559e4c1","sizes":{"23":{"status":"Open","sol":["e4dc1bc1b3df22990326bd7e6d6184a964326596f26a263ccff6e203ef32325f",100.0]},"26":{"status":"Open","sol":["e263c23cc5675e95f82feac8d67a65b1d70f93734dd2c1592d190aab62166304",100.0]},"29":{"status":"Open","sol":["3ff852373ec4e25b373c3951d28719fad814152d2e255fa7a36a00b82283e396",100.0],"astra":["ed1adea7f5fc3e82ce4613172c83acced3cf936d0fbb8e6fa1e4d1b29783b974",100.0],"checkpoint":[100.0,"valid"]},"31":{"status":"Open","sol":["e51ade944eb1df958b99ea86af3e03ba833764d8efa49099e63235342ff77f65",100.0]},"38":{"status":"Open","sol":["8cca804e0161b26c575c16f426495fe593dd07558625f5373221bef244a9f139",100.89887832272547]}}},"DG04":{"version":"dg04-json-ea9e080f1bff","sizes":{"18":{"status":"Open","sol":["4d89fe1ba917e5501ea6acbf90d637ae1c7fbb9df82dd7482081e57b9ccb8a0c",100.00000000000003]},"19":{"status":"Open","sol":["4a13882013104a1efb2fe2c835f476c01a63d81dfd8a3d67eb0d50f15973532e",100.00000002898679]},"32":{"status":"Open","sol":["6a2080c4ade4a03f57b09b9b217a35a1828afc53705a609999931e5592777369",108.75648956602593],"astra":["d9cc66d61ae256990acc2c6f151baa262698621a6383c649a310ca89d4f46c96",108.75648956602593],"checkpoint":[108.75648956602593,"valid"]},"38":{"status":"Open","sol":["2d6650400d913d20f6136c685b9372091e3e6c44f87e931322a35dac1828a969",106.18993236552777]},"49":{"status":"Open","sol":["a043d72e587a6c89623f6406484ba9b9e95e8cfa60ebf3d3a993fc90c0d9b978",106.43026124708004]}}},"DG06":{"version":"dg06-json-7b7232f7eac7","sizes":{"43":{"status":"Open","sol":["ca04c87b9934b6a9e1ad8e27c2eb234049f21e3440b8351883be0ff1af5b0ca6",100.0]},"50":{"status":"Open","sol":["3ad0caba95260fb2e330ce7a4a8e15cbf7b5861db8af566904c16821a5ecb1bf",100.0]},"69":{"status":"Open","sol":["e739c900f5c7323791bc816e64f15835fb6dbf18b04e4c07ce9223b73ff5a214",104.1820175694627],"astra":["ec4c2bdb691cf4167634c3d9e1ed4aebb1e4486b05494531b42ce643a78e852c",104.1820175694627],"checkpoint":[104.1820175694627,"valid"]},"72":{"status":"Open","sol":["a761ac6f4f4156de9da245ac666e7cf296824b4276fbacbb3417ea1b2247e317",102.04641025597157]},"81":{"status":"Open","sol":["585265e3a4abd096781f9549bd594f0687d57cac8241748ab995dd5ff730d18f",101.7487426728841]}}},"DG07":{"version":"dg07-json-v1","sizes":{"104":{"status":"Open","sol":["eb0f69f32f969f21f068a104fa81cfd8e433110e90f8932f57f8b5a5860a6067",103.1478231473168]},"110":{"status":"Open","sol":["6ccc95bcb0dbff2c7581fcc011447a19b20282d24ea89566616aa9d8be7edcf6",100.93378645793362]},"111":{"status":"Open","sol":["af0b68c9299d41e9227227f0e9c786cbffd1482023635040e3e1f25445e38912",100.0],"astra":["7022ad472e5f0a6ed7eb32c9bb41bfd121aeb3e62deca49c680d6f020b1b87d8",105.44477840223765],"checkpoint":[100.0,"valid"]},"123":{"status":"Open","sol":["5e8301df342e3b15963c8e10bda4f99f629b2c28e8f1fb3373a59e6b6affc61f",100.75732197048008]},"127":{"status":"Open","sol":["2be37214ffb0e0f978ad20fdc84fd5367ab0b49d71869b843f56167d4c93170c",100.7341975341168]}}},"DG08":{"version":"dg08-json-838b8258ce6c","sizes":{"22":{"status":"Open","sol":["acbfee02c00f4c3f70ec808f903450e025b7c565159c6feac063cb1c74b1213a",111.5477217419936]},"29":{"status":"Open","sol":["436a13795fd71ce5fd9b3fef81156bca14a9249e9ce8885d3ba59697b63cb1f2",105.65835283663675]},"32":{"status":"Open","sol":["90d43394cb13bf736b946a4740af4381f6a15c99d63e5855037f725ec6384f45",103.24214776923775],"astra":["ce384373cd971271399f85cbb4166a5f2f938b5ce45ee5e086d20211a5dc0d91",103.24214776923775],"checkpoint":[103.24214776923775,"valid"]},"42":{"status":"Open","sol":["89af81e59a32d918fb3440d368a002d265febfae2473b579ee1e972800ecf853",102.21957461141962]},"47":{"status":"Open","sol":["96eaec0f2c7b00f311c764687068923e248aed47043eeda46ad8e23055cd7cf7",104.3068721891886]}}},"DG10":{"version":"dg10-json-540aa2efdb85","sizes":{"65":{"status":"Near-optimal","sol":["3135d1850e3b3fb16007fa4d56a0043b88f066a3cb110c391e0ea7201effda2c",100.0]},"69":{"status":"Near-optimal","sol":["b5747e9ad045c64631c352b5a940e53851802d0ea7149c3fe02b1e1bd5b59fc2",100.0]},"81":{"status":"Near-optimal","sol":["6b03887ef16087cfd51f86be871c194ad849e3ee54a8748754fc08e49c686fc9",100.0],"astra":["53455e7ba65a7a0a79a5739eee1d72be52feec5cda659707bec58bce3c17168d",100.0385572079396],"checkpoint":[100.02313556130933,"valid"]},"111":{"status":"Near-optimal","sol":["e13376d8fadc741cfb0ea4242b009c447e801e4a4052589933718c6fe69b39fc",100.5460629172016]},"117":{"status":"Near-optimal","sol":["3df555ae0a7d20d3cdc78bd3d898c0872977a084a95c362fe447260620fa1468",100.35850821890938]}}},"DG11":{"version":"dg11-json-769528969728","sizes":{"25":{"status":"Open","sol":["6c1f5d5da2ba2467a377deb773699bd1d61adf645bd932cf7db14082ffd87b4a",100.0]},"34":{"status":"Open","sol":["2a179b68bd6b53fc9c53b3c2e5cdadbd68045a8d84bd9efdcdd5f1aa780f9010",100.0]},"47":{"status":"Open","sol":["bd64ad728fe5764e64df139e6731e3eb23d0709ac2e5eb1c7cb4eac60951bf89",144.74589769712213],"astra":["7222ce29f398c0850eb805c0d3916fe51f2dab461b674ca1ad9798588132ee0f",162.80312226130422],"checkpoint":[162.80312226130422,"valid"]},"64":{"status":"Open","sol":["1f8feab50dc77eb5106cd3dcb7f14aadb0a569bd429e81c628a02ba9ba4ec410",100.0]},"100":{"status":"Open","sol":["347359e8ee05813bf6fa1cd49704c3f2f5538545bb601ab1002ada668a7db20a",100.0]}}},"DG13":{"version":"dg13-json-35e33fcc912e","sizes":{"38":{"status":"Open","sol":["120ed015037b6c08bb324ea28e0fc0b3bcfec02f8589ce9f018c2080ee3c3cb5",261.1399263946915]},"84":{"status":"Open","sol":["95733ae109ac8bd245b964f8f5d929395d05e9a4cc1fa40c162a9d078d390a4b",149.18530963296746]},"93":{"status":"Open","sol":["25dfb5975fe825e3f4f2d4f809cf9cbf0fa13cae436c7513cbee0ff2164a5984",145.60647675388986],"astra":["1393628d7621f2ee320c11fc4d34fc4f7e5094e0f83798e24bd13beea43134b6",164.5335118700638],"checkpoint":[157.25787762653238,"valid"]},"137":{"status":"Open","sol":["18051ab4b8dc41a8c4af6582aa6a178871c200eeaa316db2f068ad892bd108d1",138.09486086995628]},"143":{"status":"Open","sol":["f3f68d8507d4568b101dbc5ab1e5cd7f624c22673d7441df0bd74e51e8e68b2d",129.4904921120816]}}},"DS01":{"version":"ds01-json-b017a8cc7ed9","sizes":{"101":{"status":"Near-optimal","sol":["0282d8b36bc8e3a4d2d7e6bc455a7f0feb5751d6a0d70d554bdc18f7a0b05e2b",121.72072066224689]},"103":{"status":"Near-optimal","sol":["a676dda463c03bb4fa6ee302ee80ab50a01ade69b29f913bd25cc03083971788",119.58513030177923]},"105":{"status":"Near-optimal","sol":["84e3a3729b5fdedfc94bab3f42009f4cf5f029b97ef3c2f0847685cc5ee1518b",121.59498165823476],"astra":["f3bc110ed0a6814ec4cfbeec2f3d175dc3e5503abda63b0c8fdab88842b4dfec",121.64265632646615],"checkpoint":[121.60690180234539,"valid"]},"107":{"status":"Open","sol":["e550077da155a94d2ef4b481a4b518efbf69f69ec54fd025590254661767c2ec",116.50504389257004]},"109":{"status":"Open","sol":["fd253cd4dc079c69a3a09eb9e48918352efde66670803cd29abb2e98b78d28b7",118.79090051393504]}}},"DS02":{"version":"ds02-json-92de455710bf","sizes":{"28":{"status":"Open","sol":["72acace0f2aab7bde55c3cbb9e37fc5de221a66521e29d64854342e545c40727",100.0]},"33":{"status":"Open","sol":["5fefbd2d63d307fef215985a7d5fbde66ed36671d490c7d899ec0b2591a2a7ef",100.0]},"35":{"status":"Open","sol":["fde319eedc3fec1b91e3b0312e522b3280f3fc920e7275d5ca162e4ffde38087",100.0],"astra":["483532a05ccee9ce58cbd38a9db01102c7919dae4d2fac0a7f870929f5bed0ee",100.0],"checkpoint":[100.0,"valid"]},"36":{"status":"Open","sol":["f25a82244896bd5f1b976fda4355067236ed4954a8354a6c1d5aca18f331ccfb",100.0]},"47":{"status":"Open","sol":["6ba461863900d0b60453bc7f09a59756b3e386d80cfc557eee99d82dec36513c",100.0]}}},"DS03":{"version":"ds03-json-695b14f47466","sizes":{"29":{"status":"Open","sol":["aff92a2563cf42d68c90acbafda416b311819c89c0c4998ddf08b3b459f5153b",100.0]},"33":{"status":"Open","sol":["cd2c23c98c3da452c5789ded09c3b93f56ef2cd6ad4715c685f4ca65a5f1dadc",100.0]},"35":{"status":"Open","sol":["bbb13322add4e8b6b84e0bb28d095ac1d2998f786dd7bbe3c2df6aa825dda77e",100.0],"astra":["a532b04f52ca9c249f03324111321b624925e4ac2573f3ce7c3202a31d985892",102.33325038306238],"checkpoint":[100.0,"valid"]},"36":{"status":"Open","sol":["f0e92830647449f519bd352613cfcafb3ce2d0276a481147ceedb703f2995151",100.0]},"37":{"status":"Open","sol":["bd9124babf570473a3f9f8d35842f9c2e7a26c999dc6e966de03ea8a10d68a35",100.0]}}},"DS09":{"version":"ds09-json-633dd50a9492","sizes":{"22":{"status":"Open","sol":["4fed83b5d71ea3a4ac66cdca4730acd73ee6f0bfc44fb8d8ed2baa17348c24ab",170.04397181410923]},"23":{"status":"Solved","sol":["2f8fa371ed6c6ade0acff5f37ffd79fbd70913616bdadd18897b8eccc64332cd",100.0]},"28":{"status":"Solved","sol":["b352925e30f4bd6d0c6d4c79f59895eaabe7cf84740d9f6302fe8e97a1867ab9",96.52345818393233],"astra":["bcde7eb19f61103c0ecd4b29f27798a6f1b659b06f6fc816a1225843be9b3a3e",100.0],"checkpoint":[100.0,"valid"]},"30":{"status":"Near-optimal","sol":["706de6e3a4cb5f3d5454022ecbc8ebc32f67d3371c39e08e9c4cd90b78b05418",250.25003405291832]},"32":{"status":"Open","sol":["247b1da26073245fd5fa6407778166bd83f9da138b368893c47706a12f50fe95",214.68413883292712]}}},"DS11":{"version":"ds11-json-3c497adba66a","sizes":{"27":{"status":"Open","sol":["1db48f9472cf42c4574c41e9077113972a15e37438fd436b24be2e7ef8943f5d",100.0]},"33":{"status":"Open","sol":["349c62b91f2a60dc41337ade3faf8ff9306197458e28ac98077198192ce5a0b0",100.0]},"39":{"status":"Open","sol":["3fafe056e08716e58b8e18dae8196cf4700d4a7afb781584f45c3d89e725b6d4",100.0],"astra":["0be9a2ea3472b9e33787bde779c436ff0ddf492aae6cb5728b89099d150129b8",100.0],"checkpoint":[100.0,"valid"]},"123":{"status":"Open","sol":["d077280656e9441a435c200e3953f43d6769e51101d372f45e1925a7e9ebd8f3",204.98290751796782]},"131":{"status":"Open","sol":["42b3185835a1e5e72fea9d1bfdafa299f260959acf10ce9104386506b4df68a4",217.35952190368195]}}},"DS13":{"version":"ds13-json-7cbcff3404dc","sizes":{"130":{"status":"Open","sol":["d2bc36653b8e13d1ce70311494637e2aab34344ab5126d9d027057b7c087206e",100.0]},"132":{"status":"Open","sol":["fd963609230e011236cace5f2f503e786d0d174ae314dda94c2b44f6e7afb07f",100.0]},"177":{"status":"Open","sol":["af2b5195fe93492d9eb7bae1d06c43da2fee86a42f14041c9f9ee8f7d4490fe8",158.49625007211563],"astra":["9480ca700437240449acb43f6743a186a86d4b6923a0e87b989e9756ff1ceb41",158.49625007211563],"checkpoint":[158.49625007211563,"valid"]},"186":{"status":"Open","sol":["e0be00a48b1de51ea060c6a66d2d4addb8761f71d977e11f09165635f8ff28b9",100.0]},"187":{"status":"Open","sol":["09d22aabc878f1ce5163888530bca7ddb34d65f276a6ebba01f7faeca9586c49",100.0]}}},"EG06":{"version":"eg06-json-8be0a5512e1e","sizes":{"9":{"status":"Open","sol":["b2bf0bdb23b37c7f417f2de08dcdf6a6a45a80c23f0930eea5e89f681f2680f8",100.0]},"10":{"status":"Open","sol":["543f16ca96ed118c5eb17c7c8d6762aa9d477bd9c52bfe9220352aa021dcb4cb",100.0]},"13":{"status":"Near-optimal","sol":["b978246793457ce0fd48fd3d425be7bdd190600b9ad8bac19b0d6f54b2c7ddb1",100.0],"astra":["aa836a3082321bd0d65746f4924f9497594f7fd953755df2bd18be308f13d46c",100.0],"checkpoint":[100.0,"valid"]},"22":{"status":"Open","sol":["b2f4f021b8650310f295988d074c7c297aea457aab28e1ee8b20c83f60098b30",102.1602254485211]},"25":{"status":"Open","sol":["772d9f51a908247a49ea5987174559d8f27e3b121bb0bcb82fbc539167d85cec",104.36612287961397]}}},"EG07":{"version":"eg07-json-3c06fb39f048","sizes":{"50":{"status":"Near-optimal","sol":["c9c0aad1a0deeb31751c9309f9c1ebb56359a3cadac29ab129f26189b7e906ca",100.0]},"82":{"status":"Near-optimal","sol":["1d7f50f3356a4450e2ffe0e8d431f5a88f24b7c3928093a60e0057dd5c1e2990",100.0]},"89":{"status":"Near-optimal","sol":["a9f946fe5b0d2ac01e235e2631a4ab0f3e65f19feb1551258bd05e3bcbc8b8de",140.8084738637077],"astra":["6040da97692fca3021d93c35ddcbf3bf6fd3fd955fb9c881d2693a56069e2ce5",140.8084738637077],"checkpoint":[140.8084738637077,"valid"]},"117":{"status":"Near-optimal","sol":["9743e5abd9462eb75f8e0bb5141c08a8c6f06043548be8472c712304f9e85b43",100.53731720988517]},"123":{"status":"Near-optimal","sol":["1d7554ce0620021ff30069776a3b97958d7e4baf8300cedbacc9e5f32c107ef1",100.0]}}},"EG08":{"version":"eg08-json-e9707400b854","sizes":{"38":{"status":"Open","sol":["68641ae8cc1df5cdf5bfac4283df86d045cba30941d7f13fb753068ce71e7e83",191.56078127096276]},"42":{"status":"Open","sol":["c9c1894e947fd5f2896dfc07a11405d493ceb51192828b9016afe1389461feed",176.78265578709667]},"44":{"status":"Open","sol":["a7041db019d23ca88339de552f91b8cf666abc7faafde57c1123d53f8853f49e",175.74296967259218],"astra":["73287a50fc04877855fbdb83472b86a8b4c89c71e7c4981cb1e5879f06eb97b9",175.74296967259218],"checkpoint":[175.74296967259218,"valid"]},"46":{"status":"Open","sol":["7f43900ef02e4d38b0d3447095167c74a26269f28578cc03a17e65bf1cf529e0",169.63236096688604]},"50":{"status":"Open","sol":["ddfe2f9228d6a52068e63afe00afc722a27a93aefa4d74d32efcb8cde1305ac5",169.70728670426936]}}},"EG10":{"version":"eg10-json-478333569560","sizes":{"22":{"status":"Open","sol":["98e5ba11a83d857c1c97bbbe9ad3fd9eb445ad0b6ce1973596e650bc02d788e7",100.0]},"27":{"status":"Open","sol":["0e6ff00c2c0069c22d765c43a2dd37fa330f4a23c7f133c8f20cb3840f68e056",100.0]},"31":{"status":"Near-optimal","sol":["ec11399232d54484fddddddee093829615be317526ec99764f01e46ea412016d",100.0],"astra":["37e524661b8380a764a130a7c4050a5a32a5df31837a7174c3aed1c1d693a959",100.0],"checkpoint":[100.0,"valid"]},"33":{"status":"Near-optimal","sol":["d854a5ad9062044e2d8dfaa7121ff41d159714c82130dcb91bde2cd949281624",100.0]},"40":{"status":"Near-optimal","sol":["2c1506dfbcc8c0ae8f562d3528e4060f04a9aa792959f9c41f0d95f93d9781d2",100.0]}}},"EG21":{"version":"eg21-json-74fed976645d","sizes":{"13":{"status":"Open","sol":["d466540ed4dc6671417c54790668c7a9af029044b7b1c869e71c81987846d0e5",100.0]},"14":{"status":"Open","sol":["4e3acfc16f4e7eeb34254666b50ce32fcf5a6f2c054df596ae16a8db01f8bcae",147.94511325997073]},"15":{"status":"Open","sol":["dcaef2db599b7bab9bfae976f55a08729279277318dbef4604e95b9b540de460",100.0],"astra":["929524d6058b70833cefa967d557829f5545379648f88dc5a1c164b0848dee1e",100.0],"checkpoint":[100.0,"valid"]},"16":{"status":"Open","sol":["4c8d414bfc852818df8b383eac593da8af4289646497da2b907a1ad8f168acb4",100.0]},"17":{"status":"Open","sol":["fec471efaf12c6744e5dc9e566bc01f4ec836899b023aeee8ed2a746c75a2a48",100.0]}}},"EG22":{"version":"eg22-json-f58ab442cbf0","sizes":{"61":{"status":"Open","sol":["72b95b00d8af6a045383ae731df19e12d67e72a6061949fedfa96256c058116a",106.28877059553903]},"71":{"status":"Open","sol":["75b814b5b091143695a5d9bc1d9ba015ab42432e096b35ad169f0974a746006f",100.0]},"147":{"status":"Open","sol":["ea868cc3cd3b0355ffc49497f6ec298b0d35879fc3d3081c7de1d6bfe239758c",107.22702864901622],"astra":["df66bf520fa7c08a8896ddd26d842101a7a7fd46ae2115b7c3115a4968983b4c",114.8243238662598],"checkpoint":[112.12425433755782,"valid"]},"156":{"status":"Open","sol":["2444955a442ed6eafea1023c082bc7100de0843fdd2663c25b33d093b469e683",108.1963630507034]},"175":{"status":"Open","sol":["023754f35abd86410fe90f95095097f476c92110a1c5a92e13ae495b530a7307",102.92372212250966]}}},"FG04":{"version":"fg04-json-a3a806397d7c","sizes":{"71":{"status":"Near-optimal","sol":["a94d9a343db27b69f4e801d5efe672b8ba23788195950897d0b70cbc36d4cced",100.0]},"89":{"status":"Near-optimal","sol":["473afbd34f04c70fbbdfcc38351d1f7a1f2d4f63aafbd92d0f9b9663ffea36e1",100.0]},"101":{"status":"Near-optimal","sol":["0f30dea89ab11db1cb0fdfe79537bf0787a00c1abc5d6047daaaedac3bbeb6c5",100.0],"astra":["11ce116487510d6ea555272fc2a6bb2716cbfa37dc958ae0dafe528b251c82f3",100.0],"checkpoint":[100.0,"valid"]},"103":{"status":"Near-optimal","sol":["0cc1ccede6b2c6506f5ae664e8c01a1262559be1199ab38ca6540de957f66fd4",100.0]},"107":{"status":"Near-optimal","sol":["257b35736f9aff89ff666b175b996942661f69bc99c5cba37a7c0843485e393f",100.0]}}},"GO03":{"version":"go03-json-12f19a357213","sizes":{"28":{"status":"Open","sol":["f0b707dc7b99a84756a30a1517a5c01b516b2b5036e6f34f001282a607b7fdc3",100.0]},"29":{"status":"Open","sol":["a2de47daeeba29d3c2cfaacc93cdb1f754d164abde18b37d33ff686a42f07d5d",100.0]},"31":{"status":"Open","sol":["a384f4905057891353d681ab4368f07335043e879c4d14271f5697c297f89ca9",100.0],"astra":["4c7f50902fce71fdaa80145e5c3447781d5b8007a2422c4e57de94183a5b221d",100.0],"checkpoint":[100.0,"valid"]},"34":{"status":"Open","sol":["d56506368a6a6c2594bf40cf98018c51fbc9bd1d2ab24e952d96eb7edfaf65db",100.0]},"38":{"status":"Open","sol":["5a4a77e9298869a01ee5189c1aab4e9666efe24d79eeb55b85c046d8ac201671",100.0]}}},"GO04":{"version":"go04-json-e345b2e66d76","sizes":{"16":{"status":"Open","sol":["ae81980a7fbd7ee210a367e6d291051468986f85ff52aeca4d81fe01d278b3ea",100.0]},"18":{"status":"Open","sol":["b9369b211c6f0ee63f2e3a08a16816241ef772d6bbfd9fcd4fac52af73e43d32",100.0]},"21":{"status":"Open","sol":["7a19523223892c0b6a172cf7c5b3ddae78c0ad0d61721e33e34f5c5c6bddd191",148.165178347886],"astra":["7615ef4e0808f93bb807d616f9e7fedf9f1bc008fcb5c6114b51c5568cdfbd2b",151.28127149653207],"checkpoint":[151.28127149653207,"valid"]},"26":{"status":"Open","sol":["b11d433ab389bce94c3c1d30df9bf73ecb067ed42c6a7f68ebb2d01ed2fbbbf2",106.17761975866898]},"28":{"status":"Open","sol":["d1cac62f7b988235baebe10f1b8dcd0ba4386a96061f3b12a8be85baec4f8279",139.48596173412136]}}},"GO05":{"version":"go05-json-777755a47a3c","sizes":{"52":{"status":"Near-optimal","sol":["931b23fffe323f94b86ce4b192f6a24f03aa0f449ed9bd0b5787c239a38caa84",158.56876553184233]},"54":{"status":"Near-optimal","sol":["7c088a3b01760cd6c57eb32b51faee49069386e0cc88cc0494a2b70c107d601e",158.5852156521706]},"68":{"status":"Near-optimal","sol":["d200af85bcd128d81899273020d0e721108d1f86af0225c1e3073b1e83d1262b",100.1180970639974],"astra":["bdbd74d29f364191c9559f086fe0a1a2e904c1b23b0ccdd22a76ce1e312c27df",158.51051364263824],"checkpoint":[100.11995608730892,"valid"]},"72":{"status":"Open","sol":["1c4d2503bc878cd743e371206db24df1d7879bb2870d837cfeb70fe82145c1c1",100.14090425233053]},"80":{"status":"Open","sol":["aa6ab3d75b392438b528d3b56d7ff64853575f3e9f2bb49b08bbb6534ab3636f",158.58011658125278]}}},"GX01":{"version":"gx01-json-5b714aa342da","sizes":{"38":{"status":"Open","sol":["cbd9b7d91e755a8beb86e952db04f7a0330e148587c9a124b43a28f952030b77",148.71151773230116]},"41":{"status":"Open","sol":["c1a78c23aa725e842da33b5de3b84bc9cb42bae9f3d3d9ea23473049ee3e7d9c",179.00769306257686]},"44":{"status":"Open","sol":["dd98b84b0c7462c7315cd8ff1298cd4e310a633f6278320be7aa86626d858a87",231.4236176664449],"astra":["27d374035c932feffc5bfeb5150ca4c24b28f1eb90f4bc40336a2928872361a4",237.3589440882672],"checkpoint":[231.77959632273877,"valid"]},"47":{"status":"Open","sol":["c2eb49480fa119fa590220cb436048845e9ec88e87ee23a042cbdab8b70dd357",258.2113807684848]},"50":{"status":"Open","sol":["3bac821b6081988ce5a70169440cd5f0319b077accf8fb7862434e675062bc98",274.19931065164496]}}},"GX04":{"version":"gx04-json-9f37eee5f17b","sizes":{"36":{"status":"Open","sol":["4aea16a711caf51950d6a4af3ca817d27a77870f2228bff788aaec06a656288a",100.68057785516655]},"38":{"status":"Open","sol":["4be90b5c69a74664104b8b3bbed1da7aa1e819c44573beea7d33e4452280e098",104.37723098190031]},"40":{"status":"Open","sol":["383a596a771ef6e5cce446b238afb0f3b0d697240df0ff0379ce7068fbfe5f0d",100.71270407039738],"astra":["42e22b08fba3d6369871f5d6b113f3a361e3b3d7e091ca6709200ed6420caebf",100.71270407039738],"checkpoint":[100.71270407039738,"valid"]},"42":{"status":"Open","sol":["64ad487813151a1c78a8fb95eac2a7020f547c4998a9763d1c79dfd416aee2b6",100.40409684805475]},"44":{"status":"Open","sol":["0592dc9d6afe24ac835f48b27bda0f8f72188ff6a65dcb3709fc64e825ffb579",187.01154368200073]}}},"GX06":{"version":"gx06-json-3922d4c632e9","sizes":{"27":{"status":"Open","sol":["62775bfdbb75bb50a10ed07d55c40827badc6249ae53ffce1793dba4ac044a56",100.0]},"30":{"status":"Open","sol":["3d710688f61ebfe7fdde89378218337153a5b1c0276566e62f71bb990b4be6e2",102.3116275408791]},"33":{"status":"Open","sol":["fdc122b774c8cd4784a75c75e5d3846fc9c9fb9ee2bcf2154fec4da8c5922ca6",100.27758546406406],"astra":["0a9e5f14498de41dab492ba4aa8162c20d9a326dda823608e4647562ba762b75",100.27758546406406],"checkpoint":[100.27758546406406,"valid"]},"36":{"status":"Open","sol":["36690b2309427e927f0a9bf8e82bc099f39ce081f45e34c5127c7ad3ec335ee7",100.3721315293939]},"39":{"status":"Open","sol":["cd7129fc0a96bbb6ece694b8cfbd4b0b7c071dd8838b49742310d9ed938d19f9",100.15610586564142]}}},"GX07":{"version":"gx07-json-bc9f9bcc3e65","sizes":{"13":{"status":"Open","sol":["d9bdcca4277f43761f7ed21582d7039ed5740665d82611a168e3217d8d6529fb",137.4301031342435]},"14":{"status":"Open","sol":["af7a2aedf9eb82ca0af28f4bef65b272991c6f06f59345ca4a011093d3234088",183.06262232622313]},"15":{"status":"Open","sol":["8c6729bc07b5dfb116c101d352a418e0ef9d612079cf8cdf432ed397b36157ef",104.38098751363448],"astra":["5fb0907e01e5f9df41b995c01f39e5a5220dc7c9b8fc3094fd1173f8385f59c0",104.38098751363448],"checkpoint":[104.38098751363448,"valid"]},"16":{"status":"Open","sol":["5b824dd6c5ca20562fa63f7dcb99c9706aa046575635294a5943adab961ed251",103.59378910541783]},"17":{"status":"Open","sol":["019f51c7dc1ee4c904dcc7960cf742ee47168dc70e00d1a72780b7ff492e0812",100.0]}}},"GX08":{"version":"gx08-json-6780ceac0d25","sizes":{"68":{"status":"Open","sol":["09adcc4236e17e440505b93c83e60f9f16e9a54b9ff144d4cb91a60e3cf28c7e",102.1695071099319]},"72":{"status":"Open","sol":["d86688a091dab5fd9d7239289eb947e50ebc5c958e7641fb6c1a9b26165a4b16",100.0]},"76":{"status":"Open","sol":["e4b76169dbe08fbb848be2a1462e51c253568f1a0a89f69c41acdee768587a82",104.20913334890328],"astra":["b18f0f32331f3126e6f39d6837390930e05635655aa90c1c8f3bfccd3e91377d",110.5219312054497],"checkpoint":[109.19224894410392,"valid"]},"80":{"status":"Open","sol":["f4468829ac29cbe61c81ba0d50fcb62b62b1a018bb53b875530af5a052a96d8d",100.0]},"84":{"status":"Open","sol":["a5e1cf51edb9a62234e6ae7a7a6451425a34cc52cf175a158b3da64ddf986d9e",100.0]}}},"GX09":{"version":"gx09-json-2f45991eb8b7","sizes":{"15":{"status":"Open","sol":["b686de80537d1a2e266691df6ff874afdad80d9b124b2da536bf800dbf20a37c",107.8002512001273]},"16":{"status":"Open","sol":["e6b36e9b6ac0bc2127fe45488ee8e83cb89c842c8bac551399498edfcd99502a",115.29016976438338]},"17":{"status":"Solved","sol":["7945d280b467613d2f6302819e5132b4e2cd85b56c9f87af18f259e07121bb5b",100.0],"astra":["f8e28b0f0d24b462f733645a15b3661e8f5b680f767c3541e7f13da49d337c0f",100.0],"checkpoint":[100.0,"valid"]},"18":{"status":"Open","sol":["b0ff2855f4dc1e862fdfa9b67832cf97704dab2aeeadde3aef49985da8ff8599",123.51799669606154]},"19":{"status":"Open","sol":["23b0c357fbd44c2aabe9f69daab2889a1d6dd3bc1c4d25cff32ecefc376ddf70",125.4547177353846]}}},"GX10":{"version":"gx10-json-ff0cd8979751","sizes":{"26":{"status":"Open","sol":["a934fed8485ce74fe78bf34132d8f89eb78f27bbb6796457a32a3c9ecb750600",110.68545811727986]},"29":{"status":"Open","sol":["b9dc39244de47393aeac68fae707713cc17a1959647074beca6b4b269910d781",100.15831030799481]},"32":{"status":"Open","sol":["e2a8a7872afd05eebdfa673ab3a80520eb7eb9ed3917cab5c947a2a5e444e2de",100.0],"astra":["36d2acd69106b2912d647ae4542faa2369c3e119b03ded96dd60e534ac0b0105",100.0],"checkpoint":[100.0,"valid"]},"35":{"status":"Open","sol":["4d2e118a52eed026c261ec4c604db1dc1c62294c2d2c81715145896e01b5e185",100.75835981424956]},"38":{"status":"Open","sol":["9902bc6a900f942a2e0ccf3cbade1539bfbb05b612e91778cb3ce7570bce2295",103.64221876472634]}}},"GX11":{"version":"gx11-json-5ab2d557ac34","sizes":{"31":{"status":"Solved","sol":["f21855579b14f17227c8767643b46c1521bf6285b6948ed9f4ce133ee55a685b",100.0]},"33":{"status":"Solved","sol":["8a462e95fa4feaa4b07f39f26123cf45ffa80ba9e96c842c5fbe3028663e555b",100.0]},"35":{"status":"Solved","sol":["309cd154db798311c5187b104fd3146a694f5d50b303f91c401bc1fb311738da",100.0],"astra":["0fc932f8e54047eff6e42d3e727fec87c1be0592056740cfa24424755a8dcb38",100.0],"checkpoint":[100.0,"valid"]},"37":{"status":"Solved","sol":["2a3e4304802c8e67bdde20b0a199c3a5697a465d55e4aba94cc439dcc94dfa31",100.0]},"39":{"status":"Solved","sol":["267b14115c236fd66cd5ec21b04fd465b0043437c97a29df6eb78d2ee8b852c0",100.0]}}},"GX12":{"version":"gx12-json-f4883de98792","sizes":{"27":{"status":"Open","sol":["6d7f320225145fd638c0e72fad61d31e1ac21772f902f03aa45ab8662468d85b",132.19280948873623]},"30":{"status":"Open","sol":["16cdd44de60ab2a56dcb612c79796e7817b6e67777aa85d9113c9075c0e5eba7",100.0]},"33":{"status":"Solved","sol":["3cd067fb60ab7cc4255536e1214bd15944d666c5dce95baa24066b11988c7f6a",26.303440583379384],"astra":["de1bd77f807fad4cdfed26fa17883f3f2423befed19b64ff45a38a5e12527927",100.0],"checkpoint":[84.799690655495,"valid"]},"36":{"status":"Open","sol":["38dd6cb80838da80f237d1740c22bb1894b9b77ff6eb9701a253ef4d494ac191",100.0]},"39":{"status":"Open","sol":["8cd7ccb2bb51e768aff9951261658739bcc6a09e249cc4c4b43692fc5cc89947",132.19280948873623]}}},"GX13":{"version":"gx13-json-d4b16b236716","sizes":{"7":{"status":"Open","sol":["2972d7eddaa7393a4257e21b61835fc351e66fef59719e9c9c47d1e086227fa3",100.0]},"8":{"status":"Open","sol":["9c3fc11d42b782a8ffcacf25f44feba4dabc7dc5dd253b3c9922f0710874499d",100.0]},"9":{"status":"Open","sol":["132af7d1aff00d4e2fd2e89e18edaa8036e635e2e08fc30173fc5bb7b6fc5b65",100.0],"astra":["42141b783fe610d2de8bc8ad11912424681f6937304a770802839605f29a9d85",100.0],"checkpoint":[100.0,"valid"]},"10":{"status":"Open","sol":["20efd8de8a6ce390ba3d3746b7031845b55247c4f876b8310507298b5c561da3",100.0]},"11":{"status":"Open","sol":["3cf4632e03b4f8cd825582cb3659f845dc7f0f38d1b2ef51dd4a82cd3839175e",100.0]}}},"GX14":{"version":"gx14-json-bf00c28f02a7","sizes":{"34":{"status":"Open","sol":["b3f3cb655c9a795f4e912a85cd14077171642193edf233d52d9ab33cba3dc9bc",100.0]},"36":{"status":"Open","sol":["d4babf386fdc81a8d8766e2ccf7634a6fd9c120b196cd678584e260e2da7d5c9",100.0]},"38":{"status":"Open","sol":["01d684e70fd985e5cf04e69ae8a8e035ecb1621bd4c4407bf05639451c48c50c",100.0],"astra":["4a6d4a23690f8f3872010263de1e9693155aedbf7f5cd11b808fbff4184dd652",100.0],"checkpoint":[100.0,"valid"]},"40":{"status":"Open","sol":["43298d7bb362b6ecd361f7dc7c2bf618656157a473ecc28c30074fa41fe5e189",158.49625007211563]},"42":{"status":"Open","sol":["23a9a0e74ea0273b1fa1278e1e4f22311704152a6e1f96533c701e51ae3be781",100.0]}}},"NA01":{"version":"na01-json-de17c59bacef","sizes":{"1051":{"status":"Open","sol":["99b550b8301efb6e291087ee063292feb75781853a47e58590ad697cc514d4cd",100.0]},"1801":{"status":"Open","sol":["fc90b166727f49e403d8bba6db7b8e6aea2a45a5bd9a630a3f1fa9a0b58068c3",82.9549255581904]},"3001":{"status":"Open","sol":["6ec315a32281d58b2121c8cd4ac6401cfc712225da61b63a6f8509f5a1a3c294",100.0]},"4993":{"status":"Open","sol":["81e7e33b9864fdd15c52260930dab9b99e148d0d947bf082741a5500bb183bd9",40.38877481671431],"astra":["d621842211ddc38f19c085974c8dfaa0ea1c42b426f240fe6c146a95648b04c3",100.0],"checkpoint":[92.9871359991261,"valid"]},"8737":{"status":"Open","sol":["d0c1b73f85ac4dc803e32b8aaa4deef1cd1844642b45a610dcc84bc829e1565b",100.0]}}},"NT03":{"version":"nt03-json-b0024e892e46","sizes":{"379":{"status":"Near-optimal","sol":["f2fa3ef03164fb0696c40f555216aa253d95cdda6ff5636285d39f9bd51d2017",100.0]},"431":{"status":"Near-optimal","sol":["eb9c7c82fa1e72a4b3596530028c7078c24a1bfade7c812a1e65b824d8b76960",100.0]},"479":{"status":"Near-optimal","sol":["eacdb2595ed2e17fe767b05c118ed9f5c126cf0e5e035876eb69bbf111668501",100.0],"astra":["4323808a372b2a875fd88bdbcdb4ead25946dc2df2f6f074370e238ad3901e47",100.0],"checkpoint":[100.0,"valid"]},"503":{"status":"Near-optimal","sol":["5d8f681bf0cfebc16bb95fa11996325a6be4f086ec7d8007d5525e7ba06b805f",100.0]},"557":{"status":"Near-optimal","sol":["f678323bafc89cae2370d4a1119792f88b68974367443d76fd07a0ff7367f741",100.0]}}},"NT04":{"version":"nt04-json-b8fe9be39357","sizes":{"71":{"status":"Open","sol":["38cc9bde0787f7a8cdedf69039bc7e84293d48da336bea5f166847cd552efee6",112.85842060614128]},"93":{"status":"Open","sol":["ecb09a89a2af277118c5a8e7dbdda3683b752917ebcc45a2fdab574bd4ae1959",113.5883428081773]},"96":{"status":"Solved","sol":["e2ffc6ce1fb9ed3fe93229cc3bfa46f7c189beef4d78dffac61602395df280f2",100.0],"astra":["0bb0aeef1d2b5d97f7692f3b6c7b32892e3b9f1320e7736afb80803a6dc364f9",100.0],"checkpoint":[100.0,"valid"]},"125":{"status":"Open","sol":["87ed136ecfbce8f6434bb7ba1b921429372047eb7e6a80e9982acba5acc8d7d1",162.91077360944428]},"142":{"status":"Open","sol":["b1bcd8f8f0d990bd65e96ef98a47a4e201aba99df711114255541548d92d7f60",201.7237730694651]}}},"NX01":{"version":"nx01-json-6d904172ccf8","sizes":{"86":{"status":"Open","sol":["5d117188f7206758aaaf51f6a23c808c17c028791a10575616ca54d4c9ae1d9d",138.77097972002167]},"94":{"status":"Open","sol":["8562b07d27b4d2e0d86752e3a259a9b47bfc5df2b68c57917e29d1e6b659cbdc",138.87127322511716]},"102":{"status":"Open","sol":["014402b1411306388c50316194262fcec17c2ff51f472a2bccfcb9ed162059ec",155.01562558203673],"astra":["31df7d363e41a0636585271fa4bb30a44bce082ef5aae29961ae60030e7eac4e",154.29005089167237],"checkpoint":[153.99879616558698,"valid"]},"110":{"status":"Open","sol":["84035264d02fb8c6b528e88c1b061443a06411aeafcf60a2cd072209c24c50ed",154.63363751850815]},"118":{"status":"Open","sol":["ec77ac807ad3a6fe000b65b122c7878adb7c2a87df273b87e3a56a0f44201a1d",145.1617779154888]}}},"NX05":{"version":"nx05-json-871235dc4964","sizes":{"106":{"status":"Open","sol":["11ea022f6e8e36ebceafc4d5265f18b8a2875f239881cda74e4960fbf62cf3f3",125.04443652435869]},"110":{"status":"Open","sol":["7fb3d35a2c83fc1603a7db93d1b463a406b319afd8ac5ea5832a70e1743a7040",120.10737000129767]},"114":{"status":"Open","sol":["d5d29031c1bf624eb1a56de85c4ee487899641161562339ace1fb57c79dd501e",126.72838788351517],"astra":["1028c2f1e7487909e9534ba69708ec87fd14542ed803bdf83d212674cab95133",133.96923743632018],"checkpoint":[131.42473578057383,"valid"]},"118":{"status":"Open","sol":["b0f56650b7e45514fb56a3db8b187b33532378c254b31685e6cecc8b29ed955b",120.29134133962229]},"122":{"status":"Open","sol":["c00c6d27f8fd62ccb024d66369ac66c4dde3e5f0777cbfa1ccb776bdf41575b2",125.2864773560718]}}},"NX06":{"version":"nx06-json-575086c13cb6","sizes":{"27":{"status":"Open","sol":["86699382004d07a1e96a37aab412c03229c9061de9bdffbf3c1b2cdabb489bee",127.31760748187806]},"33":{"status":"Open","sol":["8df60ad3f27a281e1ebc6464d17bad87f02d577b660a329b453f80398f33f48a",116.76408465945501]},"39":{"status":"Open","sol":["0b5904aa8391e434a472f6882a1238825168162ba65aa1c5ac2b3109d47ceeda",114.82525913448934],"astra":["29980b6a59253819cff3dd571c17b41b6d91cb07d4e5fca6e4703ba61c25f44d",114.85606970076657],"checkpoint":[114.83298811543011,"valid"]},"45":{"status":"Open","sol":["258499a4042eb0de392302e882122c5bdd9cc6e5a682dfbc5ab7c62148eb8a26",112.1538040051501]},"51":{"status":"Open","sol":["67631391841b750448f4da73567f915f5aed53965427f5d640a9078cda6ebe21",173.15885513101298]}}},"NX08":{"version":"nx08-json-56591ffb739c","sizes":{"257":{"status":"Near-optimal","sol":["315c2e1511cc1a4217d9c4d44f3e30b89ea4f1b8cdf6bc5a7e3ecc86e841d895",142.70101409449197]},"271":{"status":"Near-optimal","sol":["ae3cd21b03f897d024ddb9e2f6b2b24dbadf79b16db39b00b2ad4418000f1c2f",142.70101409449197]},"283":{"status":"Near-optimal","sol":["f44fa19aac6b67d26aa409600c59f246595072371d5d0dfedbbe8efccb40e182",126.30344058337938],"astra":["96a10013e9814095fb62deb040912a44d286083649e74b226f6da9f92dcc0268",136.83874059800223],"checkpoint":[135.8191638874134,"valid"]},"307":{"status":"Near-optimal","sol":["03c8bbedb25624a83585706f2b01aaae6d617c5e6b139f04500877805d25b6c5",122.58814074163278]},"331":{"status":"Near-optimal","sol":["c65caefc6d5745a6df025b10778296a50dfcd1ed986c8c39073dc6b09ffe618c",120.94533656289498]}}},"NX09":{"version":"nx09-json-7a98fceadea3","sizes":{"21":{"status":"Solved","sol":["d86842ad6197d991f76a54f9ad77d52f5f2396bee41da354825262a9ef6bd5cc",100.0]},"25":{"status":"Solved","sol":["a08c5782fcca4dd968e0cb2573cb330e7256dcfe896ecb3fa7b34ddaab78d975",100.0]},"29":{"status":"Solved","sol":["7db1088dbdb178004e1d6f67881bc284b5560737a9cff3859b51dd76016667f5",100.0],"astra":["55f694d2b70996c451149078ad6b4acf9e04f87e77b6b56abc9657e2c565c070",100.0],"checkpoint":[100.0,"valid"]},"33":{"status":"Near-optimal","sol":["bf3a4d00048474d1747fd207d3a7146f4a52858474c2d114791e8f5ae6268443",100.0]},"37":{"status":"Solved","sol":["1450c17e0d073d064ed8e0cd4524d9f9a37c65e5038aeeaff5054b7ce2077286",100.0]}}},"NX11":{"version":"nx11-json-1779ff0891b1","sizes":{"88":{"status":"Open","sol":["4f05dfca2359f27f3719d6a74a5da9f60839ebcee3f99af0f6282a924d399b83",120.39813142685314]},"97":{"status":"Open","sol":["bd02fa62d93d7d16b5c198e08ed6f1278b54eb914f1ea77b55d7e5e04679a1ef",130.42742303234877]},"106":{"status":"Open","sol":["23c02b2cf3e7513dac1de828b3284b39957d89f143315018f3d4073f67b883d5",102.38030245852067],"astra":["f127a3ca51b35e46c87b1011facd3f8c3f184ec83077d893606a8b37a2933ca9",113.60482159188406],"checkpoint":[113.24035107191884,"valid"]},"115":{"status":"Open","sol":["19228baf5864366b65bfb1f7917212e3dd4c93bb4fb8051e97b7519164b79ffd",111.74858797293143]},"124":{"status":"Open","sol":["a5e996dfdc73ffd06219aff9f98c204752939f4a497c47b9d4310892b59b90ee",126.7066159852844]}}},"NX14":{"version":"nx14-json-912fd5ddb6dc","sizes":{"23":{"status":"Open","sol":["6712f7a1ba6dfe8376362d695cd01fc8c3e47fcd05634a5bb487c45a4637b167",101.49503414659715]},"27":{"status":"Open","sol":["448d9f176b3896c27f5ab679d4af2a7f6b6d70a74d6d4d8060e5ea2db3b5d160",101.09433776865815]},"31":{"status":"Open","sol":["83b56d90f1f5c60c47967ba3c7e88bb4593801e28d246a2c8d6fce41a273dca7",102.85691521967709],"astra":["99dd81c44ae43377bba24b1f5414f72b146f92dbab9a3bb8b6f58d3119154532",109.49116470254668],"checkpoint":[109.22074380970888,"valid"]},"35":{"status":"Open","sol":["3975ed27ee6adc24fe23d773899c42d11c259f4b9d449e580fa1f079e473ea25",104.49961704630003]},"39":{"status":"Open","sol":["233df3aa6b5a02a942e89b7272a0490e81456ab3a72962b3643c790414b57331",106.69584224911245]}}},"PK06":{"version":"pk06-json-f4eb291e21bf","sizes":{"181":{"status":"Open","sol":["c6d98c559ff2afc9e10a85ae87ab5b4b553d6eddf146085922ba2e2bbe224dc6",99.97778492504486]},"185":{"status":"Open","sol":["a529d5fee091424ba785140a74f8ad43f16102b7a4651cc5dfe427e1348759c4",99.94571754324997]},"207":{"status":"Open","sol":["287e4d82709fbc0dd6ec65666d7131c42cb28e1f63450e56e9a737e7f715e491",104.84395135628836],"astra":["bd0731bd562d4edf45ae34eb2df49fe5673669ef2047e9ce93133e940cd90eb1",108.93935547801318],"checkpoint":[108.38035793972915,"valid"]},"219":{"status":"Open","sol":["2b58aee02479746b76c67bd481cb131952054e014fee12e388a9c18eed254513",110.40121131935906]},"300":{"status":"Open","sol":["433f4fa540b25f57293d945e02530ea789e7a4c950eccb0e8a29ed7a480d7afa",100.0000000152619]}}},"PK11":{"version":"pk11-json-dc1ccdf64161","sizes":{"19":{"status":"Near-optimal","sol":["09cf4154af820d665c83708000c8a1708eccac1489533fcfe4192ba0214e1529",100.00000675408165]},"28":{"status":"Near-optimal","sol":["79d8c7411c5f1c821820a06d1271a91c9d9fafcbe8bba4fcc776c43b2d2a24ea",100.0000048019727]},"30":{"status":"Near-optimal","sol":["d9d210b1bca2d4ee1af4933df3686c497e0a0e87beedbb340227b78c7cad7eb9",100.0],"astra":["bbeb366a307a6fb47e78f084b4f4d4e6fd4114b80906f29a3aa46a6f3096a23c",100.0],"checkpoint":[100.0,"valid"]},"1001":{"status":"Near-optimal","sol":["de2b10ec5bb5c866c0c51c0749c490632bc788e51efa46863d2cbc394ae1a986",100.0]},"1002":{"status":"Near-optimal","sol":["6ccc4c1378cf0822ea8e8c1c4d8d2c98e3bc220cae557dccda8897f218df6a19",100.0]}}},"PK15":{"version":"pk15-json-f8e8e42f5163","sizes":{"22":{"status":"Near-optimal","sol":["05c43ccdf81c5d66c18cf2e2e99334590dec59ed96f12eac12a71510a86aa149",118.31651538030738]},"28":{"status":"Near-optimal","sol":["5ca7701ef775732856a676831ebfd269cac37ef8de95703a4f5cfeab4988a9e1",144.02912840862064]},"43":{"status":"Near-optimal","sol":["54f22b905af2b76faf9c59de236440bd2d8dd07d6f23b4f873a6209c5e42308c",119.16934262315392],"astra":["c1faaa55a3febdb4770678caa946bdf8edfbccc3c8c4b97a7aea211a07b5f0ef",119.16934262315392],"checkpoint":[119.16934262315392,"valid"]},"52":{"status":"Near-optimal","sol":["75ec017cdbdea31ae39a9ea419d6cdc7f41bb8c7ff054b66fc115b0219a87183",132.6784903415801]},"77":{"status":"Near-optimal","sol":["a11b3ec4b8b3f17878431a05a88a6d03b4eb3de236918f8d6a943e00fbcd4c45",106.01483162744618]}}},"PK16":{"version":"pk16-json-d86554eb918f","sizes":{"30":{"status":"Open","sol":["6039220fffb60cfc5db3cea43a03ec0af378a239506344d97b3b8396cc787f5a",100.0000005329631]},"31":{"status":"Open","sol":["8b8fc80dce9675bb27376bc72b14a9bc20e01aa62d7e9e08e082e16ad393c113",100.00000041063433]},"41":{"status":"Open","sol":["44b01803686bcf614c250957881a1f87e606e02f5dc08949d1972bcce6fa99b7",100.00000013890704],"astra":["06dd5aee9e6001fbcf337105acdb50b777cfab75fb9f97dfb5739eb8632a49d1",100.00000013894365],"checkpoint":[100.00000013894365,"valid"]},"101":{"status":"Open","sol":["a328820b9b2d1cd35e5a94ff6e74df5c4811714c7ab9872de3f1f81495660e16",100.59405094725221]},"103":{"status":"Open","sol":["13a2317fc7df93815da54e4dd4474e95ab624846753e31de510d8546082a998b",101.1338502075398]}}},"PK21":{"version":"pk21-json-3e02741f340c","sizes":{"126":{"status":"Near-optimal","sol":["95eef7a63ed033a5858265bee6023bd18d2aa60d01a0c481cef93055a68016a0",100.19708661928348]},"130":{"status":"Near-optimal","sol":["e5577a175f8850b685c93c2a0723cbf882a590bca49122ffd3e253453ea03278",100.19342576314723]},"134":{"status":"Near-optimal","sol":["6ebc78354c513afb050d4f7c70fcd7907169ca543488bfc11154ad777866383f",100.1899261562212],"astra":["ae81b37bc4cc71655ab0aa1b34986e7e1ef116094a1a73547bd1ad084e40da87",100.18992616204953],"checkpoint":[100.18992616204953,"valid"]},"138":{"status":"Near-optimal","sol":["b01650f4c71330ba53da8e8a19af7e8f743b1c963ba0ab80733baadbfe65b82c",100.18680981973523]},"142":{"status":"Near-optimal","sol":["5cab0902523b78f009c7bf280f86d4a003cd763371dc7017ccb726ea24ceeadd",100.0]}}},"QI01":{"version":"qi01-json-aad8f2e5d3d7","sizes":{"16":{"status":"Open","sol":["5b93aac28218782555c4b2ed9b9db91e19b3069e48dda5dd4167c05213ec24d7",100.0]},"18":{"status":"Open","sol":["d3594d04e363b3cebcc55655b1a8563ff8d16719ad47c8eb32234dbfd56f759d",100.0]},"20":{"status":"Open","sol":["f9c8f6f259d774fa605d6d26fdb20c5368214510781f93783e01bbc5eba62e1d",100.0]},"22":{"status":"Open","sol":["09de84ec7dfe29e685cc5cf823fa3438cc8bc728f5eba9c5603550cf624f3a2b",58.852691276503606],"astra":["98d58f91f929615e06082785e9ea2090dea6241c64c389188e7b0a35e6a5c982",100.0],"checkpoint":[100.0,"valid"]},"24":{"status":"Open","sol":["00ac5e45f3145128ebbbc2b82a6930b9f6b07f47144c53e7125e82d099e7fe49",100.0]}}},"R01":{"version":"r01-json-262729792551","sizes":{"108":{"status":"Solved","sol":["9d236dceee51c53242145fa402f58226981001dc3bb9bd3aa776921455bf5bc6",100.0]},"121":{"status":"Solved","sol":["94a2e8dc54ba300c691546961efed552d2e7af9854c9156a238feb700c16a2f3",100.0]},"134":{"status":"Solved","sol":["f43d76da64cc2fd4acfcc5f2cbe6f8a2eb7445124fce0628ed7ac9f036cbff13",100.0],"astra":["389589336ccdc61f86725b4f1be0aa0682019b55480a46ee500edf02e9c40196",100.0],"checkpoint":[100.0,"valid"]},"147":{"status":"Solved","sol":["5a3e96571db0553bcfbd5a3137cd09fdbbe495e1d9df7d25664737501c7a5f35",100.0]},"152":{"status":"Solved","sol":["640d90cc2b59f5002ee9c362e4fd6a91ede101c0dfb517f01f4c4b1ab7b64585",100.0]}}},"R03":{"version":"r03-json-4760a847c426","sizes":{"107":{"status":"Solved","sol":["976eb29494f22cf716a9ce7e8f7dc9939716337deed5d442047f101e87f05504",100.0]},"140":{"status":"Solved","sol":["8e5bff0601ac7e163fd7f30d4448249abf20df5b12e1cdf77fdff4d83b1cf14f",100.0]},"181":{"status":"Solved","sol":["037c6436113c75e781c5042d69eb0dfd22a4b092a1738118ad1d33608c9e241f",100.0]},"185":{"status":"Solved","sol":["d35c8ae134df83af19a51ab2015df473636807256b76ae6546f642498214314c",100.0]},"221":{"status":"Solved","sol":["8ecb910a1d01878c5d589d3497af559e6cfbd71258c648d90d2f22bb3bdad703",100.0]}}},"R06":{"version":"r06-json-f6f8c2adc6ca","sizes":{"100":{"status":"Solved","sol":["6836c613533f99df75edf42ea9d4429beaa3bf083169f28d08ab8e4b1f9e977a",100.0]},"114":{"status":"Solved","sol":["c71c6001cd95886b9ab9088e15767218e4ce27c8f87c364f00e778ff6dc653e6",100.0]},"121":{"status":"Solved","sol":["68b769a7276d52dcf8d20326d8c8e971cbfe448ff254838e2d0cb4416f6b20ea",100.0],"astra":["ad0a0d8bb99e97a53ac3365725f0c1a3241df92e1867089c28b93c83ce12ef72",100.0],"checkpoint":[100.0,"valid"]},"122":{"status":"Solved","sol":["efcbd0405986816c60949abeff7c465fd30766a5b5ab57be49668df271eca286",100.0]},"194":{"status":"Open","sol":["1af8f7ef3f6cd4eff970c8a543980451569aa9b573027ab93fc853870291f3cd",100.0]}}},"R16":{"version":"r16-json-562d3973a8a0","sizes":{"28":{"status":"Solved","sol":["a7089936b653e8a3f6ed810ae381c008b644c399f71421929223a2f3ea2c56c8",100.0]},"40":{"status":"Solved","sol":["32c0838972237324fbace62fef74c741bee0428c0df5926a33b54099a55c7e99",93.58994624799799]},"41":{"status":"Solved","sol":["7bb0cb493072ec8af630df3381907fad7c62a93d7fdc6131183322a250a3e0f8",100.0],"astra":["a877474bdcad9c2f940defa55816a44e4b1923d70d44ae23c8ac21ca5a24ab07",100.0],"checkpoint":[96.31375537177954,"valid"]},"43":{"status":"Solved","sol":["7e8efea2dc7f3cc1f15e3db9f9db0b7e41869a8d5f54cc4d35d6b3878c4f0ae3",90.55019623942405]},"45":{"status":"Solved","sol":["9538d7f6f5f265bab3d9119844b1d6c2fdc504f1554cfaf3f5626cd53c7fce82",97.87160230148844]}}},"R17":{"version":"r17-json-13af04ccb3a3","sizes":{"28":{"status":"Solved","sol":["1dc63c12b3e184c5da61ad257c04c6e168f9f5307e7efaef015a73e4cc3ee351",100.0]},"35":{"status":"Solved","sol":["cf359b660d12e20dd070567d397399108e3adab96aaa4d87947a860a2fb79b4d",100.0]},"44":{"status":"Solved","sol":["8195d1f3434a224d108904af7f5742fdb34303cec16e708440d0358e6430a835",100.0],"astra":["5ea150aa03a9cb9bfafb560aa97c858e7c87b4b29730208fe789a21bc36ed3ca",100.0],"checkpoint":[100.0,"valid"]},"60":{"status":"Open","sol":["1627b201e73e3be5f1ba792d09592a93d3f346cc6ad86a9ec80e023d2068c9c5",186.60074703138838]},"61":{"status":"Open","sol":["0e2b904a886e52db2888efac2f53de0c68cacc3ab9f84f93f676b374ef86cd01",174.70143037207444]}}},"R18":{"version":"r18-json-eb30c0ca4739","sizes":{"151":{"status":"Open","sol":["309ffe6d05b30bbe3d4da57523436f4f04646ffa066cdf5f1c5e1b97b047b0b7",100.0]},"173":{"status":"Open","sol":["0981e7244c608ea7d52e0fb036d961fcbf5ee6bdfb773d109c0b0cdfa24a7af5",100.0]},"197":{"status":"Open","sol":["8bd61e34bb16305818fbb7bce62803ae98a3a37bdc4c7adc348e1252010273ca",100.0],"astra":["190e6834366ab3ff096b76da07a22dddabab866facfd0b13fc6020e4f7feeada",100.0],"checkpoint":[100.0,"valid"]},"223":{"status":"Open","sol":["9999876bc0b8924d709cbf2071033eebb18820106c0064ebe0ea396bc2a5fc45",100.0]},"251":{"status":"Open","sol":["169112228d58c8bf866161f32887b1c3f333ed4e55a8e25fd175ef85330607f6",113.7503523749935]}}},"R32":{"version":"r32-json-aea82f9c4d44","sizes":{"21":{"status":"Open","sol":["3f450302323cc8bef12a07bc419372ace6074dca67de2104d63a7d211db79ef8",119.70368470595537]},"22":{"status":"Open","sol":["f726975c14dd8cf98f2193b3cead3f6910775548a6fd27e2335a017ed6e9e473",115.34744806617181]},"32":{"status":"Near-optimal","sol":["b897837a98d68522ea0766da067b9b9eb5a1f9ef7b6012a41d2ceb5b7617747e",132.35391447933478],"astra":["984be015d3490f51ca34628aefe5e08e4f14c0b92f3af0569604328a0d71fd58",133.63631851509314],"checkpoint":[133.63631851509314,"valid"]},"33":{"status":"Open","sol":["1a5ab7debebab87aa98523a6bd187e18a71f20b90e5d3cce4022224ac81a35b1",186.2485526700263]},"39":{"status":"Open","sol":["afd3b7591720f628a49fc41049513941cae777d58335ea5fdf5fa4c34af463f3",233.4281920681237]}}},"R42":{"version":"r42-json-8560af528aec","sizes":{"43":{"status":"Solved","sol":["47156f84b68f3e990514f58189f58d002789e365a36503efb24c18f8e718675d",100.0]},"50":{"status":"Solved","sol":["38b19b76fccf184e260c589644facc18bef6260c382b2a0b8d3fdd0a786fe788",100.0]},"53":{"status":"Solved","sol":["1d43ef480ea23c0d22cce8f8b5211d59f03cc7a16d8bf95b82d4cbe2cca5b5cb",100.0]},"58":{"status":"Solved","sol":["140f41ca8d509f17d7a4f6c75b02b72bd213804a262c55e10bce75107fd5a851",100.0]},"59":{"status":"Solved","sol":["900592752b1fc7a50c900b625f2c2e599323c97569a7b4f11a0aad880fb97033",100.0]}}},"R43":{"version":"r43-json-75664ff1bf1d","sizes":{"45":{"status":"Solved","sol":["0a556b9b2eb6f8d0826213888b4b90e1cb109cf0dee6fd35b562a1f598b3ed81",100.0]},"48":{"status":"Solved","sol":["df9569f5051d96c7023961c9c8a753726d85ded4945f1af08695fb2d320764ea",100.0]},"59":{"status":"Solved","sol":["35f78538f3de2ab8162d1e81765bcae1546ae0a276ad9c924160109205f701db",100.0]},"65":{"status":"Solved","sol":["875ad5d9c6327a3d15576631900c3e9af0a353a5cd5dfa3620593f86da5bf9b5",100.0]},"70":{"status":"Solved","sol":["cb7f64a6e66d1519751eb66c96d47020c0dae3311bf99397f3347c86762b9f04",100.0]}}},"R45":{"version":"r45-json-055f8308742c","sizes":{"60":{"status":"Solved","sol":["0a818b553c18231ef755214f00d10fe8a7f1d6ebfc2ffb16ddd75f787dcce61e",100.0]},"62":{"status":"Solved","sol":["ab4e1c22eeff73d1fcaf7ae2d8141abc72e0a56297a4e59601bdbfdfeba8316b",100.0]},"74":{"status":"Solved","sol":["761a7d4949f45a76feca026a70bb949070a03c3aa41bc15b58a5b1601993d625",0.0]},"82":{"status":"Solved","sol":["cca844b4a385aff422c630c952ff39bcd53b7b035648ae1af528168b1176a1f2",0.0]},"87":{"status":"Solved","sol":["968a8da72f08991bc05bf410809d5484528f002b7b12b236e224d589b643aa6b",0.0]}}},"R46":{"version":"r46-json-e9da41077602","sizes":{"43":{"status":"Open","sol":["8a134cfbd8709a4d7cd1989fb2163d6f0ecdd48970fc9b26338cdf8b5cb5ca76",100.0]},"55":{"status":"Near-optimal","sol":["40a59248475591679848a6f3682da8a21e265c192e033374b1d206559cc2e71b",100.0]},"56":{"status":"Solved","sol":["8a51b57be9b5036faa6e990c650363f9ddbf418ccd774cfad0087a9efddffa56",100.0],"astra":["bdccd504fe4f6713e0a97f508971eaf06af0e4290f365c3dcc27159ff7afe18d",100.0],"checkpoint":[100.0,"valid"]},"57":{"status":"Near-optimal","sol":["0fc1851330312feb324d8bb657cc8316fd8a43920a6aeda6d24e0f6d9b80deeb",100.0]},"74":{"status":"Open","sol":["a4e93ab556f734209dfbb0ef1cb5f2ea9d0326233e22e3e9ec1eb65af132d7b1",100.0]}}},"R49":{"version":"r49-json-0a6b42ba9f3c","sizes":{"146":{"status":"Open","sol":["bd72942f3ba61b4f237504718e603ad1fc397f4da716bc697682cad0efb14610",100.0]},"158":{"status":"Open","sol":["b35ee80f7478f28ed1686a9fb794e74ba8395b3467c302521e846bf2660b3a67",100.0]},"176":{"status":"Solved","sol":["fcc147b930da1187e4379428f0f5024c55e1a65ec11e550efa3965984100ac0f",100.0],"astra":["06b295c82ed021178ccd65ad29a5c341dcc05b5ab625c0a83f8d9bb42ca3967e",100.0],"checkpoint":[100.0,"valid"]},"202":{"status":"Open","sol":["92daedb39a6a4b0bc0211b225a0517d7d686b3384b90d55c58d417068bbdac80",100.0]},"218":{"status":"Open","sol":["74268138fbb40028b45321aecd320bf9caf4fda2a68a1e965dbf1fc0d15226da",100.0]}}},"R52":{"version":"r52-json-37503b278b05","sizes":{"82":{"status":"Near-optimal","sol":["1744ac96eff132adf80a387bfddf74c25f59307fba179e8033bee3cc9aa9c40b",86.2496476250065]},"94":{"status":"Near-optimal","sol":["d665df1fa0458653c6298b29cf5f35dbb4dc62251d09e3bc69ba79e17ef156aa",100.0]},"97":{"status":"Near-optimal","sol":["0e834d4b869b4826c0c9735c86b437dba12924e71dd30c13d73a43a4cc0c2f75",100.0],"astra":["3c65b5a3d43a10966e3c390bcbf095ef9ae18b4f8f07a128013df712672a1495",136.25700793847082],"checkpoint":[128.01079191927354,"valid"]},"118":{"status":"Near-optimal","sol":["e4023203a59e36a3adcd0e9ad847708111cd0117374973c9519f716ebd0858b3",96.15258521853643]},"139":{"status":"Near-optimal","sol":["5678b06529acfb30a24b5a456257364ff32bc48991916d235ab0df1762a75ebf",262.2370308656182]}}},"R53":{"version":"r53-json-cc110c346ff3","sizes":{"25":{"status":"Solved","sol":["f3c90f402d25e08e5bbbb9c69c5b73361e268de897d808fd0c97598a73242d06",100.0]},"29":{"status":"Solved","sol":["6ff962ee7657e668a9d2b456bdd242bbad3a705fb9458d677b0ca308bc13f848",100.0]},"34":{"status":"Solved","sol":["1f57ca7460e63a5f16327c388e9bde8e4428cd3d5d5981c9128ce0cdffb2f1e2",100.0],"astra":["33f18e77bee6af6f2d8f58f56a0a8fea878a21d83330443be0699e79400cfa3c",100.0],"checkpoint":[100.0,"valid"]},"37":{"status":"Solved","sol":["bbb57cb107d41f0c069a0e97ef7a83e959fe3f0076315a6cffed9df9d4b0d255",93.1629862580654]},"41":{"status":"Open","sol":["f17517082d19bf229a99826929e565d42bb86b5987f9ff5429d34c6a1becfdae",117.61687428866833]}}},"R54":{"version":"r54-json-c02182cfa759","sizes":{"81":{"status":"Solved","sol":["af0aca98ffe3be9f5ad34f11b57bf7bbe79661b08950d87e5f8c9c76b0248ac7",100.0]},"85":{"status":"Solved","sol":["fdbb96ca46ea9bee9768d064001021a8a355a4a080318d6c8842100d7fb129c4",100.0]},"104":{"status":"Solved","sol":["6c88d658f0ad55e3610483756544126c1381bb057d9fb58f1691fe0100ac0ee9",100.0]},"113":{"status":"Solved","sol":["4b2b41b0db3b377e55f0acec7190b273356f9f1f1303dd30e2924470382c6583",100.0]},"119":{"status":"Solved","sol":["563558dffbcad2e2288bb9abfea49123ed1ddaaf44703d6cf451a0b7b7360a78",100.0]}}},"R58":{"version":"r58-json-7ed09fabc57f","sizes":{"62":{"status":"Solved","sol":["b505c5b38280f7a9f1f5a015b9684b9b567c2a8b5a20c5e15be0e252574bea66",100.0]},"77":{"status":"Solved","sol":["b3243df411e2a7b7cfad6dd7bf74a2f85dd28a25becf18714858c2e99e3e1efd",100.0]},"94":{"status":"Open","sol":["214f65da222630f8e6d02832828f873d2cedb53838656f0a4cc1835198b96a16",100.0]},"112":{"status":"Open","sol":["2e523b3d6aa52e2016f69e905c42f4bb1b2b9c42fa928786f17aa049b9bb5732",100.0],"astra":["47447ddb7d7e6cd716536131fa51c2a7222a46280b824e16e675d6356545ff76",100.0],"checkpoint":[100.0,"valid"]},"131":{"status":"Open","sol":["76ba40eb833764c31419f3f123513009b3dfb96816ccf9c47edf19faae83b107",100.0]}}},"R61":{"version":"r61-json-328171517dbc","sizes":{"1190":{"status":"Open","sol":["61d502aef7f1636140ca21f1038b880475f79462dcc5d367f8189eafe5668a30",143.6751795439824]},"2162":{"status":"Near-optimal","sol":["6ad1d2fd0ab931facfb534c1719634a66ba8839732783627f71f86c37a0bdc4b",119.26450779423959]},"2550":{"status":"Solved","sol":["dcdca8395c08997ef7bd09be169493657458d2ea10e7fdecd82fa2cee096b9f2",100.0],"astra":["e57a239b529209a1495083d8bb94a93dc57a8017c4293d584de28ee37b81208d",100.0],"checkpoint":[100.0,"valid"]},"3422":{"status":"Near-optimal","sol":["e9d6f9cc0c4e7d643548fd394abc450dffe4cc80ce2b4ebdcfdf42f03d521786",119.45126944484713]},"3906":{"status":"Near-optimal","sol":["a24a127421445bb8ede24ec4915f4a2ffacc0289260d51e6cd4c525bb35addea",149.39017202259228]}}},"R62":{"version":"r62-json-eac966d25c97","sizes":{"86":{"status":"Solved","sol":["805ccca977d1d3cacf11c980bba8b7cb8b481e07a8d2e4cdda6c515a561e7d0a",100.0]},"104":{"status":"Solved","sol":["23fe3bfffaef95f62aaefa247282b19e1056bf501e4b3176eeddc4ef36cef54e",100.0]},"120":{"status":"Solved","sol":["dffcbe2a1dc4635cff04d5206767c74e8a0b83495e43cc6e25e2717f4b4bc9be",100.0]},"130":{"status":"Solved","sol":["bde2222296044c15a0f4494c9e8cd4c0fc0e869039d42a0b53543e38a3ac7833",100.0]},"153":{"status":"Solved","sol":["1e09f796b8a2e3e0a721de82fe5aae2851bd029cba372416e1599fcf74bc0478",0.0]}}},"SP02":{"version":"sp02-json-1a019bc8c68c","sizes":{"10":{"status":"Open","sol":["47f47f646858ec7d85c9823f4b993b0cf67e348ad9caf7a4dc1ead4985452b72",100.0]},"13":{"status":"Open","sol":["b3a5c793d33605cde1191c5101977dbf8ac6a6c2a337366dcf234a7cd38631cc",100.0]},"14":{"status":"Open","sol":["32bfc1ff396464297deebb5c93010fd143cd119ef712e4f7d0912c0703aeb1b0",100.0],"astra":["9f56af12081166117ce39ab3088f421594119f6ea9ecf5fb70ef00c5966c58f4",100.0],"checkpoint":[100.0,"valid"]},"17":{"status":"Open","sol":["bf418ea1a61953736a4e761205798864eb8d8fc6a8b24f03f7739a634d8f3b24",100.0]},"18":{"status":"Open","sol":["8ad8611c43e04dbcb168ce9f1d0fa8cc1e5189b57ed5dc51a8659b03f07926b6",123.3743985700943]}}},"SP05":{"version":"sp05-json-57e5732a4ff4","sizes":{"54":{"status":"Near-optimal","sol":["c265c82e1cba7bbcabfa944c6a3fb4741d8aaa8ecfcf6c83d7666552b41ace69",102.35059488775853]},"64":{"status":"Near-optimal","sol":["fd4acdc50bc38e76c2b0e53eed2a44337a781336ad2138ffd6e45c4fe0f9d447",101.95750358696418]},"67":{"status":"Near-optimal","sol":["5a571838e21f8096540a4401fc794c343c403fc3c7e4cb71615c2f4ed27c30d3",101.80430662054482],"astra":["a2ae99ff90e8085e12598767d439434624deaed6023ff1e6f779d8510a7643c4",101.80430662054482],"checkpoint":[101.80430662054482,"valid"]},"69":{"status":"Near-optimal","sol":["0d0b8110856d8158fabb67695b7bd88bd4a99377bc60874328ea2a26d7a4097c",101.93907160810319]},"76":{"status":"Near-optimal","sol":["16f3116353252047522a7c4ce5a54b980fd40d6c833976c1ac25159a726e003d",101.55524495973862]}}},"SP06":{"version":"sp06-json-b4e14ac61513","sizes":{"25":{"status":"Near-optimal","sol":["950e84406c15f0975fea607403baddab7973463c10fd9bb5c5489747284aa89c",100.0000017782011]},"34":{"status":"Near-optimal","sol":["4027cff3a8b326031dbbe0909739e145b8a74607afd8465d6ca4e1018bd67c0d",100.00000194102871]},"49":{"status":"Near-optimal","sol":["77973d208e0cacfa7e718461ad29e7f8e3e0b0621ef90cbbf43124a003071bea",100.00000172643644],"astra":["8b6ab15378314eb9ca89a40f983c1297a100d912c9a9b7de318967f65c424bd4",100.00000212894585],"checkpoint":[100.00000211171655,"valid"]},"131":{"status":"Near-optimal","sol":["aab8375927596a42f5e3b0e5defbf97a17f6b79f7b00857fb10f9fe1e0e3bbbc",100.20645095936803]},"137":{"status":"Near-optimal","sol":["ce947f3d153c11857db28b4a3a4acbfc183df9c8b0cac3dd23392759e0515d25",102.49133578666415]}}},"SP08":{"version":"sp08-json-696f49c59e11","sizes":{"37":{"status":"Near-optimal","sol":["57dbb5ac437cbfaeca32fff6948f5c8ea5f8b402aa34dbaac18715ba034c2dc9",100.00000000000007]},"42":{"status":"Near-optimal","sol":["bfc3524f9cc20a1e336d08afc400b270bd69a9a6f3c6ef9defc8b0d4352e6ea8",100.00000000000016]},"55":{"status":"Near-optimal","sol":["ec62d43f6caaff93f4a5102e546a5e000caca446120130ec14a505fc6403a297",100.00000000000006],"astra":["89cb598f7246f18c2760be2d875ccf1866071967cac9a4649dc5b1be473bf5fa",100.00000000000007],"checkpoint":[100.00000000000007,"valid"]},"131":{"status":"Near-optimal","sol":["d42d494b240c48216a3218cbeb6d18e2998bd01c2b80c8839ded3cb597426c48",100.86977955462784]},"137":{"status":"Near-optimal","sol":["d35ec5828a3a68cac7548f50db1c1ff64f318aa4910d56d1e366e6a50d5e770c",107.00918873565573]}}},"SP11":{"version":"sp11-json-f3b67a3487ba","sizes":{"33":{"status":"Open","sol":["9e9b151acf2b2ce2f281b61f575650f83166e3614b939d09064545e137492f43",100.00000000000003]},"54":{"status":"Open","sol":["4d2fe3186f569e2d870ab326caed6624f32a3f21a829d0a7b1391e419212f52d",100.00000000000007]},"55":{"status":"Open","sol":["701218785b9a858e3d827d65b7459d77a137f5a10c047e63a8029b0c40a546f5",100.00000000000007],"astra":["dce1f1062348d448fa473a6a2a1945163e02f504aa08bf6fce8ed774dd356e0d",100.00000000000007],"checkpoint":[100.00000000000007,"valid"]},"101":{"status":"Open","sol":["6305c0eada138ef75f231cb9fb94a063940b8c34df1fbffc9358d45577c0b569",183.50868311825218]},"103":{"status":"Open","sol":["79f3aacb20dcb40b581f84d94924fc4d38139d681af02bbf5c57b358917e8389",191.17512855761117]}}},"SP12":{"version":"sp12-json-666ca8a9ba76","sizes":{"17":{"status":"Open","sol":["1158ab1fef98ddf38dc532259f23f73a0c8871cfdc1c05f31cf6028e09b48d84",100.00000033788571]},"22":{"status":"Open","sol":["df5b94d67c214fadf5f016abedcd6e125307f362d128a2adb0ed23f3015daf20",100.00761063266164]},"29":{"status":"Open","sol":["598ed39fb97e632cde90210d8dea9fd51c9e59fbdb5fa2f2b6b763338b332850",100.0006269334527],"astra":["38dae69bd4e10f74d5074cf29e45ecedeed34b864735997dfb321d0fa0f8224c",100.00062696378576],"checkpoint":[100.00062696378576,"valid"]},"53":{"status":"Open","sol":["78b1d3c3bd213f2446211a67b9691af8fe91fa38a81e46ef2bae56bb0f4bfb1a",261.3836580933275]},"59":{"status":"Open","sol":["ab5d9f8fdfbe48812578947dc61dfdaa190db09ef0da36107ceeb1c67f97251b",254.9442881841641]}}},"SQ01":{"version":"sq01-json-2453e0705fa3","sizes":{"450":{"status":"Open","sol":["47272b5df4069b36c04ab245feecec53c60c32ed6b0d35835f8588d0d46cd9c6",100.0]},"451":{"status":"Open","sol":["e8c3f8bc2d167d340df248666ad30a13200abca0771dc2623d16aa35b54e746e",100.0]},"573":{"status":"Open","sol":["277744b234d7aa000f85f7372e894f030480cba65e2e1cf90892a8368a2c12b6",100.0],"astra":["3ffbc3962459812cd231cfbd7a57e23b16400bacf580204bd1ed646880587646",100.0],"checkpoint":[100.0,"valid"]},"642":{"status":"Open","sol":["8ec03de6ade20d82e4e377eceda9bdf9d635d7adda68e3e8cb30c2d90a9d73b4",102.43150693221885]},"698":{"status":"Open","sol":["cd2d71c9219d60b4420e6f1fec8332e7304886e90305ced1202435937865c738",102.38825377609191]}}},"SQ02":{"version":"sq02-json-80b3eabb4d01","sizes":{"85":{"status":"Open","sol":["280f096d93b83e42eaf8cbb277e94f6fb86469e4a444c43566f53cfba6d7d808",100.0]},"97":{"status":"Open","sol":["247820050b3919b39ab8cb3f7d92da989515bf33905ab71bf9519f714972afe3",100.0]},"286":{"status":"Open","sol":["7e03cc5e39b44bc5a2ec594d8410d8c1f3a852f90a45745ae399988e0df63831",100.0],"astra":["cba8175f1c14949486a64c589a6f3edcd21b666d7ee5056e69f9d9c21201465e",100.0],"checkpoint":[100.0,"valid"]},"346":{"status":"Open","sol":["a95fff8cc91853b806194d7b4656ce3e0ebec05c9714755b5730869683ce10fb",100.0]},"373":{"status":"Open","sol":["5d3c85d34c51848ec61af5093ac115af87c7073640aab34dc284e8358382762f",100.0]}}},"SQ03":{"version":"sq03-json-1a31b0a7e603","sizes":{"172":{"status":"Open","sol":["29780a8066a49c659e66a558ea75802d9ed9d7056959c1dbe1c898412d1f1229",100.0]},"184":{"status":"Open","sol":["59e5a4ee83ce0ab35440bbad2d2ed23bfa9d39732d11c0c971c0629fa1035279",247.82064811736788]},"200":{"status":"Open","sol":["19cd9f484e41f863182f609e9d70da0dc793c0f8528d33d7955c533962ebf800",240.22788953096276],"astra":["be74593c1e293ad304bb898a78cdacfcdd0f02e2708b9f678cdc76d273942695",245.051162140482],"checkpoint":[240.22788953096276,"valid"]},"212":{"status":"Open","sol":["0ed82ce4a2fc5ab5ddb61666075a15c99b2e71a692a6ca7027e59944770c37c3",100.0]},"232":{"status":"Open","sol":["d024e42c8a84cb0b85145d5877ebaa0595158b4f05de990c3157d2d06dc15989",275.56390501620353]}}},"SQ04":{"version":"sq04-json-ec245b3927e8","sizes":{"75":{"status":"Open","sol":["c6335c654887ead7de66dcbd087fb5d57d2ba4744aa587d082e539a25f0a37e0",100.0]},"129":{"status":"Open","sol":["dd140452db45d02ec66ecb06cdcd8f25008aa68c372cb5ea929fd8ce92c0c37f",166.37741974280456]},"161":{"status":"Open","sol":["940ee332c6f9972e909b497edd9d70508c7c48e9d62e1348fee148745bd54dab",167.20777895811418],"astra":["3d26e9219e243335724f37d9fa85ff46d6d65c8efa92c8a994d39cc4e9a51cce",196.97597914738859],"checkpoint":[192.42188041932383,"valid"]},"189":{"status":"Open","sol":["536f7427e1118574f8d46297b3836d23404ba15d37915004f9303d7a6630eeca",125.63397532597855]},"212":{"status":"Open","sol":["6adc27461d8bc34c5788dee131115b94935f4c53c5e56dd23a5c70530c1922bc",122.95879227406519]}}},"SQ06":{"version":"sq06-json-7545b561cded","sizes":{"18":{"status":"Near-optimal","sol":["f256819a8c8719607aea88bf0e78365ed2ef2f747a70aaaa583527f5d3b7da70",100.10539018181265]},"19":{"status":"Near-optimal","sol":["02256706d667999bd096f72462827c61656888d7e4a1bc2560f5c2c5afef2863",100.10732199685901]},"20":{"status":"Solved","sol":["312042ef5930c6e6061f05e3591d57753aecf48916a07fe51dd57d6ae6e5fe0a",100.0],"astra":["2240e5b92fa179e770ed83abf7d9c2e058a56e9c78fcbc42c1e3f446c3644f46",100.0],"checkpoint":[100.0,"valid"]},"21":{"status":"Near-optimal","sol":["520bf28c4c362d37a4946fc841b18b08dd1198f3af841422d3ee4ed87243b625",100.02077810904821]},"22":{"status":"Near-optimal","sol":["4d7bec74063e55bccd552a4d53b98f46fbaa61ea937f4b59cfceaa091102359b",100.01710246620969]}}},"SQ08":{"version":"sq08-json-ce7be92c5acb","sizes":{"44":{"status":"Open","sol":["7ea9314c0f9cfe5de48f1c1f56de19c4eff79943eb6fedfc9eda3c406f65b8e3",100.0]},"55":{"status":"Open","sol":["8bbc72d610c264e8e1322580bb5dfcfe831ed5b1d2bd3fa50c2b63e09c9aeadf",108.74628412503394]},"89":{"status":"Open","sol":["36b2c0ebb945535239e740213dda44523b42ec1b3a880c73f601d92f6e86c64b",100.0],"astra":["e886ec638d24c1260d713fff82ab073482854db390fdefb7a4bf2d8ce98fc4fb",100.0],"checkpoint":[100.0,"valid"]},"94":{"status":"Open","sol":["9648ffc91983177eca795895071c89a96b3c0202e3e7156a658a036899772a79",100.0]},"112":{"status":"Open","sol":["b31d9b052f52eb91d7b5f6f8acd81ed493b1196c5ef9497e8f2b06847bca22ab",115.29885143703603]}}},"ST01":{"version":"st01-json-59a849a8ac4e","sizes":{"19":{"status":"Open","sol":["841639c3f113493c152a639546a4e5f3af085319b5554abfff69cc885615d3e8",100.0]},"27":{"status":"Open","sol":["83fd689013450c6a33e5a84bad7e569f429303d00a7237404cbbc79ab674ee02",100.0]},"37":{"status":"Open","sol":["6c9db948b73a584edb786a858026952de83e0ba5e296f254ca4000615e89f5e3",100.0]},"53":{"status":"Open","sol":["f85d237a4f69703e4befec3ea1692466e8f643fa3ad5fb861c08126bab9aa092",64.85989074372013],"astra":["79f2d4ccf053c831d4787797752cf4a889368c0a8343f3744d38b77ba5601d3c",100.0],"checkpoint":[99.56471815767561,"valid"]},"73":{"status":"Open","sol":["65ff230f152a6281664fa1b6699cf69316d1b3eeff1ba26a2335d59b08d5f5e4",76.3833271369889]}}}},"revision":"ef2acd8a6ba0c1f6f699d44a9cd09303d66b84aff561192a9956ae5655e9352f","protocol":"dual-log-geometric-tier-v2"};
// Show the paired comparison only while all model records match the scoring edition.
// A new community entry alone must not invalidate an official model comparison.
const standingsView = {view:'overall',group:'shared',stage:'t600',order:'mean',units:'model'};
let lastModelFeeds, studyReady=false;
function matchesStudy(feeds) {
  if (feeds===lastModelFeeds) return studyReady;
  lastModelFeeds=feeds;
  const study=modelStudy.families;
  studyReady=Object.keys(feeds).length===Object.keys(study).length && Object.entries(feeds).every(([id,feed])=>{
    const expected=study[id];
    if (!expected || expected.version!==feed.protocol_version ||
        Object.keys(expected.sizes).length!==feed.configurations.length) return false;
    return feed.configurations.every(c=>{
      const size=expected.sizes[c.n];
      if (!size) return false;
      const runs=configPilotEntries(c).filter(r=>r.kind==='model');
      const ids=[size.sol[0],size.astra?.[0]].filter(Boolean);
      return ids.length===runs.length && ids.every(id=>runs.some(r=>id===r.id));
    });
  });
  return studyReady;
}
function orderHeading(key,label,short) {
  const active=standingsView.order===key;
  return '<th scope="col" class="lb-'+key+'"'+(active?' aria-sort="descending"':'')+'><button type="button" data-order="'+key+'" aria-label="Rank by '+label+'"><span class="lb-wide">'+label+'</span><span class="lb-narrow">'+short+'</span><svg aria-hidden="true" width="12" height="14" viewBox="0 0 12 14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 1v11m-4-4 4 4 4-4"/></svg></button>'+(key==='cross'?'<span class="lb-label">W / D / L</span>':'')+'</th>';
}
function resultStrip(row,n) {
  const [w,d,l]=row.wdl;
  return '<span class="lb-record" aria-label="'+w+' wins, '+d+' draws, '+l+' losses">'+
    '<span class="lb-track" aria-hidden="true">'+row.wdl.map(v=>'<i style="width:'+v*100/n+'%"></i>').join('')+'</span>'+
    '<span class="lb-counts" aria-hidden="true">'+w+' <i>/</i> '+d+' <i>/</i> '+l+'</span></span>';
}
function pairedBoard() {
  const {group,stage,order}=standingsView;
  const subset=modelStudy.groups[group];
  const n=subset.count, name=group==='shared'?'':group.toLowerCase()+' ';
  const equal=stage==='t600';
  $('lb-description').textContent=n+' shared '+name+'configurations, one per family. '+(equal?'Matching the Reference earns 100 points.':'Final runs allow Astra 30 minutes and Sol 10 minutes per size.');
  const list=subset[stage].slice().sort((a,b)=>order==='cross'?a.rank-b.rank:b.mean-a.mean);
  const head='<thead><tr><th scope="col" class="lb-place">Rank</th><th scope="col">Model</th>'+
    orderHeading('mean','Mean score','Score')+
    '<th scope="col" class="lb-above">Above Reference</th><th scope="col" class="lb-wdl">Wins / Draws / Losses</th>'+
    orderHeading('cross','Head-to-head','H2H')+'</tr></thead>';
  let rank=0;
  const rows=list.map((row,i)=>{
    if (!i || row.mean!==list[i-1].mean) rank=i+1;
    const pos=order==='cross'?row.rank:rank;
    const astra=row.model==='Astra';
    const subtitle=(astra&&!equal?'30':'10')+' min · High';
    return '<tr><td class="lb-place">'+pos+'</td><td class="lb-name"><strong>GPT-'+(astra?'6.3 Astra':'6.2 Sol')+'</strong><small>'+subtitle+'</small></td>'+
      '<td class="lb-mean">'+fmt(row.mean)+'</td><td class="lb-above">'+row.above+' <span>/ '+n+'</span></td>'+
      '<td class="lb-wdl">'+resultStrip(row,n)+'</td><td class="lb-cross">'+fmt(row.cross)+'%<small>'+row.wdl.join(' / ')+'</small></td></tr>';
  }).join('');
  $('lbt').className='lbt lb-summary';
  $('lbt').dataset.order=order;
  $('lbt').innerHTML=head+'<tbody>'+rows+'</tbody>';
  $('lb-coverage').innerHTML='<strong>Full benchmark</strong> Sol averaged <b>'+fmt(modelStudy.full.mean)+'</b> across all '+modelStudy.full.count+' configurations. Astra ran on '+modelStudy.groups.shared.count+'.';
}
function modelSizes(feed) {
  const sizes=modelStudy.families[feed.family_id].sizes;
  const ns=feed.configurations;
  const cell=(c,entry,who)=>entry ? '<td><button type="button" class="model-choice" data-open-config="'+esc(c.id)+'" data-open-entry="'+esc(entry[0])+'" aria-label="'+who+', n = '+esc(c.n)+', model score '+fmt(entry[1])+', open construction">'+fmt(entry[1])+'</button></td>':'<td>—</td>';
  const body=ns.map(c=>{
    const r=sizes[c.n],cp=r.checkpoint;
    return '<tr><th scope="row">'+esc(c.n)+'</th><td class="lb-status">'+esc(r.status)+'</td>'+cell(c,r.sol,'Sol')+
      '<td>'+(cp ? fmt(cp[0])+(cp[1]==='invalid'?' <small>invalid</small>':''):'—')+'</td>'+cell(c,r.astra,'Astra')+'</tr>';
  }).join('');
  const avg=key=>ns.every(c=>sizes[c.n][key])?fmt(ns.reduce((s,c)=>s+sizes[c.n][key][key==='checkpoint'?0:1],0)/ns.length):'—';
  $('lbt').className='lbt lb-sizes';
  $('lbt').innerHTML='<thead><tr><th scope="col">Size <i>n</i></th><th scope="col" class="lb-status">Status</th><th scope="col">Sol <small>10 min</small></th><th scope="col">Astra <small>10 min</small></th><th scope="col">Astra <small>30 min</small></th></tr></thead><tbody>'+body+'</tbody><tfoot><tr><th scope="row">Mean</th><td class="lb-status"></td><td>'+avg('sol')+'</td><td>'+avg('checkpoint')+'</td><td>'+avg('astra')+'</td></tr></tfoot>';
}
function renderConfigModelBoard() {
  const feed=pilot.config_feed;
  const ready=matchesStudy(pilot.config_feeds);
  const paired=ready && standingsView.view==='overall';
  $('author-family').value=feed.family_id;
  $('lb-scope').hidden=!ready;
  $('lb-scope-note').textContent=ready?'':'Model scores are being updated for this edition. Submission points are available below.';
  for (const b of $('lb-scope').querySelectorAll('[data-view]')) b.setAttribute('aria-pressed',String(b.dataset.view===standingsView.view));
  $('lb-filters').hidden=!paired;
  $('lb-by-family').hidden=paired;
  $('lb-foot').hidden=false;
  $('lb-help').hidden=!ready;
  $('lb-explanation').hidden=!ready || $('lb-help').getAttribute('aria-expanded')!=='true';
  if (paired) {
    const filters=$('lb-groups');
    if (!filters.children.length) {
      filters.innerHTML=Object.entries(modelStudy.groups).map(([key,g])=>'<button type="button" data-filter="'+esc(key)+'">'+(key==='shared'?'All':esc(key))+' <span>'+g.count+'</span></button>').join('');
    }
    for (const b of filters.children) b.setAttribute('aria-pressed',String(b.dataset.filter===standingsView.group));
    pairedBoard();
  } else {
    const selector=$('lb-family');
    if (selector.dataset.generation!==String(pilot.catalog_generation) || !selector.length) {
      selector.replaceChildren(...items.filter(i=>i.config).map(i=>new Option(i.id+' · '+i.zh,i.id)));
      selector.dataset.generation=String(pilot.catalog_generation);
    }
    selector.value=feed.family_id;
    $('lb-units').closest('label').hidden=!ready;
    const log=ready && standingsView.units==='model';
    $('lb-description').textContent=log?'The Reference scores 100. Select a final score to inspect the construction and its submission points.':'Matching the Base earns 50 submission points. Select a score to view the construction.';
    if (log) modelSizes(feed);
    else {
      $('lbt').className='lbt lb-protocol';
      renderProtocolBoard();
    }
    $('lb-coverage').innerHTML='A mean requires results at every size. '+(priorBases[feed.family_id]?'<a href="./base-history.html#'+esc(feed.family_id)+'">Compare Base versions</a> · ':'')+'<a href="./astra.html">Astra runs</a>';
  }
  $('lb-budget-note').textContent='The 10-minute comparison uses an Astra checkpoint and Sol’s final run. An invalid checkpoint counts as zero and a loss. Missing runs are excluded. The final comparison uses up to 30 minutes for Astra and 10 for Sol.';
}
$('board').addEventListener('click',ev=>{
  const b=ev.target.closest('button');
  if (!b) return;
  if (b.id==='lb-help') {
    const open=$('lb-explanation').hidden;
    b.setAttribute('aria-expanded',String(open));
    $('lb-explanation').hidden=!open;
    return;
  }
  const {view,filter,order}=b.dataset;
  if (view) standingsView.view=view;
  else if (filter) standingsView.group=filter;
  else if (order) standingsView.order=order;
  else return;
  renderConfigModelBoard();
  if (order) $('lbt').querySelector('button[data-order="'+order+'"]').focus({preventScroll:true});
});
$('lb-time').onchange=ev=>{standingsView.stage=ev.target.value;renderConfigModelBoard()};
$('lb-family').onchange=ev=>selectFamily(ev.target.value);
$('lb-units').onchange=ev=>{standingsView.units=ev.target.value;renderConfigModelBoard()};

function renderBoard() {
  if (pilot.loadingScores) {
    $('lb-scope-note').textContent = 'Loading verified model results…';
    return;
  }
  if (pilot.config_feed) return renderConfigModelBoard();
  const rows = modelGroups.get(modelGroup) || [];
  const keys = [...modelGroups.keys()];
  $('lb-scope').innerHTML = keys.map((key,i) => `<button type="button" data-group="${i}" aria-pressed="${key===modelGroup}">${generationTitle[key] || (key==='history'?'History Sol':'Granted under the same condition '+esc(key))}</button>`).join('');
  if (!rows.length) {
    $('lb-scope-note').textContent = 'No model empirical records issued.';
    $('lbt').replaceChildren();
    $('lb-heat').replaceChildren();
    $('heat-finding').textContent = 'Topic-by-issue accomplishments not yet available by area.';
    return;
  }
  const row = rows[0];
  const panelIds = pilot.official_feed?.model_leaderboard ? Object.keys(row.scores) : pilot.model_leaderboard.families;
  const columns = panelIds.length <= 6 ? panelIds : [];
  const condition = (row.protocol ? row.protocol + ' · ' : '') + conditionText(row);
  $('lb-scope-note').textContent = (modelGroup === 'history' && keys.length === 1 ? 'No formal approval of the same condition.' : '') + condition;
  if (pilot.official_feed?.model_leaderboard) $('lb-scope-note').textContent =
    (generationTitle[modelGroup] || modelGroup) + ' · Equivalent from this batch ' + panelIds.length + ' Study groups. See list below for achievements on a subject-by-issue basis, R22 Single Column of Control.';
  const familyHeaders = columns.map(id => `<th scope="col">${esc(id)}</th>`).join('');
  const body = rows.map((r,i) => {
    const scores = columns.map(id=>`<td class="num">${r.scores[id] == null ? 'Not measured' : fmt(r.scores[id])}</td>`).join('');
    const score = r.mean_score == null ? '—' : `<div class="bar"><span class="bar-track"><span class="bar-fill" style="width:${r.mean_score}%;--c:${band(r.mean_score)}"></span></span><b>${fmt(r.mean_score)}</b></div>`;
    return `<tr data-model="${i}" class="${selectedModel===i?'sel':''}"><td class="rk">${r.rank ?? '—'}</td>
      <td class="who"><button type="button" class="model-choice" aria-pressed="${selectedModel===i}"><span class="dot-c" style="--c:${chartColors[i%chartColors.length]}"></span>${esc(r.model)}</button><small>${esc(r.model_version)}</small></td>
      ${scores}<td class="num">${r.coverage} / ${r.total}</td><td>${score}</td></tr>`;
  }).join('');
  $('lbt').innerHTML = `<thead><tr><th>Name</th><th>Model and Version</th>${familyHeaders}<th>Number of topics covered</th><th>Total score (equivalent))</th></tr></thead><tbody>${body}</tbody>`;
  const panel = items.filter(item => panelIds.includes(item.id));
  const ranked = rows.map((entry,i) => {
    const areas = {};
    for (const area of D.areas) {
      const scores = panel.filter(item => item.area === area.key).map(item => entry.scores[item.id]).filter(Number.isFinite);
      if (scores.length) areas[area.key] = mean(scores);
    }
    return {key:i, name:esc(entry.model_version), color:chartColors[i%chartColors.length], areas};
  });
  renderHeat(ranked, panel);
  const current = rows[selectedModel];
  $('heat-finding').textContent = current.model_version + ' Measured ' + current.coverage + ' / ' + current.total + ' Question. Fields are divided according to the number of topics measured in this instalment.';
}

function publicBoardLink(url, label) {
  if (!url || !/^https:\/\//i.test(url)) return esc(label);
  return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
}
function programName(result) { return result.pr_number ? 'PR #'+result.pr_number : result.result_id; }
function authorName(result) { return result.display_name || result.login || result.author_key; }
function officialMark(result) { return result.entry_kind === 'official_sol' || result.is_official_sol === true ? ' · Official Sol' : ''; }
function programDetails(result) {
  const tiers = result.tiers.map(t=>`Size ${t.tier} ${fmt(t.score)}`).join('　');
  const revision = result.head_sha ? ' · '+publicBoardLink(result.code_url, 'Submit '+result.head_sha.slice(0,10)) : '';
  return `<p class="lb-note"><b>${publicBoardLink(result.pr_url,programName(result))}${revision}</b> · ${fmt(result.score)} points<br>${tiers}</p>`;
}

function renderAuthors(id) {
  if (pilot.loadingScores) {
    $('author-family').closest('label').hidden = true;
    $('author-board').textContent = 'Loading verified community results…';
    return;
  }
  if (pilot.config_feed) return renderConfigAuthorBoard();
  const item = items.find(it => it.id === id) || items[0];
  if (!item) {
    $('author-board').textContent='No published title at this time.';
    $('lb-curve').replaceChildren();
    $('curve-finding').textContent='There is no fifth grade.';
    return;
  }
  $('author-family').value = item.id;
  const family = item.family, results = Object.values(family.results);
  const authors = family.author_leaderboard.map(entry => {
    const best = family.results[entry.best_result_id];
    const programs = entry.result_ids.map(key=>programDetails(family.results[key])).join('');
    return `<tr><td class="rk">${entry.rank}</td><td><details><summary>${esc(authorName(best)+officialMark(best))} · ${entry.result_ids.length} Programs</summary>${programs}</details></td><td>${publicBoardLink(best.pr_url,programName(best))}</td><td class="num">${fmt(entry.score)}</td></tr>`;
  }).join('');
  const emptyAuthorText = openForSubmission(item)
    ? 'Contributions not received for the time being. ' + publicBoardLink(item.row.submission_url,'View Input Guide')
    : 'The subject is not open for presentation.';
  const accepted = authors ? `<div class="lb-table-wrap"><table class="lbt"><thead><tr><th>Name</th><th>Author and All Inputs</th><th>Best personal procedure</th><th>Five-size mean</th></tr></thead><tbody>${authors}</tbody></table></div>` : `<p class="lb-note">${emptyAuthorText}</p>`;
  const pending = results.filter(r=>r.review_state==='evaluated');
  $('author-board').innerHTML = accepted + (pending.length ? '<h3>Assessment pending receipt</h3>'+pending.map(r=>`<div><strong>${esc(authorName(r)+officialMark(r))}</strong>${programDetails(r)}</div>`).join('') : '');
  if (currentAuthorFamily !== item.id) selectedProgram = null;
  currentAuthorFamily = item.id;
  curvePrograms = results.filter(r=>r.tiers.length===5).map((r,i)=>({
    key:r.result_id, name:esc(programName(r)), color:chartColors[i%chartColors.length],
    tiers:r.tiers.map(t=>t.score), state:r.review_state==='accepted'?'Received':'Assessment pending receipt'
  }));
  const model = item.official?.model;
  if (model?.tiers.length === 5) curvePrograms.unshift({
    key:'official-snapshot', name:'Official Sol', state:'Official evaluation',
    color:chartColors[curvePrograms.length % chartColors.length], tiers:model.tiers.map(t=>t.score)
  });
  if (!curvePrograms.some(r=>r.key===selectedProgram)) selectedProgram = curvePrograms[0]?.key;
  drawProgramCurve();
}

function drawProgramCurve() {
  const r = curvePrograms.find(row=>row.key===selectedProgram);
  if (!r) {
    $('lb-curve').replaceChildren();
    $('curve-finding').textContent = currentAuthorFamily + ' There is no procedure for five to measure results.';
    return;
  }
  renderCurve(curvePrograms);
  $('lb-curve').insertAdjacentHTML('afterbegin',`<div class="tabs">${curvePrograms.map((entry,i)=>`<button type="button" data-program="${i}" aria-pressed="${entry===r}">${entry.name}</button>`).join('')}</div>`);
  $('curve-finding').innerHTML = `${esc(currentAuthorFamily)} · ${r.name} (${r.state})Size 1 File with <b>${fmt(r.tiers[0])}</b> min, no 5 File with <b>${fmt(r.tiers[4])}</b> points.`;
}
function renderCurve(ranked) {
  const W = 900, H = 420, L = 48, R = W - 160, T = 24, B = H - 56;
  const X = i => L + i * (R - L) / 4, Y = v => B - Math.max(0, Math.min(100, v)) / 100 * (B - T);
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="All the players are here 5 Average score on size of the tranche">`;
  for (const v of [0, 25, 75, 100]) s += `<line class="cv-axis" x1="${L}" x2="${R}" y1="${Y(v)}" y2="${Y(v)}"/><text class="cv-t" x="${L - 12}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`;
  s += `<line class="cv-ref" x1="${L}" x2="${R}" y1="${Y(50)}" y2="${Y(50)}"/><text class="cv-t" x="${L - 12}" y="${Y(50) + 4}" text-anchor="end">50</text><text class="cv-reft" x="${L + 6}" y="${Y(50) - 8}">Reference Line</text>`;
  for (let i = 0; i < 5; i++) s += `<text class="cv-t" x="${X(i)}" y="${B + 26}" text-anchor="middle">Size ${i + 1}</text>`;
  s += `<text class="cv-t" x="${R}" y="${B + 48}" text-anchor="end">n It’s getting bigger →</text>`;
  const labY = [];
  const order2 = ranked.slice().sort((a, b) => b.tiers[4] - a.tiers[4]);
  for (const r of order2) {
    const on = r.key === selectedProgram ? ' on' : '';
    const d = r.tiers.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
    s += `<path class="cv-line cv-path${on}" data-k="${esc(r.key)}" style="--c:${r.color};--len:1100" d="${d}"/>`;
    r.tiers.forEach((v, i) => {
      s += `<circle class="cv-dot${on}" data-k="${esc(r.key)}" style="--c:${r.color}" cx="${X(i)}" cy="${Y(v)}" r="5"><title>${r.name} Size ${i + 1} ${fmt(v)}</title></circle>`;
      s += `<text class="cv-val${on}" data-k="${esc(r.key)}" style="--c:${r.color}" x="${X(i)}" y="${Y(v) - 13}" text-anchor="middle">${fmt(v)}</text>`;
    });
    let ly = Y(r.tiers[4]) + 5; while (labY.some(y => Math.abs(y - ly) < 18)) ly += 18; labY.push(ly);
    s += `<text class="cv-lab${on}" data-k="${esc(r.key)}" style="--c:${r.color}" x="${R + 14}" y="${ly}">${r.name}</text>`;
  }
  $('lb-curve').innerHTML = s + '</svg>';
}
function renderHeat(ranked, set) {
  const keys = D.areas.map(a => a.key).filter(k => set.some(x => x.area === k));
  const cols = ranked.length, W = 900, LW = 190, TH = 64, RH = keys.length > 8 ? 40 : 52, H = TH + RH * keys.length + 10;
  const CW = (W - LW) / cols, cx = j => LW + CW * j + CW / 2, cy = i => TH + RH * i + RH / 2;
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="The average score for each player in all mathematics fields">`;
  ranked.forEach((r, j) => {
    s += `<rect class="hm-band${r.key === selectedModel ? ' on' : ''}" data-k="${r.key}" x="${LW + CW * j + 4}" y="${TH - 50}" width="${CW - 8}" height="${H - TH + 46}" rx="12"/>`;
    s += `<text class="hm-col" style="--c:${r.color}" x="${cx(j)}" y="${TH - 22}" text-anchor="middle">${r.name}</text>`;
  });
  keys.forEach((k, i) => {
    const a = D.areas.find(x => x.key === k), n = set.filter(x => x.area === k).length;
    s += `<line class="hm-grid" x1="0" x2="${W}" y1="${cy(i) + RH / 2}" y2="${cy(i) + RH / 2}"/>`;
    s += `<text class="hm-row" x="0" y="${cy(i) + 5}">${esc(a.zh)}</text><text class="hm-row-n" x="${LW - 24}" y="${cy(i) + 5}" text-anchor="end">${n} families</text>`;
    ranked.forEach((r, j) => {
      const v = r.areas[k]; if (v == null) return;
      const rad = 4 + Math.max(0, Math.min(100, v)) / 100 * (RH * .42);
      s += `<circle class="hm-dot" style="--c:${band(v)}" cx="${cx(j)}" cy="${cy(i)}" r="${rad.toFixed(1)}"><title>${r.name} · ${esc(a.zh)} ${fmt(v)}</title></circle>`;
      s += rad >= 11 ? `<text class="hm-num" x="${cx(j)}" y="${cy(i) + 4}" text-anchor="middle">${Math.round(v)}</text>`
        : `<text class="hm-num dark" x="${cx(j) + rad + 4}" y="${cy(i) + 4}">${Math.round(v)}</text>`;
    });
  });
  $('lb-heat').innerHTML = s + '</svg>';
}
$('lb-scope').addEventListener('click',e=>{
  const button = e.target.closest('[data-group]');
  if (!button) return;
  modelGroup = [...modelGroups.keys()][Number(button.dataset.group)];
  selectedModel = 0;
  renderBoard();
  $('lb-scope').querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
});
$('lbt').addEventListener('click',e=>{
  const tr = e.target.closest('tr[data-model]');
  if (!tr) return;
  selectedModel = Number(tr.dataset.model);
  renderBoard();
  $('lbt').querySelector('.sel button')?.focus({preventScroll:true});
});
$('lb-curve').addEventListener('click',e=>{
  const button=e.target.closest('[data-program]');
  if (!button) return;
  selectedProgram=curvePrograms[Number(button.dataset.program)].key;
  drawProgramCurve();
  $('lb-curve').querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
});
$('author-family').innerHTML = items.filter(it=>!pilot.config_feed || it.config).map(it=>`<option value="${esc(it.id)}">${esc(it.id+' · '+it.zh)}</option>`).join('');
$('author-family').addEventListener('change',e=>selectFamily(e.target.value));
renderBoard();
renderAuthors(items[0]?.id);

/* ---------------- 4. catalogue: night-sky atlas plates ---------------- */
const AREA_INTRO = {
  NA:'Choose lattice generators that reduce numerical integration error in sixteen dimensions.',
  QI:'Construct regular graph states with more maximally entangled balanced cuts.',
  ST:'Arrange Latin hypercube designs to spread points across lower-dimensional projections.',
  "AC": "Construct sets with prescribed sums, differences or arithmetic progressions. Sparse rulers cover every allowed distance with few marks.",
  "AN": "Use Fourier analysis and convolution to control peaks, correlations and sums of discrete functions.",
  "AX": "Implement a given linear map over the binary field with as few XOR gates as possible.",
  "CT": "Choose codewords to balance code size, separation and covering radius.",
  "DC": "Color elements or place points to minimize imbalance across specified subsets.",
  "DG": "Place points in space or on a grid subject to distance, incidence and general-position constraints.",
  "DS": "Arrange blocks, groups or matrices to control intersections and balance coverage.",
  "EG": "Construct graphs that optimize an objective while avoiding a forbidden subgraph or coloring pattern.",
  "GO": "Optimize placements, paths, cuts and vertex orderings on boards and graphs.",
  "NT": "Represent numbers using short addition chains or expressions built from a restricted set of operations.",
  "PK": "Pack shapes into a small container or cover a region with as few shapes as possible.",
  "SQ": "Design sign or phase sequences with small autocorrelation sidelobes.",
  "SP": "Place points and lines in high-dimensional space to maximize separation or control coverage."
};

const state = {scope:'all', q:'', area:'', selected:items[0]?.id, table:false, more:new Set()};
const scopes = [['all','All'],['Open','Open'],['Near-optimal','Near-optimal'],['Solved','Solved'], ['open','Open for submissions'], ['available','Verified constructions available'], ['waiting','Awaiting visualization']];
function acceptsScope(it, scope) {
  if (['Open','Near-optimal','Solved'].includes(scope)) return familyReview(it)?.label===scope;
  if (scope === 'open') return openForSubmission(it);
  if (scope === 'available') return hasConstruction(it);
  if (scope === 'waiting') return !hasConstruction(it);
  return true;
}
function renderTabs() {
  $('tabs').innerHTML = scopes.map(([key, name]) => {
    const count = items.filter(it => (!state.area || it.area === state.area) && acceptsScope(it,key)).length;
    return `<button type="button" data-scope="${key}" aria-pressed="${state.scope === key}">${name}<small>${count}</small></button>`;
  }).join('');
}
function matches(it) {
  const text = [it.id, it.zh, it.en, it.area, it.areaZh, it.areaEn, it.row.area_name, it.row.area_en].join(' ').toLowerCase();
  return (!state.area || it.area === state.area) && acceptsScope(it, state.scope) && text.includes(state.q.trim().toLowerCase());
}
function updateSelected() {
  for (const button of $('catalogue').querySelectorAll('button[data-id]')) {
    button.setAttribute('aria-current', String(button.dataset.id === state.selected));
  }
}
function selectFamily(id) {
  const it = byId.get(id);
  if (!it) return;
  if (it.config && pilot.config_feed!==it.config) {
    pilot.config_feed=it.config;
    configBoardIndex=0;
    configCurveKey=null;
    $('author-family').value=id;
    renderConfigModelBoard();
    renderConfigCurve();
  }
  state.selected = id;
  if (!matches(it)) {
    state.area = ''; state.q = ''; state.scope = 'all';
    $('area-filter').value = ''; $('q').value = '';
    renderRegions();
  } else updateSelected();
  renderAuthors(id);
}
const ghostCache = new Map();
function ghostPts(id) {
  if (!ghostCache.has(id)) { const r = hash(id), n = 5 + Math.floor(r() * 5), pts = []; for (let i = 0; i < n; i++) pts.push([.16 + r() * .68, .18 + r() * .64, .75 + .25 * r()]); ghostCache.set(id, pts); }
  return ghostCache.get(id);
}
// Untested families: a faint constellation that keeps tracing itself, waiting to be lit.
function drawGhost(ctx, w, h, id, now) {
  const pts = ghostPts(id);
  const t = reduced ? 1 : Math.abs(1 - 2 * playbackTiming(now).transition);
  const seg = (.2 + .8 * t) * (pts.length - 1);
  ctx.strokeStyle = 'rgba(190,205,240,.3)'; ctx.setLineDash([3, 4]); ctx.beginPath();
  for (let i = 0; i <= Math.floor(seg) && i < pts.length; i++) { const p = pts[i]; i ? ctx.lineTo(p[0] * w, p[1] * h) : ctx.moveTo(p[0] * w, p[1] * h); }
  const k = Math.floor(seg), f = seg - k;
  if (k < pts.length - 1) { const a = pts[k], b = pts[k + 1]; ctx.lineTo((a[0] + (b[0] - a[0]) * f) * w, (a[1] + (b[1] - a[1]) * f) * h); }
  ctx.stroke(); ctx.setLineDash([]);
  for (const [x,y,brightness] of pts) {
    ctx.fillStyle = `rgba(220,230,255,${brightness * (.3 + .3 * t)})`;
    ctx.beginPath(); ctx.arc(x * w, y * h, 1.9, 0, 6.2832); ctx.fill();
  }
}
// One animation loop for every visible constellation.
const live = new Map();
const io = new IntersectionObserver(es => {
  for (const e of es) {
    const cv = e.target;
    if (e.isIntersecting && !live.has(cv)) {
      const id = cv.dataset.live, fam = F[id], c = fitCanvas(cv);
      live.set(cv, {id, ...c, play:fam ? player(order(fam),{traceVerified:true}) : null, fam, drawn:null});
    } else if (!e.isIntersecting) live.delete(cv);
  }
}, {rootMargin: '80px'});
function liveTick(now) {
  if (!modalOpen && live.size) {
    for (const [cv, s] of live) {
      if (!cv.isConnected) { live.delete(cv); continue; }
      if (s.play) {
        const p = s.play.at(now), frame = s.play.seq[p.shown];
        const still = p.t === 0 && p.trace === 1;
        if (still && s.drawn === p.i) continue;
        const box = boxIn(frame.aspect || s.fam.aspect,16,12,s.w-32,s.h-24);
        s.ctx.clearRect(0,0,s.w,s.h);
        drawPlayback(s.ctx,s.play.seq,p,box,1,.9,now);
        s.drawn = still ? p.i : null;
      } else {
        if (reduced && s.drawn === 'ghost') continue;
        s.ctx.clearRect(0,0,s.w,s.h);
        drawGhost(s.ctx,s.w,s.h,s.id,now);
        s.drawn = reduced ? 'ghost' : null;
      }
    }
  }
  requestAnimationFrame(liveTick);
}
requestAnimationFrame(liveTick);
function refitLive() { for (const [cv, s] of live) Object.assign(s, fitCanvas(cv), {drawn:null}); }
function observeCanvases(root) { root.querySelectorAll('canvas[data-live]').forEach(cv => io.observe(cv)); }

const LIMIT = 8;
function areaOrder() {
  return D.areas.slice().sort((a, b) => {
    const ma = items.filter(x => x.area === a.key && hasConstruction(x)).length, mb = items.filter(x => x.area === b.key && hasConstruction(x)).length;
    return mb - ma || b.count - a.count;
  });
}
function sortFam(list) {
  const rank = x => hasConstruction(x) ? 0 : 1;
  return list.slice().sort((a, b) => rank(a) - rank(b) || (b.score ?? 0) - (a.score ?? 0) || a.id.localeCompare(b.id, 'en', {numeric: true}));
}
function starHTML(it) {
  const has = !!F[it.id], r = hash(it.id + '~');
  const dx = ((r() - .5) * 16).toFixed(1), dy = ((r() - .5) * 26).toFixed(1);
  const meta = [animationStatus(it), submissionStatus(it)];
  if (it.config) meta.push(configCoverageLabel(it.config));
  if (!it.history && !it.config && Number.isFinite(it.official?.score)) meta.push('Official Sol '+fmt(it.official.score));
  if (it.score != null) meta.push(`Community best <b style="--c:${bandLight(it.score)}">${fmt(it.score)}</b>`);
  const tag=proofLabel(it) ? '<span class="review-tag" data-review="'+familyReview(it).label+'">'+proofLabel(it)+'</span>' : '';
  return `<li class="star${has ? '' : ' ghost'}" style="--dx:${dx}px;--dy:${dy}px"><button type="button" data-id="${esc(it.id)}" aria-label="${esc(it.id)} ${esc(it.zh)}">
    <canvas data-live="${esc(it.id)}"></canvas><span class="s-label"><b>${esc(it.id)}</b>${esc(it.zh)}</span>${tag}<span class="s-meta">${meta.join(' · ')}</span></button></li>`;
}
function regionHTML(a, list, filtering) {
  const all = items.filter(x => x.area === a.key);
  const sorted = sortFam(list), expanded = filtering || state.more.has(a.key), shown = expanded ? sorted : sorted.slice(0, LIMIT);
  const stats = `${all.length} problem families, <b>${all.filter(hasConstruction).length}</b> with verified constructions, ${all.filter(openForSubmission).length} accept submissions.`;
  const more = filtering || sorted.length <= LIMIT ? '' : `<button type="button" class="r-more" data-more="${a.key}">${expanded ? 'Collapse' : `Show ${sorted.length - LIMIT} more`}</button>`;
  return `<section class="region" id="r-${a.key}" data-area="${a.key}">
    <header class="r-side"><h3>${esc(a.zh)}</h3><p class="r-intro">${esc(AREA_INTRO[a.key] || '')}</p><p class="r-stats">${stats}</p></header>
    <ul class="r-stars">${shown.map(starHTML).join('')}</ul>${more}</section>`;
}
function renderRegions() {
  renderTabs();
  const filtering = !!(state.area || state.scope !== 'all' || state.q.trim());
  let shown = 0, html = '', idx = '';
  for (const a of areaOrder()) {
    const list = items.filter(x => x.area === a.key && matches(x));
    if (!list.length) continue;
    shown += list.length;
    html += regionHTML(a, list, filtering);
    idx += `<a href="#r-${a.key}">${esc(a.zh)}<small>${list.length}</small></a>`;
  }
  $('regions').querySelectorAll('canvas[data-live]').forEach(cv => { io.unobserve(cv); live.delete(cv); });
  $('regions').innerHTML = html || '<p class="count">No matching families.</p>';
  $('atlas-index').innerHTML = idx;
  $('count').textContent = filtering ? `Show ${shown} / ${items.length} problem families` : `${items.length} problem families, ${D.areas.length} fields`;
  const visible = items.filter(matches);
  if (visible.length && !visible.some(it=>it.id === state.selected)) selectFamily(visible[0].id);
  $('catalog-table').innerHTML = visible.length ? `<table class="lbt"><thead><tr><th>Problem family</th><th>Field</th><th>Submissions</th><th>Public construction</th><th>${pilot.config_feed ? 'Community coverage' : 'Official Sol'}</th><th>${pilot.config_feed ? 'Best community mean' : 'Community best'}</th></tr></thead><tbody>${visible.map(it =>
    `<tr><td><button class="table-topic" type="button" data-id="${esc(it.id)}">${esc(it.id)}　${esc(it.zh)}</button> <span class="review-tag" data-review="${familyReview(it)?.label||''}">${proofLabel(it)}</span></td><td>${esc(it.areaZh)}</td><td>${submissionStatus(it)}</td><td>${animationStatus(it)}</td><td>${pilot.config_feed ? (it.config ? configCoverageLabel(it.config) : '—') : Number.isFinite(it.official?.score) ? fmt(it.official.score) : '—'}</td><td>${fmt(it.score)}</td></tr>`
  ).join('')}</tbody></table>` : '<p class="count">No matching families.</p>';
  $('regions').hidden = state.table;
  $('catalog-table').hidden = !state.table;
  $('atlas-index').hidden = state.table;
  $('view-toggle').textContent = state.table ? 'Atlas view' : 'Table view';
  $('view-toggle').setAttribute('aria-pressed', String(state.table));
  updateSelected();
  document.dispatchEvent(new CustomEvent('atlas-filter', {detail:visible.map(it => it.id)}));
  observeCanvases($('regions'));
}
$('regions').addEventListener('click', e => {
  const s = e.target.closest('.star button'); if (s) return openModal(s.dataset.id, s);
  const m = e.target.closest('[data-more]'); if (!m) return;
  const k = m.dataset.more; state.more.has(k) ? state.more.delete(k) : state.more.add(k);
  const a = D.areas.find(x => x.key === k), old = $('r-' + k);
  const tmp = document.createElement('div'); tmp.innerHTML = regionHTML(a, items.filter(x => x.area === k && matches(x)), false);
  old.replaceWith(tmp.firstElementChild); observeCanvases($('r-' + k));
  if (!state.more.has(k)) $('r-' + k).scrollIntoView({block: 'start'});
});
$('tabs').addEventListener('click', e => { const b = e.target.closest('[data-scope]'); if (b) { state.scope = b.dataset.scope; renderRegions(); } });
$('q').addEventListener('input', e => { state.q = e.target.value; renderRegions(); });
function syncAreaFilter() {
  const select = $('area-filter');
  select.replaceChildren(new Option('All',''));
  for (const area of D.areas) select.add(new Option(area.zh,area.key));
  if (!D.areas.some(area => area.key === state.area)) state.area = '';
  select.value = state.area;
}
syncAreaFilter();
$('area-filter').onchange = e => { state.area = e.target.value; renderRegions(); };
$('view-toggle').onclick = () => { state.table = !state.table; renderRegions(); };
document.querySelector('[data-direct-table]').onclick = () => { state.table = true; renderRegions(); };
$('catalog-table').onclick = e => {
  const button = e.target.closest('[data-id]');
  if (button) openModal(button.dataset.id,button);
};
const legend = [[null,'No accepted score'],[30,'Less than 40'],[45,'40 to below 50'],[50,'50 · baseline'],[60,'Above 50 to 65'],[80,'Above 65']];
$('score-legend').innerHTML = legend.map(([score,label]) => `<span><i style="background:${bandLight(score)}"></i>${label}</span>`).join('');
renderRegions();

/* ---------------- 4. centered detail modal ---------------- */
const modal = $('modal');
let modalItem, mPlay, returnEl, stageObserver, pendingSelection;
let mRaf = 0, stageSize = null;

function download(it, ext) {
  const body = ext === 'py' ? `# ${it.id} | ${it.en}\n# ${it.briefZh}\n# ${it.row.submission_url}\n\ndef fun(n, time_budget_s, seed):\n    raise NotImplementedError("Return the construction.")\n`
    : JSON.stringify({family:it.id, author:'your-lowercase-github-login'},null,2)+'\n';
  const url = URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));
  const a = document.createElement('a');
  a.href = url; a.download = ext === 'py' ? 'solver.py' : 'meta.json';
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url),800);
}

function openModal(id, from, selection) {
  const it = byId.get(id);
  if (!it || modal.open) return;
  returnEl = from || document.activeElement;
  selectFamily(id);
  if (pilot.loadingScores) {
    modalItem = it;
    pendingSelection = selection || {};
    $('m-in').innerHTML = `<header class="m-head"><div><span class="tile-id">${esc(it.id)}</span>
      <h2 id="m-title">${esc(it.zh)}</h2><p>${esc(it.briefZh)}</p></div>
      <button class="close" data-close type="button" aria-label="Close">×</button></header>
      <div class="m-body" role="status">Loading verified constructions and scores…</div>`;
    modal.showModal();
    modalOpen = true;
    return;
  }
  renderFamilyCard(it,selection);
}

function resetModalPlayer() {
  mPlay = null; stageSize = null;
  cancelAnimationFrame(mRaf);
  stageObserver?.disconnect(); stageObserver = null;
}

function refreshOpenModal() {
  if (!modal.open || modalItem?.archived) return;
  const next = byId.get(modalItem.id);
  if (!next) { closeModal(); return; }
  if (pendingSelection && !pilot.loadingScores) {
    if (next.config) selectFamily(next.id);
    renderFamilyCard(next,pendingSelection);
    pendingSelection = null;
  } else if (configModal) {
    renderFamilyCard(next,{configId:configModal.cfg.id,entryId:configModal.entryId,playing:configModal.playing,
      firstBeat:configModal.firstBeat, playlist:configModal.scene?.frames.map(frame=>frame.resultId),
      gather:configModal.gather,
      scroll:modal.querySelector('.m-body').scrollTop,focus:document.activeElement});
  }
}

function closeModal() { if (modal.open) modal.close(); }
motionPreference.addEventListener('change', () => {
  if (modal.open && configModal) chooseConfigEntry(configModal.entryId,configModal.playing);
});
modal.addEventListener('close', () => {
  modalOpen = false; configModal = null; pendingSelection = null; resetModalPlayer();
  $('m-in').replaceChildren();
  const catalog = $(returnEl?.classList.contains('table-topic') ? 'catalog-table' : 'regions');
  const source = returnEl?.isConnected ? returnEl : [...catalog.querySelectorAll('button[data-id]')].find(b=>b.dataset.id===modalItem.id);
  source?.focus({preventScroll:true});
});
modal.addEventListener('change', event => {
  if (event.target.matches('[data-practice-frame]')) chooseConfigEntry(event.target.value);
});
modal.addEventListener('click', e => {
  if (e.target === modal || e.target.closest('[data-close]')) return closeModal();
  const dl = e.target.closest('[data-dl]');
  if (dl && openForSubmission(modalItem)) return download(modalItem,dl.dataset.dl);
  if (configModal) handleConfigModalClick(e.target);
});

function renderOfficialResults() {
  const host = $('official-results');
  if (pilot.loadingScores) return;
  if (pilot.config_feed) { host.dataset.revision=pilot.config_feed.revision; return; }
  const measured = items.filter(it=>it.official?.model);
  const expanded = host.querySelector('details')?.open || false;
  if (!measured.length) {
    host.textContent = pilot.data_kind === 'ui_fixture' ? '' : 'Officially measured version to be synchronized.';
    return;
  }
  const rows = measured.map(it=>{
    const model = it.official.model;
    return `<tr><td><button class="model-choice" type="button" data-official-id="${esc(it.id)}">${esc(it.id)}　${esc(it.zh)}</button></td>
      <td>${esc(model.model)} · ${esc(model.effort)}</td><td>${esc(generationTitle[model.generation] || model.generation)}</td>
      <td class="num">${fmt(model.score)}</td><td>${F[it.id]?.frames.some(f=>f.official)?'Public construction verified':'Awaiting visualization'}</td></tr>`;
  }).join('');
  const verified = measured.filter(it => F[it.id]?.frames.some(frame => frame.official)).length;
  host.dataset.revision = pilot.official_feed.revision;
  host.innerHTML = `<details ${expanded?'open':''}><summary>Official Sol Subject-by-issue achievements · ${measured.length} Question determined, ${verified} A verified public architecture</summary>
    <p class="lb-note">Select the title to look at the results of the five grades and open exercises <code>${esc(pilot.official_feed.revision.slice(0,12))}</code></p>
    <div class="lb-table-wrap"><table class="lbt"><thead><tr><th>Problem family</th><th>Model</th><th>Source of procedure</th><th>Five-size mean</th><th>Public Presentation</th></tr></thead><tbody>${rows}</tbody></table></div></details>`;
}
$('official-results').addEventListener('click', e=>{
  const button = e.target.closest('[data-official-id]');
  if (button) openModal(button.dataset.officialId, button);
});
renderOfficialResults();

// Only validated whole revisions replace the current in-memory scene and boards.
function applyAtlasRevision(update) {
  const next = publicAtlas({...pilot,...update},bandLight);
  const focused = zoom.target ? zoom.id : null;
  const pinnedFrame = focused && zoom.play.pinned != null ? zoom.seq[zoom.play.pinned] : null;
  const authorFamily = $('author-family').value;
  const firstScores = pilot.loadingScores && update.config_feed;
  Object.assign(pilot,update);
  D = next; F = next.frames; items = sortedItems(next);
  if (firstScores || update.atlas_catalog) {
    syncAreaFilter();
    $('data-notice').hidden = true;
    $('author-family').innerHTML = items.filter(it=>it.config).map(it=>`<option value="${esc(it.id)}">${esc(it.id+' · '+it.zh)}</option>`).join('');
    configPilotCopy();
    if (typeof agentPicker !== 'undefined') agentPicker.mount(pilot);
  }
  if (typeof agentPicker !== "undefined") agentPicker.refresh();
  byId = new Map(items.map(it=>[it.id,it]));
  configureModelGroups();
  renderBoard();
  renderAtlasStats();
  renderRegions();
  renderAuthors(authorFamily);
  renderOfficialResults();
  if (focused && tour.includes(focused)) {
    zoomTo(focused);
    if (pinnedFrame) {
      const index = zoom.seq.findIndex(frame =>
        frame.stage === pinnedFrame.stage && frame.resultId === pinnedFrame.resultId);
      if (index >= 0) zoom.play.pin(index);
    }
  }
  refreshOpenModal();
}
const scoreIndex = window.crypto?.subtle && document.body.dataset.scoreIndex;
const configRoute = scoreIndex || document.body.dataset.configPilot;
if (!$('pilot-snapshot') && pilot.data_kind !== 'ui_fixture' && (configRoute || document.body.dataset.official)) {
  let checking = false;
  function showLoadStatus(message) {
    const notice = $('data-notice');
    notice.hidden = false;
    notice.textContent = message;
  }
  if (pilot.loadingScores) {
    if (!window.atlasOpening) showLoadStatus('Browse the atlas while verified scores load.');
    if (document.body.dataset.official) {
      atlasJSON(document.body.dataset.official).then(checkOfficialFeed).then(official_feed=>{
        if (pilot.loadingScores) pilot.official_feed = official_feed;
        else applyAtlasRevision({official_feed});
      }).catch(error=>console.warn('Historical examples unavailable',error));
    }
  }
  // Score tables and individual cards work directly from the compact index.
  // Only the gallery and guided tour need the whole set of previews.
  let needsGeometryIndex = false;
  let browsingGallery = false;
  const requestPreviews = () => {
    browsingGallery = true;
    if (needsGeometryIndex) refresh();
  };
  const galleryObserver = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      galleryObserver.disconnect();
      requestPreviews();
    }
  }, {rootMargin:'500px'});
  galleryObserver.observe($('regions'));
  skyEl.addEventListener('atlas-tour',requestPreviews,{once:true});
  async function loadCatalog(version) {
    if (!/^[a-f0-9]{64}$/.test(version.catalog)) throw Error('Invalid catalog digest');
    const url = new URL(document.body.dataset.snapshot, document.baseURI);
    url.searchParams.set('catalog',version.catalog);
    const response = await fetch(url);
    if (!response.ok) throw Error('New catalog unavailable');
    const bytes = await response.arrayBuffer();
    const digest = await crypto.subtle.digest('SHA-256',bytes);
    const actual = Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
    if (actual !== version.catalog) throw Error('New catalog and release are out of sync');
    const snapshot = JSON.parse(new TextDecoder().decode(bytes));
    return {...snapshot, catalog_generation:version.generation};
  }
  const refresh = async () => {
    if (checking || document.hidden) return;
    checking = true;
    try {
      if (configRoute) {
        const early = window.atlasScoreRequest;
        delete window.atlasScoreRequest;
        const initial = scoreIndex && early && await early;
        let catalog = null;
        let raw = initial;
        if (!raw && scoreIndex) {
          const version = await atlasJSON(new URL('revision.json', new URL(scoreIndex, document.baseURI)));
          const revision = version.revision;
          const generation = version.generation ?? 0;
          if (generation < (pilot.catalog_generation ?? 0)) return;
          const changed = generation > (pilot.catalog_generation ?? 0);
          if (!changed && revision && pilot.config_feed?.revision === revision && !(needsGeometryIndex && browsingGallery)) return;
          if (!/^[a-f0-9]{64}$/.test(revision)) throw Error('Invalid score revision');
          const index = new URL(scoreIndex, document.baseURI);
          index.searchParams.set('revision', revision);
          if (changed && document.querySelector('.cfg-upload[open]')) return;
          [raw,catalog] = await Promise.all([atlasJSON(index), changed ? loadCatalog(version) : null]);
          if (raw.revision !== revision) throw Error('Score index and release are out of sync');
        } else if (!raw) {
          raw = await atlasJSON(configRoute);
        }
        // A cached index from a different release must never close live submission slots.
        const source = catalog || pilot;
        if (catalog) {
          const ids = new Set(catalog.atlas_catalog.map(r=>r.family_id));
          if (ids.size !== catalog.atlas_catalog.length || ids.size !== Object.keys(raw.families).length ||
              Object.keys(raw.families).some(id => !ids.has(id))) throw Error('Incomplete atlas catalog');
          if (document.querySelector('.cfg-upload[open]')) return;
        }
        if (source.agent_options?.length) {
          const open = Object.values(raw.families).filter(f => f.data_kind !== 'evaluation');
          const slots = new Set(open.flatMap(f => f.configs.map(c => [f.family_id,f.version,c.config_id].join('/'))));
          if (slots.size !== source.agent_options.length ||
              source.agent_options.some(r => !slots.has([r.family_id,r.version,r.config_id].join('/'))))
            throw Error('Scores and submission catalog belong to different releases');
        }
        const update=configAtlasFeeds(raw,pilot.config_feed?.family_id,Boolean(scoreIndex));
        const {config_feed}=update;
        if (catalog || needsGeometryIndex || pilot.config_feed?.revision !== config_feed.revision) {
          const configId=pilot.config_feed?.configurations[configBoardIndex]?.id;
          configBoardIndex=Math.max(0,config_feed.configurations.findIndex(cfg=>cfg.id===configId));
          applyAtlasRevision({...catalog,...update,loadingScores:false});
          needsGeometryIndex = Boolean(initial);
          if (needsGeometryIndex && browsingGallery) setTimeout(refresh, 0);
        }
      } else {
        const official_feed=checkOfficialFeed(await atlasJSON(document.body.dataset.official));
        if (pilot.official_feed?.revision !== official_feed.revision) applyAtlasRevision({official_feed});
      }
    } catch (error) {
      if (pilot.loadingScores) showLoadStatus('Verified scores could not load. Retrying automatically. You can still browse the atlas.');
      console.warn('Keep previous complete version of data',error);
    }
    finally { checking = false; }
  };
  if (pilot.loadingScores) refresh();
  window.setInterval(refresh,15000);
  document.addEventListener('visibilitychange', refresh);
}
/* ---------------- per-configuration JSON pilot ---------------- */
function configCoverageLabel(feed) {
  const count = feed.configurations.filter(cfg=>configPilotEntries(cfg).some(record=>record.kind === 'community')).length;
  return 'Community coverage ' + count + ' / ' + feed.configurations.length;
}

function approximateRatio(numerator, denominator) {
  const num = String(numerator), den = String(denominator);
  const a = num.replace(/^-/,''), b = den.replace(/^-/,'');
  const leading = Number(a.slice(0,15))/Number(b.slice(0,15));
  const exponent = Math.max(0,a.length-15)-Math.max(0,b.length-15);
  return (num.startsWith('-') === den.startsWith('-') ? 1 : -1) * leading * 10**exponent;
}

function configObjective(value, includeExact=true) {
  const text = String(value);
  const parts = text.split('/');
  if (parts.length !== 2) {
    if (/^-?\d{15,}$/.test(text)) {
      const digits=text.replace(/^-/, '');
      return '<span title="'+esc(text)+'">≈ '+(text.startsWith('-')?'-':'')+digits[0]+'.'+digits.slice(1,5)+' × 10<sup>'+(digits.length-1)+'</sup></span>';
    }
    return esc(text);
  }
  const valueAsNumber = approximateRatio(parts[0],parts[1]);
  if (!Number.isFinite(valueAsNumber)) return esc(text);
  return '<span title="' + esc(text) + '">≈ ' + new Intl.NumberFormat('en-US',{
    useGrouping:false, maximumFractionDigits:4
  }).format(valueAsNumber) + '</span>' + (includeExact && text.length <= 80 ? '<small class="cfg-exact"> ' + esc(text) + '</small>' : '');
}

function configTable(columns, rows) {
  return '<div class="lb-table-wrap"><table class="lbt"><thead><tr>' +
    columns.map(label=>'<th scope="col">'+esc(label)+'</th>').join('') +
    '</tr></thead><tbody>'+rows.join('')+'</tbody></table></div>';
}

function configScoreCells(configs, row, indexPrompt) {
  return row.scores.map((score,index)=> {
    if (score == null) return '<td class="num">—</td>';
    const record = row.records[index][0];
    return '<td class="num"><button class="model-choice" type="button" data-open-config="' +
      esc(configs[index].id) + '" data-open-entry="' + esc(record.id) + '" aria-label="' +
      esc(indexPrompt+', n = '+configs[index].n+', '+precisionScore(record)+' points') + '" title="Unrounded score '+
      esc(String(score))+'">' + precisionScore(record) + '</button></td>';
  }).join('');
}

function renderProtocolBoard() {
  const feed = pilot.config_feed;
  const rows = configPilotStanding(feed,'model');
  const ranked = rows.filter(row=>row.total !== null).length > 1;
  let previous = null, rank = 0;
  if (!rows.length) {
    $('lbt').innerHTML = '<tbody><tr><td>No official model runs for this protocol yet.</td></tr></tbody>';
    return;
  }
  const columns = feed.configurations.map(cfg=>'<th scope="col">n = '+cfg.n+'</th>').join('');
  const body = rows.map((row,index)=>{
    if (previous !== row.total) rank = index+1;
    previous = row.total;
    return '<tr><td>'+(ranked && row.total !== null ? rank : '—')+'</td><td>'+
      esc(row.name)+'<small class="cfg-exact">'+esc(row.records.flat()[0]?.time_limit_seconds/60)+' min · High'+(row.records.flat()[0]?.run_status?' · interrupted checkpoint':'')+'</small></td>'+
      configScoreCells(feed.configurations,row,row.name)+'<td>'+row.coverage+' / '+feed.configurations.length+'</td><td>'+fmt(row.total)+'</td></tr>';
  }).join('');
  $('lbt').innerHTML = '<thead><tr><th>Rank</th><th>Official model</th>'+columns+
    '<th>Coverage</th><th>Five-size mean</th></tr></thead><tbody>'+body+'</tbody>';
}

function configEntryButton(cfg, record) {
  return '<button class="model-choice" type="button" data-open-config="' + esc(cfg.id) +
    '" data-open-entry="' + esc(record.id) + '">' + esc(record.author_name) + '</button>';
}
function configReplication(record) {
  return record.replication ? 'Published Base replication' : '—';
}

function precisionScore(record) {
  const value = fmt(record.score);
  if (value!=='50.00' || record.replication) return value;
  if (record.outcome==='win') return value+'⁺';
  if (record.outcome==='loss') return value+'⁻';
  return value;
}

function configResultScore(record) {
  const rounded=fmt(record.score);
  const slight=rounded==='50.00' && !record.replication ?
    {win:'Slightly above the Base',loss:'Slightly below the Base'}[record.outcome] : null;
  const precision=esc(String(record.score));
  return '<span title="Unrounded score '+precision+'"><b style="color:'+band(record.score)+'">'+precisionScore(record)+'</b> points</span>'+
    (slight ? ' · '+slight+'<small class="cfg-exact">Verified by objective comparison. Stored score '+precision+'</small>' : '')+
    (record.adopted ? ' · Adopted as Base' : record.replication ? ' · Published Base replication' : '');
}

function renderConfigAuthorBoard() {
  const feed = pilot.config_feed;
  const configs = feed.configurations, cfg = configs[configBoardIndex] || configs[0];
  const authors = configPilotStanding(feed,'community');
  const rows = authors.filter(row=>row.records[configBoardIndex]?.length)
    .sort((a,b)=>b.scores[configBoardIndex]-a.scores[configBoardIndex] || a.key.localeCompare(b.key));
  let rank = 0, previous = null;
  const boardRows = rows.map((row,index)=>{
    const [best,...earlier] = row.records[configBoardIndex];
    if (previous!==best.score) rank=index+1;
    previous=best.score;
    const history = earlier.length ? '<details><summary>Other submissions: '+earlier.length+'</summary>' + earlier.map(record=>
      '<p class="lb-note">'+configEntryButton(cfg,record)+' · '+precisionScore(record)+' points · '+
      configObjective(record.objective)+' · '+publicBoardLink(record.pr_url,'PR')+'</p>').join('')+'</details>' : '';
    return '<tr><td>'+rank+'</td><td>'+configEntryButton(cfg,best)+history+'</td><td class="num">'+
      configObjective(best.objective)+'</td><td>'+configResultScore({...best,replication:false})+'</td><td>'+configReplication(best)+
      '</td><td>'+publicBoardLink(best.pr_url,'PR')+'</td></tr>';
  });
  let complete = 0;
  previous = null; rank = 0;
  const totals = authors.map(row=>{
    if (row.total!==null) {
      complete++;
      if (previous!==row.total) rank=complete;
      previous=row.total;
    }
    return '<tr><td>'+(row.total===null ? '—' : rank)+'</td><td>'+esc(row.name)+'</td><td>'+
      row.coverage+' / '+feed.configurations.length+'</td><td>'+fmt(row.total)+'</td></tr>';
  });
  $('author-board').innerHTML = '<label>Public size <select data-config-board>'+
    configs.map((item,i)=>'<option value="'+i+'"'+(item===cfg?' selected':'')+'>n = '+item.n+'</option>').join('')+
    '</select></label><h3>Configuration leaderboard</h3>'+(boardRows.length ? configTable(['Name','Author','Objective','Score','Replication','Submit'],boardRows) :
    '<p class="lb-note">The Base is verified. This size has no community submissions yet.</p>')+'<h3>Family standings</h3>'+
    (totals.length ? configTable(['Name','Author','Coverage','Five-size mean'],totals) : '<p class="lb-note">No verified community results yet.</p>');
  renderConfigCurve();
}

function renderConfigCurve() {
  const feed = pilot.config_feed;
  const series = [...configPilotStanding(feed,'model'),...configPilotStanding(feed,'community')];
  const selected = series.find(row=>row.key===configCurveKey) || series[0];
  configCurveKey = selected?.key ?? null;
  const y = score=>235-2*score;
  const x = i=>68+i*126;
  const axes = [0,25,50,75,100].map(score=>'<line class="'+(score===50?'cv-ref':'cv-axis')+'" x1="55" x2="598" y1="'+
    y(score)+'" y2="'+y(score)+'"/><text class="cv-t" text-anchor="end" x="48" y="'+(y(score)+4)+'">'+score+'</text>').join('');
  const marks = feed.configurations.map((cfg,index)=>{
    const score=selected?.scores[index];
    const value=score==null ? '' : precisionScore(selected.records[index][0]);
    const dot=score == null ? '' : '<circle class="cv-dot on" style="--c:#3b6fe0" r="5" cx="'+x(index)+'" cy="'+y(score)+
      '"><title>n = '+cfg.n+' · '+value+' points</title></circle><text class="cv-t" text-anchor="middle" x="'+x(index)+'" y="'+
      (y(score)-12)+'">'+value+'</text>';
    return dot+'<text class="cv-t" text-anchor="middle" x="'+x(index)+'" y="263">n = '+cfg.n+'</text>';
  }).join('');
  const select = series.length ? '<label>Result <select data-config-curve>'+series.map((row,i)=>
    '<option value="'+i+'"'+(row===selected?' selected':'')+'>'+esc(row.name+(row.version?' · '+row.version:''))+'</option>').join('')+'</select></label>' : '';
  $('lb-curve').innerHTML=select+'<svg viewBox="0 0 620 280" role="img" aria-label="Scores by size, with the Base at 50 points">'+axes+marks+'</svg>';
  $('curve-finding').textContent=selected ? selected.name+' · '+selected.coverage+' / '+feed.configurations.length+' sizes completed'
    : 'No scores yet. The reference line marks 50 points.';
}

function configPilotCopy() {
  const hero = document.querySelector('.hero .lede');
  const open = items.filter(openForSubmission);
  const sizes = open.reduce((total, item) => total + item.config.configurations.length, 0);
  const label = open.length === items.length ? 'All ' + sizes + ' configurations' : open.length + ' families';
  hero.innerHTML = 'Explore <b id="n-fam">…</b> problem families across <b id="n-areas">…</b> fields. ' + label + ' are open for submissions.';
  document.querySelector('.about-lead p').textContent='For each size, the evaluator verifies a concrete construction and measures its objective. A Base may come from a published construction, a cross-size transfer or an internal search.';
  document.querySelector('.steps').innerHTML=[
    ['Choose a size','Open a problem and select one of its five public configurations.'],
    ['Build a construction','Submit one mathematical object as a JSON file.'],
    ['Verify the objective','The evaluator independently checks feasibility. An exact, cited replication of the Base earns 50 points.'],
    ['Compare results','Each size has its own leaderboard. The five-size mean is available when an author has a verified result at every size.']
  ].map(([title,body])=>'<li><h3>'+title+'</h3><p>'+body+'</p></li>').join('');
  document.querySelector('#authors .sec-sub').textContent='View each author’s best verified construction for a size and their overall result across five sizes.';
  $('author-family').closest('label').hidden=Object.keys(pilot.config_feeds || (pilot.config_feed ? {current:pilot.config_feed} : {})).length===1;
  document.querySelector('#scaling h2').textContent='Scores across five sizes';
  document.querySelector('#scaling .ch-text > p').textContent='Each size accepts its own JSON construction. Missing scores are left blank. The dashed line marks the Base.';
  document.querySelector('#scaling .ch-hint').textContent='Select an author or a model to see scores by size.';
  $('domains').hidden=true;
  $('score-legend').setAttribute('aria-label','Best verified community scores across sizes');
  if (pilot.config_feed.data_kind === 'ui_fixture') {
    $('data-notice').hidden=false;
    $('data-notice').textContent='Test fixture: these submissions and scores are illustrative.';
  }
}

// Published practice objects have their own sizes; archived evaluation tiers may hide n.
function practiceSizes(item) {
  const groups=new Map();
  for (const [index,frame] of (F[item.id]?.frames || []).entries()) {
    const n=frame.public_n;
    if (!Number.isSafeInteger(n) || n<1 || !frame.els?.length) continue;
    if (!groups.has(n)) groups.set(n,{id:'n-'+n,n,direction:item.direction,examples:[]});
    groups.get(n).examples.push({...frame,stage:STAGE_NAME(frame.stage),resultId:'example-'+index});
  }
  return [...groups.values()].sort((a,b)=>a.n-b.n);
}

function practicePanels(item,cfg) {
  const scores=[];
  if (item.official?.model) scores.push(['Official Sol',item.official.model]);
  for (const r of Object.values(item.family.results)) scores.push([authorName(r) || programName(r),r]);
  const history=scores.length ? `<details class="study-formula"><summary>Historical program scores</summary>
    ${scores.map(([name,r])=>`<p><strong>${publicBoardLink(r.pr_url,name)}</strong> · Five-size mean ${fmt(r.score)}</p>
      <p>${(r.tiers || []).map(t=>'Size '+esc(t.tier)+' · '+fmt(t.score)).join(' / ')}</p>`).join('')}</details>` : '';
  return `<section class="study-summary"><h3>${cfg.n ? 'Practice results for n = '+cfg.n : 'Practice results'}</h3>
    ${cfg.n ? '<dl><div><dt>Selected objective</dt><dd id="practice-value"></dd></div><div><dt>Example</dt><dd id="practice-method"></dd></div></dl>'
    : '<p class="cfg-empty">No public practice construction is available.</p>'}${history}</section>
    <section class="study-board"><div class="cfg-section-head"><h3>Top 5</h3><span>Competition</span></div>
    <p class="cfg-empty">No verified per-size competition standings have been published.</p></section>`;
}

const geometryRequests = new WeakMap();
async function fetchGeometry(cfg) {
  const digest = cfg.geometry;
  const url = new URL(digest + '.json', new URL(scoreIndex,document.baseURI));
  const response = await fetch(url, {cache:'force-cache'});
  if (!response.ok) throw Error('Geometry request failed');
  const bytes = await response.arrayBuffer();
  const hash = await crypto.subtle.digest('SHA-256',bytes);
  const actual = Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');
  if (actual !== digest) throw Error('Geometry checksum mismatch');
  const values = JSON.parse(new TextDecoder().decode(bytes));
  const pairs = [['base',cfg.base], ...configPilotEntries(cfg).map(r=>[r.id,r])];
  for (const [id] of pairs) if (!values[id]?.construction) throw Error('Missing construction');
  for (const [id,r] of pairs) {
    const data = values[id];
    r.witness = data.construction;
    r.witness_json = data.construction_json;
    r.unit_edges = data.unit_edges;
  }
  delete cfg.geometry;
}
async function loadCardGeometry(item,cfg) {
  const status = modal.querySelector('[data-geometry-status]');
  if (!geometryRequests.has(cfg)) geometryRequests.set(cfg,fetchGeometry(cfg).finally(()=>geometryRequests.delete(cfg)));
  try {
    await geometryRequests.get(cfg);
    if (status?.isConnected && modal.open && configModal?.cfg === cfg)
      renderFamilyCard(item,{configId:cfg.id,entryId:configModal.entryId,scroll:modal.querySelector('.m-body').scrollTop,focus:document.activeElement});
  } catch {
    if (!status?.isConnected) return;
    const retry = document.createElement('button');
    retry.type = 'button'; retry.className = 'btn'; retry.textContent = 'Retry construction';
    retry.onclick = ()=>{status.textContent='Loading this construction…';loadCardGeometry(item,cfg);};
    status.replaceChildren(retry);
  }
}
function renderFamilyCard(item, saved) {
  if (saved?.archive) item={...item,config:saved.archive,archived:true};
  resetModalPlayer();
  modalItem=item;
  const feed=item.config;
  const sizes=feed?.configurations || practiceSizes(item);
  const cfg=sizes.find(candidate=>candidate.id===saved?.configId) || sizes[0] || {id:'unpublished',n:null,direction:item.direction,examples:[]};
  const examples=cfg.examples || [];
  const practiceScene=examples.length ? {frames:examples.slice(0,5),byRecord:new Map(examples.map(f=>[f.resultId,f]))} : null;
  const scene=feed ? (cfg.geometry ? null : configPilotScene(item.row,cfg)) : practiceScene;
  const firstId=feed ? 'base' : examples[0]?.resultId;
  const retainedDetails = saved?.playing !== undefined && configModal?.cfg.id === cfg.id
    ? [...modal.querySelectorAll('details[id][open]')].map(detail=>detail.id) : [];
  configModal={cfg,scene,firstId,entryId:saved?.entryId || firstId,playing:false};
  const selectable=feed ? configPilotEntries(cfg).some(r=>r.id===configModal.entryId) : scene?.byRecord.has(configModal.entryId);
  if (configModal.entryId!==firstId && !selectable) configModal.entryId=firstId;
  const review=familyReview(item);
  const sizeStatus=c=>review?.sizes.get(c.id)?.label || '';
  const scaleButtons=sizes.map(candidate=>
    `<button type="button" data-cfg-change="${esc(candidate.id)}" aria-label="${feed?'Public':'Practice'} size n = ${candidate.n}${review?", "+sizeStatus(candidate):""}"
       aria-pressed="${candidate===cfg}"><span aria-hidden="true" class="cfg-n-label">n = </span>${candidate.n}${review?`<span class="size-review">${sizeStatus(candidate)}</span>`:""}</button>`).join('');
  const markers=scene?.frames.map((frame,index)=>
    `<button type="button" data-cfg-marker="${esc(frame.resultId)}" aria-label="${esc('Show construction '+(index+1)+': '+frame.stage)}"
       title="${esc(frame.stage)}" aria-pressed="false"></button>`).join('') || '';
  const isPacking=item.id==='PK06', unitPairs=item.id==='DG07';
  const measure=isPacking?'Enclosing radius':unitPairs?'Unit-distance pairs':'Objective';
  const brief=esc(item.briefZh);
  const definition = isPacking && cfg.n
    ? `Pack disks of radii 1 through ${cfg.n} into the smallest circle centered at the origin. Tangency is allowed; disk interiors must be disjoint. Let <i>c</i><sub>i</sub> denote the center of disk <i>i</i>.`
    : unitPairs && cfg.n ? `Choose ${cfg.n} distinct points in the plane. Count each unordered pair exactly one unit apart once. Maximize this count.` : esc(item.row.definition || item.briefZh);
  const proof=review ? `<span class="chip">${proofLabel(item)}</span>` : '';
  const definitionPanel = `<section class="cfg-definition" aria-labelledby="cfg-definition-title">
          <h3 id="cfg-definition-title">Problem definition</h3><p>${definition}</p><div data-math-objective="${esc(item.id)}"></div>
          ${cfg.constraints ? `<p>${esc(cfg.constraints)}</p>` : ''}
        </section>`;
  const historical = item.archived || feed?.protocol_version === "pk06-json-v1";
  const prior = priorBases[item.id];
  const otherVersion = prior ? './?open='+item.id+'&amp;config='+cfg.id+(historical?'':'&amp;version='+prior.version) : '';
  const versionNav = prior ? `<div class="m-meta" data-base-version="${esc(feed.protocol_version)}">
    <strong>${historical?'V1 · Original scores':'V2 · Historical results rescored'}</strong>
    <a href="${otherVersion}">${historical?'View current Base':'View original Base'}</a>
    <a href="./base-history.html#${item.id}-${cfg.n}">Compare versions</a></div>` : '';
  const sizeLabel=feed?'Public size':'Practice size';
  const oldSubmission=!feed && openForSubmission(item) ? `<section><h3>Program submissions</h3><p>${publicBoardLink(item.row.submission_url,'Submission guide')}</p><div class="dl"><button type="button" data-dl="py">Download solver.py</button><button type="button" data-dl="json">Download meta.json</button></div></section>` : '';
  $('m-in').innerHTML=`<header class="m-head cfg-head study-head"><div>
      <div class="m-meta"><span class="tile-id">${esc(item.id)}</span><span>${esc(item.areaZh)}</span>
      ${feed ? (historical?'<span class="chip">Archived results</span>':feed.data_kind === 'evaluation'?'<span class="chip">Official evaluation</span>':'') : '<span class="chip">Practice examples only</span>'}${proof}</div>
      <h2 id="m-title" tabindex="-1" autofocus>${esc(item.en)}</h2><p class="study-brief">${brief}</p>${versionNav}
    </div><button class="close" type="button" data-close aria-label="Close the card">×</button></header>
    <div class="cfg-options study-options"><span>${sizeLabel}</span><div class="tabs" role="group" aria-label="${sizeLabel}">${scaleButtons || '<span class="cfg-empty">No published size</span>'}</div></div>
    ${reviewNote(review?.sizes.get(cfg.id),cfg.n)}<div class="m-body cfg-body study-body"><div class="cfg-study">
        <div class="study-stage-title"><h3>Construction</h3><span>${measure} ${item.direction==='min'?'↓':'↑'}</span></div>
        <figure class="cfg-figure"><div class="stage cfg-stage">
          ${scene ? '<canvas id="cfg-canvas" role="img"></canvas>' : (cfg.geometry ? '<div class="stage-empty" data-geometry-status role="status">Loading this construction…</div>' : '<div class="stage-empty">No geometric view available</div>')}
          <span id="cfg-origin" class="cfg-origin"></span>
          ${scene ? `<div class="cfg-stage-tools"><div class="cfg-stage-actions">
              <button type="button" data-cfg-play>Pause</button>
              <button type="button" data-cfg-replay title="Replay this construction">Replay</button>
            </div><div class="cfg-position"><div class="cfg-markers" role="group" aria-label="Construction carousel">${markers}</div>
            <span id="cfg-frame-number"></span></div></div>` : ''}
        </div>
        <figcaption id="cfg-objective"><div class="cfg-reading">
          <span>${measure} <strong id="cfg-approx"></strong></span><span id="cfg-score"></span>
        </div><div id="cfg-sources"></div>
        </figcaption></figure>
        ${examples.length>5 ? `<label class="practice-select">All practice examples <select data-practice-frame>${examples.map(f=>`<option value="${esc(f.resultId)}">${esc(f.stage)} · ${esc(f.value)}</option>`).join('')}</select></label>` : ''}
        <details class="study-formula" id="card-definition"><summary>Definition and constraints</summary>${definitionPanel}
          ${item.row.source_name ? `<p>Source · ${esc(item.row.source_name)}</p>` : ''}</details>
      </div>
      <div class="cfg-aside cfg-results">
        ${feed ? configStudyPanels(cfg,isPacking?'radius':unitPairs?'pairs':'objective') : practicePanels(item,cfg)}
        ${feed && !historical && openForSubmission(item) ? '<section id="cfg-submit" data-cfg-submission></section>' : oldSubmission}
      </div>
    </div>`;
  if (!modal.open) modal.showModal();
  modalOpen=true;
  if ($('cfg-submit') && !cfg.geometry) mountConfigSubmission($('cfg-submit'),feed,cfg);
  for (const id of retainedDetails) {
    const detail=$(id);
    if (detail && modal.contains(detail)) detail.open=true;
  }
  const scaleGroup=modal.querySelector('.cfg-options .tabs');
  scaleGroup.addEventListener('keydown',event=>{
    const buttons=[...scaleGroup.querySelectorAll('button')];
    const index=buttons.indexOf(event.target);
    if (index<0) return;
    const next={ArrowLeft:(index+buttons.length-1)%buttons.length,ArrowRight:(index+1)%buttons.length,
      Home:0,End:buttons.length-1}[event.key];
    if (next!==undefined) {
      event.preventDefault();
      buttons[next].focus();
      buttons[next].click();
    }
  });
  if (scene) {
    mPlay=player(scene.frames);
    const canvas=$('cfg-canvas');
    const resize=()=>{if (canvas.isConnected) {stageSize=fitCanvas(canvas);drawConfigStage();}};
    stageObserver=new ResizeObserver(resize);
    stageObserver.observe(canvas);
    stageSize=fitCanvas(canvas);
  }
  initConfigStage(saved);
  if (cfg.geometry) loadCardGeometry(item,cfg);
  if (saved?.scroll) $('m-in').querySelector('.m-body').scrollTop=saved.scroll;
  if (saved?.focus && !modal.querySelector('[data-cfg-submission] dialog[open]')) {
    const focus=saved.focus;
    const controls=[...modal.querySelectorAll('button,a,summary,input,textarea,select')];
    const control=controls.find(node=>node.tagName===focus.tagName && (
      focus.id && node.id===focus.id ||
      Object.keys(focus.dataset).some(key=>node.dataset[key]===focus.dataset[key]) ||
      node.tagName==='A' && focus.href===node.href ||
      node.tagName==='SUMMARY' && focus.parentElement?.id && focus.parentElement.id===node.parentElement?.id));
    (control || modal.querySelector('[data-close]')).focus({preventScroll:true});
  }
}

// Bind each literature note to the exact reviewed submission across atlas updates.
const literatureNotes = new Map([
  ['0be6dc9244fa4ccdfaf872245ba68b41d8b06895fe9b101d53d8e91d445d9814',
    'Sol submitted 108 permutations. They include all 90 published by Janiszczak et al. and 18 additional rows. Every pair has Hamming distance at least 17. The two publications checked report 90; priority remains open.'],
  ['54fb27af5dfef5f08abaf4a55a76973c9577eaef31bfa5f59d03deab9d75e236',
    'Sol’s 147 permutations match the published 147-row construction exactly, up to row order. Its score of 96.67 uses the frozen Base of 105.'],
  ['24d6857d921eefb8964daff93f47ba17e28d7ec06c24bf604ab13319ea6c4a6d',
    'Sol reproduced the 168-permutation Base, earning 50 points. Table 1 also gives 168 for this size.'],
  ['e64e2062fca7c0fcc0b1a8face340fc4f507b1383f9c12efd23995cef9afc1b4',
    'Sol’s 149 permutations reach the published bound of 149. The score uses the frozen Base of 140. Whether the two constructions are identical is unknown.'],
  ['0ffcf0a7bdedef5449725946f63b64dbb109460a2532e33b8be0846b17b341ba',
    'Sol’s 176 permutations reach the published bound of 176. The score uses the frozen Base of 120. Whether the two constructions are identical is unknown.']
]);

function configLiteratureNote(cfg) {if(cfg.literature_check){
          const note=cfg.literature_check;
          const links=note.urls.map(url=>publicBoardLink(url,new URL(url).hostname)).join(' · ');
          return '<details class="study-formula" id="card-literature"><summary>Literature check</summary><p>'+esc(note.text)+'</p><p>'+links+'</p></details>';
        }
  const record=cfg.submissions.find(row=>row.status==='verified' && literatureNotes.has(row.id));
  if (!record) return '';
  const table=publicBoardLink('https://arxiv.org/html/2612.06826v1#S6','Bereg et al., Table 1');
  const orbits=publicBoardLink('https://doi.org/10.1007/s10623-014-9930-z','Janiszczak et al., Theorem 1');
  return `<details class="study-formula" id="card-literature"><summary>Literature check${cfg.n===21?' · published construction reproduced':''}</summary>
    <p>${esc(literatureNotes.get(record.id))}</p><p>${table}${[18,21].includes(cfg.n)?' · '+orbits:''}</p></details>`;
}

function configStudyPanels(cfg,metricName) {
  const minimize=cfg.direction==='min';
  const places=configShowcaseStandings(cfg);
  // Compare the underlying rationals before rounding for display.
  const [base,den]=configObjectiveFraction(cfg.base.objective);
  let leader=null, best=base, bestDen=den;
  for (const record of configPilotEntries(cfg)) {
    const [num,d]=configObjectiveFraction(record.objective);
    const improved=cfg.base.objective_rank !== undefined
      ? record.objective_rank < (leader || cfg.base).objective_rank
      : minimize ? num*bestDen < best*d : num*bestDen > best*d;
    if (improved) {
      leader=record; best=num; bestDen=d;
    }
  }
  const gap=minimize ? base*bestDen-best*den : best*den-base*bestDen;
  const percent=leader?.improvement_percent == null ? 100*approximateRatio(gap,base*bestDen) : Number(leader.improvement_percent);
  const gain=!leader ? '0%' : !Number.isFinite(percent) ? null :
    percent===0 ? 'Verified positive' : percent<0.0001 ? percent.toExponential(2)+'%' : new Intl.NumberFormat('en-US',{maximumSignificantDigits:3}).format(percent)+'%';
  const metric=(label,value,note)=>`<div><dt>${label}</dt><dd>${value}</dd><small>${note}</small></div>`;
  const baseLabel=configBaseLabel(cfg);
  const jointBest = !leader && places.find(({record})=>{
    const [num,d]=configObjectiveFraction(record.objective);
    return cfg.base.objective_rank !== undefined ? record.objective_rank===cfg.base.objective_rank : num*den === base*d;
  });
  const bestName=leader?.author_name || (jointBest ? 'Base · matched by '+jointBest.record.author_name : 'Base');
  const stats=`<section class="study-summary"><h3>Results for n = ${cfg.n}</h3><dl>${
    metric('Base '+(metricName==='pairs'?'pair count':metricName),configObjective(cfg.base.objective,false),esc(baseLabel))}${
    metric('Best '+(metricName==='pairs'?'pair count':metricName),configObjective(leader?.objective ?? cfg.base.objective,false),esc(bestName))}
    </dl><p class="study-gain">${gain===null ? 'Improved on a zero Base' : `<strong>${gain}</strong> ${minimize?'reduction':'increase'} from Base`}</p>${configLiteratureNote(cfg)}</section>`;
  const roundingKey=places.some(({record})=>precisionScore(record)!==fmt(record.score))
    ? '<p class="lb-note">⁺ and ⁻ mark verified differences from Base that round to 50.00 points.</p>' : '';
  const rows=places.map(({record,rank})=>`<li><button type="button" class="cfg-result study-row" data-cfg-entry="${esc(record.id)}" aria-pressed="false">
    <span class="cfg-place">${rank}</span><span class="cfg-who">${esc(record.author_name)}<small>${record.kind==='model'?esc((record.time_limit_seconds||600)/60)+' min · High'+(record.run_status?' · interrupted checkpoint':''):'Community'}${record.adopted?' · Adopted as Base':record.replication?' · Base replication':''}</small></span>
    <span>${configObjective(record.objective,false)}</span><strong>${precisionScore(record)}</strong></button></li>`).join('');
  return stats+roundingKey+`<section class="study-board"><div class="cfg-section-head"><h3>Top 5</h3><span>n = ${cfg.n}</span></div>${rows ?
    `<div class="study-columns" aria-hidden="true"><span>#</span><span>Constructor</span><span>${esc(metricName[0].toUpperCase()+metricName.slice(1))}</span><span>Score</span></div><ol>${rows}</ol>` :
    '<p class="cfg-empty">Awaiting the first verified submission for this size.</p>'}</section>`;
}

function configCurrentRecord() {
  const {cfg,entryId}=configModal;
  return entryId==='base' ? {...cfg.base,id:'base',author_name:'Base'} :
    configPilotEntries(cfg).find(record=>record.id===entryId);
}

function renderConfigReadout(note) {
  const {cfg,entryId,playing,scene}=configModal;
  const frame=scene?.byRecord.get(entryId);
  if (!modalItem.config) {
    const reading=frame ? configObjective(frame.value,false) : '—';
    $('cfg-origin').textContent=frame ? frame.stage+' · n = '+cfg.n : '';
    $('cfg-approx').innerHTML=reading;
    $('cfg-sources').textContent=frame?.note?.zh || frame?.note || '';
    if ($('practice-value')) {
      $('practice-value').innerHTML=reading;
      $('practice-method').textContent=frame?.stage || '—';
    }
    const picker=modal.querySelector('[data-practice-frame]');
    if (picker) picker.value=entryId;
  } else {
    const record=configCurrentRecord();
    const score=entryId==='base' ? 50 : record.score;
    $('cfg-origin').textContent=record.author_name+' · n = '+cfg.n;
    $('cfg-approx').innerHTML=configObjective(record.objective,false);
    $('cfg-score').innerHTML=configResultScore({...record,score});
    const size=modelStudy.families[modalItem.id]?.sizes[cfg.n];
    const scoreEntry=[size?.astra,size?.sol].find(entry=>entry && entry[0]===entryId);
    if (scoreEntry && !modalItem.archived && studyReady) {
      const label=document.createElement('span');
      label.className='cfg-exact';
      label.dataset.modelScore=entryId;
      label.textContent='Model score '+fmt(scoreEntry[1])+' · Reference 100';
      $('cfg-score').prepend(label,'Submission score ');
    }

    const source=record.source;
    const references=source ? [
      configBaseLabel(cfg), publicBoardLink(source.url,source.label)
    ] : [
      record.kind==='model'?esc(record.author_name)+' · '+esc((record.time_limit_seconds||600)/60)+' min'+(record.run_status?' · interrupted checkpoint':''):'Community construction', record.pr_url && publicBoardLink(record.pr_url,'Inspect PR'),
      record.source_url && publicBoardLink(record.source_url,'View Source')
    ];
    if (record.replay_of) {
      references.push('<a data-original-score href="./?open='+esc(modalItem.id)+'&amp;config='+esc(cfg.id)+'&amp;entry='+esc(record.replay_of)+'">Original score '+fmt(record.original_score)+'</a>');
    }
    for (const alias of frame?.aliases || []) {
      if (alias.id!==entryId && alias.id!=='base') {
        const credit=alias.author_name+(alias.adopted?' · Adopted as Base':alias.replication?' Replication':' · The same construction');
        references.push(publicBoardLink(alias.pr_url,credit));
      }
    }
    $('cfg-sources').innerHTML=references.filter(Boolean).join(' · ');
  }
  $('cfg-canvas')?.setAttribute('aria-label',$('cfg-origin').textContent+'.'+(note || 'Verified Structure.'));
  for (const button of modal.querySelectorAll('.cfg-result')) {
    button.setAttribute('aria-pressed',String(button.dataset.cfgEntry===entryId));
  }
  if (scene) {
    const index=scene.frames.indexOf(frame);
    for (const marker of modal.querySelectorAll('[data-cfg-marker]')) {
      marker.setAttribute('aria-pressed',String(index>=0 && marker.dataset.cfgMarker===frame.resultId));
    }
    $('cfg-frame-number').textContent=index<0?'Selected':(index+1)+' / '+scene.frames.length;
    const play=modal.querySelector('[data-cfg-play]');
    play.hidden=reduced || scene.frames.length<2;
    play.disabled=play.hidden;
    play.dataset.playing=String(playing);
    play.textContent=playing?'Pause':'Play';
    play.setAttribute('aria-label',playing?'Pause carousel':'Play carousel');
    modal.querySelector('[data-cfg-replay]').hidden=reduced;
  }
}

function nextConfigBeat(time) {
  return Math.max(0,Math.ceil((time-atlasPlaybackStart)/FRAME_INTERVAL_MS));
}

function configGather(now) {
  // Begin immediately. Land on an atlas boundary with at least one transition's
  // worth of motion, so Base then gets its full, globally aligned reading beat.
  const beat=nextConfigBeat(now+FRAME_TRANSITION_MS);
  return {start:now,end:atlasPlaybackStart+beat*FRAME_INTERVAL_MS,beat};
}

function initConfigStage(saved) {
  const {scene,entryId,firstId}=configModal;
  const restoring=typeof saved?.playing==='boolean';
  const now=performance.now();
  const sameSequence=restoring && scene && saved.playlist?.length===scene.frames.length &&
    scene.frames.every((frame,i)=>saved.playlist[i]===frame.resultId);
  const gather=!reduced && entryId==='base' && scene?.byRecord.has('base') ?
    (restoring ? saved.gather : configGather(now)) : null;
  const anchor=sameSequence ? saved.firstBeat : gather?.beat ??
    (!restoring && entryId===firstId ? nextConfigBeat(now) : undefined);
  chooseConfigEntry(entryId,restoring ? saved.playing : entryId===firstId,anchor,gather);
}

function chooseConfigEntry(id, playing=false, firstBeat, gather=null) {
  const {scene}=configModal;
  configModal.entryId=id;
  configModal.gather=gather || null;
  configModal.playing=Boolean(!reduced && playing && scene?.frames.length>1);
  const frame=scene?.byRecord.get(id);
  if (configModal.playing) {
    if (firstBeat===undefined) {
      const {beat,transition}=playbackTiming(performance.now());
      const slot=Math.max(0,scene.frames.indexOf(frame));
      firstBeat=beat-slot+(transition>.5 ? 1 : 0);
    }
    configModal.firstBeat=firstBeat;
    mPlay.restart(modalItem.config?'current':'examples',firstBeat);
  }
  renderConfigReadout(frame?.note);
  drawConfigStage();
}

function replayConfigEntry() {
  chooseConfigEntry(configModal.entryId,false,undefined,reduced ? null : configGather(performance.now()));
}

function drawConfigGather(ctx,frame,box,width,height,progress) {
  const clamp=t=>Math.max(0,Math.min(1,t));
  if (frame.els[0]?.k!=='container' || !frame.els.every(el=>el.t==='circle')) {
    for (const el of frame.els) drawEl(ctx,el,box,ease(progress),1);
    return;
  }
  for (let i=0;i<frame.els.length;i++) {
    const el=frame.els[i];
    if (el.k==='container') continue;
    const delay=(i*.618033989%1)*.1;
    const flight=ease(clamp((progress-delay)/.58));
    const ring=ease(clamp((progress-.58-delay)/.23));
    if (ring<1) {
      // The same disk always starts from the same scattered star on a replay or resize.
      const sx=(i*.754877666+.13)%1 * width, sy=(i*.569840291+.28)%1 * height;
      const x=sx+(box.ox+el.x*box.W-sx)*flight, y=sy+(box.oy+el.y*box.H-sy)*flight;
      ctx.globalAlpha=(.5+.5*flight)*(1-ring);
      ctx.fillStyle=COL.on; ctx.beginPath(); ctx.arc(x,y,1.25,0,2*Math.PI); ctx.fill();
    }
    if (ring>0) drawEl(ctx,{...el,r:el.r*ring},box,ring,1);
  }
  ctx.globalAlpha=1;
  const rim=ease(clamp((progress-.82)/.18));
  if (rim>0) {
    const container=frame.els[0];
    ctx.strokeStyle=COL.hot; ctx.lineWidth=1.45; ctx.beginPath();
    ctx.arc(box.ox+container.x*box.W,box.oy+container.y*box.H,
      container.r*box.H,-Math.PI/2,2*Math.PI*rim-Math.PI/2);
    ctx.stroke();
  }
}

function drawConfigStage(now=performance.now()) {
  cancelAnimationFrame(mRaf);
  if (!modal.open || !configModal || !stageSize || !mPlay) return;
  const {ctx,w,h}=stageSize, {scene,gather,playing,entryId}=configModal;
  ctx.clearRect(0,0,w,h);
  ctx.fillStyle='rgba(200,218,255,.32)';
  for (let i=1;i<=56;i++) {
    ctx.beginPath(); ctx.arc(((i*.754877666)%1)*w,((i*.569840291)%1)*h,i%5===0 ? 1 : .65,0,2*Math.PI); ctx.fill();
  }
  const position=playing ? mPlay.at(now) : null;
  const frame=playing ? scene.frames[position.shown] : scene.byRecord.get(entryId);
  if (!frame) return;
  const box=boxIn(frame.aspect,16,9,w-32,h-18);
  if (gather && !reduced && now<gather.end) {
    const progress=Math.max(0,(now-gather.start)/(gather.end-gather.start));
    drawConfigGather(ctx,frame,box,w,h,progress);
  } else {
    configModal.gather=null;
    if (playing && scene.frames[position.i].aspect===scene.frames[position.next].aspect) drawPlayback(ctx,scene.frames,position,box,1,1.1,now);
    else for (const el of frame.els) drawEl(ctx,el,box,1,1.1);
  }
  if (playing && frame.resultId!==entryId) {
    configModal.entryId=frame.resultId;
    renderConfigReadout(frame.note);
  }
  if (!reduced && (playing || configModal.gather)) mRaf=requestAnimationFrame(drawConfigStage);
}

function handleConfigModalClick(target) {
  if (target.closest('[data-cfg-submission]')) return;
  const cfg=target.closest('[data-cfg-change]');
  if (cfg) {
    if (cfg.dataset.cfgChange!==configModal.cfg.id) renderFamilyCard(modalItem,{
      configId:cfg.dataset.cfgChange,switched:true,focus:cfg,scroll:$('m-in').querySelector('.m-body').scrollTop});
    return;
  }
  const entry=target.closest('[data-cfg-entry]'), marker=target.closest('[data-cfg-marker]');
  if (entry || marker) chooseConfigEntry(entry?.dataset.cfgEntry ?? marker.dataset.cfgMarker);
  else if (target.closest('[data-cfg-play]')) chooseConfigEntry(configModal.entryId,!configModal.playing);
  else if (target.closest('[data-cfg-replay]')) replayConfigEntry();
}

if (pilot.config_feed || pilot.loadingScores) {
  for (const host of [$('board'),$('authors')]) host.addEventListener('click',event=>{
    const button=event.target.closest('[data-open-config]');
    if (button) openModal(pilot.config_feed.family_id,button,
      {configId:button.dataset.openConfig,entryId:button.dataset.openEntry});
  });
  $('author-board').addEventListener('change',event=>{
    if (!event.target.matches('[data-config-board]')) return;
    configBoardIndex=Number(event.target.value);
    renderConfigAuthorBoard();
    $('author-board').querySelector('[data-config-board]').focus({preventScroll:true});
  });
  $('lb-curve').addEventListener('change',event=>{
    if (!event.target.matches('[data-config-curve]')) return;
    const feed=pilot.config_feed;
    const rows=[...configPilotStanding(feed,'model'),...configPilotStanding(feed,'community')];
    configCurveKey=rows[Number(event.target.value)]?.key ?? null;
    renderConfigCurve();
    $('lb-curve').querySelector('[data-config-curve]').focus({preventScroll:true});
  });
}
const q = new URLSearchParams(location.search);
if (q.get('open')) {
  const id=q.get('open'), entryId=q.get('entry'), prior=Object.hasOwn(priorBases,id)?priorBases[id]:null;
  const originalSize=prior && Object.hasOwn(prior.entries,entryId) && prior.entries[entryId];
  let archive;
  if (prior && (originalSize || q.get('version')===prior.version)) {
    const raw=await atlasJSON('./history/'+prior.version+'/results.json');
    archive=adaptConfigPilot(raw);
    if (archive.family_id!==id || archive.protocol_version!==prior.version) throw Error('Archived version mismatch');
    const archivedCommit=["AC14","AN01","AN02","CD08","DS09","GX09","GX12","NT04","PK06","R01","R16","R17","R45","R49","R52","R53","R61","R62","SQ06"].includes(id)?'11feae0c7d4c8e82db1388ddd3bd42ffc029c44a':'de9e9b7a4d20fd0fdd714c3408ae9c935fc4a460';
    for (const cfg of archive.configurations) {
      cfg.base.source.url='https://github.com/ZJUVAI/math-witness/blob/'+archivedCommit+'/config-json/'+id+'/manifest.json';
      for (const r of cfg.submissions) if (r.source_url)
        r.source_url=r.source_url.replace('/blob/feature/per-config-json/','/blob/'+archivedCommit+'/');
    }
  }
  openModal(id,null,{configId:originalSize || q.get('config'),entryId,archive});
}
if (q.get('zoom')) zoomTo(q.get('zoom'));
if (q.get('at') === 'catalogue') $('catalogue').scrollIntoView();
})().catch(error => {
  const notice = document.getElementById('data-notice');
  notice.hidden = false;
  notice.textContent = 'Open data is not loaded. Please refresh the page or open the generated offline preview.';
  console.error(error);
});
