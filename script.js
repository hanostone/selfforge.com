/* ====================================
   RIG FORGE — SCRIPT.JS v2.0
   Comparateur universel + FPS par jeu
   ==================================== */

// ═══════════════════════════════════════════════════════
// BASE DE DONNÉES COMPLÈTE — COMPOSANTS MULTI-MARQUES
// ═══════════════════════════════════════════════════════

const COMPONENTS = {

  // ── GPU ──────────────────────────────────────────────
  gpu: [
    // NVIDIA GeForce série 30
    { id:"g01", brand:"NVIDIA", name:"GeForce RTX 3060",     price:220, tier:1, vram:12, res:["1080p","1440p"],      rasterPerf:45, rtPerf:38, aiPerf:52, powerDraw:170,
      fps:{ fortnite:{p1080:144,p1440:110,p4k:60},  gta5:{p1080:160,p1440:120,p4k:70},  cyberpunk:{p1080:60,p1440:42,p4k:22} } },
    { id:"g02", brand:"NVIDIA", name:"GeForce RTX 3060 Ti",  price:290, tier:1, vram:8,  res:["1080p","1440p"],      rasterPerf:54, rtPerf:46, aiPerf:58, powerDraw:200,
      fps:{ fortnite:{p1080:180,p1440:130,p4k:72},  gta5:{p1080:185,p1440:138,p4k:80},  cyberpunk:{p1080:70,p1440:50,p4k:28} } },
    { id:"g03", brand:"NVIDIA", name:"GeForce RTX 3070",     price:360, tier:2, vram:8,  res:["1080p","1440p"],      rasterPerf:63, rtPerf:55, aiPerf:62, powerDraw:220,
      fps:{ fortnite:{p1080:200,p1440:155,p4k:85},  gta5:{p1080:200,p1440:155,p4k:90},  cyberpunk:{p1080:82,p1440:60,p4k:35} } },
    { id:"g04", brand:"NVIDIA", name:"GeForce RTX 3080",     price:500, tier:2, vram:10, res:["1080p","1440p","4K"], rasterPerf:75, rtPerf:68, aiPerf:70, powerDraw:320,
      fps:{ fortnite:{p1080:240,p1440:190,p4k:110}, gta5:{p1080:240,p1440:185,p4k:110}, cyberpunk:{p1080:100,p1440:75,p4k:45} } },
    // NVIDIA GeForce série 40
    { id:"g05", brand:"NVIDIA", name:"GeForce RTX 4060",     price:295, tier:1, vram:8,  res:["1080p","1440p"],      rasterPerf:58, rtPerf:55, aiPerf:78, powerDraw:115,
      fps:{ fortnite:{p1080:200,p1440:148,p4k:80},  gta5:{p1080:195,p1440:145,p4k:82},  cyberpunk:{p1080:78,p1440:55,p4k:30} } },
    { id:"g06", brand:"NVIDIA", name:"GeForce RTX 4060 Ti",  price:380, tier:2, vram:16, res:["1080p","1440p"],      rasterPerf:66, rtPerf:63, aiPerf:85, powerDraw:160,
      fps:{ fortnite:{p1080:220,p1440:170,p4k:95},  gta5:{p1080:215,p1440:162,p4k:94},  cyberpunk:{p1080:88,p1440:64,p4k:38} } },
    { id:"g07", brand:"NVIDIA", name:"GeForce RTX 4070",     price:420, tier:2, vram:12, res:["1080p","1440p","4K"], rasterPerf:74, rtPerf:72, aiPerf:88, powerDraw:200,
      fps:{ fortnite:{p1080:240,p1440:195,p4k:112}, gta5:{p1080:235,p1440:185,p4k:110}, cyberpunk:{p1080:104,p1440:78,p4k:48} } },
    { id:"g08", brand:"NVIDIA", name:"GeForce RTX 4070 Super",price:500, tier:2, vram:12, res:["1080p","1440p","4K"],rasterPerf:80, rtPerf:78, aiPerf:90, powerDraw:220,
      fps:{ fortnite:{p1080:260,p1440:210,p4k:122}, gta5:{p1080:255,p1440:200,p4k:118}, cyberpunk:{p1080:112,p1440:85,p4k:54} } },
    { id:"g09", brand:"NVIDIA", name:"GeForce RTX 4080 Super",price:890, tier:3, vram:16, res:["1440p","4K"],        rasterPerf:91, rtPerf:90, aiPerf:96, powerDraw:320,
      fps:{ fortnite:{p1080:300,p1440:260,p4k:162}, gta5:{p1080:295,p1440:252,p4k:155}, cyberpunk:{p1080:138,p1440:110,p4k:72} } },
    { id:"g10", brand:"NVIDIA", name:"GeForce RTX 4090",     price:1650,tier:4, vram:24, res:["4K"],                rasterPerf:100,rtPerf:100,aiPerf:100,powerDraw:450,
      fps:{ fortnite:{p1080:360,p1440:320,p4k:210}, gta5:{p1080:340,p1440:310,p4k:200}, cyberpunk:{p1080:170,p1440:140,p4k:98} } },
    // AMD Radeon RX 6000
    { id:"g11", brand:"AMD",    name:"Radeon RX 6600",       price:175, tier:1, vram:8,  res:["1080p"],              rasterPerf:40, rtPerf:22, aiPerf:20, powerDraw:132,
      fps:{ fortnite:{p1080:148,p1440:100,p4k:52},  gta5:{p1080:155,p1440:112,p4k:58},  cyberpunk:{p1080:58,p1440:40,p4k:20} } },
    { id:"g12", brand:"AMD",    name:"Radeon RX 6700 XT",    price:270, tier:1, vram:12, res:["1080p","1440p"],      rasterPerf:55, rtPerf:30, aiPerf:22, powerDraw:230,
      fps:{ fortnite:{p1080:190,p1440:142,p4k:76},  gta5:{p1080:185,p1440:138,p4k:78},  cyberpunk:{p1080:72,p1440:52,p4k:28} } },
    { id:"g13", brand:"AMD",    name:"Radeon RX 6800 XT",    price:430, tier:2, vram:16, res:["1080p","1440p","4K"], rasterPerf:72, rtPerf:48, aiPerf:28, powerDraw:300,
      fps:{ fortnite:{p1080:240,p1440:185,p4k:105}, gta5:{p1080:235,p1440:180,p4k:108}, cyberpunk:{p1080:96,p1440:72,p4k:42} } },
    // AMD Radeon RX 7000
    { id:"g14", brand:"AMD",    name:"Radeon RX 7600",       price:240, tier:1, vram:8,  res:["1080p","1440p"],      rasterPerf:52, rtPerf:35, aiPerf:30, powerDraw:165,
      fps:{ fortnite:{p1080:180,p1440:132,p4k:68},  gta5:{p1080:175,p1440:130,p4k:70},  cyberpunk:{p1080:68,p1440:48,p4k:26} } },
    { id:"g15", brand:"AMD",    name:"Radeon RX 7700 XT",    price:340, tier:2, vram:12, res:["1080p","1440p"],      rasterPerf:63, rtPerf:42, aiPerf:36, powerDraw:245,
      fps:{ fortnite:{p1080:210,p1440:162,p4k:92},  gta5:{p1080:205,p1440:158,p4k:90},  cyberpunk:{p1080:84,p1440:62,p4k:36} } },
    { id:"g16", brand:"AMD",    name:"Radeon RX 7800 XT",    price:440, tier:2, vram:16, res:["1080p","1440p","4K"], rasterPerf:74, rtPerf:50, aiPerf:40, powerDraw:263,
      fps:{ fortnite:{p1080:245,p1440:195,p4k:115}, gta5:{p1080:240,p1440:188,p4k:112}, cyberpunk:{p1080:98,p1440:75,p4k:45} } },
    { id:"g17", brand:"AMD",    name:"Radeon RX 7900 GRE",   price:530, tier:2, vram:16, res:["1440p","4K"],         rasterPerf:80, rtPerf:56, aiPerf:44, powerDraw:260,
      fps:{ fortnite:{p1080:268,p1440:215,p4k:128}, gta5:{p1080:262,p1440:208,p4k:124}, cyberpunk:{p1080:108,p1440:83,p4k:52} } },
    { id:"g18", brand:"AMD",    name:"Radeon RX 7900 XTX",   price:780, tier:3, vram:24, res:["1440p","4K"],         rasterPerf:88, rtPerf:62, aiPerf:50, powerDraw:355,
      fps:{ fortnite:{p1080:295,p1440:248,p4k:158}, gta5:{p1080:288,p1440:240,p4k:150}, cyberpunk:{p1080:125,p1440:100,p4k:65} } },
    // Intel Arc
    { id:"g19", brand:"Intel",  name:"Arc A750",             price:180, tier:1, vram:8,  res:["1080p","1440p"],      rasterPerf:44, rtPerf:32, aiPerf:48, powerDraw:225,
      fps:{ fortnite:{p1080:155,p1440:115,p4k:60},  gta5:{p1080:152,p1440:112,p4k:62},  cyberpunk:{p1080:62,p1440:44,p4k:24} } },
    { id:"g20", brand:"Intel",  name:"Arc A770 16 Go",       price:220, tier:1, vram:16, res:["1080p","1440p"],      rasterPerf:50, rtPerf:38, aiPerf:55, powerDraw:225,
      fps:{ fortnite:{p1080:172,p1440:128,p4k:68},  gta5:{p1080:168,p1440:125,p4k:70},  cyberpunk:{p1080:68,p1440:48,p4k:26} } },
    // Entrée de gamme
    { id:"g21", brand:"NVIDIA", name:"GeForce RTX 3050",     price:170, tier:0, vram:8,  res:["1080p"],              rasterPerf:32, rtPerf:28, aiPerf:40, powerDraw:130,
      fps:{ fortnite:{p1080:120,p1440:85,p4k:44},   gta5:{p1080:125,p1440:88,p4k:48},   cyberpunk:{p1080:44,p1440:30,p4k:15} } },
    { id:"g22", brand:"AMD",    name:"Radeon RX 6500 XT",    price:110, tier:0, vram:4,  res:["1080p"],              rasterPerf:24, rtPerf:14, aiPerf:14, powerDraw:107,
      fps:{ fortnite:{p1080:95,p1440:65,p4k:32},    gta5:{p1080:98,p1440:68,p4k:35},    cyberpunk:{p1080:34,p1440:22,p4k:10} } },
  ],

  // ── CPU ──────────────────────────────────────────────
  cpu: [
    // Intel Core 12e gen
    { id:"c01", brand:"Intel", name:"Core i3-12100F",    price:100, tier:0, perf:40, cores:4,  threads:8,  tdp:58,  socket:"LGA1700", usage:["office","gaming"] },
    { id:"c02", brand:"Intel", name:"Core i5-12400F",    price:145, tier:1, perf:55, cores:6,  threads:12, tdp:65,  socket:"LGA1700", usage:["gaming","office","streaming"] },
    { id:"c03", brand:"Intel", name:"Core i5-12600K",    price:175, tier:1, perf:62, cores:10, threads:16, tdp:125, socket:"LGA1700", usage:["gaming","streaming","video"] },
    { id:"c04", brand:"Intel", name:"Core i7-12700K",    price:260, tier:2, perf:75, cores:12, threads:20, tdp:125, socket:"LGA1700", usage:["gaming","streaming","video"] },
    // Intel Core 13e gen
    { id:"c05", brand:"Intel", name:"Core i5-13600K",    price:230, tier:2, perf:72, cores:14, threads:20, tdp:125, socket:"LGA1700", usage:["gaming","streaming","video"] },
    { id:"c06", brand:"Intel", name:"Core i7-13700K",    price:340, tier:2, perf:83, cores:16, threads:24, tdp:125, socket:"LGA1700", usage:["gaming","streaming","video"] },
    { id:"c07", brand:"Intel", name:"Core i9-13900K",    price:490, tier:3, perf:92, cores:24, threads:32, tdp:253, socket:"LGA1700", usage:["gaming","video","streaming"] },
    // Intel Core 14e gen
    { id:"c08", brand:"Intel", name:"Core i5-14600K",    price:250, tier:2, perf:74, cores:14, threads:20, tdp:125, socket:"LGA1700", usage:["gaming","streaming","video"] },
    { id:"c09", brand:"Intel", name:"Core i7-14700K",    price:360, tier:3, perf:86, cores:20, threads:28, tdp:125, socket:"LGA1700", usage:["gaming","streaming","video"] },
    { id:"c10", brand:"Intel", name:"Core i9-14900KS",   price:590, tier:3, perf:97, cores:24, threads:32, tdp:253, socket:"LGA1700", usage:["gaming","video","streaming"] },
    // AMD Ryzen 5000
    { id:"c11", brand:"AMD",   name:"Ryzen 5 5600",      price:120, tier:1, perf:52, cores:6,  threads:12, tdp:65,  socket:"AM4",    usage:["gaming","office","streaming"] },
    { id:"c12", brand:"AMD",   name:"Ryzen 5 5600X",     price:148, tier:1, perf:57, cores:6,  threads:12, tdp:65,  socket:"AM4",    usage:["gaming","office","streaming"] },
    { id:"c13", brand:"AMD",   name:"Ryzen 7 5700X",     price:175, tier:1, perf:64, cores:8,  threads:16, tdp:65,  socket:"AM4",    usage:["gaming","streaming","video"] },
    { id:"c14", brand:"AMD",   name:"Ryzen 7 5800X3D",   price:250, tier:2, perf:80, cores:8,  threads:16, tdp:105, socket:"AM4",    usage:["gaming"] },
    { id:"c15", brand:"AMD",   name:"Ryzen 9 5950X",     price:380, tier:3, perf:90, cores:16, threads:32, tdp:105, socket:"AM4",    usage:["video","streaming"] },
    // AMD Ryzen 7000
    { id:"c16", brand:"AMD",   name:"Ryzen 5 7600",      price:200, tier:1, perf:65, cores:6,  threads:12, tdp:65,  socket:"AM5",    usage:["gaming","office","streaming"] },
    { id:"c17", brand:"AMD",   name:"Ryzen 5 7600X",     price:215, tier:2, perf:68, cores:6,  threads:12, tdp:105, socket:"AM5",    usage:["gaming","office","streaming"] },
    { id:"c18", brand:"AMD",   name:"Ryzen 7 7700X",     price:280, tier:2, perf:76, cores:8,  threads:16, tdp:105, socket:"AM5",    usage:["gaming","streaming","video"] },
    { id:"c19", brand:"AMD",   name:"Ryzen 7 7800X3D",   price:400, tier:3, perf:90, cores:8,  threads:16, tdp:120, socket:"AM5",    usage:["gaming"] },
    { id:"c20", brand:"AMD",   name:"Ryzen 9 7900X",     price:380, tier:3, perf:88, cores:12, threads:24, tdp:170, socket:"AM5",    usage:["video","streaming","gaming"] },
    { id:"c21", brand:"AMD",   name:"Ryzen 9 7950X",     price:560, tier:3, perf:98, cores:16, threads:32, tdp:170, socket:"AM5",    usage:["video","streaming"] },
    { id:"c22", brand:"AMD",   name:"Ryzen 9 7950X3D",   price:680, tier:4, perf:99, cores:16, threads:32, tdp:120, socket:"AM5",    usage:["video","gaming","streaming"] },
  ],

  // ── RAM ──────────────────────────────────────────────
  ram: [
    { id:"r01", brand:"Corsair",  name:"Vengeance DDR4 16 Go 3200",  price:42,  tier:0, gb:16, gen:"DDR4", speed:3200, cl:16, dual:true },
    { id:"r02", brand:"G.Skill",  name:"Ripjaws V DDR4 16 Go 3600",  price:52,  tier:1, gb:16, gen:"DDR4", speed:3600, cl:18, dual:true },
    { id:"r03", brand:"Kingston", name:"Fury Beast DDR4 32 Go 3600",  price:88,  tier:1, gb:32, gen:"DDR4", speed:3600, cl:18, dual:true },
    { id:"r04", brand:"Corsair",  name:"Vengeance DDR5 16 Go 5200",  price:62,  tier:1, gb:16, gen:"DDR5", speed:5200, cl:40, dual:true },
    { id:"r05", brand:"G.Skill",  name:"Trident Z5 DDR5 32 Go 5600", price:115, tier:2, gb:32, gen:"DDR5", speed:5600, cl:36, dual:true },
    { id:"r06", brand:"Kingston", name:"Fury Renegade DDR5 32 Go 6000",price:135,tier:2, gb:32, gen:"DDR5", speed:6000, cl:32, dual:true },
    { id:"r07", brand:"G.Skill",  name:"Trident Z5 DDR5 64 Go 6000", price:215, tier:3, gb:64, gen:"DDR5", speed:6000, cl:32, dual:true },
    { id:"r08", brand:"Corsair",  name:"Dominator Titanium 64 Go DDR5-6400",price:260,tier:3, gb:64, gen:"DDR5", speed:6400, cl:32, dual:true },
    { id:"r09", brand:"TeamGroup",name:"T-Force Vulcan DDR5 32 Go 5200",price:98, tier:2, gb:32, gen:"DDR5", speed:5200, cl:38, dual:true },
  ],

  // ── SSD ──────────────────────────────────────────────
  ssd: [
    { id:"s01", brand:"Kingston",  name:"NV2 500 Go NVMe PCIe 4.0",    price:42,  tier:0, gb:500,  readSpeed:3500,  writeSpeed:2100, form:"M.2" },
    { id:"s02", brand:"WD",        name:"Blue SN580 1 To PCIe 4.0",    price:72,  tier:1, gb:1000, readSpeed:4150,  writeSpeed:4150, form:"M.2" },
    { id:"s03", brand:"Samsung",   name:"980 Pro 1 To PCIe 4.0",       price:90,  tier:1, gb:1000, readSpeed:7000,  writeSpeed:5000, form:"M.2" },
    { id:"s04", brand:"Seagate",   name:"FireCuda 530 1 To PCIe 4.0",  price:105, tier:2, gb:1000, readSpeed:7300,  writeSpeed:6900, form:"M.2" },
    { id:"s05", brand:"WD",        name:"Black SN850X 1 To PCIe 4.0",  price:110, tier:2, gb:1000, readSpeed:7300,  writeSpeed:6600, form:"M.2" },
    { id:"s06", brand:"Samsung",   name:"990 Pro 2 To PCIe 4.0",       price:165, tier:2, gb:2000, readSpeed:7450,  writeSpeed:6900, form:"M.2" },
    { id:"s07", brand:"WD",        name:"Black SN850X 2 To PCIe 4.0",  price:180, tier:2, gb:2000, readSpeed:7300,  writeSpeed:6600, form:"M.2" },
    { id:"s08", brand:"Crucial",   name:"T705 2 To PCIe 5.0",          price:195, tier:3, gb:2000, readSpeed:14500, writeSpeed:12700,form:"M.2" },
    { id:"s09", brand:"Samsung",   name:"990 Evo 4 To PCIe 5.0",       price:290, tier:3, gb:4000, readSpeed:7250,  writeSpeed:6300, form:"M.2" },
    { id:"s10", brand:"Seagate",   name:"FireCuda 530 4 To PCIe 4.0",  price:320, tier:3, gb:4000, readSpeed:7300,  writeSpeed:6900, form:"M.2" },
  ],

  // ── ALIMENTATION ─────────────────────────────────────
  psu: [
    { id:"p01", brand:"Corsair",    name:"CV550 550W 80+ Bronze",       price:55,  tier:0, watt:550,  cert:"80+ Bronze", modular:false },
    { id:"p02", brand:"EVGA",       name:"SuperNOVA 650 G6 650W Gold",  price:80,  tier:1, watt:650,  cert:"80+ Gold",   modular:true  },
    { id:"p03", brand:"Seasonic",   name:"Focus GX-750 750W Gold",      price:95,  tier:1, watt:750,  cert:"80+ Gold",   modular:true  },
    { id:"p04", brand:"Corsair",    name:"RM750x 750W Gold",            price:100, tier:1, watt:750,  cert:"80+ Gold",   modular:true  },
    { id:"p05", brand:"be quiet!",  name:"Pure Power 12M 750W Gold",    price:105, tier:1, watt:750,  cert:"80+ Gold",   modular:true  },
    { id:"p06", brand:"Seasonic",   name:"Focus GX-850 850W Gold",      price:115, tier:2, watt:850,  cert:"80+ Gold",   modular:true  },
    { id:"p07", brand:"Corsair",    name:"RM850x 850W Gold",            price:120, tier:2, watt:850,  cert:"80+ Gold",   modular:true  },
    { id:"p08", brand:"be quiet!",  name:"Dark Power 13 1000W Titanium",price:195, tier:3, watt:1000, cert:"80+ Titanium",modular:true },
    { id:"p09", brand:"Seasonic",   name:"Prime TX-1000 1000W Titanium",price:205, tier:3, watt:1000, cert:"80+ Titanium",modular:true },
    { id:"p10", brand:"ASUS",       name:"ROG Thor 1200P2 1200W Platinum",price:240,tier:4,watt:1200, cert:"80+ Platinum",modular:true },
  ],

  // ── CARTES MÈRES ─────────────────────────────────────
  mobo: [
    // LGA1700 (Intel 12/13/14e gen)
    { id:"m01", brand:"MSI",    name:"PRO B660M-A DDR4",          price:98,  tier:0, socket:"LGA1700", chipset:"B660",  form:"mATX" },
    { id:"m02", brand:"ASUS",   name:"PRIME B760-PLUS DDR5",      price:115, tier:1, socket:"LGA1700", chipset:"B760",  form:"ATX"  },
    { id:"m03", brand:"Gigabyte",name:"Z790 AORUS Elite AX DDR5", price:190, tier:2, socket:"LGA1700", chipset:"Z790",  form:"ATX"  },
    { id:"m04", brand:"MSI",    name:"MEG Z790 ACE",              price:310, tier:3, socket:"LGA1700", chipset:"Z790",  form:"ATX"  },
    { id:"m05", brand:"ASUS",   name:"ROG Maximus Z790 Hero",     price:420, tier:4, socket:"LGA1700", chipset:"Z790",  form:"ATX"  },
    // AM4 (Ryzen 5000)
    { id:"m06", brand:"MSI",    name:"PRO B550M-VC WiFi",         price:88,  tier:0, socket:"AM4",     chipset:"B550",  form:"mATX" },
    { id:"m07", brand:"ASUS",   name:"TUF Gaming B550-Plus WiFi", price:118, tier:1, socket:"AM4",     chipset:"B550",  form:"ATX"  },
    { id:"m08", brand:"Gigabyte",name:"X570 AORUS Elite WiFi",    price:165, tier:2, socket:"AM4",     chipset:"X570",  form:"ATX"  },
    // AM5 (Ryzen 7000)
    { id:"m09", brand:"MSI",    name:"PRO B650-S WiFi",           price:115, tier:1, socket:"AM5",     chipset:"B650",  form:"ATX"  },
    { id:"m10", brand:"ASUS",   name:"TUF Gaming B650-Plus WiFi", price:148, tier:1, socket:"AM5",     chipset:"B650",  form:"ATX"  },
    { id:"m11", brand:"Gigabyte",name:"X670E AORUS Master",       price:240, tier:2, socket:"AM5",     chipset:"X670E", form:"ATX"  },
    { id:"m12", brand:"ASUS",   name:"ROG Crosshair X670E Hero",  price:380, tier:3, socket:"AM5",     chipset:"X670E", form:"ATX"  },
    { id:"m13", brand:"MSI",    name:"MEG X670E ACE",             price:340, tier:3, socket:"AM5",     chipset:"X670E", form:"ATX"  },
  ],
};

