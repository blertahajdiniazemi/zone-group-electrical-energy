/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE GROUP ELECTRICAL & ENERGY — SKEDARI I PËRMBAJTJES
   ---------------------------------------------------------------------
   Ky është skedari i vetëm që duhet ta redaktoni.
   Këtu ndryshohen: numri i telefonit, teksti i faqes dhe shërbimet.

   This is the only file you need to edit. Everything the visitor reads
   lives here. Code, keys and comments stay in English; all copy is
   Albanian.
   ===================================================================== */

/* --- Kontakti ------------------------------------------------------ */
const DISPLAY_PHONE = "+383 49 588 211";   // shown on screen
const CALL_PHONE    = "+38349588211";      // used by tel: links
const EMAIL         = "info@zonegroup-ks.com";
const CITY          = "Kosovë";
const LAST_UPDATED  = "Gusht 2026";

/* --- Tekstet e ndërfaqes ------------------------------------------- */
const TEXT = {
  brandTop:      "ZONE",
  brandBottom:   "ELECTRICAL & ENERGY",

  callLabel:     "Telefono direkt",
  quoteCta:      "Kërko ofertë",
  servicesCta:   "Shiko shërbimet",
  detailsCta:    "Shiko detajet",
  closeLabel:    "Mbyll",
  openDetails:   "Hap detajet për",

  detailIncludes: "Çfarë përfshin",
  detailObjects:  "Për cilat objekte",
  detailCall:     "Telefono",
  detailQuote:    "Kërko ofertë për këtë shërbim",
  detailNote:     "Pyetni për këtë shërbim me emër —",

  formSelected:   "shërbime të zgjedhura",
  formSelectedOne:"shërbim i zgjedhur"
};

/* --- Shërbimet ------------------------------------------------------
   Çdo shërbim bëhet një kartelë në faqe dhe një panel me detaje.
   accent: "primary" (ari) ose "secondary" (portokalli).
   -------------------------------------------------------------------- */
