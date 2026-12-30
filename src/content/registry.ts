import type React from "react";
import type { SceneAnim } from "../remotion/art/components/shared";
import type { SceneSpec } from "../lib/director";
import type { SceneProps } from "./dossier-types";
import { ALL_CASES } from "./index";
import { makeScenes as make_AhmadSuradjiDukun } from "./timenull/ahmad-suradji-dukun/layout";
import { makeScenes as make_AileenWuornos } from "./timenull/aileen-wuornos/layout";
import { makeScenes as make_AlbertFishGreyMan } from "./timenull/albert-fish-grey-man/layout";
import { makeScenes as make_AlexanderPichushkinMoskovia } from "./timenull/alexander-pichushkin-moskovia/layout";
import { makeScenes as make_AllanLegereNewBrunswick } from "./timenull/allan-legere-new-brunswick/layout";
import { makeScenes as make_AnatolyOnoprienkoUkraina } from "./timenull/anatoly-onoprienko-ukraina/layout";
import { makeScenes as make_AndersBreivikUtoya } from "./timenull/anders-breivik-utoya/layout";
import { makeScenes as make_AndreiChikatilo } from "./timenull/andrei-chikatilo/layout";
import { makeScenes as make_ArifNuryantaSuapCpo } from "./timenull/arif-nuryanta-suap-cpo/layout";
import { makeScenes as make_ArthurShawcrossRochester } from "./timenull/arthur-shawcross-rochester/layout";
import { makeScenes as make_BaekuniBekasi } from "./timenull/baekuni-bekasi/layout";
import { makeScenes as make_BehramThugIndia } from "./timenull/behram-thug-india/layout";
import { makeScenes as make_BelaKissCinkota } from "./timenull/bela-kiss-cinkota/layout";
import { makeScenes as make_BelleGunness } from "./timenull/belle-gunness/layout";
import { makeScenes as make_BernieMadoffPonzi } from "./timenull/bernie-madoff-ponzi/layout";
import { makeScenes as make_BjorkaHacker } from "./timenull/bjorka-hacker/layout";
import { makeScenes as make_BobbyJoeLongFlorida } from "./timenull/bobby-joe-long-florida/layout";
import { makeScenes as make_BomBali2002 } from "./timenull/bom-bali-2002/layout";
import { makeScenes as make_BomMarriottRitz2009 } from "./timenull/bom-marriott-ritz-2009/layout";
import { makeScenes as make_BostonMarathonBombing } from "./timenull/boston-marathon-bombing/layout";
import { makeScenes as make_BostonStranglerDesalvo } from "./timenull/boston-strangler-desalvo/layout";
import { makeScenes as make_BreivikUtoya2011 } from "./timenull/breivik-utoya-2011/layout";
import { makeScenes as make_BrendaSpencerMondays } from "./timenull/brenda-spencer-mondays/layout";
import { makeScenes as make_BrentonTarrantChristchurch } from "./timenull/brenton-tarrant-christchurch/layout";
import { makeScenes as make_BtkDennisRader } from "./timenull/btk-dennis-rader/layout";
import { makeScenes as make_Bts4gJohnnyPlate } from "./timenull/bts-4g-johnny-plate/layout";
import { makeScenes as make_CameronHookerColleenStan } from "./timenull/cameron-hooker-colleen-stan/layout";
import { makeScenes as make_CarlPanzramPenjara } from "./timenull/carl-panzram-penjara/layout";
import { makeScenes as make_CaseyAnthonyAcquitted } from "./timenull/casey-anthony-acquitted/layout";
import { makeScenes as make_CharlesAlbrightDallas } from "./timenull/charles-albright-dallas/layout";
import { makeScenes as make_CharlesCullenPerawat } from "./timenull/charles-cullen-perawat/layout";
import { makeScenes as make_CharlesManson } from "./timenull/charles-manson/layout";
import { makeScenes as make_CharlesSobhrajBikiniKiller } from "./timenull/charles-sobhraj-bikini-killer/layout";
import { makeScenes as make_CharlesWhitmanUtTower } from "./timenull/charles-whitman-ut-tower/layout";
import { makeScenes as make_ChristchurchShootings } from "./timenull/christchurch-shootings/layout";
import { makeScenes as make_CoralWattsTexasCanada } from "./timenull/coral-watts-texas-canada/layout";
import { makeScenes as make_DannyRollingGainesville } from "./timenull/danny-rolling-gainesville/layout";
import { makeScenes as make_DavidParkerRayTruthConsequences } from "./timenull/david-parker-ray-truth-consequences/layout";
import { makeScenes as make_DbCooper } from "./timenull/db-cooper/layout";
import { makeScenes as make_DeanCorllHouston } from "./timenull/dean-corll-houston/layout";
import { makeScenes as make_DelphiMurdersRichardAllen } from "./timenull/delphi-murders-richard-allen/layout";
import { makeScenes as make_DennisNilsenLondon } from "./timenull/dennis-nilsen-london/layout";
import { makeScenes as make_DorotheaPuenteSacramento } from "./timenull/dorothea-puente-sacramento/layout";
import { makeScenes as make_DutaPalmaSuryaDarmadi } from "./timenull/duta-palma-surya-darmadi/layout";
import { makeScenes as make_EKtpSetyaNovanto } from "./timenull/e-ktp-setya-novanto/layout";
import { makeScenes as make_EarleNelsonGorillaMan } from "./timenull/earle-nelson-gorilla-man/layout";
import { makeScenes as make_EdGeinPlainfield } from "./timenull/ed-gein-plainfield/layout";
import { makeScenes as make_EdKemperCoed } from "./timenull/ed-kemper-coed/layout";
import { makeScenes as make_ElChapoSinaloa } from "./timenull/el-chapo-sinaloa/layout";
import { makeScenes as make_ElizabethSmart } from "./timenull/elizabeth-smart/layout";
import { makeScenes as make_FrancisHeaulmePrancis } from "./timenull/francis-heaulme-prancis/layout";
import { makeScenes as make_FredRoseWestGloucester } from "./timenull/fred-rose-west-gloucester/layout";
import { makeScenes as make_FritzHaarmannHanover } from "./timenull/fritz-haarmann-hanover/layout";
import { makeScenes as make_FritzHonkaHamburg } from "./timenull/fritz-honka-hamburg/layout";
import { makeScenes as make_FtxSamBankmanFried } from "./timenull/ftx-sam-bankman-fried/layout";
import { makeScenes as make_GabbyPetito } from "./timenull/gabby-petito/layout";
import { makeScenes as make_GeneneJonesTexas } from "./timenull/genene-jones-texas/layout";
import { makeScenes as make_GeraldStanoFlorida } from "./timenull/gerald-stano-florida/layout";
import { makeScenes as make_GilgoBeachHeuermann } from "./timenull/gilgo-beach-heuermann/layout";
import { makeScenes as make_GoldenStateKiller } from "./timenull/golden-state-killer/layout";
import { makeScenes as make_GreenRiverRidgway } from "./timenull/green-river-ridgway/layout";
import { makeScenes as make_GypsyRoseBlanchard } from "./timenull/gypsy-rose-blanchard/layout";
import { makeScenes as make_HHHolmesChicago } from "./timenull/h-h-holmes-chicago/layout";
import { makeScenes as make_Hambalang } from "./timenull/hambalang/layout";
import { makeScenes as make_HaroldShipmanDokter } from "./timenull/harold-shipman-dokter/layout";
import { makeScenes as make_HarryPowersFallingSprings } from "./timenull/harry-powers-falling-springs/layout";
import { makeScenes as make_HenriLandruGambais } from "./timenull/henri-landru-gambais/layout";
import { makeScenes as make_HenryLeeLucasPengakuan } from "./timenull/henry-lee-lucas-pengakuan/layout";
import { makeScenes as make_HenryWallaceCharlotte } from "./timenull/henry-wallace-charlotte/layout";
import { makeScenes as make_HerbBaumeisterFoxHollow } from "./timenull/herb-baumeister-fox-hollow/layout";
import { makeScenes as make_HerbertMullinSantaCruz } from "./timenull/herbert-mullin-santa-cruz/layout";
import { makeScenes as make_HillsideStrangler } from "./timenull/hillside-strangler/layout";
import { makeScenes as make_IdahoMurdersKohberger } from "./timenull/idaho-murders-kohberger/layout";
import { makeScenes as make_InDragonNiaKurniaSari } from "./timenull/in-dragon-nia-kurnia-sari/layout";
import { makeScenes as make_IndraKenzBinomo } from "./timenull/indra-kenz-binomo/layout";
import { makeScenes as make_IonRimaruBucharest } from "./timenull/ion-rimaru-bucharest/layout";
import { makeScenes as make_IsraelKeyes } from "./timenull/israel-keyes/layout";
import { makeScenes as make_IvanMilatBackpacker } from "./timenull/ivan-milat-backpacker/layout";
import { makeScenes as make_JackTheRipper } from "./timenull/jack-the-ripper/layout";
import { makeScenes as make_JasamanGirsangSimalungun } from "./timenull/jasaman-girsang-simalungun/layout";
import { makeScenes as make_JeffreyDahmer } from "./timenull/jeffrey-dahmer/layout";
import { makeScenes as make_JeffreyMacdonaldFortBragg } from "./timenull/jeffrey-macdonald-fort-bragg/layout";
import { makeScenes as make_Jiwasraya } from "./timenull/jiwasraya/layout";
import { makeScenes as make_JoelRifkinNewYork } from "./timenull/joel-rifkin-new-york/layout";
import { makeScenes as make_JohnAllenMuhammadBeltway } from "./timenull/john-allen-muhammad-beltway/layout";
import { makeScenes as make_JohnBuntingSnowtown } from "./timenull/john-bunting-snowtown/layout";
import { makeScenes as make_JohnChristie10Rillington } from "./timenull/john-christie-10-rillington/layout";
import { makeScenes as make_JohnHaighAcidBath } from "./timenull/john-haigh-acid-bath/layout";
import { makeScenes as make_JohnWayneGacy } from "./timenull/john-wayne-gacy/layout";
import { makeScenes as make_JonbenetRamsey } from "./timenull/jonbenet-ramsey/layout";
import { makeScenes as make_JuanaBarrazaMeksiko } from "./timenull/juana-barraza-meksiko/layout";
import { makeScenes as make_Kanjuruhan } from "./timenull/kanjuruhan/layout";
import { makeScenes as make_KaoruKobayashiNara } from "./timenull/kaoru-kobayashi-nara/layout";
import { makeScenes as make_KarlGrossmannBerlin } from "./timenull/karl-grossmann-berlin/layout";
import { makeScenes as make_KatherineKnightAberMain } from "./timenull/katherine-knight-aber-main/layout";
import { makeScenes as make_Km50LaskarFpi } from "./timenull/km50-laskar-fpi/layout";
import { makeScenes as make_KopiSianidaJessicaWongso } from "./timenull/kopi-sianida-jessica-wongso/layout";
import { makeScenes as make_LarryEylerIllinois } from "./timenull/larry-eyler-illinois/layout";
import { makeScenes as make_LeeChunJaeHwaseong } from "./timenull/lee-chun-jae-hwaseong/layout";
import { makeScenes as make_LeonardLakeCharlesNg } from "./timenull/leonard-lake-charles-ng/layout";
import { makeScenes as make_LeonardaCianciulliItalia } from "./timenull/leonarda-cianciulli-italia/layout";
import { makeScenes as make_LeviBellfieldLondon } from "./timenull/levi-bellfield-london/layout";
import { makeScenes as make_LindberghKidnapping } from "./timenull/lindbergh-kidnapping/layout";
import { makeScenes as make_LindsayBuziakVancouver } from "./timenull/lindsay-buziak-vancouver/layout";
import { makeScenes as make_LonnieFranklinGrimSleeper } from "./timenull/lonnie-franklin-grim-sleeper/layout";
import { makeScenes as make_LuisGaravitoColombia } from "./timenull/luis-garavito-colombia/layout";
import { makeScenes as make_LukaMagnottaKanada } from "./timenull/luka-magnotta-kanada/layout";
import { makeScenes as make_MandalayBayLasVegas } from "./timenull/mandalay-bay-las-vegas/layout";
import { makeScenes as make_MarcelPetiotParis } from "./timenull/marcel-petiot-paris/layout";
import { makeScenes as make_MarieBesnardLoudun } from "./timenull/marie-besnard-loudun/layout";
import { makeScenes as make_MarkLundySelandia } from "./timenull/mark-lundy-selandia/layout";
import { makeScenes as make_MarkPersonetteMarissaHarvey } from "./timenull/mark-personette-marissa-harvey/layout";
import { makeScenes as make_Marsinah } from "./timenull/marsinah/layout";
import { makeScenes as make_MasumiHayashiWakayama } from "./timenull/masumi-hayashi-wakayama/layout";
import { makeScenes as make_MenendezBersaudaraVonisUlang } from "./timenull/menendez-bersaudara-vonis-ulang/layout";
import { makeScenes as make_MenendezBrothers } from "./timenull/menendez-brothers/layout";
import { makeScenes as make_MichaelRaffertyOntario } from "./timenull/michael-rafferty-ontario/layout";
import { makeScenes as make_MichaelSwangoDokter } from "./timenull/michael-swango-dokter/layout";
import { makeScenes as make_MikhailPopkovAngarsk } from "./timenull/mikhail-popkov-angarsk/layout";
import { makeScenes as make_MosesSitholeAfrikaSelatan } from "./timenull/moses-sithole-afrika-selatan/layout";
import { makeScenes as make_MunirThalib } from "./timenull/munir-thalib/layout";
import { makeScenes as make_NanangGimbalSandyPermana } from "./timenull/nanang-gimbal-sandy-permana/layout";
import { makeScenes as make_NannieDossGiggles } from "./timenull/nannie-doss-giggles/layout";
import { makeScenes as make_NataleeHolloway } from "./timenull/natalee-holloway/layout";
import { makeScenes as make_NovelBaswedan } from "./timenull/novel-baswedan/layout";
import { makeScenes as make_OjSimpson } from "./timenull/oj-simpson/layout";
import { makeScenes as make_OjSimpsonDuaPengadilan } from "./timenull/oj-simpson-dua-pengadilan/layout";
import { makeScenes as make_OklahomaCityBombing } from "./timenull/oklahoma-city-bombing/layout";
import { makeScenes as make_PabloEscobarMedellin } from "./timenull/pablo-escobar-medellin/layout";
import { makeScenes as make_PatriceAlegreToulouse } from "./timenull/patrice-alegre-toulouse/layout";
import { makeScenes as make_PaulBernardoKanada } from "./timenull/paul-bernardo-kanada/layout";
import { makeScenes as make_PedrinhoMatadorBrasil } from "./timenull/pedrinho-matador-brasil/layout";
import { makeScenes as make_PedroLopezMonsterAndes } from "./timenull/pedro-lopez-monster-andes/layout";
import { makeScenes as make_PenganiayaanDavidOzora } from "./timenull/penganiayaan-david-ozora/layout";
import { makeScenes as make_PeterKurtenDuesseldorf } from "./timenull/peter-kurten-duesseldorf/layout";
import { makeScenes as make_PeterSutcliffeYorkshire } from "./timenull/peter-sutcliffe-yorkshire/layout";
import { makeScenes as make_PeterTobinSkotlandia } from "./timenull/peter-tobin-skotlandia/layout";
import { makeScenes as make_PradaLuckyNamo } from "./timenull/prada-lucky-namo/layout";
import { makeScenes as make_RafaelAlunGratifikasi } from "./timenull/rafael-alun-gratifikasi/layout";
import { makeScenes as make_RandallWoodfieldI5Bandit } from "./timenull/randall-woodfield-i5-bandit/layout";
import { makeScenes as make_RandyKraftScoreboardKiller } from "./timenull/randy-kraft-scoreboard-killer/layout";
import { makeScenes as make_RichardChaseSacramento } from "./timenull/richard-chase-sacramento/layout";
import { makeScenes as make_RichardKuklinskiIceman } from "./timenull/richard-kuklinski-iceman/layout";
import { makeScenes as make_RichardRamirezNightStalker } from "./timenull/richard-ramirez-night-stalker/layout";
import { makeScenes as make_RichardSpeckChicagoNurses } from "./timenull/richard-speck-chicago-nurses/layout";
import { makeScenes as make_RobertDurstBerman } from "./timenull/robert-durst-berman/layout";
import { makeScenes as make_RobertHansenAlaska } from "./timenull/robert-hansen-alaska/layout";
import { makeScenes as make_RobertMaudsleyBroadmoor } from "./timenull/robert-maudsley-broadmoor/layout";
import { makeScenes as make_RobertPicktonPigFarm } from "./timenull/robert-pickton-pig-farm/layout";
import { makeScenes as make_RobertRhoadesTrucker } from "./timenull/robert-rhoades-trucker/layout";
import { makeScenes as make_RyanJombangPembunuhAnak } from "./timenull/ryan-jombang-pembunuh-anak/layout";
import { makeScenes as make_RylandHeadleyLouisaDunne } from "./timenull/ryland-headley-louisa-dunne/layout";
import { makeScenes as make_SadaAbeTokyo1936 } from "./timenull/sada-abe-tokyo-1936/layout";
import { makeScenes as make_SamuelLittleJumlahGelap } from "./timenull/samuel-little-jumlah-gelap/layout";
import { makeScenes as make_ScottPeterson } from "./timenull/scott-peterson/layout";
import { makeScenes as make_ScottPetersonLaci } from "./timenull/scott-peterson-laci/layout";
import { makeScenes as make_SergeyTkachUkraina } from "./timenull/sergey-tkach-ukraina/layout";
import { makeScenes as make_ShandaSharerIndiana } from "./timenull/shanda-sharer-indiana/layout";
import { makeScenes as make_SonOfSamBerkowitz } from "./timenull/son-of-sam-berkowitz/layout";
import { makeScenes as make_StephenPortLondon } from "./timenull/stephen-port-london/layout";
import { makeScenes as make_SteveWrightSuffolkStrangler } from "./timenull/steve-wright-suffolk-strangler/layout";
import { makeScenes as make_StevenGriffithsBradford } from "./timenull/steven-griffiths-bradford/layout";
import { makeScenes as make_TedBundy } from "./timenull/ted-bundy/layout";
import { makeScenes as make_TimahHarveyMoeis } from "./timenull/timah-harvey-moeis/layout";
import { makeScenes as make_TimothyMcveighOklahoma } from "./timenull/timothy-mcveigh-oklahoma/layout";
import { makeScenes as make_TokyoSarinOchida1995 } from "./timenull/tokyo-sarin-ochida-1995/layout";
import { makeScenes as make_TsutomuMiyazakiJepang } from "./timenull/tsutomu-miyazaki-jepang/layout";
import { makeScenes as make_Unabomber } from "./timenull/unabomber/layout";
import { makeScenes as make_VelmaBarfieldNorthCarolina } from "./timenull/velma-barfield-north-carolina/layout";
import { makeScenes as make_VinaCirebon } from "./timenull/vina-cirebon/layout";
import { makeScenes as make_WayneWilliamsAtlanta } from "./timenull/wayne-williams-atlanta/layout";
import { makeScenes as make_WilliamBoninFreewayKiller } from "./timenull/william-bonin-freeway-killer/layout";
import { makeScenes as make_WilliamLeeSuffFreeway } from "./timenull/william-lee-suff-freeway/layout";
import { makeScenes as make_YangXinhaiZhoukou } from "./timenull/yang-xinhai-zhoukou/layout";
import { makeScenes as make_YooYoungChulKorea } from "./timenull/yoo-young-chul-korea/layout";
import { makeScenes as make_YuyunEkaBengkulu2016 } from "./timenull/yuyun-eka-bengkulu-2016/layout";
import { makeScenes as make_ZodiacKiller } from "./timenull/zodiac-killer/layout";
import { makeScenes as make_AirTerjunAngelTertinggi } from "./korex/air-terjun-angel-tertinggi/layout";
import { makeScenes as make_AmnesiaMasaKecilAnak } from "./korex/amnesia-masa-kecil-anak/layout";
import { makeScenes as make_ArtemisIiKelilingBulan } from "./korex/artemis-ii-keliling-bulan/layout";
import { makeScenes as make_AxolotlRegenerasiTubuh } from "./korex/axolotl-regenerasi-tubuh/layout";
import { makeScenes as make_BakteriTercepatThiovulum } from "./korex/bakteri-tercepat-thiovulum/layout";
import { makeScenes as make_BambuBerbungaMassal } from "./korex/bambu-berbunga-massal/layout";
import { makeScenes as make_BaobabSimpanAir } from "./korex/baobab-simpan-air/layout";
import { makeScenes as make_BelalangSembahPredator } from "./korex/belalang-sembah-predator/layout";
import { makeScenes as make_BelugaCanaryLaut } from "./korex/beluga-canary-laut/layout";
import { makeScenes as make_BelutListrikVoltase } from "./korex/belut-listrik-voltase/layout";
import { makeScenes as make_BeoKelabuAfrikaAlex } from "./korex/beo-kelabu-afrika-alex/layout";
import { makeScenes as make_BerangBerangPegangTangan } from "./korex/berang-berang-pegang-tangan/layout";
import { makeScenes as make_BersinAwamKecepatan } from "./korex/bersin-awam-kecepatan/layout";
import { makeScenes as make_BeruangKutubBuluTransparan } from "./korex/beruang-kutub-bulu-transparan/layout";
import { makeScenes as make_BeruangMaduTerkecil } from "./korex/beruang-madu-terkecil/layout";
import { makeScenes as make_BintangLautRegenerasi } from "./korex/bintang-laut-regenerasi/layout";
import { makeScenes as make_BulanMenjauhDariBumi } from "./korex/bulan-menjauh-dari-bumi/layout";
import { makeScenes as make_BunyiTidakDiVakum } from "./korex/bunyi-tidak-di-vakum/layout";
import { makeScenes as make_BurungHantuGudangJantung } from "./korex/burung-hantu-gudang-jantung/layout";
import { makeScenes as make_BurungHantuLeherPutar } from "./korex/burung-hantu-leher-putar/layout";
import { makeScenes as make_BurungHantuPutarKepala } from "./korex/burung-hantu-putar-kepala/layout";
import { makeScenes as make_BurungHantuSaljuBerburu } from "./korex/burung-hantu-salju-berburu/layout";
import { makeScenes as make_BurungLyrebirdPeniru } from "./korex/burung-lyrebird-peniru/layout";
import { makeScenes as make_BurungNavigasiBintang } from "./korex/burung-navigasi-bintang/layout";
import { makeScenes as make_BurungUntaMataBesar } from "./korex/burung-unta-mata-besar/layout";
import { makeScenes as make_CegukanDiafragmaKejang } from "./korex/cegukan-diafragma-kejang/layout";
import { makeScenes as make_CoelacanthFosilHidup } from "./korex/coelacanth-fosil-hidup/layout";
import { makeScenes as make_CoelacanthIkanPurba } from "./korex/coelacanth-ikan-purba/layout";
import { makeScenes as make_CrisprCas12a2SelKanker } from "./korex/crispr-cas12a2-sel-kanker/layout";
import { makeScenes as make_CumiRaksasaMataBesar } from "./korex/cumi-raksasa-mata-besar/layout";
import { makeScenes as make_DanauBaikal } from "./korex/danau-baikal/layout";
import { makeScenes as make_DanauTobaKawahRaksasa } from "./korex/danau-toba-kawah-raksasa/layout";
import { makeScenes as make_DaunMusimGugurWarna } from "./korex/daun-musim-gugur-warna/layout";
import { makeScenes as make_DejaVuSudahPernah } from "./korex/deja-vu-sudah-pernah/layout";
import { makeScenes as make_EfekMandelaIngatanKolektif } from "./korex/efek-mandela-ingatan-kolektif/layout";
import { makeScenes as make_EfekMpembaMisteri } from "./korex/efek-mpemba-misteri/layout";
import { makeScenes as make_EsBerbunyiDanauMencair } from "./korex/es-berbunyi-danau-mencair/layout";
import { makeScenes as make_EsMengapungAnomaliAir } from "./korex/es-mengapung-anomali-air/layout";
import { makeScenes as make_EukaliptusPelangiKulit } from "./korex/eukaliptus-pelangi-kulit/layout";
import { makeScenes as make_EverestMasihTumbuh } from "./korex/everest-masih-tumbuh/layout";
import { makeScenes as make_FrissonMusikMerinding } from "./korex/frisson-musik-merinding/layout";
import { makeScenes as make_GajahAfrikaInfrasonik } from "./korex/gajah-afrika-infrasonik/layout";
import { makeScenes as make_GinkgoFosilHidup } from "./korex/ginkgo-fosil-hidup/layout";
import { makeScenes as make_GreatBarrierReefKehidupan } from "./korex/great-barrier-reef-kehidupan/layout";
import { makeScenes as make_GreatBlueHole } from "./korex/great-blue-hole/layout";
import { makeScenes as make_GrizzlySalmonTerjun } from "./korex/grizzly-salmon-terjun/layout";
import { makeScenes as make_GuritaCincinBiruRacun } from "./korex/gurita-cincin-biru-racun/layout";
import { makeScenes as make_GuritaTigaJantung } from "./korex/gurita-tiga-jantung/layout";
import { makeScenes as make_GurunPasirBernyanyi } from "./korex/gurun-pasir-bernyanyi/layout";
import { makeScenes as make_HarimauTerbesarKucing } from "./korex/harimau-terbesar-kucing/layout";
import { makeScenes as make_HiuGergajiParuh } from "./korex/hiu-gergaji-paruh/layout";
import { makeScenes as make_HiuHantuChimaeraCsiro } from "./korex/hiu-hantu-chimaera-csiro/layout";
import { makeScenes as make_IkanAnglerUmpanCahaya } from "./korex/ikan-angler-umpan-cahaya/layout";
import { makeScenes as make_IkanGabusBerjalanDarat } from "./korex/ikan-gabus-berjalan-darat/layout";
import { makeScenes as make_IkanLumpurBerjalanDarat } from "./korex/ikan-lumpur-berjalan-darat/layout";
import { makeScenes as make_IlusiBulanHorizon } from "./korex/ilusi-bulan-horizon/layout";
import { makeScenes as make_IngatanPalsuSaran } from "./korex/ingatan-palsu-saran/layout";
import { makeScenes as make_JantungBerdetakSendiri } from "./korex/jantung-berdetak-sendiri/layout";
import { makeScenes as make_JaringanJamurPohonMikoriza } from "./korex/jaringan-jamur-pohon-mikoriza/layout";
import { makeScenes as make_JerapahJantungTekanan } from "./korex/jerapah-jantung-tekanan/layout";
import { makeScenes as make_KakapoBoomingKawin } from "./korex/kakapo-booming-kawin/layout";
import { makeScenes as make_KakatuaMenariMusik } from "./korex/kakatua-menari-musik/layout";
import { makeScenes as make_KanguruTakBisaMundur } from "./korex/kanguru-tak-bisa-mundur/layout";
import { makeScenes as make_KantongSemarNepenthes } from "./korex/kantong-semar-nepenthes/layout";
import { makeScenes as make_KapalTertuaTurkiKekova } from "./korex/kapal-tertua-turki-kekova/layout";
import { makeScenes as make_KatakGoliathTerbesar } from "./korex/katak-goliath-terbesar/layout";
import { makeScenes as make_KatakHutanBeku } from "./korex/katak-hutan-beku/layout";
import { makeScenes as make_KatakKacaTransparan } from "./korex/katak-kaca-transparan/layout";
import { makeScenes as make_KatakKayuBekuHidup } from "./korex/katak-kayu-beku-hidup/layout";
import { makeScenes as make_KatakPanahRacunWarna } from "./korex/katak-panah-racun-warna/layout";
import { makeScenes as make_KatakTerbangWallace } from "./korex/katak-terbang-wallace/layout";
import { makeScenes as make_KelelawarEcholokasiBukanButa } from "./korex/kelelawar-echolokasi-bukan-buta/layout";
import { makeScenes as make_KiwiPenciumanBurung } from "./korex/kiwi-penciuman-burung/layout";
import { makeScenes as make_KoalaSidikJariManusia } from "./korex/koala-sidik-jari-manusia/layout";
import { makeScenes as make_KolibriTerbangMundur } from "./korex/kolibri-terbang-mundur/layout";
import { makeScenes as make_KomodoKadalTerbesar } from "./korex/komodo-kadal-terbesar/layout";
import { makeScenes as make_Krakatau1883 } from "./korex/krakatau-1883/layout";
import { makeScenes as make_KucingTutulBolivia } from "./korex/kucing-tutul-bolivia/layout";
import { makeScenes as make_KudaLautJantanHamil } from "./korex/kuda-laut-jantan-hamil/layout";
import { makeScenes as make_KudaNilKeringatMerah } from "./korex/kuda-nil-keringat-merah/layout";
import { makeScenes as make_KumbangBadakAngkatBeban } from "./korex/kumbang-badak-angkat-beban/layout";
import { makeScenes as make_KumbangBombardierSemprot } from "./korex/kumbang-bombardier-semprot/layout";
import { makeScenes as make_KumbangKotoranNavigasiBintang } from "./korex/kumbang-kotoran-navigasi-bintang/layout";
import { makeScenes as make_KunangKunangCahayaDingin } from "./korex/kunang-kunang-cahaya-dingin/layout";
import { makeScenes as make_KupuKupuKakiPengecap } from "./korex/kupu-kupu-kaki-pengecap/layout";
import { makeScenes as make_KuraGalapagosHarriet } from "./korex/kura-galapagos-harriet/layout";
import { makeScenes as make_LabaDarwinJaringSutra } from "./korex/laba-darwin-jaring-sutra/layout";
import { makeScenes as make_LangitBiruRayleigh } from "./korex/langit-biru-rayleigh/layout";
import { makeScenes as make_LarvaKumbangHarimauPerangkap } from "./korex/larva-kumbang-harimau-perangkap/layout";
import { makeScenes as make_LautMatiMengapung } from "./korex/laut-mati-mengapung/layout";
import { makeScenes as make_LebahTariGoyang } from "./korex/lebah-tari-goyang/layout";
import { makeScenes as make_LebahTukangKayu } from "./korex/lebah-tukang-kayu/layout";
import { makeScenes as make_LemurEkorCincinBerjemur } from "./korex/lemur-ekor-cincin-berjemur/layout";
import { makeScenes as make_LobsterTakMenuaAlami } from "./korex/lobster-tak-menua-alami/layout";
import { makeScenes as make_LubangHitamPenyedot } from "./korex/lubang-hitam-penyedot/layout";
import { makeScenes as make_LukisanGuaSulawesi67800 } from "./korex/lukisan-gua-sulawesi-67800/layout";
import { makeScenes as make_LumbaLumbaEcholokasi } from "./korex/lumba-lumba-echolokasi/layout";
import { makeScenes as make_LumbaLumbaTidurSeparuh } from "./korex/lumba-lumba-tidur-separuh/layout";
import { makeScenes as make_LumbaSenyumRahang } from "./korex/lumba-senyum-rahang/layout";
import { makeScenes as make_MaduTakBasi } from "./korex/madu-tak-basi/layout";
import { makeScenes as make_MakawHyacinthParuh } from "./korex/makaw-hyacinth-paruh/layout";
import { makeScenes as make_MekanismeAntikythera } from "./korex/mekanisme-antikythera/layout";
import { makeScenes as make_MengapaBintangBerkelip } from "./korex/mengapa-bintang-berkelip/layout";
import { makeScenes as make_MengapaLautAsin } from "./korex/mengapa-laut-asin/layout";
import { makeScenes as make_MengapaSungaiBerbelok } from "./korex/mengapa-sungai-berbelok/layout";
import { makeScenes as make_MenguapMenularManusia } from "./korex/menguap-menular-manusia/layout";
import { makeScenes as make_MerpatiPosCherAmi } from "./korex/merpati-pos-cher-ami/layout";
import { makeScenes as make_MigrasiKupuMonarch } from "./korex/migrasi-kupu-monarch/layout";
import { makeScenes as make_MimpiTidurRem } from "./korex/mimpi-tidur-rem/layout";
import { makeScenes as make_MoaRaksasaPunah } from "./korex/moa-raksasa-punah/layout";
import { makeScenes as make_MonyetBibirOranyeKongo } from "./korex/monyet-bibir-oranye-kongo/layout";
import { makeScenes as make_NgengatAtlasSayapTerbesar } from "./korex/ngengat-atlas-sayap-terbesar/layout";
import { makeScenes as make_NilVsAmazonTerpanjang } from "./korex/nil-vs-amazon-terpanjang/layout";
import { makeScenes as make_OrcaBudayaKawanan } from "./korex/orca-budaya-kawanan/layout";
import { makeScenes as make_Otak86MiliarNeuron } from "./korex/otak-86-miliar-neuron/layout";
import { makeScenes as make_ParadoksOlbersLangitGelap } from "./korex/paradoks-olbers-langit-gelap/layout";
import { makeScenes as make_PareidoliaWajahAwan } from "./korex/pareidolia-wajah-awan/layout";
import { makeScenes as make_PariMantaPlankton } from "./korex/pari-manta-plankton/layout";
import { makeScenes as make_PausBiruJantungRaksasa } from "./korex/paus-biru-jantung-raksasa/layout";
import { makeScenes as make_PausBudayaLagu } from "./korex/paus-budaya-lagu/layout";
import { makeScenes as make_PausSpermaOtakTerbesar } from "./korex/paus-sperma-otak-terbesar/layout";
import { makeScenes as make_PausSpermaTidurVertikal } from "./korex/paus-sperma-tidur-vertikal/layout";
import { makeScenes as make_PelatukLidahTengkorak } from "./korex/pelatuk-lidah-tengkorak/layout";
import { makeScenes as make_PenguinAdelieBatuCinta } from "./korex/penguin-adelie-batu-cinta/layout";
import { makeScenes as make_PenguinGentooRenangCepat } from "./korex/penguin-gentoo-renang-cepat/layout";
import { makeScenes as make_PenguinKaisarEramiTelur } from "./korex/penguin-kaisar-erami-telur/layout";
import { makeScenes as make_PenguinRockhopperLompat } from "./korex/penguin-rockhopper-lompat/layout";
import { makeScenes as make_PerpustakaanAlexandria } from "./korex/perpustakaan-alexandria/layout";
import { makeScenes as make_PetaBawahEsAntarktika } from "./korex/peta-bawah-es-antarktika/layout";
import { makeScenes as make_PetirLebihPanasMatahari } from "./korex/petir-lebih-panas-matahari/layout";
import { makeScenes as make_PiramidaAgungGiza } from "./korex/piramida-agung-giza/layout";
import { makeScenes as make_PisangBeriBotani } from "./korex/pisang-beri-botani/layout";
import { makeScenes as make_PisangRadioaktif } from "./korex/pisang-radioaktif/layout";
import { makeScenes as make_PlatipusDeteksiListrik } from "./korex/platipus-deteksi-listrik/layout";
import { makeScenes as make_PlatipusIndraListrik } from "./korex/platipus-indra-listrik/layout";
import { makeScenes as make_PohonEkRibuanSpesies } from "./korex/pohon-ek-ribuan-spesies/layout";
import { makeScenes as make_PohonTertuaDunia } from "./korex/pohon-tertua-dunia/layout";
import { makeScenes as make_RafflesiaBungaTerbesar } from "./korex/rafflesia-bunga-terbesar/layout";
import { makeScenes as make_RajaAmpatSurgaLaut } from "./korex/raja-ampat-surga-laut/layout";
import { makeScenes as make_RayapJamurTermitarium } from "./korex/rayap-jamur-termitarium/layout";
import { makeScenes as make_RefleksBersinCahaya } from "./korex/refleks-bersin-cahaya/layout";
import { makeScenes as make_RubahKutubGantiBulu } from "./korex/rubah-kutub-ganti-bulu/layout";
import { makeScenes as make_SaharaGurunTerluas } from "./korex/sahara-gurun-terluas/layout";
import { makeScenes as make_SalamanderRaksasaJepang } from "./korex/salamander-raksasa-jepang/layout";
import { makeScenes as make_SaljuBerkilauKristalEs } from "./korex/salju-berkilau-kristal-es/layout";
import { makeScenes as make_SaturnusBisaMengapung } from "./korex/saturnus-bisa-mengapung/layout";
import { makeScenes as make_SegitigaBermudaMitos } from "./korex/segitiga-bermuda-mitos/layout";
import { makeScenes as make_SemutApiRakitHidup } from "./korex/semut-api-rakit-hidup/layout";
import { makeScenes as make_SemutPeluruSengatan } from "./korex/semut-peluru-sengatan/layout";
import { makeScenes as make_SemutPenenunDaunJahit } from "./korex/semut-penenun-daun-jahit/layout";
import { makeScenes as make_SemutPetaniJamurAttah } from "./korex/semut-petani-jamur-attah/layout";
import { makeScenes as make_SemutRaksasaFosilTitanomyrma } from "./korex/semut-raksasa-fosil-titanomyrma/layout";
import { makeScenes as make_SemutSuperkoloniDunia } from "./korex/semut-superkoloni-dunia/layout";
import { makeScenes as make_SemutTentaraAfrika } from "./korex/semut-tentara-afrika/layout";
import { makeScenes as make_SequoiaGeneralSherman } from "./korex/sequoia-general-sherman/layout";
import { makeScenes as make_ShoebillParuhSepatu } from "./korex/shoebill-paruh-sepatu/layout";
import { makeScenes as make_SidikLidahUnik } from "./korex/sidik-lidah-unik/layout";
import { makeScenes as make_SingaJantanSuraiHitam } from "./korex/singa-jantan-surai-hitam/layout";
import { makeScenes as make_SinyalWow1977 } from "./korex/sinyal-wow-1977/layout";
import { makeScenes as make_StonehengeBatuMisterius } from "./korex/stonehenge-batu-misterius/layout";
import { makeScenes as make_TardigradeTahanLuarAngkasa } from "./korex/tardigrade-tahan-luar-angkasa/layout";
import { makeScenes as make_TardigradeTakMati } from "./korex/tardigrade-tak-mati/layout";
import { makeScenes as make_TarianLebahWaggle } from "./korex/tarian-lebah-waggle/layout";
import { makeScenes as make_TelingaBerdengingTinnitus } from "./korex/telinga-berdenging-tinnitus/layout";
import { makeScenes as make_TembokBesarTiongkok } from "./korex/tembok-besar-tiongkok/layout";
import { makeScenes as make_TeripangKeluarkanOrgan } from "./korex/teripang-keluarkan-organ/layout";
import { makeScenes as make_TikusTelanjangEusosial } from "./korex/tikus-telanjang-eusosial/layout";
import { makeScenes as make_TitanArumBauBangkai } from "./korex/titan-arum-bau-bangkai/layout";
import { makeScenes as make_TuataraTigaMata } from "./korex/tuatara-tiga-mata/layout";
import { makeScenes as make_TulangSekuatBaja } from "./korex/tulang-sekuat-baja/layout";
import { makeScenes as make_TupaiTerbangSelaput } from "./korex/tupai-terbang-selaput/layout";
import { makeScenes as make_UburUburAbadiTurritopsis } from "./korex/ubur-ubur-abadi-turritopsis/layout";
import { makeScenes as make_UntaPunukLemak } from "./korex/unta-punuk-lemak/layout";
import { makeScenes as make_VaksinFluMrna2026 } from "./korex/vaksin-flu-mrna-2026/layout";
import { makeScenes as make_VenusPanasTerbakar } from "./korex/venus-panas-terbakar/layout";
import { makeScenes as make_VenusPerangkapLalat } from "./korex/venus-perangkap-lalat/layout";
import { makeScenes as make_VoynichManuskripKode } from "./korex/voynich-manuskrip-kode/layout";
import { makeScenes as make_WombatKotoranKubus } from "./korex/wombat-kotoran-kubus/layout";
import { makeScenes as make_WombatKubus } from "./korex/wombat-kubus/layout";
import { makeScenes as make_ZeptoverseLhc } from "./korex/zeptoverse-lhc/layout";
import { makeScenes as make_AdaptorSwitchingPower } from "./excode/adaptor-switching-power/layout";
import { makeScenes as make_AgenAi24JamDots } from "./excode/agen-ai-24-jam-dots/layout";
import { makeScenes as make_AgenProaktifClaudeDuet } from "./excode/agen-proaktif-claude-duet/layout";
import { makeScenes as make_AiTebakPinGerakanJari } from "./excode/ai-tebak-pin-gerakan-jari/layout";
import { makeScenes as make_AlgoritmaPencarianGoogle } from "./excode/algoritma-pencarian-google/layout";
import { makeScenes as make_AntenaUhfTulangIkan } from "./excode/antena-uhf-tulang-ikan/layout";
import { makeScenes as make_ArmVsX86Prosesor } from "./excode/arm-vs-x86-prosesor/layout";
import { makeScenes as make_ArpanetPaketPertama } from "./excode/arpanet-paket-pertama/layout";
import { makeScenes as make_AsistenSuaraKataBangun } from "./excode/asisten-suara-kata-bangun/layout";
import { makeScenes as make_AtmTarikTunai } from "./excode/atm-tarik-tunai/layout";
import { makeScenes as make_AutentikasiDuaFaktor2fa } from "./excode/autentikasi-dua-faktor-2fa/layout";
import { makeScenes as make_AutofillFormulirBrowser } from "./excode/autofill-formulir-browser/layout";
import { makeScenes as make_AvatarVideoGriffinTavus } from "./excode/avatar-video-griffin-tavus/layout";
import { makeScenes as make_BanSepedaValvePentil } from "./excode/ban-sepeda-valve-pentil/layout";
import { makeScenes as make_BarcodeKasirSupermarket } from "./excode/barcode-kasir-supermarket/layout";
import { makeScenes as make_BateraiBorosAplikasiLatar } from "./excode/baterai-boros-aplikasi-latar/layout";
import { makeScenes as make_BateraiLaptopSiklusSehat } from "./excode/baterai-laptop-siklus-sehat/layout";
import { makeScenes as make_BateraiLithiumIon } from "./excode/baterai-lithium-ion/layout";
import { makeScenes as make_BiometrikSidikJari } from "./excode/biometrik-sidik-jari/layout";
import { makeScenes as make_BitcoinTambangDigital } from "./excode/bitcoin-tambang-digital/layout";
import { makeScenes as make_BlenderPisauVortex } from "./excode/blender-pisau-vortex/layout";
import { makeScenes as make_BlockchainBukuBesar } from "./excode/blockchain-buku-besar/layout";
import { makeScenes as make_BluetoothGelombangPendek } from "./excode/bluetooth-gelombang-pendek/layout";
import { makeScenes as make_BorListrikTorsi } from "./excode/bor-listrik-torsi/layout";
import { makeScenes as make_BugPertamaNgengat } from "./excode/bug-pertama-ngengat/layout";
import { makeScenes as make_CacheBrowserJalanPintas } from "./excode/cache-browser-jalan-pintas/layout";
import { makeScenes as make_CaptchaBukanTes } from "./excode/captcha-bukan-tes/layout";
import { makeScenes as make_CaraKerjaAcPendingin } from "./excode/cara-kerja-ac-pendingin/layout";
import { makeScenes as make_CaraKerjaAntivirusModern } from "./excode/cara-kerja-antivirus-modern/layout";
import { makeScenes as make_CaraKerjaBluetooth } from "./excode/cara-kerja-bluetooth/layout";
import { makeScenes as make_CaraKerjaCd } from "./excode/cara-kerja-cd/layout";
import { makeScenes as make_CaraKerjaMesinCuci } from "./excode/cara-kerja-mesin-cuci/layout";
import { makeScenes as make_CaraKerjaPemblokirIklan } from "./excode/cara-kerja-pemblokir-iklan/layout";
import { makeScenes as make_CaraKerjaSpamFilter } from "./excode/cara-kerja-spam-filter/layout";
import { makeScenes as make_CaraKerjaSshTerminalAman } from "./excode/cara-kerja-ssh-terminal-aman/layout";
import { makeScenes as make_CartridgeGamePinRom } from "./excode/cartridge-game-pin-rom/layout";
import { makeScenes as make_CdnKontenDekat } from "./excode/cdn-konten-dekat/layout";
import { makeScenes as make_ChargerCepatUsbPd } from "./excode/charger-cepat-usb-pd/layout";
import { makeScenes as make_CompilerBahasaMesin } from "./excode/compiler-bahasa-mesin/layout";
import { makeScenes as make_ComputerUseAiAgen } from "./excode/computer-use-ai-agen/layout";
import { makeScenes as make_CookieBrowserIngatanWeb } from "./excode/cookie-browser-ingatan-web/layout";
import { makeScenes as make_CpuOtakKomputer } from "./excode/cpu-otak-komputer/layout";
import { makeScenes as make_DarkWebVsDeepWeb } from "./excode/dark-web-vs-deep-web/layout";
import { makeScenes as make_DeepfakeDeteksiMuka } from "./excode/deepfake-deteksi-muka/layout";
import { makeScenes as make_DeteksiLivenessBiometrik } from "./excode/deteksi-liveness-biometrik/layout";
import { makeScenes as make_DinamoSepedaGenerator } from "./excode/dinamo-sepeda-generator/layout";
import { makeScenes as make_DnsBukuTeleponInternet } from "./excode/dns-buku-telepon-internet/layout";
import { makeScenes as make_DockerContainerKapal } from "./excode/docker-container-kapal/layout";
import { makeScenes as make_DroneMotorBrushlessEsc } from "./excode/drone-motor-brushless-esc/layout";
import { makeScenes as make_DroneTerbangPropeller } from "./excode/drone-terbang-propeller/layout";
import { makeScenes as make_EPassportChip } from "./excode/e-passport-chip/layout";
import { makeScenes as make_EdgeComputing } from "./excode/edge-computing/layout";
import { makeScenes as make_EditGambarBerlapisAi } from "./excode/edit-gambar-berlapis-ai/layout";
import { makeScenes as make_EnkripsiDiskPenuh } from "./excode/enkripsi-disk-penuh/layout";
import { makeScenes as make_EnkripsiKunciPublik } from "./excode/enkripsi-kunci-publik/layout";
import { makeScenes as make_EnkripsiUjungKeUjungPesan } from "./excode/enkripsi-ujung-ke-ujung-pesan/layout";
import { makeScenes as make_EsimVsSimFisik } from "./excode/esim-vs-sim-fisik/layout";
import { makeScenes as make_EskalatorAnakTangga } from "./excode/eskalator-anak-tangga/layout";
import { makeScenes as make_ExhaustFanDapur } from "./excode/exhaust-fan-dapur/layout";
import { makeScenes as make_FiberOptikCahayaData } from "./excode/fiber-optik-cahaya-data/layout";
import { makeScenes as make_FirewallPenjagaGerbang } from "./excode/firewall-penjaga-gerbang/layout";
import { makeScenes as make_FotografiMalamKomputasi } from "./excode/fotografi-malam-komputasi/layout";
import { makeScenes as make_FotokopiXerografiDrum } from "./excode/fotokopi-xerografi-drum/layout";
import { makeScenes as make_FungsiHashSatuArah } from "./excode/fungsi-hash-satu-arah/layout";
import { makeScenes as make_FypTiktokAlgoritma } from "./excode/fyp-tiktok-algoritma/layout";
import { makeScenes as make_GalonIsiUlangGravitasi } from "./excode/galon-isi-ulang-gravitasi/layout";
import { makeScenes as make_GembokKombinasiReset } from "./excode/gembok-kombinasi-reset/layout";
import { makeScenes as make_GergajiMesinRantai } from "./excode/gergaji-mesin-rantai/layout";
import { makeScenes as make_GimbalPonsel3sumbu } from "./excode/gimbal-ponsel-3sumbu/layout";
import { makeScenes as make_GpsJamAngkasa } from "./excode/gps-jam-angkasa/layout";
import { makeScenes as make_GpuVsCpuParalel } from "./excode/gpu-vs-cpu-paralel/layout";
import { makeScenes as make_HairdryerElemenKipas } from "./excode/hairdryer-elemen-kipas/layout";
import { makeScenes as make_HdmiHandshakeEdid } from "./excode/hdmi-handshake-edid/layout";
import { makeScenes as make_HttpVsHttpsAman } from "./excode/http-vs-https-aman/layout";
import { makeScenes as make_JamPintarDeteksiJantung } from "./excode/jam-pintar-deteksi-jantung/layout";
import { makeScenes as make_JamQuartz32768 } from "./excode/jam-quartz-32768/layout";
import { makeScenes as make_Jaringan5gLebihDariCepat } from "./excode/jaringan-5g-lebih-dari-cepat/layout";
import { makeScenes as make_JaringanTemukanPerangkat } from "./excode/jaringan-temukan-perangkat/layout";
import { makeScenes as make_JoystickAnalogPotensio } from "./excode/joystick-analog-potensio/layout";
import { makeScenes as make_KabelKoaksialTv } from "./excode/kabel-koaksial-tv/layout";
import { makeScenes as make_KabelThunderboltSatuColokan } from "./excode/kabel-thunderbolt-satu-colokan/layout";
import { makeScenes as make_KalkulatorSolarSel } from "./excode/kalkulator-solar-sel/layout";
import { makeScenes as make_KameraSensorCmos } from "./excode/kamera-sensor-cmos/layout";
import { makeScenes as make_KarburatorMotorCampur } from "./excode/karburator-motor-campur/layout";
import { makeScenes as make_KecerahanOtomatisPonsel } from "./excode/kecerahan-otomatis-ponsel/layout";
import { makeScenes as make_KetelListrikMatiOtomatis } from "./excode/ketel-listrik-mati-otomatis/layout";
import { makeScenes as make_KeyboardMekanikSwitch } from "./excode/keyboard-mekanik-switch/layout";
import { makeScenes as make_KeyboardPrediksiAi } from "./excode/keyboard-prediksi-ai/layout";
import { makeScenes as make_KipasAnginMotor } from "./excode/kipas-angin-motor/layout";
import { makeScenes as make_KodeBinerNolSatu } from "./excode/kode-biner-nol-satu/layout";
import { makeScenes as make_KompasPonselKalibrasi } from "./excode/kompas-ponsel-kalibrasi/layout";
import { makeScenes as make_KomporGasTermokopel } from "./excode/kompor-gas-termokopel/layout";
import { makeScenes as make_KomporInduksiKumparan } from "./excode/kompor-induksi-kumparan/layout";
import { makeScenes as make_KomporListrikSpiral } from "./excode/kompor-listrik-spiral/layout";
import { makeScenes as make_KomputerKuantumQubit } from "./excode/komputer-kuantum-qubit/layout";
import { makeScenes as make_KulkasBerbunyiKompresor } from "./excode/kulkas-berbunyi-kompresor/layout";
import { makeScenes as make_KunciImobilizerMotor } from "./excode/kunci-imobilizer-motor/layout";
import { makeScenes as make_KunciPintarSolenoid } from "./excode/kunci-pintar-solenoid/layout";
import { makeScenes as make_KunciUSepeda } from "./excode/kunci-u-sepeda/layout";
import { makeScenes as make_LampuEmergencyIsiUlang } from "./excode/lampu-emergency-isi-ulang/layout";
import { makeScenes as make_LampuLedDriver } from "./excode/lampu-led-driver/layout";
import { makeScenes as make_LampuNeonBallast } from "./excode/lampu-neon-ballast/layout";
import { makeScenes as make_LanRj45Pasangan } from "./excode/lan-rj45-pasangan/layout";
import { makeScenes as make_Layar120hzBaterai } from "./excode/layar-120hz-baterai/layout";
import { makeScenes as make_LayarOledVsLcd } from "./excode/layar-oled-vs-lcd/layout";
import { makeScenes as make_LayarSentuhKapasitif } from "./excode/layar-sentuh-kapasitif/layout";
import { makeScenes as make_LidarMelihatJarak } from "./excode/lidar-melihat-jarak/layout";
import { makeScenes as make_LiftPemberatKontra } from "./excode/lift-pemberat-kontra/layout";
import { makeScenes as make_LinuxOpenSourceKernel } from "./excode/linux-open-source-kernel/layout";
import { makeScenes as make_MalwareVirusCacing } from "./excode/malware-virus-cacing/layout";
import { makeScenes as make_MengapaAplikasiMintaIzinLokasi } from "./excode/mengapa-aplikasi-minta-izin-lokasi/layout";
import { makeScenes as make_MengapaGameLagPing } from "./excode/mengapa-game-lag-ping/layout";
import { makeScenes as make_MengapaHpPanasCharging } from "./excode/mengapa-hp-panas-charging/layout";
import { makeScenes as make_MengapaLayarBerkedipPwm } from "./excode/mengapa-layar-berkedip-pwm/layout";
import { makeScenes as make_MengapaVpnMelambat } from "./excode/mengapa-vpn-melambat/layout";
import { makeScenes as make_MesinJahitJarumMotor } from "./excode/mesin-jahit-jarum-motor/layout";
import { makeScenes as make_MicrosdFlashNand } from "./excode/microsd-flash-nand/layout";
import { makeScenes as make_MicrowaveMagnetronPanas } from "./excode/microwave-magnetron-panas/layout";
import { makeScenes as make_ModePesawatPonsel } from "./excode/mode-pesawat-ponsel/layout";
import { makeScenes as make_ModeSamaranBrowserPrivasi } from "./excode/mode-samaran-browser-privasi/layout";
import { makeScenes as make_NeuralNetworkBelajar } from "./excode/neural-network-belajar/layout";
import { makeScenes as make_OvenListrikElemen } from "./excode/oven-listrik-elemen/layout";
import { makeScenes as make_PagerankGoogleRanking } from "./excode/pagerank-google-ranking/layout";
import { makeScenes as make_PasskeyPenggantiPassword } from "./excode/passkey-pengganti-password/layout";
import { makeScenes as make_PendinginCpuHeatsink } from "./excode/pendingin-cpu-heatsink/layout";
import { makeScenes as make_PenguatSinyalWifiRepeater } from "./excode/penguat-sinyal-wifi-repeater/layout";
import { makeScenes as make_PerangkatLunakOpenSource } from "./excode/perangkat-lunak-open-source/layout";
import { makeScenes as make_PompaAirSentrifugal } from "./excode/pompa-air-sentrifugal/layout";
import { makeScenes as make_PompaBanPiston } from "./excode/pompa-ban-piston/layout";
import { makeScenes as make_PompaDispenserGalonElektrik } from "./excode/pompa-dispenser-galon-elektrik/layout";
import { makeScenes as make_PowerBankBateraiAman } from "./excode/power-bank-baterai-aman/layout";
import { makeScenes as make_Printer3dLapis } from "./excode/printer-3d-lapis/layout";
import { makeScenes as make_PrinterInkjetNozzle } from "./excode/printer-inkjet-nozzle/layout";
import { makeScenes as make_PromptInjectionKeamananAi } from "./excode/prompt-injection-keamanan-ai/layout";
import { makeScenes as make_ProyektorDlpCermin } from "./excode/proyektor-dlp-cermin/layout";
import { makeScenes as make_QrCode } from "./excode/qr-code/layout";
import { makeScenes as make_QrisPembayaranQr } from "./excode/qris-pembayaran-qr/layout";
import { makeScenes as make_RadiatorMobilTermostat } from "./excode/radiator-mobil-termostat/layout";
import { makeScenes as make_RamVsPenyimpanan } from "./excode/ram-vs-penyimpanan/layout";
import { makeScenes as make_RansomwareAncamanTebus } from "./excode/ransomware-ancaman-tebus/layout";
import { makeScenes as make_RantaiSepedaDerailleur } from "./excode/rantai-sepeda-derailleur/layout";
import { makeScenes as make_RelaiElektromagnetikSakelar } from "./excode/relai-elektromagnetik-sakelar/layout";
import { makeScenes as make_RemoteTvInframerah } from "./excode/remote-tv-inframerah/layout";
import { makeScenes as make_RiceCookerTermostat } from "./excode/rice-cooker-termostat/layout";
import { makeScenes as make_SakelarDimmerTriac } from "./excode/sakelar-dimmer-triac/layout";
import { makeScenes as make_SelSuryaListrikCahaya } from "./excode/sel-surya-listrik-cahaya/layout";
import { makeScenes as make_SensorGerakPir } from "./excode/sensor-gerak-pir/layout";
import { makeScenes as make_SensorParkirUltrasonik } from "./excode/sensor-parkir-ultrasonik/layout";
import { makeScenes as make_SeratOptikCahayaKaca } from "./excode/serat-optik-cahaya-kaca/layout";
import { makeScenes as make_SetrikaUapTermostat } from "./excode/setrika-uap-termostat/layout";
import { makeScenes as make_SinkronisasiWaktuNtp } from "./excode/sinkronisasi-waktu-ntp/layout";
import { makeScenes as make_SinyalHilangLiftFaraday } from "./excode/sinyal-hilang-lift-faraday/layout";
import { makeScenes as make_SmtpEmailPerjalanan } from "./excode/smtp-email-perjalanan/layout";
import { makeScenes as make_SolderListrikTimah } from "./excode/solder-listrik-timah/layout";
import { makeScenes as make_SpeakerConeMag } from "./excode/speaker-cone-mag/layout";
import { makeScenes as make_SpeedometerSepedaSensor } from "./excode/speedometer-sepeda-sensor/layout";
import { makeScenes as make_SsdNvmeVsSata } from "./excode/ssd-nvme-vs-sata/layout";
import { makeScenes as make_SsdVsHddPutar } from "./excode/ssd-vs-hdd-putar/layout";
import { makeScenes as make_StarlinkOrbitRendah } from "./excode/starlink-orbit-rendah/layout";
import { makeScenes as make_StopkontakProteksiSurge } from "./excode/stopkontak-proteksi-surge/layout";
import { makeScenes as make_StreamingBitrateAdaptif } from "./excode/streaming-bitrate-adaptif/layout";
import { makeScenes as make_TetikusNirkabelDongle } from "./excode/tetikus-nirkabel-dongle/layout";
import { makeScenes as make_TimbanganDigitalLoadcell } from "./excode/timbangan-digital-loadcell/layout";
import { makeScenes as make_TimbanganPegasWarung } from "./excode/timbangan-pegas-warung/layout";
import { makeScenes as make_TokenLlmKaraChatgpt } from "./excode/token-llm-kara-chatgpt/layout";
import { makeScenes as make_TorBawangBerlapis } from "./excode/tor-bawang-berlapis/layout";
import { makeScenes as make_TouchpadKapasitif } from "./excode/touchpad-kapasitif/layout";
import { makeScenes as make_TransistorSakelarAbadi } from "./excode/transistor-sakelar-abadi/layout";
import { makeScenes as make_TranskripsiLive420ms } from "./excode/transkripsi-live-420ms/layout";
import { makeScenes as make_VacuumCycloneDirtcup } from "./excode/vacuum-cyclone-dirtcup/layout";
import { makeScenes as make_VoiceCloningApiXai } from "./excode/voice-cloning-api-xai/layout";
import { makeScenes as make_VpnTerowonganPrivasi } from "./excode/vpn-terowongan-privasi/layout";
import { makeScenes as make_VrHeadsetDuniaLain } from "./excode/vr-headset-dunia-lain/layout";
import { makeScenes as make_WebcamMikrofonArray } from "./excode/webcam-mikrofon-array/layout";
import { makeScenes as make_WebsocketVsPolling } from "./excode/websocket-vs-polling/layout";
import { makeScenes as make_WekerLoncengPegas } from "./excode/weker-lonceng-pegas/layout";
import { makeScenes as make_WifiGelombangRouter } from "./excode/wifi-gelombang-router/layout";
import { makeScenes as make_WifiLemotBanyakPerangkat } from "./excode/wifi-lemot-banyak-perangkat/layout";
import { makeScenes as make_WirelessChargingQiPanas } from "./excode/wireless-charging-qi-panas/layout";
import { makeScenes as make_WwwBernersLeeWeb } from "./excode/www-berners-lee-web/layout";
import { DOSSIER_SCENES as DOSSIER_ANGELINEBALI_8 } from "./timenull/angeline-bali/component";
import { DOSSIER_SCENES as DOSSIER_ASABRI_11 } from "./timenull/asabri/component";
import { DOSSIER_SCENES as DOSSIER_KASUSDURENTIGASAMBO_96 } from "./timenull/kasus-duren-tiga-sambo/component";
import { PREMIUM_SPECS } from "./premium-specs";