// ═══════════════════════════════════════════════════════
// MÉTADONNÉES DES CATÉGORIES
// ═══════════════════════════════════════════════════════

const CATEGORY_META = {
  gpu:  { icon:"🎮", label:"Carte Graphique", scoreKey:"rasterPerf" },
  cpu:  { icon:"⚙️",  label:"Processeur",      scoreKey:"perf" },
  ram:  { icon:"🧠", label:"Mémoire RAM",      scoreKey:null },
  ssd:  { icon:"💾", label:"Stockage SSD",     scoreKey:"readSpeed" },
  psu:  { icon:"⚡",  label:"Alimentation",    scoreKey:"watt" },
  mobo: { icon:"🔌", label:"Carte Mère",       scoreKey:null },
};

const BRAND_COLORS = {
  NVIDIA:"#76b900", AMD:"#ed1c24", Intel:"#0071c5",
  Corsair:"#ffd700", "G.Skill":"#e60026", Kingston:"#e8000d",
  Samsung:"#1428a0", WD:"#3399cc", Seagate:"#00ae42",
  Crucial:"#ee2e24", TeamGroup:"#e4002b", EVGA:"#2e4099",
  Seasonic:"#ff6a00", "be quiet!":"#1a1a2e", ASUS:"#002b5c",
  MSI:"#df0000", Gigabyte:"#e60012", EVGA:"#1e3a8a",
};