const services = [
  {
    id: "instalime",
    icon: "wiring",
    name: "Instalime elektrike",
    headline: "Infrastrukturë elektrike e projektuar për siguri dhe performancë.",
    summary: "Instalime të reja dhe rikonstruksione për objekte banimi, komerciale dhe industriale — me tokëzim, mbrojtje dhe dokumentim të plotë.",
    details: "Instalimi elektrik është baza mbi të cilën ndërtohet çdo gjë tjetër: ndriçimi, pajisjet, solari, backup-i dhe karikimi i automjeteve. Ne e projektojmë atë që në fillim me kapacitet rezervë, në mënyrë që objekti të mund të zgjerohet më vonë pa u prishur e gjithë puna. Çdo qark llogaritet, çdo linjë etiketohet dhe çdo instalim dorëzohet me skemë.",
    accent: "primary",
    image: "images/instalime.svg",
    points: [
      "Instalime të reja dhe rikonstruksion i plotë",
      "Ndriçim, priza dhe linja të dedikuara",
      "Sisteme njëfazore dhe trefazore",
      "Tokëzim dhe lidhje ekuipotenciale",
      "Mbrojtje nga mbingarkesa dhe mbitensioni",
      "Organizim dhe etiketim i kabllove",
      "Skema dhe dokumentim i instalimit"
    ],
    objects: ["Shtëpi dhe vila", "Banesa", "Ndërtesa kolektive", "Zyra", "Objekte komerciale", "Objekte industriale"]
  },
  {
    id: "tabela",
    icon: "panel",
    name: "Tabela elektrike",
    headline: "Kontroll dhe shpërndarje e energjisë, të organizuara si duhet.",
    summary: "Projektim, montim dhe modernizim të tabelave — me mbrojtje, etiketim të qartë dhe mundësi matjeje e monitorimi.",
    details: "Tabela elektrike është pika ku energjia ndahet dhe kontrollohet. Një tabelë e organizuar mirë e bën objektin më të sigurt dhe ndërhyrjet e mëvonshme shumë më të shpejta: gjendet menjëherë qarku, ndërrohet komponenti, dokumentohet ndryshimi. Ne ndërtojmë tabela kryesore dhe nën-tabela sipas ngarkesës reale, me hapësirë për shtesa të ardhshme.",
    accent: "primary",
    image: "images/tabela.svg",
    points: [
      "Projektim dhe dimensionim i tabelës",
      "Automatë mbrojtës, RCD dhe RCBO",
      "Mbrojtje nga mbitensioni (SPD)",
      "Tabela kryesore dhe nën-tabela",
      "Etiketim i qartë i çdo qarku",
      "Matje dhe monitorim i konsumit",
      "Modernizim i tabelave ekzistuese"
    ],
    objects: ["Ndërtesa kolektive", "Zyra", "Hotele", "Qendra tregtare", "Depo", "Objekte industriale"]
  },
  {
    id: "ups",
    icon: "ups",
    name: "Sisteme UPS",
    headline: "Energjia vazhdon edhe kur rrjeti ndalon.",
    summary: "Furnizim i pandërprerë për serverë, rrjete, kamera dhe pajisje kritike, me kalim automatik dhe monitorim të gjendjes.",
    details: "Ndërprerja e rrymës nuk është vetëm bezdi — për një server, një sistem sigurie ose një pajisje mjekësore ajo do të thotë humbje të dhënash, ndalim të punës ose dëmtim të pajisjes. UPS-i mban furnizimin gjatë kalimit dhe i jep sistemit kohë të mjaftueshme për të vazhduar ose për t'u fikur në mënyrë të kontrolluar. Ne e dimensionojmë sipas ngarkesës reale dhe kohës që ju nevojitet.",
    accent: "secondary",
    image: "images/ups.svg",
    points: [
      "UPS për serverë, rrjete dhe telekomunikim",
      "Mbrojtje për kamera dhe sisteme sigurie",
      "Kalim automatik në furnizim rezervë",
      "Dimensionim sipas ngarkesës dhe autonomisë",
      "Instalim i dedikuar dhe qarqe të veçanta",
      "Monitorim i gjendjes dhe alarme",
      "Zëvendësim dhe testim i baterive"
    ],
    objects: ["Zyra", "Server room", "Objekte komerciale", "Institucione", "Objekte industriale"]
  },
  {
    id: "bateri",
    icon: "battery",
    name: "Bateri dhe ruajtje energjie",
    headline: "Ruani energjinë kur e keni. Përdoreni kur ju duhet.",
    summary: "Sisteme baterish për backup të objektit dhe për integrim me panele solare, të dimensionuara sipas konsumit të matur.",
    details: "Bateritë e bëjnë energjinë të disponueshme atëherë kur ju nevojitet, jo vetëm atëherë kur prodhohet ose furnizohet. Të kombinuara me solar, ato ruajnë tepricën e ditës për mbrëmjen; të kombinuara me rrjetin, ato mbajnë sistemet kritike gjatë ndërprerjeve. Kapaciteti përcaktohet pas matjes së konsumit real të objektit, jo me supozime.",
    accent: "secondary",
    image: "images/bateri.svg",
    points: [
      "Backup për tërë objektin ose për qarqe të zgjedhura",
      "Integrim me sistemin solar",
      "Furnizim për sisteme kritike",
      "Menaxhim i ngarkesave prioritare",
      "Monitorim i gjendjes dhe i ciklit të baterisë",
      "Dimensionim sipas konsumit të matur"
    ],
    objects: ["Shtëpi dhe vila", "Ndërtesa kolektive", "Zyra", "Objekte komerciale", "Objekte industriale"]
  },
  {
    id: "solar",
    icon: "solar",
    name: "Panele solare",
    headline: "Prodhoni energji. Ulni varësinë nga rrjeti.",
    summary: "Sisteme PV nga analiza e objektit te projektimi, instalimi, testimi dhe monitorimi i prodhimit.",
    details: "Solari funksionon më së miri kur trajtohet si pjesë e një sistemi energjetik, jo si produkt i veçuar. Ne fillojmë me objektin: orientimin, kulmin, hijezimin dhe konsumin real. Pastaj dimensionojmë sistemin, e lidhim me tabelën, e mbrojmë siç duhet dhe e vëmë nën monitorim, që prodhimi të jetë i matshëm dhe jo i supozuar.",
    accent: "primary",
    image: "images/solar.svg",
    points: [
      "Analizë e objektit, kulmit dhe hijezimit",
      "Projektim i sistemit PV sipas konsumit",
      "Panele, inverter dhe struktura montimi",
      "Kabllim DC/AC dhe mbrojtje e dedikuar",
      "Instalim, testim dhe vënie në punë",
      "Monitorim i prodhimit në kohë reale",
      "Mirëmbajtje dhe kontroll periodik"
    ],
    objects: ["Shtëpi dhe vila", "Objekte komerciale", "Depo", "Objekte industriale", "Institucione"]
  },
  {
    id: "ev",
    icon: "ev",
    name: "EV Chargers",
    headline: "Karikim inteligjent për mobilitetin elektrik.",
    summary: "Infrastrukturë karikimi për shtëpi, banesa kolektive, zyra, parkingje dhe flota — e dimensionuar sipas kapacitetit të objektit.",
    details: "Një charger nuk instalohet thjesht në mur: ai shton një ngarkesë të re dhe të vazhdueshme në instalimin ekzistues. Prandaj fillimi është gjithmonë kapaciteti i objektit. Aty ku kapaciteti është i kufizuar, menaxhimi i ngarkesës e shpërndan fuqinë në mënyrë që karikimi të mos rrezikojë pjesën tjetër të sistemit.",
    accent: "secondary",
    image: "images/ev.svg",
    points: [
      "Chargers AC për shtëpi dhe vila",
      "Zgjidhje për banesa kolektive dhe parkingje",
      "Karikim për zyra, hotele dhe flota kompanish",
      "Menaxhim i ngarkesës (load management)",
      "Qasje e kontrolluar dhe raportim i konsumit",
      "Integrim me solar dhe me sistemin e ndërtesës"
    ],
    objects: ["Shtëpi dhe vila", "Banesa kolektive", "Zyra", "Hotele", "Parkingje", "Flota kompanish"]
  },
  {
    id: "efikasitet",
    icon: "efficiency",
    name: "Efikasitet energjetik",
    headline: "Më shumë kontroll. Më pak humbje energjie.",
    summary: "Matje, monitorim dhe optimizim i konsumit — vendime të bazuara në të dhëna reale të objektit, jo në premtime.",
    details: "Efikasiteti nuk është një produkt i vetëm; është kombinim i matjes, infrastrukturës më të mirë, automatizimit dhe pajisjeve të duhura. Hapi i parë është gjithmonë matja: pa të dhëna nuk dihet ku shkon energjia. Pas matjes, ndërhyrjet renditen sipas efektit real që kanë në objektin tuaj.",
    accent: "primary",
    image: "images/efikasitet.svg",
    points: [
      "Matje dhe monitorim i konsumit sipas zonave",
      "Analizë e ngarkesave dhe e pikut ditor",
      "Ndriçim efikas dhe kontroll i ndriçimit",
      "Automatizim dhe menaxhim i fuqisë",
      "Korrigjim i faktorit të fuqisë",
      "Rekomandime të renditura sipas efektit"
    ],
    objects: ["Zyra", "Hotele", "Qendra tregtare", "Depo", "Objekte industriale", "Institucione"]
  },
  {
    id: "mirembajtje",
    icon: "service",
    name: "Mirëmbajtje dhe servis",
    headline: "Sistemet elektrike kërkojnë më shumë se instalim — kërkojnë mirëmbajtje profesionale.",
    summary: "Inspektim, diagnostikim, mirëmbajtje preventive dhe modernizim për sisteme ekzistuese.",
    details: "Shumica e defekteve elektrike paralajmërohen para se të ndodhin: lidhje që nxehen, komponentë që plaken, ngarkesa që rriten me kohë. Mirëmbajtja preventive i kap këto herët, kur riparimi është i thjeshtë dhe i lirë. Për objektet me sisteme kritike, ne caktojmë një plan periodik kontrolli.",
    accent: "secondary",
    image: "images/mirembajtje.svg",
    points: [
      "Inspektim dhe diagnostikim i defekteve",
      "Mirëmbajtje preventive sipas planit",
      "Matje, testime dhe kontroll i lidhjeve",
      "Zëvendësim i komponentëve të konsumuar",
      "Modernizim i sistemeve të vjetra",
      "Ndërhyrje teknike sipas nevojës"
    ],
    objects: ["Të gjitha objektet që kemi instaluar", "Objekte ekzistuese", "Objekte komerciale", "Objekte industriale"]
  }
];

