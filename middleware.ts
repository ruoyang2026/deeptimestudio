import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Block the stealth crawler that forges an aocr.org referrer
// (Bytespider-stack fingerprint; see tin.computer/blog/aocr-org-referrer-bot).
// It swept ~105 brachiopod family pages x3 on 2026-12-23 with rotating
// proxy IPs, so IP rules do not work; the forged referrer never varies.
// No legitimate visitor arrives from aocr.org, and search engines
// (Googlebot/Bingbot) send no such referrer, so this cannot hurt indexing.
//
// URL hygiene (GSC 2026-12-25/28: 99 "Duplicate without user-selected
// canonical", all parameter URLs — 43 on the homepage, 44 on archives,
// 12 on /discovery). Canonicals are already correct on every indexable
// page; these redirects stop the duplicate URLs being served at all:
//  - Old homepage filter URLs (/?order=…&age=… from when the homepage
//    was the trilobite archive) 308 to the archive with filters kept.
//  - Tracking parameters (utm_*, fbclid, gclid) are stripped with a
//    308 to the clean URL. Archive filter params (q/order/age/page/
//    tier/group) are functional and stay; their canonical points at
//    the clean archive URL.

// Brachiopod OCR genus corrections (2026-12-30): old misspelled slugs
// 308 to corrected PBDB genus slugs.
const BRACHIOPOD_SLUG_REDIRECTS: Record<string, string> = {
  "composita-subquadrta": "composita-subquadrata",
  "dictyoclostus-crawfordswillensis": "dictyoclostus-crawfordsvillensis",
  "spirigerina-supramargialis": "spirigerina-supramarginalis",
  "leptodus-richthofoni": "leptodus-richthofeni",
  "calliomarginatia-himalagensis": "calliomarginatia-himalayensis",
  "meekella-kueichouensis": "meekella-kueichowensis",
  "leiorhynchus-rockmontanum": "leiorhynchus-rockymontanum",
  "hebertella-sinnata": "hebertella-sinuata",
  "rafinesquina-deltoided": "rafinesquina-deltoidea",
  "orthotetes-kaokuk": "orthotetes-keokuk",
  "cyrtella-nagmagensis": "cyrtella-nagmargensis",
  "martinia-camongensis": "martinia-camengensis",
  "composita-suleata": "composita-sulcata",
  "wellerella-delieatula": "wellerella-delicatula",
  "chaoina-multieostata": "chaoina-multicostata",
  "waagenoconcha-permocarbonia": "waagenoconcha-permocarbonica",
  "martinia-osboni": "martinia-osborni",
  "martinia-monggolica": "martinia-mongolica",
  "hemiptychina-mongotica": "hemiptychina-mongolica",
  "gypospirifer-rolatilis": "gypospirifer-volatilis",
  "spiriferella-mafna": "spiriferella-magna",
  "buxtonia-longisipina": "buxtonia-longispina",
  "stenoscisma-shanhsiensis": "stenoscisma-shansiensis",
  "linoproductus-neimongolonsis": "linoproductus-neimongolensis",
  "neospirifer-subfascigen": "neospirifer-subfasciger",
  "brachythyrina-stranwaysi": "brachythyrina-strangwaysi",
  "dolerorthis-flabellits": "dolerorthis-flabellites",
  "marginifera-inboluta": "marginifera-involuta",
  "coelospira-pseudocamiua": "coelospira-pseudocamilla",
  "longispina-mucyonata": "longispina-mucronata",
  "cyrtina-hanmiltonensis": "cyrtina-hamiltonensis",
  "waagenoconcha-subpermocarbmica": "waagenoconcha-subpermocarbonica",
  "anidanthus-ulanhotencis": "anidanthus-ulanhotensis",
  "leptaena-rhomboedalis": "leptaena-rhomboidalis",
  "geyerella-ouata": "geyerella-ovata",
  "stenoscisma-jinjiadianesis": "stenoscisma-jinjiadianensis",
  "diholkorhynchia-sinesis": "diholkorhynchia-sinensis",
  "martinia-triguetra": "martinia-triquetra",
  "martiniopsis-shandaohuenis": "martiniopsis-shandaohuensis",
  "lunaria-dorstata": "lunaria-dorsata",
  "oxycolpella-eurycolpor": "oxycolpella-eurycolpos",
  "cystothyris-ziganesis": "cystothyris-zigaensis",
  "rhynchopora-beeckeri": "rhynchopora-beecheri",
  "squamularina-parva": "squamulariina-parva",
  "anthyris-subplana": "athyris-subplana",
  "anthyris-squamosa": "athyris-squamosa",
  "cratorhyn-chonella": "cratorhynchonella-sp",
  "syringoltahyrio-pictch": "syringothyris-pictch",
  "vitiliproaluctey-dewuensis": "vitiliproductus-dewuensis",
  "hypothyriciria-parallelepipeda": "hypothyridina-parallelepipeda",
  "brachyyis-ufensis": "brachythyris-ufensis",
  "patamarginfere-neimengolensis": "paramarginifera-neimengolensis",
  "souruferekka-tetrakibata": "spiriferella-tetralobata",
  "acrospisifis-pscudocheechiee": "acrospirifer-pseudocheechiel",
  "cleuitgyruduba-riyssuu": "cleiothyridina-roissyi",
  "dictyostus-tortaricus": "dictyoclostus-tartaricus",
  "wellerellatetra-plicata": "wellerella-plicata",
  "otyhochia-morgniana": "otyhochia-morganiana",
  "Zhen-ania-zhen-anensis": "zhenania-zhen-anensis",
  "acrospirifei-obesus": "acrospirifer-obesus",
  "aldanisprifer-nemengoleensis": "aldanispirifer-nemengoleensis",
  "alexania-gratiodentalis": "alexenia-gratiodentalis",
  "anidabthus-achengensis": "anidanthus-achengensis",
  "anidabthus-horqinensis": "anidanthus-horqinensis",
  "anidabthus-indecorus": "anidanthus-indecorus",
  "anidabthus-mucronatus": "anidanthus-mucronatus",
  "anidenthus-rugosa": "anidanthus-rugosa",
  "anidnthus-ulanhotencis": "anidanthus-ulanhotensis",
  "antiguatonia-balingensis": "antiquatonia-balingensis",
  "antiouatonia-tenuicostata": "antiquatonia-tenuicostata",
  "asierhynchia-sinkiangensis": "asiarhynchia-sinkiangensis",
  "athyri-minimus": "athyris-minimus",
  "athyrsina-striata": "athyrisina-striata",
  "atryopella-linguata": "atrypella-linguata",
  "australocodia-trcosta": "australocoelia-trcosta",
  "baxtonia-pseudoscabricula": "buxtonia-pseudoscabricula",
  "bethymyonia-wusiniheiensis": "bathymyonia-wusiniheiensis",
  "brachythris-ovalis": "brachythyris-ovalis",
  "camaroitoechia-lironica": "camarotoechia-lironica",
  "camerotoechia-pleurodon": "camarotoechia-pleurodon",
  "canarinella-pseudctruncata": "cancrinella-pseudctruncata",
  "chontes-ind": "chonetes-ind",
  "classia-davidson": "glassia-davidson",
  "coelospirelle-orientalis": "coelospirella-orientalis",
  "colliomarginatia-himalagensis": "calliomarginatia-himalayensis",
  "compressoproductua-diulgaensis": "compressoproductus-diulgaensis",
  "corchidium-elongatus": "conchidium-elongatus",
  "cosliferina-miaolingensis": "costiferina-miaolingensis",
  "costspinifera-costatiformis": "costispinifera-costatiformis",
  "crandaurispina-pustula": "grandaurispina-pustula",
  "cupulayostrum-dongliheense": "cupularostrum-dongliheense",
  "cyrtosipirifer-sunvatensis": "cyrtospirifer-sunvatensis",
  "davisiella-conoides": "daviesiella-conoides",
  "dicoelisia-biloba": "dicoelosia-biloba",
  "dicoelosterophia-annamitica": "dicoelostrophia-annamitica",
  "dictyoclastus-gruenewaldtis": "dictyoclostus-gruenewaldtis",
  "dictyoclastus-semireticulatus": "dictyoclostus-semireticulatus",
  "dictyodostus-semirecticulatus": "dictyoclostus-semirecticulatus",
  "dieladma-juresanense": "dielasma-juresanense",
  "dovonaria-geuschneri": "devonaria-geuschneri",
  "eantonia-ustritskii": "eatonia-ustritskii",
  "echinochonchus-liangchowensis": "echinoconchus-liangchowensis",
  "echonauris-jisuensis": "echinauris-jisuensis",
  "ecnioconchus-subelegans": "echinoconchus-subelegans",
  "eotonia-medialis": "eatonia-medialis",
  "fallaxispisifer-pseudifallax": "fallaxispirifer-pseudifallax",
  "gegenlle-gegenensis": "gegenella-gegenensis",
  "geyrella-ouata": "geyerella-ovata",
  "gypiclula-integra": "gypidula-integra",
  "gypospirfer-rolatilis": "gypospirifer-volatilis",
  "hastedia-lata": "hustedia-lata",
  "hirnantis-magna": "hirnantia-magna",
  "horriconia-horrida": "horridonia-horrida",
  "howellells-amureasis": "howellella-amureasis",
  "howelloiclea-transversa": "howelloidea-transversa",
  "khjnganospivifer-magnificus": "khinganospirifer-magnificus",
  "kozlowskielline-acuta": "kozlowskiellina-acuta",
  "laptodus-nobilis": "leptodus-nobilis",
  "lenenea-stonensis": "levenea-stonensis",
  "leptosrophia-vicina": "leptostrophia-vicina",
  "linopraductus-neimongolonsis": "linoproductus-neimongolensis",
  "liosolella-striaya": "liosotella-striaya",
  "liptostrophia-magnifica": "leptostrophia-magnifica",
  "loptagonia-zlichovensis": "leptagonia-zlichovensis",
  "lymospirife-kwangsiensis": "elymospirifer-kwangsiensis",
  "marginfera-gobiensis": "marginifera-gobiensis",
  "marginifara-asitica": "marginifera-asitica",
  "martinella-nasuta": "martiniella-nasuta",
  "martinifera-laokanchaiensis": "marginifera-laokanchaiensis",
  "martinis-manchuriensis": "martinia-manchuriensis",
  "martinopsis-inflate": "martiniopsis-inflate",
  "megastropia-hemifasciger": "megastrophia-hemifasciger",
  "morrginifera-inboluta": "marginifera-involuta",
  "nadirostralina-subtrinodosi": "nudirostralina-subtrinodosi",
  "neospirfer-striatiformis": "neospirifer-striatiformis",
  "neospitifen-rhombicus": "neospirifer-rhombicus",
  "nuoleospira-musulosa": "nucleospira-musulosa",
  "oldhmina-decipiens": "oldhamina-decipiens",
  "orthotetina-caojiayingensis": "orthothetina-caojiayingensis",
  "orthotetina-minima": "orthothetina-minima",
  "orthotetina-provecta": "orthothetina-provecta",
  "orthotetina-ruber": "orthothetina-ruber",
  "orthotina-inflata": "ortholina-inflata",
  "paechelmanella-ulanensis": "paeckelmanella-ulanensis",
  "paekelmanella-quadriplicata": "paeckelmanella-quadriplicata",
  "parallorhynchus-xizangensis": "paraphorhynchus-xizangensis",
  "paramarginfera-zesiensis": "paramarginifera-zesiensis",
  "paramargisifer-auritus": "paramarginifera-auritus",
  "patamarginifera-peregrina": "paramarginifera-peregrina",
  "plicatefera-minor": "plicatifera-minor",
  "porareticularia-spiriferifromis": "parareticularia-spiriferifromis",
  "proathris-wuiplicata": "protathyris-wuiplicata",
  "proathyris-angulata": "protathyris-angulata",
  "proathyris-anleodmo": "protathyris-anleodmo",
  "protathyrys-infantile": "protathyris-infantile",
  "pseudosyingothyris-kolymaensis": "pseudosyringothyris-kolymaensis",
  "pugnar-pavonine": "pugnax-pavonine",
  "punctosprifer-altiplecusformis": "punctospirifer-altiplecusformis",
  "purdonelle-deformata": "purdonella-deformata",
  "quadrithyrus-plicata": "quadrithyris-plicata",
  "rhaetinopsos-ovata": "rhaetinopsis-ovata",
  "rhombospirifen-zhesoensis": "rhombospirifer-zhesoensis",
  "rhytstrophia-muharica": "rhysostrophia-muharica",
  "rugosothysia-dangduoensis": "rugosothyris-dangduoensis",
  "semibrachythyina-ziyunensis": "semibrachythyrina-ziyunensis",
  "sguamularia-asiatica": "squamularia-asiatica",
  "sguamularia-grandis": "squamularia-grandis",
  "sguamularia-nodosa": "squamularia-nodosa",
  "sgumularia-waageni": "squamularia-waageni",
  "shreptorhynchus-cataclinus": "streptorhynchus-cataclinus",
  "sohizophoria-kobayashii": "schizophoria-kobayashii",
  "spinelle-subquadrata": "spinella-subquadrata",
  "spirifenella-neimonggolensis": "spiriferella-neimonggolensis",
  "spiriferlla-keilhavii": "spiriferella-keilhavii",
  "spiriferlla-unica": "spiriferella-unica",
  "spirigenina-convexiplata": "spirigerina-convexiplata",
  "spirigenina-subquadrata": "spirigerina-subquadrata",
  "streotirhynchus-anomalus": "streptorhynchus-anomalus",
  "stretoyhynchus-hippocripicus": "streptorhynchus-hippocripicus",
  "stretoyhynchus-subcataclinus": "streptorhynchus-subcataclinus",
  "stretoyhynchus-undulatus": "streptorhynchus-undulatus",
  "striatefera-gigantea": "striatifera-gigantea",
  "strispirifer-ulanqabedsis": "striispirifer-ulanqabedsis",
  "tanius-exsul": "janius-exsul",
  "teretratula-semiglobosa": "terebratula-semiglobosa",
  "tomiopsos-sonensis": "tomiopsis-sonensis",
  "triplasia-cuspidata": "triplesia-cuspidata",
  "uncinalus-subcordiformis": "uncinulus-subcordiformis",
  "vhidbornella-densa": "whidbornella-densa",
  "waagenococha-elegantula": "waagenoconcha-elegantula",
  "yakovlecia-ambigua": "yakovlevia-ambigua",
  "zdmir-sinensis": "zdimir-sinensis",
};