const GAMES = [
  { key:"fortnite",   name:"Fortnite",    icon:"🎯", setting:"Ultra" },
  { key:"gta5",       name:"GTA V",       icon:"🚗", setting:"Ultra" },
  { key:"cyberpunk",  name:"Cyberpunk 2077",icon:"🤖",setting:"Ultra RT off" },
];

// ═══════════════════════════════════════════════════════
// ÉTAT GLOBAL
// ═══════════════════════════════════════════════════════

const state = {
  budget: 1000,
  usage: "gaming",
  resolution: "1080p",
  currentConfig: null,
  compareCategory: "gpu",
};

// ═══════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════

document.addEventListener("DOMContentLoaded", () => {
  initSlider();
  initUsageButtons();
  initResButtons();
  initGenerateButton();
  initComparator();
});

// ── SLIDER ───────────────────────────────────────────

function initSlider() {
  const slider  = document.getElementById("budget");
  const display = document.getElementById("budgetValue");
  function update() {
    state.budget = parseInt(slider.value);
    display.textContent = state.budget.toLocaleString("fr-FR");
    const pct = ((state.budget - slider.min) / (slider.max - slider.min)) * 100;
    slider.style.background = `linear-gradient(to right, var(--accent) 0%, var(--accent) ${pct}%, var(--border) ${pct}%)`;
  }
  slider.addEventListener("input", update);
  update();
}