/* --- Zgjidhjet e paraqitura me imazh -------------------------------- */
const solutions = [
  {
    id: "sol-instalime",
    eyebrow: "Instalime & tabela",
    title: "Punë që duket e rregullt sepse është e rregullt.",
    text: "Kabllim i organizuar, tabela të etiketuara, mbrojtje e dimensionuar dhe dokumentim që mbetet i vlefshëm edhe pas viteve. Cilësia e një instalimi shihet atëherë kur dikush duhet ta hapë tabelën për herë të dytë.",
    image: "images/tabela.svg",
    link: "tabela",
    stats: [
      { label: "Faza", value: "Projektim → Testim" },
      { label: "Dokumentimi", value: "Skema dhe etiketim" }
    ]
  },
  {
    id: "sol-solar",
    eyebrow: "Solar & ruajtje energjie",
    title: "Prodhim, ruajtje dhe konsum — një sistem i vetëm.",
    text: "Panele PV, inverter, bateri dhe monitorim që punojnë së bashku me instalimin ekzistues. Prodhimi matet, ruajtja planifikohet sipas konsumit dhe sistemi mbetet i zgjerueshëm.",
    image: "images/solar.svg",
    link: "solar",
    stats: [
      { label: "Komponentët", value: "PV · Inverter · Bateri" },
      { label: "Monitorimi", value: "Prodhim dhe konsum" }
    ]
  },
  {
    id: "sol-ups",
    eyebrow: "UPS & backup",
    title: "Vazhdimësi për atë që nuk guxon të ndalet.",
    text: "Serverë, rrjete, kamera, sisteme sigurie dhe pajisje kritike mbeten në punë gjatë ndërprerjeve. Kalimi bëhet automatikisht dhe gjendja e sistemit mbetet e dukshme në çdo moment.",
    image: "images/ups.svg",
    link: "ups",
    stats: [
      { label: "Kalimi", value: "Automatik" },
      { label: "Mbulimi", value: "Qarqe kritike" }
    ]
  },
  {
    id: "sol-ev",
    eyebrow: "EV charging",
    title: "Karikim që përshtatet me kapacitetin e objektit.",
    text: "Nga një charger në garazh te disa pika në një parking kolektiv. Menaxhimi i ngarkesës e shpërndan fuqinë mes pikave, kështu që karikimi nuk e mbingarkon instalimin.",
    image: "images/ev.svg",
    link: "ev",
    stats: [
      { label: "Tipi", value: "AC charging" },
      { label: "Kontrolli", value: "Load management" }
    ]
  }
];