/** REGISTRI KONTEN (dibangkitkan scripts/massgen/engine.py mode register).
 * Konten biasa memakai layout channel (CONTENT_LAYOUTS); dossier bespoke penuh
 * (angeline-bali, asabri, kasus-duren-tiga-sambo) memakai DOSSIER_SCENES sendiri. */
export const CONTENT_SCENES: Record<string, Record<string, (a: SceneAnim) => React.ReactNode>> = {};

const BESPOKE_DOSSIERS: Record<string, Record<string, (p: SceneProps) => React.ReactElement>> = {
  "angeline-bali": DOSSIER_ANGELINEBALI_8,
  "asabri": DOSSIER_ASABRI_11,
  "kasus-duren-tiga-sambo": DOSSIER_KASUSDURENTIGASAMBO_96,
};

export const BESPOKE_SLUGS = new Set(Object.keys(BESPOKE_DOSSIERS));

const CONTENT_LAYOUTS: Record<string, (c: (typeof ALL_CASES)[number]) => Record<string, React.ComponentType<SceneProps>>> = {
  "ahmad-suradji-dukun": make_AhmadSuradjiDukun,
  "aileen-wuornos": make_AileenWuornos,
  "albert-fish-grey-man": make_AlbertFishGreyMan,
  "alexander-pichushkin-moskovia": make_AlexanderPichushkinMoskovia,
  "allan-legere-new-brunswick": make_AllanLegereNewBrunswick,
  "anatoly-onoprienko-ukraina": make_AnatolyOnoprienkoUkraina,
  "anders-breivik-utoya": make_AndersBreivikUtoya,
  "andrei-chikatilo": make_AndreiChikatilo,
  "arif-nuryanta-suap-cpo": make_ArifNuryantaSuapCpo,
  "arthur-shawcross-rochester": make_ArthurShawcrossRochester,
  "baekuni-bekasi": make_BaekuniBekasi,
  "behram-thug-india": make_BehramThugIndia,
  "bela-kiss-cinkota": make_BelaKissCinkota,
  "belle-gunness": make_BelleGunness,
  "bernie-madoff-ponzi": make_BernieMadoffPonzi,
  "bjorka-hacker": make_BjorkaHacker,
  "bobby-joe-long-florida": make_BobbyJoeLongFlorida,
  "bom-bali-2002": make_BomBali2002,
  "bom-marriott-ritz-2009": make_BomMarriottRitz2009,
  "boston-marathon-bombing": make_BostonMarathonBombing,
  "boston-strangler-desalvo": make_BostonStranglerDesalvo,
  "breivik-utoya-2011": make_BreivikUtoya2011,
  "brenda-spencer-mondays": make_BrendaSpencerMondays,
  "brenton-tarrant-christchurch": make_BrentonTarrantChristchurch,
  "btk-dennis-rader": make_BtkDennisRader,
  "bts-4g-johnny-plate": make_Bts4gJohnnyPlate,
  "cameron-hooker-colleen-stan": make_CameronHookerColleenStan,
  "carl-panzram-penjara": make_CarlPanzramPenjara,
  "casey-anthony-acquitted": make_CaseyAnthonyAcquitted,
  "charles-albright-dallas": make_CharlesAlbrightDallas,
  "charles-cullen-perawat": make_CharlesCullenPerawat,
  "charles-manson": make_CharlesManson,
  "charles-sobhraj-bikini-killer": make_CharlesSobhrajBikiniKiller,
  "charles-whitman-ut-tower": make_CharlesWhitmanUtTower,
  "christchurch-shootings": make_ChristchurchShootings,
  "coral-watts-texas-canada": make_CoralWattsTexasCanada,
  "danny-rolling-gainesville": make_DannyRollingGainesville,
  "david-parker-ray-truth-consequences": make_DavidParkerRayTruthConsequences,
  "db-cooper": make_DbCooper,
  "dean-corll-houston": make_DeanCorllHouston,
  "delphi-murders-richard-allen": make_DelphiMurdersRichardAllen,
  "dennis-nilsen-london": make_DennisNilsenLondon,
  "dorothea-puente-sacramento": make_DorotheaPuenteSacramento,
  "duta-palma-surya-darmadi": make_DutaPalmaSuryaDarmadi,
  "e-ktp-setya-novanto": make_EKtpSetyaNovanto,
  "earle-nelson-gorilla-man": make_EarleNelsonGorillaMan,
  "ed-gein-plainfield": make_EdGeinPlainfield,
  "ed-kemper-coed": make_EdKemperCoed,
  "el-chapo-sinaloa": make_ElChapoSinaloa,
  "elizabeth-smart": make_ElizabethSmart,
  "francis-heaulme-prancis": make_FrancisHeaulmePrancis,
  "fred-rose-west-gloucester": make_FredRoseWestGloucester,
  "fritz-haarmann-hanover": make_FritzHaarmannHanover,
  "fritz-honka-hamburg": make_FritzHonkaHamburg,
  "ftx-sam-bankman-fried": make_FtxSamBankmanFried,
  "gabby-petito": make_GabbyPetito,
  "genene-jones-texas": make_GeneneJonesTexas,
  "gerald-stano-florida": make_GeraldStanoFlorida,
  "gilgo-beach-heuermann": make_GilgoBeachHeuermann,
  "golden-state-killer": make_GoldenStateKiller,
  "green-river-ridgway": make_GreenRiverRidgway,
  "gypsy-rose-blanchard": make_GypsyRoseBlanchard,
  "h-h-holmes-chicago": make_HHHolmesChicago,
  "hambalang": make_Hambalang,
  "harold-shipman-dokter": make_HaroldShipmanDokter,
  "harry-powers-falling-springs": make_HarryPowersFallingSprings,
  "henri-landru-gambais": make_HenriLandruGambais,
  "henry-lee-lucas-pengakuan": make_HenryLeeLucasPengakuan,
  "henry-wallace-charlotte": make_HenryWallaceCharlotte,
  "herb-baumeister-fox-hollow": make_HerbBaumeisterFoxHollow,
  "herbert-mullin-santa-cruz": make_HerbertMullinSantaCruz,
  "hillside-strangler": make_HillsideStrangler,
  "idaho-murders-kohberger": make_IdahoMurdersKohberger,
  "in-dragon-nia-kurnia-sari": make_InDragonNiaKurniaSari,
  "indra-kenz-binomo": make_IndraKenzBinomo,
  "ion-rimaru-bucharest": make_IonRimaruBucharest,
  "israel-keyes": make_IsraelKeyes,
  "ivan-milat-backpacker": make_IvanMilatBackpacker,
  "jack-the-ripper": make_JackTheRipper,
  "jasaman-girsang-simalungun": make_JasamanGirsangSimalungun,
  "jeffrey-dahmer": make_JeffreyDahmer,
  "jeffrey-macdonald-fort-bragg": make_JeffreyMacdonaldFortBragg,
  "jiwasraya": make_Jiwasraya,
  "joel-rifkin-new-york": make_JoelRifkinNewYork,
  "john-allen-muhammad-beltway": make_JohnAllenMuhammadBeltway,
  "john-bunting-snowtown": make_JohnBuntingSnowtown,
  "john-christie-10-rillington": make_JohnChristie10Rillington,
  "john-haigh-acid-bath": make_JohnHaighAcidBath,
  "john-wayne-gacy": make_JohnWayneGacy,
  "jonbenet-ramsey": make_JonbenetRamsey,
  "juana-barraza-meksiko": make_JuanaBarrazaMeksiko,
  "kanjuruhan": make_Kanjuruhan,
  "kaoru-kobayashi-nara": make_KaoruKobayashiNara,
  "karl-grossmann-berlin": make_KarlGrossmannBerlin,
  "katherine-knight-aber-main": make_KatherineKnightAberMain,
  "km50-laskar-fpi": make_Km50LaskarFpi,
  "kopi-sianida-jessica-wongso": make_KopiSianidaJessicaWongso,
  "larry-eyler-illinois": make_LarryEylerIllinois,
  "lee-chun-jae-hwaseong": make_LeeChunJaeHwaseong,
  "leonard-lake-charles-ng": make_LeonardLakeCharlesNg,
  "leonarda-cianciulli-italia": make_LeonardaCianciulliItalia,
  "levi-bellfield-london": make_LeviBellfieldLondon,
  "lindbergh-kidnapping": make_LindberghKidnapping,
  "lindsay-buziak-vancouver": make_LindsayBuziakVancouver,
  "lonnie-franklin-grim-sleeper": make_LonnieFranklinGrimSleeper,
  "luis-garavito-colombia": make_LuisGaravitoColombia,
  "luka-magnotta-kanada": make_LukaMagnottaKanada,
  "mandalay-bay-las-vegas": make_MandalayBayLasVegas,
  "marcel-petiot-paris": make_MarcelPetiotParis,
  "marie-besnard-loudun": make_MarieBesnardLoudun,
  "mark-lundy-selandia": make_MarkLundySelandia,
  "mark-personette-marissa-harvey": make_MarkPersonetteMarissaHarvey,
  "marsinah": make_Marsinah,
  "masumi-hayashi-wakayama": make_MasumiHayashiWakayama,
  "menendez-bersaudara-vonis-ulang": make_MenendezBersaudaraVonisUlang,
  "menendez-brothers": make_MenendezBrothers,
  "michael-rafferty-ontario": make_MichaelRaffertyOntario,
  "michael-swango-dokter": make_MichaelSwangoDokter,
  "mikhail-popkov-angarsk": make_MikhailPopkovAngarsk,
  "moses-sithole-afrika-selatan": make_MosesSitholeAfrikaSelatan,
  "munir-thalib": make_MunirThalib,
  "nanang-gimbal-sandy-permana": make_NanangGimbalSandyPermana,
  "nannie-doss-giggles": make_NannieDossGiggles,
  "natalee-holloway": make_NataleeHolloway,
  "novel-baswedan": make_NovelBaswedan,
  "oj-simpson": make_OjSimpson,
  "oj-simpson-dua-pengadilan": make_OjSimpsonDuaPengadilan,
  "oklahoma-city-bombing": make_OklahomaCityBombing,
  "pablo-escobar-medellin": make_PabloEscobarMedellin,
  "patrice-alegre-toulouse": make_PatriceAlegreToulouse,
  "paul-bernardo-kanada": make_PaulBernardoKanada,
  "pedrinho-matador-brasil": make_PedrinhoMatadorBrasil,
  "pedro-lopez-monster-andes": make_PedroLopezMonsterAndes,
  "penganiayaan-david-ozora": make_PenganiayaanDavidOzora,
  "peter-kurten-duesseldorf": make_PeterKurtenDuesseldorf,
  "peter-sutcliffe-yorkshire": make_PeterSutcliffeYorkshire,
  "peter-tobin-skotlandia": make_PeterTobinSkotlandia,
  "prada-lucky-namo": make_PradaLuckyNamo,
  "rafael-alun-gratifikasi": make_RafaelAlunGratifikasi,
  "randall-woodfield-i5-bandit": make_RandallWoodfieldI5Bandit,
  "randy-kraft-scoreboard-killer": make_RandyKraftScoreboardKiller,
  "richard-chase-sacramento": make_RichardChaseSacramento,
  "richard-kuklinski-iceman": make_RichardKuklinskiIceman,
  "richard-ramirez-night-stalker": make_RichardRamirezNightStalker,
  "richard-speck-chicago-nurses": make_RichardSpeckChicagoNurses,
  "robert-durst-berman": make_RobertDurstBerman,
  "robert-hansen-alaska": make_RobertHansenAlaska,
  "robert-maudsley-broadmoor": make_RobertMaudsleyBroadmoor,
  "robert-pickton-pig-farm": make_RobertPicktonPigFarm,
  "robert-rhoades-trucker": make_RobertRhoadesTrucker,
  "ryan-jombang-pembunuh-anak": make_RyanJombangPembunuhAnak,
  "ryland-headley-louisa-dunne": make_RylandHeadleyLouisaDunne,
  "sada-abe-tokyo-1936": make_SadaAbeTokyo1936,
  "samuel-little-jumlah-gelap": make_SamuelLittleJumlahGelap,
  "scott-peterson": make_ScottPeterson,
  "scott-peterson-laci": make_ScottPetersonLaci,
  "sergey-tkach-ukraina": make_SergeyTkachUkraina,
  "shanda-sharer-indiana": make_ShandaSharerIndiana,
  "son-of-sam-berkowitz": make_SonOfSamBerkowitz,
  "stephen-port-london": make_StephenPortLondon,
  "steve-wright-suffolk-strangler": make_SteveWrightSuffolkStrangler,
  "steven-griffiths-bradford": make_StevenGriffithsBradford,
  "ted-bundy": make_TedBundy,
  "timah-harvey-moeis": make_TimahHarveyMoeis,
  "timothy-mcveigh-oklahoma": make_TimothyMcveighOklahoma,
  "tokyo-sarin-ochida-1995": make_TokyoSarinOchida1995,
  "tsutomu-miyazaki-jepang": make_TsutomuMiyazakiJepang,
  "unabomber": make_Unabomber,
  "velma-barfield-north-carolina": make_VelmaBarfieldNorthCarolina,
  "vina-cirebon": make_VinaCirebon,
  "wayne-williams-atlanta": make_WayneWilliamsAtlanta,
  "william-bonin-freeway-killer": make_WilliamBoninFreewayKiller,
  "william-lee-suff-freeway": make_WilliamLeeSuffFreeway,
  "yang-xinhai-zhoukou": make_YangXinhaiZhoukou,
  "yoo-young-chul-korea": make_YooYoungChulKorea,
  "yuyun-eka-bengkulu-2016": make_YuyunEkaBengkulu2016,
  "zodiac-killer": make_ZodiacKiller,
  "air-terjun-angel-tertinggi": make_AirTerjunAngelTertinggi,
  "amnesia-masa-kecil-anak": make_AmnesiaMasaKecilAnak,
  "artemis-ii-keliling-bulan": make_ArtemisIiKelilingBulan,
  "axolotl-regenerasi-tubuh": make_AxolotlRegenerasiTubuh,
  "bakteri-tercepat-thiovulum": make_BakteriTercepatThiovulum,
  "bambu-berbunga-massal": make_BambuBerbungaMassal,
  "baobab-simpan-air": make_BaobabSimpanAir,
  "belalang-sembah-predator": make_BelalangSembahPredator,
  "beluga-canary-laut": make_BelugaCanaryLaut,
  "belut-listrik-voltase": make_BelutListrikVoltase,
  "beo-kelabu-afrika-alex": make_BeoKelabuAfrikaAlex,
  "berang-berang-pegang-tangan": make_BerangBerangPegangTangan,
  "bersin-awam-kecepatan": make_BersinAwamKecepatan,
  "beruang-kutub-bulu-transparan": make_BeruangKutubBuluTransparan,
  "beruang-madu-terkecil": make_BeruangMaduTerkecil,
  "bintang-laut-regenerasi": make_BintangLautRegenerasi,
  "bulan-menjauh-dari-bumi": make_BulanMenjauhDariBumi,
  "bunyi-tidak-di-vakum": make_BunyiTidakDiVakum,
  "burung-hantu-gudang-jantung": make_BurungHantuGudangJantung,
  "burung-hantu-leher-putar": make_BurungHantuLeherPutar,
  "burung-hantu-putar-kepala": make_BurungHantuPutarKepala,
  "burung-hantu-salju-berburu": make_BurungHantuSaljuBerburu,
  "burung-lyrebird-peniru": make_BurungLyrebirdPeniru,
  "burung-navigasi-bintang": make_BurungNavigasiBintang,
  "burung-unta-mata-besar": make_BurungUntaMataBesar,
  "cegukan-diafragma-kejang": make_CegukanDiafragmaKejang,
  "coelacanth-fosil-hidup": make_CoelacanthFosilHidup,
  "coelacanth-ikan-purba": make_CoelacanthIkanPurba,
  "crispr-cas12a2-sel-kanker": make_CrisprCas12a2SelKanker,
  "cumi-raksasa-mata-besar": make_CumiRaksasaMataBesar,
  "danau-baikal": make_DanauBaikal,
  "danau-toba-kawah-raksasa": make_DanauTobaKawahRaksasa,
  "daun-musim-gugur-warna": make_DaunMusimGugurWarna,
  "deja-vu-sudah-pernah": make_DejaVuSudahPernah,
  "efek-mandela-ingatan-kolektif": make_EfekMandelaIngatanKolektif,
  "efek-mpemba-misteri": make_EfekMpembaMisteri,
  "es-berbunyi-danau-mencair": make_EsBerbunyiDanauMencair,
  "es-mengapung-anomali-air": make_EsMengapungAnomaliAir,
  "eukaliptus-pelangi-kulit": make_EukaliptusPelangiKulit,
  "everest-masih-tumbuh": make_EverestMasihTumbuh,
  "frisson-musik-merinding": make_FrissonMusikMerinding,
  "gajah-afrika-infrasonik": make_GajahAfrikaInfrasonik,
  "ginkgo-fosil-hidup": make_GinkgoFosilHidup,
  "great-barrier-reef-kehidupan": make_GreatBarrierReefKehidupan,
  "great-blue-hole": make_GreatBlueHole,
  "grizzly-salmon-terjun": make_GrizzlySalmonTerjun,
  "gurita-cincin-biru-racun": make_GuritaCincinBiruRacun,
  "gurita-tiga-jantung": make_GuritaTigaJantung,
  "gurun-pasir-bernyanyi": make_GurunPasirBernyanyi,
  "harimau-terbesar-kucing": make_HarimauTerbesarKucing,
  "hiu-gergaji-paruh": make_HiuGergajiParuh,
  "hiu-hantu-chimaera-csiro": make_HiuHantuChimaeraCsiro,
  "ikan-angler-umpan-cahaya": make_IkanAnglerUmpanCahaya,
  "ikan-gabus-berjalan-darat": make_IkanGabusBerjalanDarat,
  "ikan-lumpur-berjalan-darat": make_IkanLumpurBerjalanDarat,
  "ilusi-bulan-horizon": make_IlusiBulanHorizon,
  "ingatan-palsu-saran": make_IngatanPalsuSaran,
  "jantung-berdetak-sendiri": make_JantungBerdetakSendiri,
  "jaringan-jamur-pohon-mikoriza": make_JaringanJamurPohonMikoriza,
  "jerapah-jantung-tekanan": make_JerapahJantungTekanan,
  "kakapo-booming-kawin": make_KakapoBoomingKawin,
  "kakatua-menari-musik": make_KakatuaMenariMusik,
  "kanguru-tak-bisa-mundur": make_KanguruTakBisaMundur,
  "kantong-semar-nepenthes": make_KantongSemarNepenthes,
  "kapal-tertua-turki-kekova": make_KapalTertuaTurkiKekova,
  "katak-goliath-terbesar": make_KatakGoliathTerbesar,
  "katak-hutan-beku": make_KatakHutanBeku,
  "katak-kaca-transparan": make_KatakKacaTransparan,
  "katak-kayu-beku-hidup": make_KatakKayuBekuHidup,
  "katak-panah-racun-warna": make_KatakPanahRacunWarna,
  "katak-terbang-wallace": make_KatakTerbangWallace,
  "kelelawar-echolokasi-bukan-buta": make_KelelawarEcholokasiBukanButa,
  "kiwi-penciuman-burung": make_KiwiPenciumanBurung,
  "koala-sidik-jari-manusia": make_KoalaSidikJariManusia,
  "kolibri-terbang-mundur": make_KolibriTerbangMundur,
  "komodo-kadal-terbesar": make_KomodoKadalTerbesar,
  "krakatau-1883": make_Krakatau1883,
  "kucing-tutul-bolivia": make_KucingTutulBolivia,
  "kuda-laut-jantan-hamil": make_KudaLautJantanHamil,
  "kuda-nil-keringat-merah": make_KudaNilKeringatMerah,
  "kumbang-badak-angkat-beban": make_KumbangBadakAngkatBeban,
  "kumbang-bombardier-semprot": make_KumbangBombardierSemprot,
  "kumbang-kotoran-navigasi-bintang": make_KumbangKotoranNavigasiBintang,
  "kunang-kunang-cahaya-dingin": make_KunangKunangCahayaDingin,
  "kupu-kupu-kaki-pengecap": make_KupuKupuKakiPengecap,
  "kura-galapagos-harriet": make_KuraGalapagosHarriet,
  "laba-darwin-jaring-sutra": make_LabaDarwinJaringSutra,
  "langit-biru-rayleigh": make_LangitBiruRayleigh,
  "larva-kumbang-harimau-perangkap": make_LarvaKumbangHarimauPerangkap,
  "laut-mati-mengapung": make_LautMatiMengapung,
  "lebah-tari-goyang": make_LebahTariGoyang,
  "lebah-tukang-kayu": make_LebahTukangKayu,
  "lemur-ekor-cincin-berjemur": make_LemurEkorCincinBerjemur,
  "lobster-tak-menua-alami": make_LobsterTakMenuaAlami,
  "lubang-hitam-penyedot": make_LubangHitamPenyedot,
  "lukisan-gua-sulawesi-67800": make_LukisanGuaSulawesi67800,
  "lumba-lumba-echolokasi": make_LumbaLumbaEcholokasi,
  "lumba-lumba-tidur-separuh": make_LumbaLumbaTidurSeparuh,
  "lumba-senyum-rahang": make_LumbaSenyumRahang,
  "madu-tak-basi": make_MaduTakBasi,
  "makaw-hyacinth-paruh": make_MakawHyacinthParuh,
  "mekanisme-antikythera": make_MekanismeAntikythera,
  "mengapa-bintang-berkelip": make_MengapaBintangBerkelip,
  "mengapa-laut-asin": make_MengapaLautAsin,
  "mengapa-sungai-berbelok": make_MengapaSungaiBerbelok,
  "menguap-menular-manusia": make_MenguapMenularManusia,
  "merpati-pos-cher-ami": make_MerpatiPosCherAmi,
  "migrasi-kupu-monarch": make_MigrasiKupuMonarch,
  "mimpi-tidur-rem": make_MimpiTidurRem,
  "moa-raksasa-punah": make_MoaRaksasaPunah,
  "monyet-bibir-oranye-kongo": make_MonyetBibirOranyeKongo,
  "ngengat-atlas-sayap-terbesar": make_NgengatAtlasSayapTerbesar,
  "nil-vs-amazon-terpanjang": make_NilVsAmazonTerpanjang,
  "orca-budaya-kawanan": make_OrcaBudayaKawanan,
  "otak-86-miliar-neuron": make_Otak86MiliarNeuron,
  "paradoks-olbers-langit-gelap": make_ParadoksOlbersLangitGelap,
  "pareidolia-wajah-awan": make_PareidoliaWajahAwan,
  "pari-manta-plankton": make_PariMantaPlankton,
  "paus-biru-jantung-raksasa": make_PausBiruJantungRaksasa,
  "paus-budaya-lagu": make_PausBudayaLagu,
  "paus-sperma-otak-terbesar": make_PausSpermaOtakTerbesar,
  "paus-sperma-tidur-vertikal": make_PausSpermaTidurVertikal,
  "pelatuk-lidah-tengkorak": make_PelatukLidahTengkorak,
  "penguin-adelie-batu-cinta": make_PenguinAdelieBatuCinta,
  "penguin-gentoo-renang-cepat": make_PenguinGentooRenangCepat,
  "penguin-kaisar-erami-telur": make_PenguinKaisarEramiTelur,
  "penguin-rockhopper-lompat": make_PenguinRockhopperLompat,
  "perpustakaan-alexandria": make_PerpustakaanAlexandria,
  "peta-bawah-es-antarktika": make_PetaBawahEsAntarktika,
  "petir-lebih-panas-matahari": make_PetirLebihPanasMatahari,
  "piramida-agung-giza": make_PiramidaAgungGiza,
  "pisang-beri-botani": make_PisangBeriBotani,
  "pisang-radioaktif": make_PisangRadioaktif,
  "platipus-deteksi-listrik": make_PlatipusDeteksiListrik,
  "platipus-indra-listrik": make_PlatipusIndraListrik,
  "pohon-ek-ribuan-spesies": make_PohonEkRibuanSpesies,
  "pohon-tertua-dunia": make_PohonTertuaDunia,
  "rafflesia-bunga-terbesar": make_RafflesiaBungaTerbesar,
  "raja-ampat-surga-laut": make_RajaAmpatSurgaLaut,
  "rayap-jamur-termitarium": make_RayapJamurTermitarium,
  "refleks-bersin-cahaya": make_RefleksBersinCahaya,
  "rubah-kutub-ganti-bulu": make_RubahKutubGantiBulu,
  "sahara-gurun-terluas": make_SaharaGurunTerluas,
  "salamander-raksasa-jepang": make_SalamanderRaksasaJepang,
  "salju-berkilau-kristal-es": make_SaljuBerkilauKristalEs,
  "saturnus-bisa-mengapung": make_SaturnusBisaMengapung,
  "segitiga-bermuda-mitos": make_SegitigaBermudaMitos,
  "semut-api-rakit-hidup": make_SemutApiRakitHidup,
  "semut-peluru-sengatan": make_SemutPeluruSengatan,
  "semut-penenun-daun-jahit": make_SemutPenenunDaunJahit,
  "semut-petani-jamur-attah": make_SemutPetaniJamurAttah,
  "semut-raksasa-fosil-titanomyrma": make_SemutRaksasaFosilTitanomyrma,
  "semut-superkoloni-dunia": make_SemutSuperkoloniDunia,
  "semut-tentara-afrika": make_SemutTentaraAfrika,
  "sequoia-general-sherman": make_SequoiaGeneralSherman,
  "shoebill-paruh-sepatu": make_ShoebillParuhSepatu,
  "sidik-lidah-unik": make_SidikLidahUnik,
  "singa-jantan-surai-hitam": make_SingaJantanSuraiHitam,
  "sinyal-wow-1977": make_SinyalWow1977,
  "stonehenge-batu-misterius": make_StonehengeBatuMisterius,
  "tardigrade-tahan-luar-angkasa": make_TardigradeTahanLuarAngkasa,
  "tardigrade-tak-mati": make_TardigradeTakMati,
  "tarian-lebah-waggle": make_TarianLebahWaggle,
  "telinga-berdenging-tinnitus": make_TelingaBerdengingTinnitus,
  "tembok-besar-tiongkok": make_TembokBesarTiongkok,
  "teripang-keluarkan-organ": make_TeripangKeluarkanOrgan,
  "tikus-telanjang-eusosial": make_TikusTelanjangEusosial,
  "titan-arum-bau-bangkai": make_TitanArumBauBangkai,
  "tuatara-tiga-mata": make_TuataraTigaMata,
  "tulang-sekuat-baja": make_TulangSekuatBaja,
  "tupai-terbang-selaput": make_TupaiTerbangSelaput,
  "ubur-ubur-abadi-turritopsis": make_UburUburAbadiTurritopsis,
  "unta-punuk-lemak": make_UntaPunukLemak,
  "vaksin-flu-mrna-2026": make_VaksinFluMrna2026,
  "venus-panas-terbakar": make_VenusPanasTerbakar,
  "venus-perangkap-lalat": make_VenusPerangkapLalat,
  "voynich-manuskrip-kode": make_VoynichManuskripKode,
  "wombat-kotoran-kubus": make_WombatKotoranKubus,
  "wombat-kubus": make_WombatKubus,
  "zeptoverse-lhc": make_ZeptoverseLhc,
  "adaptor-switching-power": make_AdaptorSwitchingPower,
  "agen-ai-24-jam-dots": make_AgenAi24JamDots,
  "agen-proaktif-claude-duet": make_AgenProaktifClaudeDuet,
  "ai-tebak-pin-gerakan-jari": make_AiTebakPinGerakanJari,
  "algoritma-pencarian-google": make_AlgoritmaPencarianGoogle,
  "antena-uhf-tulang-ikan": make_AntenaUhfTulangIkan,
  "arm-vs-x86-prosesor": make_ArmVsX86Prosesor,
  "arpanet-paket-pertama": make_ArpanetPaketPertama,
  "asisten-suara-kata-bangun": make_AsistenSuaraKataBangun,
  "atm-tarik-tunai": make_AtmTarikTunai,
  "autentikasi-dua-faktor-2fa": make_AutentikasiDuaFaktor2fa,
  "autofill-formulir-browser": make_AutofillFormulirBrowser,
  "avatar-video-griffin-tavus": make_AvatarVideoGriffinTavus,
  "ban-sepeda-valve-pentil": make_BanSepedaValvePentil,
  "barcode-kasir-supermarket": make_BarcodeKasirSupermarket,
  "baterai-boros-aplikasi-latar": make_BateraiBorosAplikasiLatar,
  "baterai-laptop-siklus-sehat": make_BateraiLaptopSiklusSehat,
  "baterai-lithium-ion": make_BateraiLithiumIon,
  "biometrik-sidik-jari": make_BiometrikSidikJari,
  "bitcoin-tambang-digital": make_BitcoinTambangDigital,
  "blender-pisau-vortex": make_BlenderPisauVortex,
  "blockchain-buku-besar": make_BlockchainBukuBesar,
  "bluetooth-gelombang-pendek": make_BluetoothGelombangPendek,
  "bor-listrik-torsi": make_BorListrikTorsi,
  "bug-pertama-ngengat": make_BugPertamaNgengat,
  "cache-browser-jalan-pintas": make_CacheBrowserJalanPintas,
  "captcha-bukan-tes": make_CaptchaBukanTes,
  "cara-kerja-ac-pendingin": make_CaraKerjaAcPendingin,
  "cara-kerja-antivirus-modern": make_CaraKerjaAntivirusModern,
  "cara-kerja-bluetooth": make_CaraKerjaBluetooth,
  "cara-kerja-cd": make_CaraKerjaCd,
  "cara-kerja-mesin-cuci": make_CaraKerjaMesinCuci,
  "cara-kerja-pemblokir-iklan": make_CaraKerjaPemblokirIklan,
  "cara-kerja-spam-filter": make_CaraKerjaSpamFilter,
  "cara-kerja-ssh-terminal-aman": make_CaraKerjaSshTerminalAman,
  "cartridge-game-pin-rom": make_CartridgeGamePinRom,
  "cdn-konten-dekat": make_CdnKontenDekat,
  "charger-cepat-usb-pd": make_ChargerCepatUsbPd,
  "compiler-bahasa-mesin": make_CompilerBahasaMesin,
  "computer-use-ai-agen": make_ComputerUseAiAgen,
  "cookie-browser-ingatan-web": make_CookieBrowserIngatanWeb,
  "cpu-otak-komputer": make_CpuOtakKomputer,
  "dark-web-vs-deep-web": make_DarkWebVsDeepWeb,
  "deepfake-deteksi-muka": make_DeepfakeDeteksiMuka,
  "deteksi-liveness-biometrik": make_DeteksiLivenessBiometrik,
  "dinamo-sepeda-generator": make_DinamoSepedaGenerator,
  "dns-buku-telepon-internet": make_DnsBukuTeleponInternet,
  "docker-container-kapal": make_DockerContainerKapal,
  "drone-motor-brushless-esc": make_DroneMotorBrushlessEsc,
  "drone-terbang-propeller": make_DroneTerbangPropeller,
  "e-passport-chip": make_EPassportChip,
  "edge-computing": make_EdgeComputing,
  "edit-gambar-berlapis-ai": make_EditGambarBerlapisAi,
  "enkripsi-disk-penuh": make_EnkripsiDiskPenuh,
  "enkripsi-kunci-publik": make_EnkripsiKunciPublik,
  "enkripsi-ujung-ke-ujung-pesan": make_EnkripsiUjungKeUjungPesan,
  "esim-vs-sim-fisik": make_EsimVsSimFisik,
  "eskalator-anak-tangga": make_EskalatorAnakTangga,
  "exhaust-fan-dapur": make_ExhaustFanDapur,
  "fiber-optik-cahaya-data": make_FiberOptikCahayaData,
  "firewall-penjaga-gerbang": make_FirewallPenjagaGerbang,
  "fotografi-malam-komputasi": make_FotografiMalamKomputasi,
  "fotokopi-xerografi-drum": make_FotokopiXerografiDrum,
  "fungsi-hash-satu-arah": make_FungsiHashSatuArah,
  "fyp-tiktok-algoritma": make_FypTiktokAlgoritma,
  "galon-isi-ulang-gravitasi": make_GalonIsiUlangGravitasi,
  "gembok-kombinasi-reset": make_GembokKombinasiReset,
  "gergaji-mesin-rantai": make_GergajiMesinRantai,
  "gimbal-ponsel-3sumbu": make_GimbalPonsel3sumbu,
  "gps-jam-angkasa": make_GpsJamAngkasa,
  "gpu-vs-cpu-paralel": make_GpuVsCpuParalel,
  "hairdryer-elemen-kipas": make_HairdryerElemenKipas,
  "hdmi-handshake-edid": make_HdmiHandshakeEdid,
  "http-vs-https-aman": make_HttpVsHttpsAman,
  "jam-pintar-deteksi-jantung": make_JamPintarDeteksiJantung,
  "jam-quartz-32768": make_JamQuartz32768,
  "jaringan-5g-lebih-dari-cepat": make_Jaringan5gLebihDariCepat,
  "jaringan-temukan-perangkat": make_JaringanTemukanPerangkat,
  "joystick-analog-potensio": make_JoystickAnalogPotensio,
  "kabel-koaksial-tv": make_KabelKoaksialTv,
  "kabel-thunderbolt-satu-colokan": make_KabelThunderboltSatuColokan,
  "kalkulator-solar-sel": make_KalkulatorSolarSel,
  "kamera-sensor-cmos": make_KameraSensorCmos,
  "karburator-motor-campur": make_KarburatorMotorCampur,
  "kecerahan-otomatis-ponsel": make_KecerahanOtomatisPonsel,
  "ketel-listrik-mati-otomatis": make_KetelListrikMatiOtomatis,
  "keyboard-mekanik-switch": make_KeyboardMekanikSwitch,
  "keyboard-prediksi-ai": make_KeyboardPrediksiAi,
  "kipas-angin-motor": make_KipasAnginMotor,
  "kode-biner-nol-satu": make_KodeBinerNolSatu,
  "kompas-ponsel-kalibrasi": make_KompasPonselKalibrasi,
  "kompor-gas-termokopel": make_KomporGasTermokopel,
  "kompor-induksi-kumparan": make_KomporInduksiKumparan,
  "kompor-listrik-spiral": make_KomporListrikSpiral,
  "komputer-kuantum-qubit": make_KomputerKuantumQubit,
  "kulkas-berbunyi-kompresor": make_KulkasBerbunyiKompresor,
  "kunci-imobilizer-motor": make_KunciImobilizerMotor,
  "kunci-pintar-solenoid": make_KunciPintarSolenoid,
  "kunci-u-sepeda": make_KunciUSepeda,
  "lampu-emergency-isi-ulang": make_LampuEmergencyIsiUlang,
  "lampu-led-driver": make_LampuLedDriver,
  "lampu-neon-ballast": make_LampuNeonBallast,
  "lan-rj45-pasangan": make_LanRj45Pasangan,
  "layar-120hz-baterai": make_Layar120hzBaterai,
  "layar-oled-vs-lcd": make_LayarOledVsLcd,
  "layar-sentuh-kapasitif": make_LayarSentuhKapasitif,
  "lidar-melihat-jarak": make_LidarMelihatJarak,
  "lift-pemberat-kontra": make_LiftPemberatKontra,
  "linux-open-source-kernel": make_LinuxOpenSourceKernel,
  "malware-virus-cacing": make_MalwareVirusCacing,
  "mengapa-aplikasi-minta-izin-lokasi": make_MengapaAplikasiMintaIzinLokasi,
  "mengapa-game-lag-ping": make_MengapaGameLagPing,
  "mengapa-hp-panas-charging": make_MengapaHpPanasCharging,
  "mengapa-layar-berkedip-pwm": make_MengapaLayarBerkedipPwm,
  "mengapa-vpn-melambat": make_MengapaVpnMelambat,
  "mesin-jahit-jarum-motor": make_MesinJahitJarumMotor,
  "microsd-flash-nand": make_MicrosdFlashNand,
  "microwave-magnetron-panas": make_MicrowaveMagnetronPanas,
  "mode-pesawat-ponsel": make_ModePesawatPonsel,
  "mode-samaran-browser-privasi": make_ModeSamaranBrowserPrivasi,
  "neural-network-belajar": make_NeuralNetworkBelajar,
  "oven-listrik-elemen": make_OvenListrikElemen,
  "pagerank-google-ranking": make_PagerankGoogleRanking,
  "passkey-pengganti-password": make_PasskeyPenggantiPassword,
  "pendingin-cpu-heatsink": make_PendinginCpuHeatsink,
  "penguat-sinyal-wifi-repeater": make_PenguatSinyalWifiRepeater,
  "perangkat-lunak-open-source": make_PerangkatLunakOpenSource,
  "pompa-air-sentrifugal": make_PompaAirSentrifugal,
  "pompa-ban-piston": make_PompaBanPiston,
  "pompa-dispenser-galon-elektrik": make_PompaDispenserGalonElektrik,
  "power-bank-baterai-aman": make_PowerBankBateraiAman,
  "printer-3d-lapis": make_Printer3dLapis,
  "printer-inkjet-nozzle": make_PrinterInkjetNozzle,
  "prompt-injection-keamanan-ai": make_PromptInjectionKeamananAi,
  "proyektor-dlp-cermin": make_ProyektorDlpCermin,
  "qr-code": make_QrCode,
  "qris-pembayaran-qr": make_QrisPembayaranQr,
  "radiator-mobil-termostat": make_RadiatorMobilTermostat,
  "ram-vs-penyimpanan": make_RamVsPenyimpanan,
  "ransomware-ancaman-tebus": make_RansomwareAncamanTebus,
  "rantai-sepeda-derailleur": make_RantaiSepedaDerailleur,
  "relai-elektromagnetik-sakelar": make_RelaiElektromagnetikSakelar,
  "remote-tv-inframerah": make_RemoteTvInframerah,
  "rice-cooker-termostat": make_RiceCookerTermostat,
  "sakelar-dimmer-triac": make_SakelarDimmerTriac,
  "sel-surya-listrik-cahaya": make_SelSuryaListrikCahaya,
  "sensor-gerak-pir": make_SensorGerakPir,
  "sensor-parkir-ultrasonik": make_SensorParkirUltrasonik,
  "serat-optik-cahaya-kaca": make_SeratOptikCahayaKaca,
  "setrika-uap-termostat": make_SetrikaUapTermostat,
  "sinkronisasi-waktu-ntp": make_SinkronisasiWaktuNtp,
  "sinyal-hilang-lift-faraday": make_SinyalHilangLiftFaraday,
  "smtp-email-perjalanan": make_SmtpEmailPerjalanan,
  "solder-listrik-timah": make_SolderListrikTimah,
  "speaker-cone-mag": make_SpeakerConeMag,
  "speedometer-sepeda-sensor": make_SpeedometerSepedaSensor,
  "ssd-nvme-vs-sata": make_SsdNvmeVsSata,
  "ssd-vs-hdd-putar": make_SsdVsHddPutar,
  "starlink-orbit-rendah": make_StarlinkOrbitRendah,
  "stopkontak-proteksi-surge": make_StopkontakProteksiSurge,
  "streaming-bitrate-adaptif": make_StreamingBitrateAdaptif,
  "tetikus-nirkabel-dongle": make_TetikusNirkabelDongle,
  "timbangan-digital-loadcell": make_TimbanganDigitalLoadcell,
  "timbangan-pegas-warung": make_TimbanganPegasWarung,
  "token-llm-kara-chatgpt": make_TokenLlmKaraChatgpt,
  "tor-bawang-berlapis": make_TorBawangBerlapis,
  "touchpad-kapasitif": make_TouchpadKapasitif,
  "transistor-sakelar-abadi": make_TransistorSakelarAbadi,
  "transkripsi-live-420ms": make_TranskripsiLive420ms,
  "vacuum-cyclone-dirtcup": make_VacuumCycloneDirtcup,
  "voice-cloning-api-xai": make_VoiceCloningApiXai,
  "vpn-terowongan-privasi": make_VpnTerowonganPrivasi,
  "vr-headset-dunia-lain": make_VrHeadsetDuniaLain,
  "webcam-mikrofon-array": make_WebcamMikrofonArray,
  "websocket-vs-polling": make_WebsocketVsPolling,
  "weker-lonceng-pegas": make_WekerLoncengPegas,
  "wifi-gelombang-router": make_WifiGelombangRouter,
  "wifi-lemot-banyak-perangkat": make_WifiLemotBanyakPerangkat,
  "wireless-charging-qi-panas": make_WirelessChargingQiPanas,
  "www-berners-lee-web": make_WwwBernersLeeWeb,
};

const CHANNEL_DOSSIERS: Record<string, Record<string, (p: SceneProps) => React.ReactElement>> = {};
for (const c of ALL_CASES) {
  if (BESPOKE_DOSSIERS[c.slug]) continue;
  const make = CONTENT_LAYOUTS[c.slug];
  if (!make) continue;
  CHANNEL_DOSSIERS[c.slug] = make(c) as unknown as Record<string, (p: SceneProps) => React.ReactElement>;
}

export const DOSSIER_SCENES: Record<string, Record<string, (p: SceneProps) => React.ReactElement>> = {
  ...BESPOKE_DOSSIERS,
  ...CHANNEL_DOSSIERS,
};

export const BESPOKE_SPECS: Record<string, Record<string, SceneSpec>> = {
  ...PREMIUM_SPECS,
};