function initUsageButtons() {
  document.querySelectorAll(".usage-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".usage-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.usage = btn.dataset.usage;
    });
  });
}

function initResButtons() {
  document.querySelectorAll(".res-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".res-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.resolution = btn.dataset.res;
    });
  });
}

// ═══════════════════════════════════════════════════════
// LOGIQUE DE GÉNÉRATION
// ═══════════════════════════════════════════════════════

function generateConfig(budget, usage, resolution) {
  const alloc = {
    gaming:    { gpu:0.38, cpu:0.20, ram:0.10, ssd:0.12, psu:0.10, mobo:0.10 },
    streaming: { gpu:0.26, cpu:0.28, ram:0.14, ssd:0.12, psu:0.10, mobo:0.10 },
    video:     { gpu:0.28, cpu:0.28, ram:0.16, ssd:0.14, psu:0.08, mobo:0.06 },
    office:    { gpu:0.16, cpu:0.26, ram:0.14, ssd:0.18, psu:0.12, mobo:0.14 },
  }[usage];

  function pickBest(list, maxBudget, filter) {
    let pool = list.filter(c => c.price <= maxBudget);
    if (filter) { const f = pool.filter(filter); if (f.length) pool = f; }
    if (!pool.length) pool = list.sort((a,b) => a.price - b.price).slice(0,1);
    return pool.reduce((best, c) => c.price > best.price ? c : best, pool[0]);
  }

  // GPU — compatibilité résolution
  const gpuBudget = Math.floor(budget * alloc.gpu);
  const gpu = pickBest(COMPONENTS.gpu, Math.max(gpuBudget, 110), g => g.res.includes(resolution))
           || pickBest(COMPONENTS.gpu, gpuBudget * 1.4, g => g.res.includes(resolution));

  // CPU — compatibilité usage
  const cpuBudget = Math.floor(budget * alloc.cpu);
  const cpu = pickBest(COMPONENTS.cpu, Math.max(cpuBudget, 100), c => c.usage.includes(usage));

  // Compatibilité socket CPU → carte mère → RAM gen
  const moboBudget = Math.floor(budget * alloc.mobo);
  const mobo = pickBest(COMPONENTS.mobo, moboBudget * 1.6, m => m.socket === cpu.socket)
            || COMPONENTS.mobo.find(m => m.socket === cpu.socket) || COMPONENTS.mobo[0];

  // RAM : DDR5 si carte mère Z790/B760/X670/B650
  const needsDDR5 = ["Z790","B760","X670E","X670","B650"].some(c => mobo.chipset && mobo.chipset.includes(c));
  const ramBudget = Math.floor(budget * alloc.ram);
  const minRamGb = (usage === "video") ? 32 : (usage === "streaming") ? 32 : 16;
  const ram = pickBest(COMPONENTS.ram, ramBudget * 1.3, r => {
    const genOk = needsDDR5 ? r.gen === "DDR5" : true;
    return genOk && r.gb >= minRamGb;
  }) || pickBest(COMPONENTS.ram, ramBudget);

  // SSD
  const ssdBudget = Math.floor(budget * alloc.ssd);
  const minGb = (usage === "video") ? 2000 : (usage === "streaming") ? 1000 : 500;
  const ssd = pickBest(COMPONENTS.ssd, ssdBudget * 1.4, s => s.gb >= minGb)
           || pickBest(COMPONENTS.ssd, ssdBudget);

  // PSU : TDP GPU + 150W CPU headroom + 100W système
  const minWatts = (gpu.powerDraw || 200) + 150 + 100;
  const psuBudget = Math.floor(budget * alloc.psu);
  const psu = pickBest(COMPONENTS.psu, psuBudget * 1.6, p => p.watt >= minWatts)
           || COMPONENTS.psu.find(p => p.watt >= minWatts) || COMPONENTS.psu[2];

  const total = gpu.price + cpu.price + ram.price + ssd.price + psu.price + mobo.price;
  return { gpu, cpu, ram, ssd, psu, mobo, total, budgetDiff: budget - total };
}

