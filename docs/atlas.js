(async () => {
'use strict';
const pilot = await loadAtlasSnapshot();
const sortedItems = atlas => atlas.items.slice().sort((a,b) => a.id.localeCompare(b.id,'en',{numeric:true}));
let D = publicAtlas(pilot, bandLight), F = D.frames;
let items = sortedItems(D), byId = new Map(items.map(it=>[it.id,it]));
// Audit keys are exact versions, never a nearest size or another family's result.
const reviewedSizes = {"AC04":{"ac04-json-6808fdf9c36e":{"25":["Open","975",false],"28":["Open","1353",false],"32":["Open","1995",false],"34":["Open","2380",false],"36":["Open","2812",false]}},"AC05":{"ac05-json-7c105f4b302a":{"13":["Open","631",false],"14":["Open","1171",false],"17":["Open","7711",false],"21":["Open","99865",false],"22":["Open","190651",false]}},"AC06":{"ac06-json-e4572da49257":{"314":["Open","314",false],"378":["Open","378",false],"408":["Open","408",false],"537":["Open","537",false],"748":["Open","748",false]}},"AC11":{"ac11-json-229630c6be22":{"15":["Open","211",false],"16":["Open","241",false],"18":["Open","307",false],"20":["Open","381",false],"21":["Open","421",false]}},"AC12":{"ac12-json-41b412078bce":{"23":["Open","45",false],"24":["Open","47",false],"29":["Open","57",false],"51":["Open","101",false],"79":["Open","157",false]}},"AC13":{"ac13-json-d7ea24ac60b8":{"529":["Open","529",false],"602":["Open","602",false],"1223":["Open","1223",false],"1900":["Open","1900",false],"2091":["Open","2091",false]}},"AC14":{"ac14-json-e145d1e7539b":{"222":["Open","222",false],"255":["Open","255",false],"400":["Open","400",false],"418":["Open","418",false],"444":["Open","444",false]}},"AN01":{"an01-json-15de0f4c4f9e":{"48":["Open","48/95",false],"56":["Open","56/111",false],"69":["Open","69/137",false],"80":["Open","80/159",false],"124":["Open","124/247",false]}},"AN02":{"an02-json-c8874c9973db":{"72":["Near-optimal","28",false],"76":["Near-optimal","29",false],"77":["Solved","30",false],"89":["Near-optimal","34",false],"91":["Near-optimal","35",false]}},"AX11":{"ax11-json-db3624dc0b9b":{"720":["Open","719",false],"1440":["Open","1439",false],"3360":["Open","3359",false],"5280":["Open","5279",false],"10080":["Open","10079",false]}},"CD01":{"cd01-json-6c354f4fd50f":{"15":["Open","255",false],"17":["Open","511",false],"19":["Open","1023",false],"21":["Open","2047",false],"23":["Open","4095",false]}},"CD03":{"cd03-json-56d9e8b722d5":{"10":["Open","24",false],"11":["Open","24",false],"12":["Open","24",false],"31":["Open","24",false],"33":["Open","24",false]}},"CD04":{"cd04-json-f7727203033e":{"16":["Open","16384",false],"17":["Open","32768",false],"18":["Open","65536",false],"19":["Open","131072",false],"20":["Open","262144",false]}},"CD05":{"cd05-json-d093044c20fd":{"15":["Near-optimal","54",false],"17":["Near-optimal","70",false],"19":["Near-optimal","87",false],"21":["Near-optimal","107",false],"23":["Near-optimal","129",false]}},"CD06":{"cd06-json-f708125d5250":{"34":["Open","9537",false],"38":["Open","13357",false],"42":["Open","18081",false],"46":["Open","23805",false],"50":["Open","30625",false]}},"CD07":{"cd07-json-05a68198671f":{"11":["Open","71936",false],"13":["Open","609280",false],"15":["Open","5093888",false],"17":["Open","44601344",false],"19":["Open","385777664",false]}},"CD08":{"cd08-json-445351a23ba4":{"18":["Solved","2553",false],"20":["Solved","8790",false],"22":["Solved","30563",false],"24":["Solved","107786",false],"26":["Solved","383565",false]}},"CT09":{"ct09-json-6d168474c58b":{"18":["Open","306",false],"21":["Open","420",false],"24":["Open","552",false],"28":["Open","756",false],"30":["Open","870",false]}},"CT14":{"ct14-json-70c20c981d3c":{"13":["Open","1594323",false],"14":["Open","4782969",false],"18":["Open","387420489",false],"21":["Open","10460353203",false],"23":["Open","94143178827",false]}},"DC03":{"dc03-json-11571fb2ba95":{"140":["Open","1/280",false],"300":["Open","1/600",false],"371":["Open","1/742",false],"499":["Open","1/998",false],"540":["Open","1/1080",false]}},"DG01":{"dg01-json-10d22dbbe13f":{"101":["Open","1/2",false],"103":["Open","1/2",false],"105":["Open","1/2",false],"107":["Open","1/2",false],"109":["Open","1/2",false]}},"DG03":{"dg03-json-b4248559e4c1":{"23":["Open","69",false],"26":["Open","78",false],"29":["Open","87",false],"31":["Open","93",false],"38":["Open","114",false]}},"DG04":{"dg04-json-ea9e080f1bff":{"18":["Open","10514718625759580452520161/1000000000000000000000000",false],"19":["Open","28205505282285320269329/2500000000000000000000",false],"32":["Open","1355393218813231161391129/62500000000000000000000",false],"38":["Open","416737062407061898637641/15625000000000000000000",false],"49":["Open","36",false]}},"DG06":{"dg06-json-7b7232f7eac7":{"43":["Open","5",false],"50":["Open","5",false],"69":["Open","6",false],"72":["Open","6",false],"81":["Open","7",false]}},"DG07":{"dg07-json-v1":{"104":["Open","772",false],"110":["Open","839",false],"111":["Open","851",false],"123":["Open","991",false],"127":["Open","1039",false]}},"DG08":{"dg08-json-838b8258ce6c":{"22":["Open","77",false],"29":["Open","135",false],"32":["Open","165",false],"42":["Open","287",false],"47":["Open","360",false]}},"DG10":{"dg10-json-540aa2efdb85":{"65":["Near-optimal","244828",false],"69":["Near-optimal","312617",false],"81":["Near-optimal","601634",false],"111":["Near-optimal","2165715",false],"117":["Near-optimal","2680908",false]}},"DG11":{"dg11-json-769528969728":{"25":["Open","625",false],"34":["Open","1156",false],"47":["Open","2209",false],"64":["Open","4096",false],"100":["Open","10000",false]}},"DG13":{"dg13-json-35e33fcc912e":{"38":["Open","250",false],"84":["Open","807",false],"93":["Open","939",false],"137":["Open","1666",false],"143":["Open","1775",false]}},"DS01":{"ds01-json-b017a8cc7ed9":{"101":["Near-optimal","8417",false],"103":["Near-optimal","9116",false],"105":["Near-optimal","9468",false],"107":["Open","10219",false],"109":["Open","10610",false]}},"DS02":{"ds02-json-92de455710bf":{"28":["Open","149",false],"33":["Open","242",false],"35":["Open","315",false],"36":["Open","336",false],"47":["Open","791",false]}},"DS03":{"ds03-json-695b14f47466":{"29":["Open","16",false],"33":["Open","16",false],"35":["Open","16",false],"36":["Open","16",false],"37":["Open","16",false]}},"DS09":{"ds09-json-3b4bf4e82eb1":{"22":["Open","27",false],"23":["Solved","28",false],"28":["Solved","34",false],"30":["Near-optimal","37",false],"32":["Open","39",false]}},"DS11":{"ds11-json-3c497adba66a":{"27":["Open","21057694276511798810",false],"33":["Open","11362659903726813024903037",false],"39":["Open","10611086064209977584616137668283",false],"123":["Open","338192796988074821563597768386720317956091767310002179728452843987430563425281196936292513335462808604466571547772516478738044343",false],"131":["Open","4800316419628579452137349823697890619851348945211148977825366149195609221381486197428515792396508614436132316148841796198447691839480780181",false]}},"DS13":{"ds13-json-7cbcff3404dc":{"130":["Open","16",false],"132":["Open","16",false],"177":["Open","19",false],"186":["Open","19",false],"187":["Open","19",false]}},"EG06":{"eg06-json-8be0a5512e1e":{"9":["Open","82",false],"10":["Open","101",false],"13":["Near-optimal","170",false],"22":["Open","485",false],"25":["Open","626",false]}},"EG07":{"eg07-json-3c06fb39f048":{"50":["Near-optimal","187",false],"82":["Near-optimal","389",false],"89":["Near-optimal","440",false],"117":["Near-optimal","659",false],"123":["Near-optimal","710",false]}},"EG08":{"eg08-json-e9707400b854":{"38":["Open","565",false],"42":["Open","666",false],"44":["Open","719",false],"46":["Open","774",false],"50":["Open","888",false]}},"EG10":{"eg10-json-478333569560":{"22":["Open","616",false],"27":["Open","1061",false],"31":["Near-optimal","1413",false],"33":["Near-optimal","1715",false],"40":["Near-optimal","3105",false]}},"EG21":{"eg21-json-74fed976645d":{"13":["Open","39936",false],"14":["Open","86016",false],"15":["Open","184320",false],"16":["Open","393216",false],"17":["Open","835584",false]}},"EG22":{"eg22-json-f58ab442cbf0":{"61":["Open","1830",false],"71":["Open","2485",false],"147":["Open","10731",false],"156":["Open","12090",false],"175":["Open","15225",false]}},"FG04":{"fg04-json-a3a806397d7c":{"71":["Near-optimal","90752",false],"89":["Near-optimal","178240",false],"101":["Near-optimal","260145",false],"103":["Near-optimal","275854",false],"107":["Near-optimal","309144",false]}},"GO03":{"go03-json-12f19a357213":{"28":["Open","196",false],"29":["Open","210",false],"31":["Open","240",false],"34":["Open","289",false],"38":["Open","361",false]}},"GO04":{"go04-json-e345b2e66d76":{"16":["Open","256",false],"18":["Open","324",false],"21":["Open","441",false],"26":["Open","676",false],"28":["Open","784",false]}},"GO05":{"go05-json-777755a47a3c":{"52":["Near-optimal","349362",false],"54":["Near-optimal","391419",false],"68":["Near-optimal","783258",false],"72":["Open","930132",false],"80":["Open","1276680",false]}},"GX01":{"gx01-json-5b714aa342da":{"38":["Open","16",false],"41":["Open","21",false],"44":["Open","29",false],"47":["Open","37",false],"50":["Open","48",false]}},"GX04":{"gx04-json-9f37eee5f17b":{"36":["Open","3725181084175497",false],"38":["Open","31785724316396501",false],"40":["Open","271949916932882953",false],"42":["Open","2332410210317750505",false],"44":["Open","20048541111362157887",false]}},"GX06":{"gx06-json-3922d4c632e9":{"27":["Open","17550",false],"30":["Open","27405",false],"33":["Open","40920",false],"36":["Open","58905",false],"39":["Open","82251",false]}},"GX07":{"gx07-json-bc9f9bcc3e65":{"13":["Open","239500800",false],"14":["Open","3113510400",false],"15":["Open","43589145600",false],"16":["Open","653837184000",false],"17":["Open","10461394944000",false]}},"GX08":{"gx08-json-6780ceac0d25":{"68":["Open","67",false],"72":["Open","71",false],"76":["Open","75",false],"80":["Open","79",false],"84":["Open","83",false]}},"GX09":{"gx09-json-fc06e3620313":{"15":["Open","1",false],"16":["Open","1",false],"17":["Solved","522",false],"18":["Open","1",false],"19":["Open","1",false]}},"GX10":{"gx10-json-ff0cd8979751":{"26":["Open","14950",false],"29":["Open","23751",false],"32":["Open","35960",false],"35":["Open","52360",false],"38":["Open","73815",false]}},"GX11":{"gx11-json-5ab2d557ac34":{"31":["Solved","248",false],"33":["Solved","266",false],"35":["Solved","315",false],"37":["Solved","335",false],"39":["Solved","390",false]}},"GX12":{"gx12-json-d38ecf590d2d":{"27":["Open","23",false],"30":["Open","26",false],"33":["Solved","28",false],"36":["Open","31",false],"39":["Open","33",false]}},"GX13":{"gx13-json-d4b16b236716":{"7":["Open","127",false],"8":["Open","255",false],"9":["Open","511",false],"10":["Open","1023",false],"11":["Open","2047",false]}},"GX14":{"gx14-json-bf00c28f02a7":{"34":["Open","26",false],"36":["Open","27",false],"38":["Open","29",false],"40":["Open","30",false],"42":["Open","32",false]}},"NT03":{"nt03-json-b0024e892e46":{"379":["Near-optimal","379",false],"431":["Near-optimal","431",false],"479":["Near-optimal","479",false],"503":["Near-optimal","503",false],"557":["Near-optimal","557",false]}},"NT04":{"nt04-json-4afaec6a5996":{"71":["Open","135",false],"93":["Open","177",false],"96":["Solved","195",false],"125":["Open","237",false],"142":["Open","269",false]}},"NX01":{"nx01-json-6d904172ccf8":{"86":["Open","3740",false],"94":["Open","4464",false],"102":["Open","5252",false],"110":["Open","6104",false],"118":["Open","7020",false]}},"NX05":{"nx05-json-871235dc4964":{"106":["Open","5565",false],"110":["Open","5995",false],"114":["Open","6441",false],"118":["Open","6903",false],"122":["Open","7381",false]}},"NX06":{"nx06-json-575086c13cb6":{"27":["Open","1/28",false],"33":["Open","1/34",false],"39":["Open","1/40",false],"45":["Open","1/46",false],"51":["Open","1/52",false]}},"NX08":{"nx08-json-56591ffb739c":{"257":["Near-optimal","2386",false],"271":["Near-optimal","2583",false],"283":["Near-optimal","2756",false],"307":["Near-optimal","3114",false],"331":["Near-optimal","3485",false]}},"NX09":{"nx09-json-7a98fceadea3":{"21":["Solved","22345/288",false],"25":["Solved","6947/72",false],"29":["Solved","1391/12",false],"33":["Near-optimal","16451/120",false],"37":["Solved","2539/16",false]}},"NX11":{"nx11-json-1779ff0891b1":{"88":["Open","1000000",false],"97":["Open","1000000",false],"106":["Open","1000000",false],"115":["Open","1000000",false],"124":["Open","1000000",false]}},"NX14":{"nx14-json-912fd5ddb6dc":{"23":["Open","21",false],"27":["Open","25",false],"31":["Open","29",false],"35":["Open","33",false],"39":["Open","37",false]}},"PK06":{"pk06-json-v4":{"181":["Open","176466666469903/125000000000",false],"185":["Open","29173172607723/20000000000",false],"207":["Open","86284992901431/50000000000",false],"219":["Open","117346475500971/62500000000",false],"300":["Open","1503749480465413/500000000000",false]}},"PK11":{"pk11-json-dc1ccdf64161":{"19":["Near-optimal","1931/400",false],"28":["Near-optimal","2297/400",false],"30":["Near-optimal","47/8",false],"1001":["Near-optimal","3954823004889/125000000000",false],"1002":["Near-optimal","989199486959/31250000000",false]}},"PK15":{"pk15-json-f8e8e42f5163":{"22":["Near-optimal","293150984989/62500000000",false],"28":["Near-optimal","529150262213/100000000000",false],"43":["Near-optimal","6557438524303/1000000000000",false],"52":["Near-optimal","450693909433/62500000000",false],"77":["Near-optimal","8774964387393/1000000000000",false]}},"PK16":{"pk16-json-d86554eb918f":{"30":["Open","1369306393763/250000000000",false],"31":["Open","5567764362831/1000000000000",false],"41":["Open","6403124237433/1000000000000",false],"101":["Open","10049875621121/1000000000000",false],"103":["Open","10148891565093/1000000000000",false]}},"PK21":{"pk21-json-3e02741f340c":{"126":["Near-optimal","355/452",false],"130":["Near-optimal","355/452",false],"134":["Near-optimal","355/452",false],"138":["Near-optimal","355/452",false],"142":["Near-optimal","355/452",false]}},"R01":{"r01-json-a189bd589085":{"108":["Solved","25",false],"121":["Solved","28",false],"134":["Solved","31",false],"147":["Solved","34",false],"152":["Solved","36",false]}},"R03":{"r03-json-4760a847c426":{"107":["Solved","25",false],"140":["Solved","28",false],"181":["Solved","39",false],"185":["Solved","39",false],"221":["Solved","45",false]}},"R06":{"r06-json-f6f8c2adc6ca":{"100":["Solved","26",false],"114":["Solved","29",false],"121":["Solved","30",false],"122":["Solved","31",false],"194":["Open","194",false]}},"R16":{"r16-json-be654c6c9973":{"28":["Solved","44498206479506",false],"40":["Solved","63850469065352",false],"41":["Solved","66596367600008",false],"43":["Solved","69131216544260",false],"45":["Solved","73354169107220",false]}},"R17":{"r17-json-c94a2d30cda6":{"28":["Solved","2246933",false],"35":["Solved","2488020",false],"44":["Solved","2734434",false],"60":["Open","100274",false],"61":["Open","98623",false]}},"R18":{"r18-json-eb30c0ca4739":{"151":["Open","1",false],"173":["Open","1",false],"197":["Open","1",false],"223":["Open","1",false],"251":["Open","1",false]}},"R32":{"r32-json-aea82f9c4d44":{"21":["Open","156",false],"22":["Open","178",false],"32":["Near-optimal","368",false],"33":["Open","376",false],"39":["Open","520",false]}},"R42":{"r42-json-8560af528aec":{"43":["Solved","25",false],"50":["Solved","29",false],"53":["Solved","30",false],"58":["Solved","33",false],"59":["Solved","33",false]}},"R43":{"r43-json-75664ff1bf1d":{"45":["Solved","20",false],"48":["Solved","20",false],"59":["Solved","24",false],"65":["Solved","26",false],"70":["Solved","26",false]}},"R45":{"r45-json-09f32d811846":{"60":["Solved","30",false],"62":["Solved","31",false],"74":["Solved","35",false],"82":["Solved","37",false],"87":["Solved","39",false]}},"R46":{"r46-json-e9da41077602":{"43":["Open","38",false],"55":["Near-optimal","27",false],"56":["Solved","27",false],"57":["Near-optimal","28",false],"74":["Open","45",false]}},"R49":{"r49-json-a2b12a4b5dd7":{"146":["Open","13",false],"158":["Open","14",false],"176":["Solved","15",false],"202":["Open","15",false],"218":["Open","16",false]}},"R52":{"r52-json-v5":{"82":["Near-optimal","6102",false],"94":["Near-optimal","9300",false],"97":["Near-optimal","10272",false],"118":["Near-optimal","18798",false],"139":["Near-optimal","31050",false]}},"R53":{"r53-json-4e711895212f":{"25":["Solved","48157262724770",false],"29":["Solved","57469913376545",false],"34":["Solved","70927866849380",false],"37":["Solved","75290869918225",false],"41":["Open","39999494037164",false]}},"R54":{"r54-json-c02182cfa759":{"81":["Solved","66",false],"85":["Solved","70",false],"104":["Solved","85",false],"113":["Solved","93",false],"119":["Solved","98",false]}},"R58":{"r58-json-7ed09fabc57f":{"62":["Solved","35",false],"77":["Solved","42",false],"94":["Open","63",false],"112":["Open","75",false],"131":["Open","87",false]}},"R61":{"r61-json-ec08d021ab13":{"1190":["Open","17",false],"2162":["Near-optimal","23",false],"2550":["Solved","26",false],"3422":["Near-optimal","29",false],"3906":["Near-optimal","31",false]}},"R62":{"r62-json-8d0dac58d8fa":{"86":["Solved","9",false],"104":["Solved","10",false],"120":["Solved","10",false],"130":["Solved","11",false],"153":["Solved","12",false]}},"SP02":{"sp02-json-1a019bc8c68c":{"10":["Open","59049",false],"13":["Open","1594323",false],"14":["Open","4782969",false],"17":["Open","129140163",false],"18":["Open","387420489",false]}},"SP05":{"sp05-json-57e5732a4ff4":{"54":["Near-optimal","1944",true],"64":["Near-optimal","8192/3",true],"67":["Near-optimal","8978/3",true],"69":["Near-optimal","3174",true],"76":["Near-optimal","11552/3",true]}},"SP06":{"sp06-json-b4e14ac61513":{"25":["Near-optimal","5566419/12500000",true],"34":["Near-optimal","38056543/100000000",true],"49":["Near-optimal","3161201/10000000",true],"131":["Near-optimal","9629379/50000000",true],"137":["Near-optimal","9415213/50000000",true]}},"SP08":{"sp08-json-696f49c59e11":{"37":["Near-optimal","359949511/100000000",false],"42":["Near-optimal","366688031/100000000",false],"55":["Near-optimal","189326271/50000000",false],"131":["Near-optimal","401695221/100000000",false],"137":["Near-optimal","100609703/25000000",false]}},"SP11":{"sp11-json-f3b67a3487ba":{"33":["Open","99/128",false],"54":["Open","81/106",false],"55":["Open","55/72",false],"101":["Open","303/400",false],"103":["Open","103/136",false]}},"SP12":{"sp12-json-666ca8a9ba76":{"17":["Open","67507715608338059/125000000000000000",true],"22":["Open","549169647365001409/1000000000000000000",true],"29":["Open","278174320131729629/500000000000000000",true],"53":["Open","283069258535786609/500000000000000000",true],"59":["Open","283654314465248351/500000000000000000",true]}},"SQ01":{"sq01-json-2453e0705fa3":{"450":["Open","225",false],"451":["Open","225",false],"573":["Open","286",false],"642":["Open","321",false],"698":["Open","349",false]}},"SQ02":{"sq02-json-80b3eabb4d01":{"85":["Open","1",false],"97":["Open","1",false],"286":["Open","1",false],"346":["Open","1",false],"373":["Open","1",false]}},"SQ03":{"sq03-json-1a31b0a7e603":{"172":["Open","0",false],"184":["Open","0",false],"200":["Open","0",false],"212":["Open","0",false],"232":["Open","0",false]}},"SQ04":{"sq04-json-ec245b3927e8":{"75":["Open","1",false],"129":["Open","1",false],"161":["Open","1",false],"189":["Open","1",false],"212":["Open","1",false]}},"SQ06":{"sq06-json-94275395dc60":{"18":["Near-optimal","130816",false],"19":["Near-optimal","261632",false],"20":["Solved","519284",false],"21":["Near-optimal","1047552",false],"22":["Near-optimal","2096128",false]}},"SQ08":{"sq08-json-ce7be92c5acb":{"44":["Open","0",false],"55":["Open","0",false],"89":["Open","0",false],"94":["Open","0",false],"112":["Open","0",false]}},"NA01":{"na01-json-9be83e63bbd6":{"1051":["Open","33455745418228967124090058379089747483229464692413198543598700872945664200189159259384070509562571529345/13858203009396465240409848592638819602775970843606477954687571298019403419142664713231581313875463013159469056",false],"1801":["Open","348177169491233225370646685888957479758703627467548281014031733163458454855902869549200018426305343500140777345/423505267469075654648904394917888013134149357826554484299424833018085889867370957267411344987063215040965510189613056",false],"3001":["Open","1564475121890872503722838579848433007090321056725860790014722647479506547981959420693305944060007076288443914080054145/5283623458736444938409807496666344441490753580967566918629337960075877621256788339919825743904085643584929858523775809683456",false],"4993":["Open","6717934139479121566956512550501329521580251089433345166332690644767729640583963448897543995049649279463403609710963551427969/62804407079463682445712772609416359137357500004029136913515624026598142326362794340350574818895956532967827284048418951298411462656",false],"8737":["Open","130996235971544288529573292473866861700116258174888057776199976751206152678438851552018706421512039198865673562977510915119410095489/3749857367814906939155764497519670365655518458111247509040338438542077175023450010981388537173901934925817817290462726246575559642552795136",false]},"na01-json-de17c59bacef":{"1051":["Open","33455745418228967124090058379089747483229464692413198543598700872945664200189159259384070509562571529345/13858203009396465240409848592638819602775970843606477954687571298019403419142664713231581313875463013159469056",false],"1801":["Open","348177169491233225370646685888957479758703627467548281014031733163458454855902869549200018426305343500140777345/423505267469075654648904394917888013134149357826554484299424833018085889867370957267411344987063215040965510189613056",false],"3001":["Open","1564475121890872503722838579848433007090321056725860790014722647479506547981959420693305944060007076288443914080054145/5283623458736444938409807496666344441490753580967566918629337960075877621256788339919825743904085643584929858523775809683456",false],"4993":["Open","6717934139479121566956512550501329521580251089433345166332690644767729640583963448897543995049649279463403609710963551427969/62804407079463682445712772609416359137357500004029136913515624026598142326362794340350574818895956532967827284048418951298411462656",false],"8737":["Open","130996235971544288529573292473866861700116258174888057776199976751206152678438851552018706421512039198865673562977510915119410095489/3749857367814906939155764497519670365655518458111247509040338438542077175023450010981388537173901934925817817290462726246575559642552795136",false]}},"QI01":{"qi01-json-390cba37aa97":{"16":["Open","6435",false],"18":["Open","24310",false],"20":["Open","92378",false],"22":["Open","352716",false],"24":["Open","1352078",false]},"qi01-json-aad8f2e5d3d7":{"16":["Open","6435",false],"18":["Open","24310",false],"20":["Open","92378",false],"22":["Open","352716",false],"24":["Open","1352078",false]}},"ST01":{"st01-json-8773a1677330":{"19":["Open","1805076171/10000",false],"27":["Open","15109399071/38416",false],"37":["Open","101103489306/130321",false],"53":["Open","10873082818/6561",false],"73":["Open","6045076765188/1874161",false]},"st01-json-59a849a8ac4e":{"19":["Open","1805076171/10000",false],"27":["Open","15109399071/38416",false],"37":["Open","101103489306/130321",false],"53":["Open","10873082818/6561",false],"73":["Open","6045076765188/1874161",false]}}};
const priorBases = {"NA01":{"entries":{"055159ce0bf1761f8cbcf08b9df2cc1b7dcae8ea5d2d84c632a75aa511687f35":"n-3001","0c273bb72b63da63c795972c35cbfbd619766cec351ccc55bcc6ad90cb757534":"n-1801","2c646b106eed6657bbab1f9931f56a21742facf5e92041d61c85ff3e480266b7":"n-4993","4ad6080336e71c03584b1d0b484acf556bf1702d10bf936c3d903c18889eedec":"n-8737","75704105bcf0bfb6cde60832a5df49be1727b95c5a8721dfe1b2aa866890bee3":"n-4993","9a706b6ed7aef967bd4c0e47bd091b0c85227b37307c8a5f604ecbb72af2aaef":"n-1051"},"version":"na01-json-9be83e63bbd6"},"QI01":{"entries":{"014536fb01405274f7e2f1fa851b7a51f09df6192616cc1448ff3c2831b55c04":"n-18","3d665255357d6592499dcec78124f7623d1ea64e8b2cb301cb611cfc0120f687":"n-16","582fde75a8c2cb2308b47afa71efab022153201527e1849d1236dec1b43d13bc":"n-22","88876e83d98602d343e47a185e27994832ebe004b38ae3cb00c9e03da46b1bc6":"n-24","c4c8a138b43393bc8ec7c9d6ffdaa2a29526263c8aeb4eafca20604841c0351e":"n-20","f6bf5625e8b35d67a7c54ccedf1d342cf11d6e9d2d9ce99f9ae8f6ec2e5ff7ad":"n-22"},"version":"qi01-json-390cba37aa97"},"ST01":{"entries":{"259284edc2e38ee9513c123b8c27e958ffe1c647f8438c0baea76de6e51d8594":"n-53","33dc8c80a3e1d951e76995c7f393b1194c1da275b75fe1785a5c3c84072a0c2e":"n-19","68b9523fc6f34224082379a32ae254c6373d8fc122fcccbe07719f04f78fe48e":"n-53","c32b8963ab772f20c0e768c7bf01409bb6f21eaedcaa31687cbd2d151ce229ca":"n-37","cdfdc05424a5ca0ad483568bc0b9a6f40c73b596c44510bdcfec1239b3e2746a":"n-27","faf3b3f12fee41363510e59b9ea9ed481a4f7f981531345f4c54c387e76c5ae9":"n-73"},"version":"st01-json-8773a1677330"}};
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

function renderConfigModelBoard() {
  const feed = pilot.config_feed;
  const rows = configPilotStanding(feed,'model');
  const ranked = rows.filter(row=>row.total !== null).length > 1;
  let previous = null, rank = 0;
  $('lb-scope').replaceChildren();
  const ids=Object.keys(pilot.config_feeds);
  if (ids.length>1) {
    const picker=document.createElement('select');
    picker.setAttribute('aria-label','Select a problem family');
    for (const id of ids) picker.add(new Option(id,id,false,id===feed.family_id));
    picker.onchange=()=>selectFamily(picker.value);
    $('lb-scope').append(picker);
  }
  $('author-family').value=feed.family_id;
  $('lb-scope-note').textContent = feed.family_id + ' · ' + feed.protocol_version +
    ' · Time limits shown per model · Revision '+feed.revision.slice(0,12);
  if (priorBases[feed.family_id]) {
    const link=document.createElement('a');
    link.href='./base-history.html#'+feed.family_id;
    link.textContent='V2 · Rescored runs · View V1';
    $('lb-scope-note').append(' · ',link);
  }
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
  const astraRuns=Object.values(pilot.config_feeds).flatMap(f=>f.configurations.flatMap(c=>configPilotEntries(c).filter(r=>r.author_id==='official/gpt-6.3-astra/high')));
  document.querySelector('#board .sec-sub').innerHTML='GPT-6.2 Sol runs for up to 10 minutes per size. GPT-6.3 Astra has '+astraRuns.length+' verified results with up to 30 minutes per size. Only complete families receive a five-size mean. <a href="./astra.html">View Astra results and separate preview trials</a>. <a href="./base-history.html">Base history</a>.';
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
    for (const cfg of archive.configurations) {
      cfg.base.source.url='https://github.com/ZJUVAI/math-witness/blob/de9e9b7a4d20fd0fdd714c3408ae9c935fc4a460/config-json/'+id+'/manifest.json';
      for (const r of cfg.submissions) if (r.source_url)
        r.source_url=r.source_url.replace('/blob/feature/per-config-json/','/blob/de9e9b7a4d20fd0fdd714c3408ae9c935fc4a460/');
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