const AMMONITE_SLUG_REDIRECTS: Record<string, string> = {
  "protrachyceras-longobarditum": "protrachyceras-longobardicum",
  "hellenites-comperessus": "hellenites-compressus",
  "huananoceras-pseudoperonatum": "huananoceras-pseudoperornatum",
  "meekoceras-subquaratum": "meekoceras-subquadratum",
  "mojsisovicsia-ventanillensisi": "mojsisovicsia-ventanillensis",
  "timorotropites-subglobusus": "timorotropites-subglobosus",
  "echioceras-raricostaturn": "echioceras-raricostatum",
  "arcestes-aubdistinctus": "arcestes-subdistinctus",
  "lytoceras-cornucopae": "lytoceras-cornucopia",
  "trachyceras-aonoids": "trachyceras-aonoides",
  "mesohedenstroemia-kwangiciana": "mesohedenstroemia-kwangsiana",
  "popanoceras-kueichowens": "popanoceras-kueichowense",
  "stephanoceras-humphriesinum": "stephanoceras-humphriesianus",
  "arcestes-conjungens": "arcestes-conjugens",
  "oxynoticeras-oxyrotum": "oxynoticeras-oxynotum",
  "neoaganides-multiseptatas": "neoaganides-multiseptatus",
  "pseudotirolites-asatius": "pseudotirolites-asiaticus",
  "delepinoceras-eothalassoide": "delepinoceras-eothalassoides",
  "hypergoniatites-exiguns": "hypergoniatites-exiguus",
  "otoceras-latilobtatum": "otoceras-latilobatum",
  "tibetites-raylli": "tibetites-ryalli",
  "tornoceras-iowalense": "tornoceras-iowaense",
  "banneroceras-plummer": "branneroceras-plummer",
  "valangites-cretaceous": "valanginites-cretaceous",
  "cymmatoceras-texamum": "cymatoceras-texanum",
  "liuzhouoceras-paradoxum": "liuzhouceras-paradoxum",
  "arietetes-obtusus": "arietites-obtusus",
  "distichite-atf": "distichites-atf",
  "eumorohoceras-chungweiense": "eumorphoceras-chungweiense",
  "flemingite-asselli": "flemingites-asselli",
  "froptychites-hiemalis": "proptychites-hiemalis",
  "hoplascaphite-nicolletti": "hoploscaphites-nicolletti",
  "hoploscaphite-nebrascensis": "hoploscaphites-nebrascensis",
  "leiaphyllites-pitamaha": "leiophyllites-pitamaha",
  "leiaphyllites-pradyumna": "leiophyllites-pradyumna",
  "leylliceras-pseudolyelli": "lyelliceras-pseudolyelli",
  "linwunceras-hunanense": "linwuceras-hunanense",
  "linwunceras-orientale": "linwuceras-orientale",
  "linwunceras-sinense": "linwuceras-sinense",
  "mesohenstroemia-kwangiciana": "mesohedenstroemia-kwangsiana",
  "mojsisoviczia-ventanillensisi": "mojsisovicsia-ventanillensis",
  "pavlovin-praceox": "pavlovia-praceox",
  "pernodocwras-kwangsiense": "pernodoceras-kwangsiense",
  "procptychitoides-trigonalis": "proptychitoides-trigonalis",
  "prostacheoceros-guangdongense": "prostacheoceras-guangdongense",
  "retiogastricoceras-meitianense": "retiogastrioceras-meitianense",
  "stephanocera-humphriesinum": "stephanoceras-humphriesianus",
  "stringogoniatites-inflatus": "strigogoniatites-inflatus",
  "syngastrioreras-librovitchi": "syngastrioceras-librovitchi",
};