/* --- Pse Zone Electrical & Energy ----------------------------------- */
const reasons = [
  { title: "Projektim profesional",      text: "Çdo sistem llogaritet dhe dokumentohet para se të fillojë puna." },
  { title: "Instalime të sigurta",       text: "Tokëzim, mbrojtje dhe testim janë pjesë e punës, jo shtesë." },
  { title: "Pajisje cilësore",           text: "Komponentë të markave të njohura, me alternativa sipas buxhetit." },
  { title: "Infrastrukturë e organizuar",text: "Kabllim dhe tabela që mund të lexohen dhe të mirëmbahen lehtë." },
  { title: "Zgjidhje të integruara",     text: "Instalimi, solari, bateritë dhe EV punojnë si një sistem i vetëm." },
  { title: "Energji backup",             text: "UPS dhe bateri për sistemet që nuk guxojnë të ndalen." },
  { title: "Gatishmëri për solar dhe EV",text: "Objekti përgatitet për shtesa edhe kur ato bëhen më vonë." },
  { title: "Efikasitet i matshëm",       text: "Matje dhe monitorim para se të premtohet ndonjë përmirësim." },
  { title: "Mbështetje teknike",         text: "Mirëmbajtje dhe ndërhyrje edhe pas dorëzimit të projektit." }
];

/* --- Si funksionon (procesi) ---------------------------------------- */
const steps = [
  { title: "Na kontaktoni",                 text: "Na tregoni objektin, nevojën dhe afatin që keni në mendje." },
  { title: "Analizojmë objektin",           text: "Vizitë në terren ose shqyrtim i planeve, varësisht nga faza e projektit." },
  { title: "Vlerësojmë kapacitetin",        text: "Matim ngarkesën, kapacitetin e lidhjes dhe gjendjen e instalimit ekzistues." },
  { title: "Projektojmë zgjidhjen",         text: "Skema, dimensionim dhe një plan i qartë i punimeve." },
  { title: "Përcaktojmë pajisjet",          text: "Zgjedhje e pajisjeve dhe materialeve, me alternativa sipas buxhetit." },
  { title: "Realizojmë instalimin",         text: "Punime të organizuara, me afate dhe standarde të përcaktuara." },
  { title: "Testojmë dhe konfigurojmë",     text: "Matje, testime dhe vënie në punë e sistemit para dorëzimit." },
  { title: "Ofrojmë mirëmbajtje",           text: "Mbështetje teknike dhe mirëmbajtje periodike pas dorëzimit." }
];