// ═══════════════════════════════════════════════════════
// AFFICHAGE CONFIG
// ═══════════════════════════════════════════════════════

function displayConfig(config) {
  const { gpu, cpu, ram, ssd, psu, mobo, total } = config;
  const usageLabel = { gaming:"Gaming", streaming:"Streaming", video:"Montage Vidéo", office:"Bureautique" }[state.usage];

  document.getElementById("resultBadge").textContent = `${usageLabel.toUpperCase()} · ${state.resolution}`;
  document.getElementById("totalPrice").textContent = total.toLocaleString("fr-FR") + " €";

  // Composants
  const list = document.getElementById("componentsList");
  list.innerHTML = "";
  [
    ["cpu", cpu], ["gpu", gpu], ["mobo", mobo],
    ["ram", ram], ["ssd", ssd], ["psu", psu],
  ].forEach(([key, comp]) => {
    const meta = CATEGORY_META[key];
    const el = document.createElement("div");
    el.className = "component-item";
    const brandColor = BRAND_COLORS[comp.brand] || "var(--accent)";
    el.innerHTML = `
      <span class="comp-cat-icon">${meta.icon}</span>
      <div class="comp-info">
        <div class="comp-category">${meta.label}</div>
        <div class="comp-name">
          <span class="comp-brand-dot" style="background:${brandColor}"></span>
          <strong>${comp.brand}</strong> ${comp.name.replace(comp.brand, "").trim()}
        </div>
      </div>
      <div class="comp-price">${comp.price.toLocaleString("fr-FR")} €</div>
    `;
    list.appendChild(el);
  });

  // FPS par jeu (seulement si gaming/streaming)
  renderGameFPS(gpu, state.resolution);

  // Barres perf générales
  renderPerfBars(config);

  document.getElementById("resultPlaceholder").classList.add("hidden");
  document.getElementById("resultContent").classList.remove("hidden");
}