const TRILOBITE_SLUG_REDIRECTS: Record<string, string> = {
  "duyunaspis-duyunensi": "duyunaspis-duyunensis",
  "erixanium-tectangularis": "erixanium-rectangularis",
  "olenellus-clarlci": "olenellus-clarki",
  "paranomocarella-pujianbaensis": "paranomocarella-pujiabaensis",
  "pararwuania-globosa": "parawuania-globosa",
  "altiocuullus-hamsi": "altiocculus-hamsi",
  "calymenalea-synhomalonotus": "calymenella-synhomalonotus",
  "coltraeria-oufatenensis": "coltraneia-oufatenensis",
  "gravlealymene-xiejiawanensis": "gravicalymene-xiejiawanensis",
  "homotelas-bromidensis": "homotelus-bromidensis",
  "illaeus-excellens": "illaenus-excellens",
  "lochovella-deckeri": "lochkovella-deckeri",
  "oelnaspella-hunanensis": "olenaspella-hunanensis",
  "psoudoasaphinus-gostilicyensis": "pseudoasaphinus-gostilicyensis",
  "sunaspic-laevis": "sunaspis-laevis",
  "zilchovaspis-rugosa": "zlichovaspis-rugosa",
  "bulingia-hectori": "burlingia-hectori",
};