/* --- Objektet që mbulojmë ------------------------------------------- */
const objectTypes = [
  "Shtëpi", "Vila", "Banesa", "Ndërtesa kolektive", "Zyra", "Hotele",
  "Restorante", "Qendra tregtare", "Objekte komerciale", "Depo",
  "Objekte industriale", "Institucione", "Objekte publike",
  "Projekte të reja ndërtimi", "Objekte ekzistuese për modernizim"
];

/* --- Monitorimi i energjisë (vlera demonstruese) ---------------------
   Këto janë vlera shembull për paraqitje. Zëvendësoni me të dhëna
   reale nëse lidhet një sistem monitorimi.
   -------------------------------------------------------------------- */
const monitorNote = "Vlera demonstruese — paraqitje e të dhënave që monitorohen në një sistem real.";

const monitorMetrics = [
  { label: "Konsumi sot",        value: 148,  unit: "kWh", fill: 0.62, tone: "primary" },
  { label: "Prodhimi solar",     value: 96,   unit: "kWh", fill: 0.48, tone: "secondary" },
  { label: "Gjendja e baterisë", value: 78,   unit: "%",   fill: 0.78, tone: "primary" },
  { label: "Ngarkesa aktuale",   value: 11.4, unit: "kW",  fill: 0.41, tone: "secondary" }
];

const monitorRows = [
  { label: "Piku ditor",        value: "17.2 kW",   state: "normal" },
  { label: "Karikimi i EV",     value: "7.4 kW",    state: "active" },
  { label: "Furnizimi nga rrjeti", value: "Stabil", state: "normal" },
  { label: "Sistemi UPS",       value: "Gatishmëri", state: "ready" }
];

/* --- Formulari ------------------------------------------------------ */
const formServices = [
  "Instalime elektrike", "Tabela elektrike", "Sisteme UPS",
  "Bateri dhe ruajtje", "Panele solare", "EV Charger",
  "Efikasitet energjetik", "Mirëmbajtje", "Konsultim teknik"
];

const formObjects = [
  "Shtëpi ose vilë", "Banesë", "Ndërtesë kolektive", "Zyre",
  "Hotel ose restorant", "Objekt komercial", "Depo",
  "Objekt industrial", "Institucion", "Tjetër"
];

const formText = {
  labelName:     "Emri dhe mbiemri",
  labelPhone:    "Numri i telefonit",
  labelEmail:    "Email (opsionale)",
  labelObject:   "Lloji i objektit",
  labelCityF:    "Vendndodhja",
  labelServices: "Çfarë ju nevojitet",
  labelMessage:  "Përshkrimi i nevojës",

  phName:    "Emri dhe mbiemri",
  phPhone:   "+383 4X XXX XXX",
  phEmail:   "emri@kompania.com",
  phCity:    "p.sh. Prishtinë",
  phMessage: "Përshkruani shkurt objektin, gjendjen aktuale dhe çfarë dëshironi të arrini.",
  phObject:  "Zgjidhni llojin e objektit",

  errName:     "Shkruani emrin dhe mbiemrin.",
  errPhone:    "Shkruani një numër ku mund t'ju kontaktojmë.",
  errPhoneShort:"Numri i telefonit duket i paplotë.",
  errEmail:    "Kontrolloni email-in — duket i pasaktë.",
  errObject:   "Zgjidhni llojin e objektit.",
  errServices: "Zgjidhni së paku një shërbim.",

  submit:      "Dërgo kërkesën",
  submitAgain: "Dërgo një kërkesë tjetër",
  copy:        "Kopjo kërkesën",
  copied:      "U kopjua",

  successTitle: "Kërkesa u përgatit.",
  successText:  "Kërkesa u hap e plotësuar në aplikacionin tuaj të email-it. Nëse nuk u hap, kopjoni tekstin ose telefononi drejtpërdrejt.",
  privacy:      "Të dhënat përdoren vetëm për t'ju kthyer përgjigje për këtë kërkesë."
};

/* --- Publikimi për script.js ---------------------------------------- */
window.ZONE_CONFIG = {
  DISPLAY_PHONE: DISPLAY_PHONE,
  CALL_PHONE: CALL_PHONE,
  EMAIL: EMAIL,
  CITY: CITY,
  LAST_UPDATED: LAST_UPDATED,
  TEXT: TEXT,
  services: services,
  solutions: solutions,
  reasons: reasons,
  steps: steps,
  objectTypes: objectTypes,
  monitorNote: monitorNote,
  monitorMetrics: monitorMetrics,
  monitorRows: monitorRows,
  formServices: formServices,
  formObjects: formObjects,
  formText: formText
};