// ── FPS PAR JEU ──────────────────────────────────────

function renderGameFPS(gpu, resolution) {
  const section = document.getElementById("gameFpsSection");
  const grid    = document.getElementById("gameFpsGrid");
  grid.innerHTML = "";

  const resKey = { "1080p":"p1080", "1440p":"p1440", "4K":"p4k" }[resolution] || "p1080";

  GAMES.forEach(game => {
    const fpsData = gpu.fps?.[game.key];
    if (!fpsData) return;
    const fps = fpsData[resKey] || 0;
    const quality = fps >= 144 ? "elite" : fps >= 60 ? "good" : fps >= 30 ? "ok" : "bad";
    const qualityLabel = { elite:"144 FPS+", good:"60+ FPS", ok:"30+ FPS", bad:"< 30 FPS" }[quality];
    const qualityColor = { elite:"var(--accent)", good:"#7bc67e", ok:"var(--warn)", bad:"var(--accent3)" }[quality];

    const card = document.createElement("div");
    card.className = "fps-card";
    card.innerHTML = `
      <div class="fps-game-icon">${game.icon}</div>
      <div class="fps-info">
        <div class="fps-game-name">${game.name}</div>
        <div class="fps-setting">${game.setting} · ${resolution}</div>
      </div>
      <div class="fps-value-block">
        <span class="fps-number" style="color:${qualityColor}">${fps}</span>
        <span class="fps-unit">FPS</span>
        <span class="fps-badge" style="background:${qualityColor}20;color:${qualityColor};border-color:${qualityColor}40">${qualityLabel}</span>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ── BARRES PERF ──────────────────────────────────────

function renderPerfBars(config) {
  const bars = document.getElementById("perfBars");
  bars.innerHTML = "";
  const perf = {
    "Gaming":      Math.min(100, Math.round(config.gpu.rasterPerf * 0.6 + config.cpu.perf * 0.4)),
    "Ray Tracing": Math.min(100, config.gpu.rtPerf || 0),
    "Rendu 3D":    Math.min(100, Math.round(config.cpu.perf * 0.55 + config.gpu.perf * 0.45)),
    "IA / Upscale":Math.min(100, config.gpu.aiPerf || 0),
    "Multi-tâches":Math.min(100, Math.round(config.cpu.perf * 0.5 + (config.ram.gb / 64) * 50)),
  };
  Object.entries(perf).forEach(([name, val]) => {
    const row = document.createElement("div");
    row.className = "perf-row";
    row.innerHTML = `
      <span class="perf-name">${name}</span>
      <div class="perf-track"><div class="perf-fill" data-val="${val}"></div></div>
      <span class="perf-val">${val}</span>
    `;
    bars.appendChild(row);
  });
  requestAnimationFrame(() => {
    bars.querySelectorAll(".perf-fill").forEach(f => { f.style.width = f.dataset.val + "%"; });
  });
}

// ═══════════════════════════════════════════════════════
// BOUTON GÉNÉRER
// ═══════════════════════════════════════════════════════

function initGenerateButton() {
  document.getElementById("generateBtn").addEventListener("click", () => {
    const btn = document.getElementById("generateBtn");
    btn.style.opacity = "0.6";
    btn.style.pointerEvents = "none";
    setTimeout(() => {
      const cfg = generateConfig(state.budget, state.usage, state.resolution);
      state.currentConfig = cfg;
      displayConfig(cfg);
      btn.style.opacity = "1";
      btn.style.pointerEvents = "auto";
      document.getElementById("resultPanel").scrollIntoView({ behavior:"smooth", block:"start" });
    }, 280);
  });
  document.getElementById("exportBtn").addEventListener("click", exportConfig);
  document.getElementById("compareFromResultBtn").addEventListener("click", () => {
    document.getElementById("comparator").scrollIntoView({ behavior:"smooth" });
  });
}

// ─── EXPORT ──────────────────────────────────────────

function exportConfig() {
  if (!state.currentConfig) return;
  const { gpu, cpu, ram, ssd, psu, mobo, total } = state.currentConfig;
  const resKey = { "1080p":"p1080", "1440p":"p1440", "4K":"p4k" }[state.resolution];
  const fpsLines = GAMES.map(g => {
    const fps = gpu.fps?.[g.key]?.[resKey] || "N/A";
    return `  ${g.name.padEnd(18)}: ${fps} FPS`;
  }).join("\n");

  const text = [
    "╔══════════════════════════════╗",
    "║   RIG FORGE — PC CONFIG      ║",
    "╚══════════════════════════════╝",
    `Usage: ${state.usage}  |  Résolution: ${state.resolution}  |  Budget: ${state.budget}€`,
    "",
    "── COMPOSANTS ──────────────────",
    `Processeur     : ${cpu.brand} ${cpu.name} — ${cpu.price}€`,
    `Carte mère     : ${mobo.brand} ${mobo.name} — ${mobo.price}€`,
    `Carte graphique: ${gpu.brand} ${gpu.name} — ${gpu.price}€`,
    `RAM            : ${ram.brand} ${ram.name} — ${ram.price}€`,
    `SSD            : ${ssd.brand} ${ssd.name} — ${ssd.price}€`,
    `Alimentation   : ${psu.brand} ${psu.name} — ${psu.price}€`,
    "",
    `TOTAL ESTIMÉ   : ${total.toLocaleString("fr-FR")} €`,
    "",
    "── FPS ESTIMÉS ─────────────────",
    fpsLines,
  ].join("\n");

  navigator.clipboard.writeText(text).then(showToast).catch(() => {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    showToast();
  });
}

function showToast() {
  const t = document.getElementById("toast");
  t.classList.remove("hidden");
  setTimeout(() => t.classList.add("hidden"), 2600);
}

// ═══════════════════════════════════════════════════════
// COMPARATEUR UNIVERSEL
// ═══════════════════════════════════════════════════════

function initComparator() {
  // Tabs catégorie
  document.querySelectorAll(".comp-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".comp-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      state.compareCategory = tab.dataset.cat;
      populateCompareSelects(state.compareCategory);
      document.getElementById("compareResult").classList.add("hidden");
    });
  });
  populateCompareSelects("gpu");
  document.getElementById("compareBtn").addEventListener("click", runComparison);
}

function populateCompareSelects(cat) {
  const items = COMPONENTS[cat];
  const label = CATEGORY_META[cat].label;
  document.getElementById("comp1Label").textContent = `${label} 1`;
  document.getElementById("comp2Label").textContent = `${label} 2`;

  ["comp1Select","comp2Select"].forEach((id, i) => {
    const sel = document.getElementById(id);
    sel.innerHTML = "";
    // Grouper par marque
    const brands = [...new Set(items.map(c => c.brand))];
    brands.forEach(brand => {
      const group = document.createElement("optgroup");
      group.label = brand;
      items.filter(c => c.brand === brand).forEach(c => {
        const opt = document.createElement("option");
        opt.value = c.id;
        opt.textContent = `${c.name} — ${c.price}€`;
        group.appendChild(opt);
      });
      sel.appendChild(group);
    });
    // Sélections par défaut différentes
    const allOpts = sel.querySelectorAll("option");
    if (allOpts.length > i) allOpts[i === 0 ? Math.floor(allOpts.length * 0.3) : Math.floor(allOpts.length * 0.6)].selected = true;
  });
}

function runComparison() {
  const cat = state.compareCategory;
  const id1 = document.getElementById("comp1Select").value;
  const id2 = document.getElementById("comp2Select").value;
  if (id1 === id2) { alert("Veuillez sélectionner deux composants différents."); return; }

  const c1 = COMPONENTS[cat].find(c => c.id === id1);
  const c2 = COMPONENTS[cat].find(c => c.id === id2);

  const container = document.getElementById("compareResult");
  container.innerHTML = "";
  container.classList.remove("hidden");

  const score1 = computeScore(c1, cat);
  const score2 = computeScore(c2, cat);

  renderUniversalCard(c1, cat, score1, score1 >= score2, container);

  const vsDiv = document.createElement("div");
  vsDiv.className = "compare-divider";
  vsDiv.innerHTML = `<span style="font-size:1.4rem;color:var(--accent3)">VS</span>`;
  container.appendChild(vsDiv);

  renderUniversalCard(c2, cat, score2, score2 > score1, container);

  requestAnimationFrame(() => {
    container.querySelectorAll(".compare-stat-fill").forEach(f => { f.style.width = f.dataset.val + "%"; });
  });
}

function computeScore(c, cat) {
  switch(cat) {
    case "gpu":  return c.rasterPerf * 0.4 + c.rtPerf * 0.3 + c.aiPerf * 0.2 + (c.vram / 24) * 10;
    case "cpu":  return c.perf * 0.5 + c.cores * 2 + c.threads;
    case "ram":  return (c.gb / 64) * 50 + (c.speed / 6400) * 50;
    case "ssd":  return (c.readSpeed / 14500) * 60 + (c.gb / 4000) * 40;
    case "psu":  return c.watt / 12 + (c.modular ? 5 : 0) + (c.cert.includes("Titanium") ? 15 : c.cert.includes("Platinum") ? 10 : c.cert.includes("Gold") ? 5 : 0);
    case "mobo": return c.tier * 25 + (c.form === "ATX" ? 10 : 5);
    default:     return c.price;
  }
}

function getCompareStats(c, cat) {
  switch(cat) {
    case "gpu":
      return [
        { label:"Raster (jeux)", val:c.rasterPerf, max:100 },
        { label:"Ray Tracing",   val:c.rtPerf,     max:100 },
        { label:"IA / DLSS",     val:c.aiPerf,     max:100 },
        { label:`VRAM (${c.vram} Go)`, val:Math.round((c.vram/24)*100), max:100 },
        { label:`TDP : ${c.powerDraw}W`, val:Math.round((c.powerDraw/450)*100), max:100, inverted:true },
      ];
    case "cpu":
      return [
        { label:"Performance",      val:c.perf,    max:100 },
        { label:`Cœurs (${c.cores})`, val:Math.round((c.cores/24)*100), max:100 },
        { label:`Threads (${c.threads})`, val:Math.round((c.threads/32)*100), max:100 },
        { label:`TDP : ${c.tdp}W`,  val:Math.round((c.tdp/253)*100), max:100, inverted:true },
      ];
    case "ram":
      return [
        { label:`Capacité (${c.gb} Go)`, val:Math.round((c.gb/64)*100), max:100 },
        { label:`Vitesse ${c.speed} MHz`,val:Math.round((c.speed/6400)*100), max:100 },
        { label:`CL${c.cl} Latence`,     val:Math.round((1 - c.cl/50)*100), max:100 },
      ];
    case "ssd":
      return [
        { label:`Capacité (${c.gb >= 1000 ? (c.gb/1000)+"To" : c.gb+"Go"})`, val:Math.round((c.gb/4000)*100), max:100 },
        { label:`Lecture ${(c.readSpeed/1000).toFixed(1)} Go/s`,  val:Math.round((c.readSpeed/14500)*100), max:100 },
        { label:`Écriture ${(c.writeSpeed/1000).toFixed(1)} Go/s`,val:Math.round((c.writeSpeed/12700)*100), max:100 },
      ];
    case "psu":
      return [
        { label:`Puissance (${c.watt}W)`, val:Math.round((c.watt/1200)*100), max:100 },
        { label:"Certification",          val:c.cert.includes("Titanium")?100:c.cert.includes("Platinum")?82:c.cert.includes("Gold")?65:45, max:100 },
        { label:"Modulaire",              val:c.modular?100:0, max:100 },
      ];
    case "mobo":
      return [
        { label:`Chipset (${c.chipset})`, val:c.tier*25, max:100 },
        { label:`Format (${c.form})`,     val:c.form==="ATX"?70:50, max:100 },
        { label:"Gamme",                  val:Math.min(100,c.price/4), max:100 },
      ];
    default: return [];
  }
}

function renderUniversalCard(comp, cat, score, isWinner, container) {
  const card = document.createElement("div");
  card.className = `compare-card ${isWinner ? "winner" : "loser"}`;

  const brandColor = BRAND_COLORS[comp.brand] || "var(--accent)";
  const stats = getCompareStats(comp, cat);

  const statsHtml = stats.map(s => `
    <div class="compare-stat">
      <span class="compare-stat-label">${s.label}</span>
      <div class="compare-stat-bar-wrap">
        <div class="compare-stat-track">
          <div class="compare-stat-fill" data-val="${s.val}" style="${s.inverted ? "background:linear-gradient(90deg,var(--accent3),var(--warn))" : ""}"></div>
        </div>
        <span class="compare-stat-val">${s.val}</span>
      </div>
    </div>
  `).join("");

  // Bloc FPS par jeu pour les GPU
  let gameFpsHtml = "";
  if (cat === "gpu") {
    const resKey = { "1080p":"p1080", "1440p":"p1440", "4K":"p4k" }[state.resolution] || "p1080";
    gameFpsHtml = `<div class="compare-fps-block">
      <div class="compare-fps-title">FPS · ${state.resolution}</div>
      ${GAMES.map(g => {
        const fps = comp.fps?.[g.key]?.[resKey] || "?";
        const col = fps >= 144 ? "var(--accent)" : fps >= 60 ? "#7bc67e" : fps >= 30 ? "var(--warn)" : "var(--accent3)";
        return `<div class="compare-fps-row">
          <span>${g.icon} ${g.name}</span>
          <span style="font-family:var(--font-display);font-size:0.85rem;color:${col};font-weight:900">${fps} FPS</span>
        </div>`;
      }).join("")}
    </div>`;
  }

  // Extras selon catégorie
  let extraHtml = "";
  if (cat === "gpu") extraHtml = `<div class="compare-extra">Résolutions : ${comp.res.join(", ")} · VRAM : ${comp.vram} Go · TDP : ${comp.powerDraw}W</div>`;
  if (cat === "cpu") extraHtml = `<div class="compare-extra">Socket : ${comp.socket} · ${comp.cores}C/${comp.threads}T · TDP : ${comp.tdp}W</div>`;
  if (cat === "ram") extraHtml = `<div class="compare-extra">${comp.gen} · ${comp.speed} MHz · CL${comp.cl} · Dual channel</div>`;
  if (cat === "ssd") extraHtml = `<div class="compare-extra">Format : ${comp.form} · ${(comp.readSpeed/1000).toFixed(1)} Go/s lecture · ${(comp.writeSpeed/1000).toFixed(1)} Go/s écriture</div>`;
  if (cat === "psu") extraHtml = `<div class="compare-extra">${comp.cert} · ${comp.modular ? "Modulaire" : "Non modulaire"}</div>`;
  if (cat === "mobo") extraHtml = `<div class="compare-extra">Socket : ${comp.socket} · Chipset : ${comp.chipset} · Format : ${comp.form}</div>`;

  card.innerHTML = `
    <div class="compare-card-header">
      <div>
        <span class="compare-brand-tag" style="background:${brandColor}20;color:${brandColor};border-color:${brandColor}40">${comp.brand}</span>
        <div class="compare-gpu-name">${comp.name}</div>
      </div>
      ${isWinner ? '<span class="compare-winner-badge">✦ MEILLEUR</span>' : ""}
    </div>
    ${statsHtml}
    ${gameFpsHtml}
    ${extraHtml}
    <div class="compare-price-row">
      <span class="compare-price-lbl">Prix indicatif</span>
      <span class="compare-price-val">${comp.price.toLocaleString("fr-FR")} €</span>
    </div>
  `;

  container.appendChild(card);
}