const TRACKING_PARAMS = ["fbclid", "gclid", "msclkid", "mc_cid", "mc_eid"];

export function middleware(request: NextRequest) {
  const referer = request.headers.get("referer") ?? "";
  if (referer.includes("aocr.org")) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  const url = request.nextUrl;

  const brachiopodMatch = url.pathname.match(/^\/brachiopods\/([^/]+)$/);
  if (brachiopodMatch && BRACHIOPOD_SLUG_REDIRECTS[brachiopodMatch[1]]) {
    const dest = url.clone();
    dest.pathname = `/brachiopods/${BRACHIOPOD_SLUG_REDIRECTS[brachiopodMatch[1]]}`;
    return NextResponse.redirect(dest, 308);
  }

  const ammoniteMatch = url.pathname.match(/^\/ammonites\/([^/]+)$/);
  if (ammoniteMatch && AMMONITE_SLUG_REDIRECTS[ammoniteMatch[1]]) {
    const dest = url.clone();
    dest.pathname = `/ammonites/${AMMONITE_SLUG_REDIRECTS[ammoniteMatch[1]]}`;
    return NextResponse.redirect(dest, 308);
  }

  const trilobiteMatch = url.pathname.match(/^\/species\/([^/]+)$/);
  if (trilobiteMatch && TRILOBITE_SLUG_REDIRECTS[trilobiteMatch[1]]) {
    const dest = url.clone();
    dest.pathname = `/species/${TRILOBITE_SLUG_REDIRECTS[trilobiteMatch[1]]}`;
    return NextResponse.redirect(dest, 308);
  }

  if (
    url.pathname === "/" &&
    (url.searchParams.has("order") ||
      url.searchParams.has("age") ||
      url.searchParams.has("q"))
  ) {
    const dest = url.clone();
    dest.pathname = "/archive/trilobites";
    return NextResponse.redirect(dest, 308);
  }

  const tracking = [...url.searchParams.keys()].filter(
    (k) => k.startsWith("utm_") || TRACKING_PARAMS.includes(k)
  );
  if (tracking.length > 0) {
    const dest = url.clone();
    for (const k of tracking) dest.searchParams.delete(k);
    return NextResponse.redirect(dest, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
