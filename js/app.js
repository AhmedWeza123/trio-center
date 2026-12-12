/**
 * TRIO CENTER V4 - Core State, Bilingual i18n (EN/AR), Auth, Catalog,
 * Sold-Out Stock Control, Dynamic Locations, & Unified Billing Engine
 */
(function () {
  const KEYS = {
    THEME: "trio_v4_theme",
    LANG: "trio_v4_lang",
    AUTH: "trio_v4_staff_session",
    SERVICES: "trio_v4_services",
    CATALOG_VER: "trio_v4_catalog_ver",
    ORDERS_VER: "trio_v4_orders_ver",
    LOCATIONS: "trio_v4_locations",
    ORDERS: "trio_v4_orders",
    DEPT_STATUS: "trio_v4_dept_status",
    OFFERS: "trio_v4_offers",
    USERS: "trio_v4_users",
  };

  const CURRENT_CATALOG_VER = "4.3";
  const CURRENT_ORDERS_VER = "4.3";

  const PORTAL_USERS = {
    auto: {
      username: "auto",
      password: "123",
      role: "auto",
      label: "Auto Zone Staff",
      labelAr: "موظف قسم السيارات",
      dept: "Auto Zone",
    },
    cafe: {
      username: "cafe",
      password: "123",
      role: "cafe",
      label: "Cafe Staff",
      labelAr: "موظف الكافيه",
      dept: "Cafe",
    },
    gaming: {
      username: "gaming",
      password: "123",
      role: "gaming",
      label: "Trio Gaming Staff",
      labelAr: "موظف البلايستيشن",
      dept: "PlayStation",
    },
    admin: {
      username: "TrioAdmin",
      password: "TA2026",
      role: "admin",
      label: "System Admin",
      labelAr: "الإدارة العامة",
      dept: "All Departments",
    },
  };

  const DEFAULT_DEPT_STATUS = {
    "Auto Zone": true,
    Cafe: true,
    PlayStation: true,
  };

  const DEFAULT_LOCATIONS = {
    Cafe: [
      "Table 01 — Main Lounge",
      "Table 02 — Window View",
      "Table 03 — Quiet Corner",
      "Table 04 — Bar Counter",
      "VIP Lounge Table 05",
      "Outdoor Terrace T-06",
    ],
    PlayStation: [
      "VIP Room 1 (PS5 + 4K OLED)",
      "VIP Room 2 (PS5 Pro + Surround)",
      "VIP Room 5 (Private Suite)",
      "Hall A — Station 01 (PS5)",
      "Hall A — Station 02 (PS5)",
      "Hall B — Station 03 (PS5)",
    ],
    "Auto Zone": [
      "Maintenance Bay 01 — Quick Service",
      "Maintenance Bay 02 — Full Diagnostics",
      "Maintenance Bay 03 — Oil & Brakes",
      "Car Wash Tunnel 01 — Express Foam",
      "Detailing Zone 02 — Ceramic & Interior",
    ],
  };

  const DEFAULT_SERVICES = [
    // Cafe (9 items)
    {
      id: "srv-1",
      dept: "Cafe",
      name: "Double Espresso",
      nameAr: "إسبريسو دبل",
      price: 45,
      icon: "coffee",
      image: "assets/images/srv-coffee.jpg",
      soldOut: false,
      active: true,
    },
    {
      id: "srv-2",
      dept: "Cafe",
      name: "Spanish Latte (Iced/Hot)",
      nameAr: "سبانش لاتيه (مثلج / ساخن)",
      price: 75,
      icon: "local_cafe",
      image: "assets/images/srv-spanish-latte.jpg",
      soldOut: false,
      active: true,
    },
    {
      id: "srv-13",
      dept: "Cafe",
      name: "Iced Caramel Macchiato",
      nameAr: "أيسد كراميل ماكياتو",
      price: 85,
      icon: "local_cafe",
      image: "assets/images/srv-caramel-macchiato.jpg",
      soldOut: false,
      active: true,
    },
    {
      id: "srv-3",
      dept: "Cafe",
      name: "TRIO Club Sandwich",
      nameAr: "كلوب ساندوتش تريو",
      price: 135,
      icon: "lunch_dining",
      image: "assets/images/srv-food.jpg",
      soldOut: false,
      active: true,
    },
    {
      id: "srv-14",
      dept: "Cafe",
      name: "Classic Beef Burger & Fries",
      nameAr: "برجر لحم كلاسيك وبطاطس",
      price: 165,
      icon: "fastfood",
      image: "assets/images/srv-beef-burger.jpg",
      soldOut: false,
      active: true,
    },
    {
      id: "srv-15",
      dept: "Cafe",
      name: "Margherita Artisan Pizza",
      nameAr: "بيتزا مارجريتا إيطالي",
      price: 150,
      icon: "local_pizza",
      image: "assets/images/srv-margherita-pizza.jpg",
      soldOut: false,
      active: true,
    },
    {
      id: "srv-4",
      dept: "Cafe",
      name: "Fresh Mango Smoothie",
      nameAr: "سموذي مانجو فريش",
      price: 65,
      icon: "local_bar",
      image: "assets/images/srv-mango-smoothie.jpg",
      soldOut: false,
      active: true,
    },
    {
      id: "srv-16",
      dept: "Cafe",
      name: "Fresh Mint Lemonade",
      nameAr: "ليمون بالنعناع فريش",
      price: 55,
      icon: "local_drink",
      image: "assets/images/srv-mint-lemonade.jpg",
      soldOut: false,
      active: true,
    },
    {
      id: "srv-12",
      dept: "Cafe",
      name: "Belgian Chocolate Lava Cake",
      nameAr: "لافا كيك شوكولاتة بلجيكي",
      price: 95,
      icon: "cake",
      image: "assets/images/srv-lava-cake.jpg",
      soldOut: false,
      active: true,
    },

    // PlayStation / Gaming (5 items)
    {
      id: "srv-5",
      dept: "PlayStation",
      name: "PS5 Standard Station (1 Hour)",
      nameAr: "جهاز PS5 ستاندرد (ساعة)",
      price: 80,
      icon: "sports_esports",
      image: "assets/images/srv-gaming-ctrl.jpg",
      soldOut: false,
      active: true,
    },
    {
      id: "srv-6",
      dept: "PlayStation",
      name: "VIP Private Gaming Room (1 Hour)",
      nameAr: "غرفة VIP خاصة (ساعة)",
      price: 160,
      icon: "stadia_controller",
      image: "assets/images/floor-gaming.jpg",
      soldOut: false,
      active: true,
    },
    {
      id: "srv-7",
      dept: "PlayStation",
      name: "FIFA / FC26 Tournament Pass",
      nameAr: "تذكرة بطولة FC26",
      price: 220,
      icon: "emoji_events",
      image: "assets/images/srv-fifa-tournament.jpg",
      soldOut: false,
      active: true,
    },
    {
      id: "srv-17",
      dept: "PlayStation",
      name: "Racing Simulator Cockpit (1 Hour)",
      nameAr: "محاكي سباقات السيارات (ساعة)",
      price: 140,
      icon: "sports_motorsports",
      image: "assets/images/srv-racing-sim.jpg",
      soldOut: false,
      active: true,
    },
    {
      id: "srv-18",
      dept: "PlayStation",
      name: "VR Immersive Experience (30 Min)",
      nameAr: "تجربة الواقع الافتراضي VR (30 دقيقة)",
      price: 120,
      icon: "view_in_ar",
      image: "assets/images/srv-vr-gaming.jpg",
      soldOut: false,
      active: true,
    },

    // Auto Zone (6 items)
    {
      id: "srv-8",
      dept: "Auto Zone",
      name: "Exterior Foam Wash & Dry",
      nameAr: "غسيل فوم خارجي وتجفيف",
      price: 150,
      icon: "local_car_wash",
      image: "assets/images/floor-auto.jpg",
      soldOut: false,
      active: true,
    },
    {
      id: "srv-9",
      dept: "Auto Zone",
      name: "Full Interior & Exterior Detailing",
      nameAr: "تلميع وعناية شاملة للسيارة",
      price: 650,
      icon: "directions_car",
      image: "assets/images/srv-auto-detailing.jpg",
      soldOut: false,
      active: true,
    },
    {
      id: "srv-19",
      dept: "Auto Zone",
      name: "Ceramic Coating Protection",
      nameAr: "حماية نانو سيراميك للسيارة",
      price: 1800,
      icon: "auto_awesome",
      image: "assets/images/srv-ceramic-coating.jpg",
      soldOut: false,
      active: true,
    },
    {
      id: "srv-10",
      dept: "Auto Zone",
      name: "Synthetic Oil & Filter Change",
      nameAr: "تغيير زيت وفلتر سينثيتيك",
      price: 950,
      icon: "build",
      image: "assets/images/srv-oil-change.jpg",
      soldOut: false,
      active: true,
    },
    {
      id: "srv-11",
      dept: "Auto Zone",
      name: "OBD2 Full Computer Diagnostics",
      nameAr: "فحص كمبيوتر شامل OBD2",
      price: 250,
      icon: "memory",
      image: "assets/images/srv-auto-diag.jpg",
      soldOut: false,
      active: true,
    },
    {
      id: "srv-20",
      dept: "Auto Zone",
      name: "Tire Balancing & Nitrogen Fill",
      nameAr: "ترصيص إطارات وتعبئة نيتروجين",
      price: 200,
      icon: "tire_repair",
      image: "assets/images/srv-tire-service.jpg",
      soldOut: false,
      active: true,
    },
    {
      id: "srv-21",
      dept: "Cafe",
      name: "Iced Chocolate Mocha",
      nameAr: "موكا شوكولاتة مثلجة",
      price: 90,
      icon: "local_cafe",
      image: "assets/images/srv-iced-mocha.jpg",
      featured: true,
      soldOut: false,
      active: true,
    },
    {
      id: "srv-22",
      dept: "Cafe",
      name: "Smoked Turkey & Cheese Croissant",
      nameAr: "كرواسون تركي مدخن وجبن",
      price: 115,
      icon: "bakery_dining",
      image: "assets/images/srv-turkey-croissant.jpg",
      featured: true,
      soldOut: false,
      active: true,
    },
    {
      id: "srv-23",
      dept: "Cafe",
      name: "Fresh Orange Juice",
      nameAr: "عصير برتقال طازج",
      price: 60,
      icon: "local_bar",
      image: "assets/images/srv-mango-smoothie.jpg",
      soldOut: false,
      active: true,
    },
    {
      id: "srv-24",
      dept: "PlayStation",
      name: "Multiplayer Party Lounge (4 Players / Hr)",
      nameAr: "صالة لعب جماعي (4 لاعبين / ساعة)",
      price: 240,
      icon: "groups",
      image: "assets/images/srv-group-gaming.jpg",
      featured: true,
      soldOut: false,
      active: true,
    },
    {
      id: "srv-25",
      dept: "PlayStation",
      name: "VIP Suite Extra 2 Hours Bundle",
      nameAr: "باقة غرفة VIP ساعتين إضافية",
      price: 290,
      icon: "sports_esports",
      image: "assets/images/floor-gaming.jpg",
      soldOut: false,
      active: true,
    },
    {
      id: "srv-26",
      dept: "PlayStation",
      name: "PS5 DualSense Pro Controller Rental",
      nameAr: "إيجار ذراع تحكم PS5 إضافي",
      price: 45,
      icon: "gamepad",
      image: "assets/images/srv-gaming-ctrl.jpg",
      soldOut: false,
      active: true,
    },
    {
      id: "srv-27",
      dept: "Auto Zone",
      name: "Engine Bay Steam Detailing",
      nameAr: "تنظيف وتلميع المحرك بالبخار",
      price: 350,
      icon: "cleaning_services",
      image: "assets/images/srv-engine-steam.jpg",
      featured: true,
      soldOut: false,
      active: true,
    },
    {
      id: "srv-28",
      dept: "Auto Zone",
      name: "3D Laser Wheel Alignment",
      nameAr: "ضبط زوايا بالليزر ثلاثي الأبعاد",
      price: 400,
      icon: "precision_manufacturing",
      image: "assets/images/srv-wheel-alignment.jpg",
      soldOut: false,
      active: true,
    },
    {
      id: "srv-29",
      dept: "Auto Zone",
      name: "Headlight Restoration & Polish",
      nameAr: "تلميع وإزالة اصفرار الفوانيس",
      price: 280,
      icon: "highlight",
      image: "assets/images/srv-headlight-polish.jpg",
      soldOut: false,
      active: true,
    },
  ];

  const DEFAULT_OFFERS = [
    {
      id: "off-1",
      title: "Wash & Sip Combo",
      titleAr: "عرض الغسيل والقهوة",
      desc: "Exterior Foam Wash & Dry + Iced/Hot Spanish Latte while you wait.",
      descAr:
        "غسيل فوم خارجي للسيارة + سبانش لاتيه مثلج أو ساخن أثناء الانتظار.",
      dept: "Auto Zone",
      serviceIds: ["srv-8", "srv-2"],
      originalPrice: 225,
      offerPrice: 185,
      badge: "SAVE 18%",
      badgeAr: "وفر 18%",
      image: "assets/images/floor-auto.jpg",
    },
    {
      id: "off-2",
      title: "VIP Gaming & Fuel Bundle",
      titleAr: "باقة VIP للألعاب والكافيه",
      desc: "VIP Private PS5 Suite (1 Hr) + TRIO Club Sandwich + Mango Smoothie.",
      descAr: "غرفة بلايستيشن 5 VIP (ساعة) + كلوب ساندوتش + سموذي مانجو.",
      dept: "PlayStation",
      serviceIds: ["srv-6", "srv-3", "srv-4"],
      originalPrice: 360,
      offerPrice: 295,
      badge: "SAVE 18%",
      badgeAr: "وفر 18%",
      image: "assets/images/floor-gaming.jpg",
    },
    {
      id: "off-3",
      title: "Complete Pro Car Care",
      titleAr: "باقة الصيانة والفحص الشامل",
      desc: "Synthetic Oil & Filter Change + OBD2 Diagnostics + Double Espresso.",
      descAr: "تغيير زيت وفلتر + فحص كمبيوتر OBD2 + إسبريسو دبل ضيافة.",
      dept: "Auto Zone",
      serviceIds: ["srv-10", "srv-11", "srv-1"],
      originalPrice: 1245,
      offerPrice: 1050,
      badge: "BEST VALUE",
      badgeAr: "أفضل قيمة",
      image: "assets/images/srv-auto-diag.jpg",
    },
  ];

  const DEFAULT_ORDERS = [
    {
      id: "ORD-1001",
      customerName: "Ahmed Mohamed",
      phone: "01012345678",
      dept: "Auto Zone",
      location: "Detailing Zone 02 — Ceramic & Interior",
      serviceId: "srv-9",
      serviceName: "Full Interior & Exterior Detailing",
      qty: 1,
      unitPrice: 650,
      price: 650,
      status: "In Progress",
      paid: false,
      paymentMethod: null,
      orderedByType: "customer",
      orderedBy: "Ahmed Mohamed",
      createdAt: "2026-12-10 18:15",
    },
    {
      id: "ORD-1002",
      customerName: "Ahmed Mohamed",
      phone: "01012345678",
      dept: "Cafe",
      location: "Table 02 — Window View",
      serviceId: "srv-1",
      serviceName: "Double Espresso",
      qty: 2,
      unitPrice: 45,
      price: 90,
      status: "On The Way",
      paid: false,
      paymentMethod: null,
      orderedByType: "staff",
      orderedBy: "Cafe Staff",
      orderedByAr: "موظف الكافيه",
      createdAt: "2026-12-10 18:22",
    },
    {
      id: "ORD-1003",
      customerName: "Sara Hassan",
      phone: "01129044123",
      dept: "PlayStation",
      location: "VIP Room 1 (PS5 + 4K OLED)",
      serviceId: "srv-6",
      serviceName: "VIP Private Gaming Room (1 Hour)",
      qty: 1,
      unitPrice: 160,
      price: 160,
      status: "Completed",
      paid: true,
      paymentMethod: "Card",
      collectedBy: "PlayStation",
      orderedByType: "customer",
      orderedBy: "Sara Hassan",
      createdAt: "2026-12-10 17:40",
    },
    {
      id: "ORD-1004",
      customerName: "Omar Khaled",
      phone: "01234567890",
      dept: "Cafe",
      location: "VIP Lounge Table 05",
      serviceId: "srv-3",
      serviceName: "TRIO Club Sandwich",
      qty: 1,
      unitPrice: 135,
      price: 135,
      status: "Canceled",
      paid: false,
      paymentMethod: null,
      orderedByType: "customer",
      orderedBy: "Omar Khaled",
      createdAt: "2026-12-10 17:55",
    },
    {
      id: "ORD-1005",
      customerName: "Karim Adel",
      phone: "01098765432",
      dept: "Auto Zone",
      location: "Maintenance Bay 02 — Full Diagnostics",
      serviceId: "srv-10",
      serviceName: "Synthetic Oil & Filter Change",
      qty: 1,
      unitPrice: 950,
      price: 950,
      status: "Completed",
      paid: true,
      paymentMethod: "Cash",
      collectedBy: "Auto Zone",
      orderedByType: "staff",
      orderedBy: "Auto Zone Staff",
      orderedByAr: "موظف قسم السيارات",
      createdAt: "2026-12-10 19:05",
    },
    {
      id: "ORD-1006",
      customerName: "Karim Adel",
      phone: "01098765432",
      dept: "Cafe",
      location: "Table 01 — Main Lounge",
      serviceId: "srv-21",
      serviceName: "Iced Chocolate Mocha",
      qty: 2,
      unitPrice: 90,
      price: 180,
      status: "In Progress",
      paid: false,
      paymentMethod: null,
      orderedByType: "customer",
      orderedBy: "Karim Adel",
      createdAt: "2026-12-10 19:12",
    },
    {
      id: "ORD-1007",
      customerName: "Nour El-Din",
      phone: "01551234567",
      dept: "PlayStation",
      location: "VIP Room 2 (PS5 Pro + Surround)",
      serviceId: "srv-24",
      serviceName: "Multiplayer Party Lounge (4 Players / Hr)",
      qty: 2,
      unitPrice: 240,
      price: 480,
      status: "In Progress",
      paid: true,
      paymentMethod: "InstaPay",
      collectedBy: "PlayStation",
      orderedByType: "staff",
      orderedBy: "Trio Gaming Staff",
      orderedByAr: "موظف البلايستيشن",
      createdAt: "2026-12-10 19:30",
    },
    {
      id: "ORD-1008",
      customerName: "Nour El-Din",
      phone: "01551234567",
      dept: "Cafe",
      location: "VIP Room 2 (PS5 Pro + Surround)",
      serviceId: "srv-22",
      serviceName: "Smoked Turkey & Cheese Croissant",
      qty: 3,
      unitPrice: 115,
      price: 345,
      status: "On The Way",
      paid: false,
      paymentMethod: null,
      orderedByType: "staff",
      orderedBy: "Trio Gaming Staff",
      orderedByAr: "موظف البلايستيشن",
      createdAt: "2026-12-10 19:35",
    },
    {
      id: "ORD-1009",
      customerName: "Mariam Nabil",
      phone: "01144556677",
      dept: "Cafe",
      location: "Outdoor Terrace T-06",
      serviceId: "srv-2",
      serviceName: "Spanish Latte (Iced/Hot)",
      qty: 2,
      unitPrice: 75,
      price: 150,
      status: "Completed",
      paid: true,
      paymentMethod: "Cash",
      collectedBy: "Cafe",
      orderedByType: "customer",
      orderedBy: "Mariam Nabil",
      createdAt: "2026-12-10 16:45",
    },
    {
      id: "ORD-1010",
      customerName: "Youssef Tarek",
      phone: "01288990011",
      dept: "Auto Zone",
      location: "Maintenance Bay 01 — Quick Service",
      serviceId: "srv-27",
      serviceName: "Engine Bay Steam Detailing",
      qty: 1,
      unitPrice: 350,
      price: 350,
      status: "On The Way",
      paid: false,
      paymentMethod: null,
      orderedByType: "customer",
      orderedBy: "Youssef Tarek",
      createdAt: "2026-12-10 20:00",
    },
    {
      id: "ORD-1011",
      customerName: "Hassan Samir",
      phone: "01066778899",
      dept: "PlayStation",
      location: "Hall A — Station 01 (PS5)",
      serviceId: "srv-17",
      serviceName: "Racing Simulator Cockpit (1 Hour)",
      qty: 2,
      unitPrice: 140,
      price: 280,
      status: "Completed",
      paid: true,
      paymentMethod: "Cash",
      collectedBy: "Cafe",
      orderedByType: "customer",
      orderedBy: "Hassan Samir",
      createdAt: "2026-12-10 15:20",
    },
    {
      id: "ORD-1012",
      customerName: "Laila Mostafa",
      phone: "01177889900",
      dept: "Cafe",
      location: "Table 03 — Quiet Corner",
      serviceId: "srv-12",
      serviceName: "Belgian Chocolate Lava Cake",
      qty: 2,
      unitPrice: 95,
      price: 190,
      status: "Completed",
      paid: false,
      paymentMethod: null,
      orderedByType: "staff",
      orderedBy: "Cafe Staff",
      orderedByAr: "موظف الكافيه",
      createdAt: "2026-12-10 20:15",
    },
  ];

  function load(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) {
        localStorage.setItem(key, JSON.stringify(fallback));
        return JSON.parse(JSON.stringify(fallback));
      }
      return JSON.parse(raw);
    } catch (e) {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function save(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  function syncCatalogDefaults() {
    try {
      const storedVer = localStorage.getItem(KEYS.CATALOG_VER);
      const current = load(KEYS.SERVICES, DEFAULT_SERVICES);
      if (storedVer !== CURRENT_CATALOG_VER) {
        const byId = new Map(current.map((s) => [s.id, s]));
        DEFAULT_SERVICES.forEach((def) => {
          if (byId.has(def.id)) {
            const existing = byId.get(def.id);
            existing.image = def.image;
            existing.icon = def.icon;
            existing.nameAr = existing.nameAr || def.nameAr;
          } else {
            current.push(JSON.parse(JSON.stringify(def)));
          }
        });
        save(KEYS.SERVICES, current);
        localStorage.setItem(KEYS.CATALOG_VER, CURRENT_CATALOG_VER);
      }
    } catch (e) {}
  }


  function syncOrdersDefaults() {
    try {
      const storedVer = localStorage.getItem(KEYS.ORDERS_VER);
      const current = load(KEYS.ORDERS, DEFAULT_ORDERS);
      if (storedVer !== CURRENT_ORDERS_VER) {
        const byId = new Map(current.map((o) => [o.id, o]));
        DEFAULT_ORDERS.forEach((def) => {
          if (byId.has(def.id)) {
            const existing = byId.get(def.id);
            existing.orderedByType = existing.orderedByType || def.orderedByType;
            existing.orderedBy = existing.orderedBy || def.orderedBy;
            if (def.orderedByAr && !existing.orderedByAr) existing.orderedByAr = def.orderedByAr;
          } else {
            current.push(JSON.parse(JSON.stringify(def)));
          }
        });
        save(KEYS.ORDERS, current);
        localStorage.setItem(KEYS.ORDERS_VER, CURRENT_ORDERS_VER);
      }
    } catch (e) {}
  }

  function orderedByLabel(o) {
    if (!o) return '';
    const lang = getLang();
    if (o.orderedByType === 'staff') {
      const who = lang === 'ar' ? (o.orderedByAr || o.orderedBy || 'موظف') : (o.orderedBy || 'Staff');
      return t('By Staff: ', 'بواسطة موظف: ') + who;
    }
    const who = o.orderedBy || o.customerName || '';
    return t('By Customer: ', 'طلب العميل: ') + who;
  }

  // Initialize defaults
  load(KEYS.SERVICES, DEFAULT_SERVICES);
  syncCatalogDefaults();
  load(KEYS.LOCATIONS, DEFAULT_LOCATIONS);
  load(KEYS.ORDERS, DEFAULT_ORDERS);
  syncOrdersDefaults();
  load(KEYS.DEPT_STATUS, DEFAULT_DEPT_STATUS);
  load(KEYS.OFFERS, DEFAULT_OFFERS);
  load(KEYS.USERS, PORTAL_USERS);

  function getUsers() {
    const users = load(KEYS.USERS, PORTAL_USERS);
    if (users.admin && users.admin.username === "ahmed" && users.admin.password === "maqad2026") {
      users.admin.username = "TrioAdmin";
      users.admin.password = "TA2026";
      save(KEYS.USERS, users);
    }
    return users;
  }

  // Language Management (EN / AR)
  function getLang() {
    return load(KEYS.LANG, "en");
  }

  function applyLang(lang) {
    const html = document.documentElement;
    html.lang = lang === "ar" ? "ar" : "en";
    html.dir = lang === "ar" ? "rtl" : "ltr";
    save(KEYS.LANG, lang);
    const btnLabel = document.getElementById("langToggleLabel");
    if (btnLabel) btnLabel.textContent = lang === "ar" ? "EN" : "عربي";
  }

  function toggleLang() {
    const next = getLang() === "ar" ? "en" : "ar";
    applyLang(next);
    window.dispatchEvent(
      new CustomEvent("trio:langchange", { detail: { lang: next } }),
    );
  }

  function t(en, ar) {
    return getLang() === "ar" ? ar || en : en;
  }

  function deptLabel(dept) {
    if (getLang() !== "ar") return dept;
    if (dept === "Cafe") return "الكافيه";
    if (dept === "PlayStation") return "البلايستيشن";
    if (dept === "Auto Zone") return "الصيانة والسيارات";
    return dept;
  }

  // Theme handling
  function applyTheme(theme) {
    const html = document.documentElement;
    if (theme === "light") {
      html.classList.remove("dark");
    } else {
      html.classList.add("dark");
    }
    save(KEYS.THEME, theme);
    const icon = document.getElementById("themeIcon");
    if (icon) icon.textContent = theme === "light" ? "dark_mode" : "light_mode";
  }

  function initTheme() {
    const saved = load(KEYS.THEME, "dark");
    applyTheme(saved);
  }

  function toggleTheme() {
    const isDark = document.documentElement.classList.contains("dark");
    applyTheme(isDark ? "light" : "dark");
  }

  // Session Auth Management
  function getSession() {
    try {
      const raw = sessionStorage.getItem(KEYS.AUTH);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function setSession(userObj) {
    try {
      if (userObj) sessionStorage.setItem(KEYS.AUTH, JSON.stringify(userObj));
      else sessionStorage.removeItem(KEYS.AUTH);
    } catch (e) {}
  }

  function signOut(redirectUrl) {
    setSession(null);
    if (redirectUrl) {
      window.location.href = redirectUrl;
    }
  }

  // Validation: Egyptian phone number (010, 011, 012, 015 + 8 digits)
  function isValidPhone(phone) {
    return /^01[0125][0-9]{8}$/.test(String(phone || "").trim());
  }

  // Unified Navbar with Language Toggle, Theme Toggle, & Conditional Sign Out
  function renderNavbar(activePage) {
    const navHost = document.getElementById("trioNavbar");
    if (!navHost) return;
    const session = getSession();
    const lang = getLang();
    applyLang(lang);

    const linkClass = (page) =>
      activePage === page
        ? "px-3.5 py-2 rounded-lg font-semibold text-sm bg-warm-orange text-slate-950 shadow-sm transition-all whitespace-nowrap"
        : "px-3.5 py-2 rounded-lg font-medium text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-all whitespace-nowrap";

    navHost.innerHTML = `
      <header class="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#101827]/95 backdrop-blur-md">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <a href="index.html" id="navBrandHome" class="flex items-center gap-2.5 shrink-0 group">
            <div class="w-9 h-9 rounded-lg bg-warm-orange flex items-center justify-center text-slate-950 font-extrabold text-lg shadow-sm">
              T
            </div>
            <div class="flex flex-col">
              <span class="font-display font-extrabold text-base tracking-tight text-slate-900 dark:text-white leading-none">TRIO CENTER</span>
              <span class="font-mono text-[10px] text-amber-600 dark:text-warm-orange tracking-wider uppercase mt-0.5">${t("Auto • Cafe • Gaming", "سيارات • كافيه • ألعاب")}</span>
            </div>
          </a>

          <nav aria-label="Main Navigation" class="flex items-center gap-1 sm:gap-2 overflow-x-auto">
            <a href="index.html" id="navLinkHome" class="${linkClass("home")}">${t("Home", "الرئيسية")}</a>
            <a href="booking.html" class="${linkClass("booking")}">${t("Customer Booking", "حجز وطلب")}</a>
            <a href="staff-portal.html" class="${linkClass("staff")}">${t("Staff Portal", "بوابة الإدارة")}</a>
          </nav>

          <div class="flex items-center gap-2 shrink-0">
            <button type="button" id="langToggleBtn" title="Switch Language"
              class="h-9 inline-flex items-center justify-center gap-1.5 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:border-warm-orange font-bold text-xs transition-colors">
              <span class="material-symbols-outlined text-[16px] text-warm-orange">translate</span>
              <span id="langToggleLabel">${lang === "ar" ? "EN" : "عربي"}</span>
            </button>
            <button type="button" id="themeToggleBtn" title="Toggle Dark/Light Mode"
              class="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-warm-orange transition-colors">
              <span id="themeIcon" class="material-symbols-outlined text-[18px]">light_mode</span>
            </button>
            ${
              session && /admin\.html|staff-dashboard\.html/i.test(window.location.pathname)
                ? `
              <button type="button" id="navSignOutBtn"
                class="h-9 inline-flex items-center justify-center gap-1.5 px-3 rounded-lg bg-red-500/15 hover:bg-red-500 text-red-600 dark:text-red-400 hover:text-white border border-red-500/30 font-semibold text-xs transition-all">
                <span class="material-symbols-outlined text-[16px]">logout</span>
                <span class="hidden sm:inline">${t("Sign Out", "تسجيل الخروج")}</span>
              </button>
            `
                : ""
            }
          </div>
        </div>
      </header>
    `;

    document
      .getElementById("themeToggleBtn")
      .addEventListener("click", toggleTheme);
    document.getElementById("langToggleBtn").addEventListener("click", () => {
      toggleLang();
      renderNavbar(activePage);
    });
    initTheme();

    const handleHomeExit = (e) => {
      if (getSession()) {
        e.preventDefault();
        signOut("index.html");
      }
    };
    document
      .getElementById("navBrandHome")
      .addEventListener("click", handleHomeExit);
    document
      .getElementById("navLinkHome")
      .addEventListener("click", handleHomeExit);

    const signOutBtn = document.getElementById("navSignOutBtn");
    if (signOutBtn) {
      signOutBtn.addEventListener("click", () => {
        signOut("staff-portal.html");
      });
    }
  }


  // Custom Rounded Dark-Luxury Dropdown Enhancer for select.trio-select
  function syncCustomDropdown(sel) {
    if (!sel || !sel._trioDd) return;
    const { triggerLabel, menu } = sel._trioDd;
    const selectedOpt = sel.options[sel.selectedIndex];
    triggerLabel.textContent = selectedOpt ? selectedOpt.text : '';
    menu.innerHTML = '';
    Array.from(sel.options).forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'trio-dd-item' + (idx === sel.selectedIndex ? ' is-selected' : '');
      btn.innerHTML = `<span class="truncate">${opt.text}</span>` +
        (idx === sel.selectedIndex ? '<span class="material-symbols-outlined text-[16px] shrink-0">check</span>' : '');
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        sel.selectedIndex = idx;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
        syncCustomDropdown(sel);
        menu.classList.add('hidden');
        sel._trioDd.trigger.setAttribute('aria-expanded', 'false');
      });
      menu.appendChild(btn);
    });
  }

  function enhanceSelect(sel) {
    if (!sel) return;
    if (sel._trioDd) {
      syncCustomDropdown(sel);
      return;
    }
    const wrap = document.createElement('div');
    wrap.className = 'trio-dd-wrap';
    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(sel);
    sel.classList.add('hidden');

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'trio-dd-trigger';
    trigger.setAttribute('aria-expanded', 'false');

    const triggerLabel = document.createElement('span');
    triggerLabel.className = 'truncate';
    const chevron = document.createElement('span');
    chevron.className = 'material-symbols-outlined text-[18px] text-amber-500 shrink-0 transition-transform duration-150';
    chevron.textContent = 'expand_more';

    trigger.appendChild(triggerLabel);
    trigger.appendChild(chevron);

    const menu = document.createElement('div');
    menu.className = 'trio-dd-menu trio-scroll hidden';

    wrap.appendChild(trigger);
    wrap.appendChild(menu);

    sel._trioDd = { wrap, trigger, triggerLabel, chevron, menu };

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = !menu.classList.contains('hidden');
      document.querySelectorAll('.trio-dd-menu').forEach(m => {
        m.classList.add('hidden');
        if (m.previousElementSibling) m.previousElementSibling.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        syncCustomDropdown(sel);
        menu.classList.remove('hidden');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });

    const obs = new MutationObserver(() => syncCustomDropdown(sel));
    obs.observe(sel, { childList: true, subtree: true, characterData: true });
    sel.addEventListener('change', () => syncCustomDropdown(sel));

    syncCustomDropdown(sel);
  }

  function refreshSelects() {
    document.querySelectorAll('select.trio-select').forEach(enhanceSelect);
  }

  document.addEventListener('click', () => {
    document.querySelectorAll('.trio-dd-menu').forEach(m => {
      m.classList.add('hidden');
      if (m.previousElementSibling) m.previousElementSibling.setAttribute('aria-expanded', 'false');
    });
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', refreshSelects);
  } else {
    setTimeout(refreshSelects, 0);
  }
 
window.TrioApp = {
    KEYS,
    PORTAL_USERS,
    getUsers,
    DEFAULT_SERVICES,
    DEFAULT_LOCATIONS,
    DEFAULT_ORDERS,
    DEFAULT_DEPT_STATUS,
    DEFAULT_OFFERS,
    load,
    save,
    getLang,
    applyLang,
    toggleLang,
    t,
    deptLabel,
    orderedByLabel,
    getSession,
    setSession,
    signOut,
    isValidPhone,
    renderNavbar,
    initTheme,
    refreshSelects,
    printReceipt: function (phone) {
      const orders = load(KEYS.ORDERS, DEFAULT_ORDERS);
      const services = load(KEYS.SERVICES, DEFAULT_SERVICES);
      const lang = getLang();
      const custOrders = orders.filter(o => o.phone === phone && o.status !== 'Canceled');
      if (!custOrders.length) return;

      const custName = custOrders[0].customerName;
      const total = custOrders.reduce((s, o) => s + Number(o.price || 0), 0);
      const paid = custOrders.filter(o => o.paid).reduce((s, o) => s + Number(o.price || 0), 0);
      const due = total - paid;
      const nowStr = new Date().toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-GB');
      const invNo = 'INV-' + phone.slice(-4) + '-' + String(Date.now()).slice(-4);

      const rowsHtml = custOrders.map(o => {
        const srv = services.find(s => s.id === o.serviceId);
        const sName = lang === 'ar' && srv ? (srv.nameAr || o.serviceName) : o.serviceName;
        return `
          <tr>
            <td style="padding:8px 4px;border-bottom:1px dashed #ccc;">
              <strong>${sName}</strong> ×${o.qty || 1}<br>
              <small style="color:#666;">${deptLabel(o.dept)} • ${o.location}</small>
              ${o.notes ? `<br><small style="color:#b45309;">📝 ${o.notes}</small>` : ''}
            </td>
            <td style="padding:8px 4px;border-bottom:1px dashed #ccc;text-align:center;">
              ${o.paid ? (lang === 'ar' ? 'مدفوع' : 'PAID') : (lang === 'ar' ? 'مستحق' : 'DUE')}
            </td>
            <td style="padding:8px 4px;border-bottom:1px dashed #ccc;text-align:end;font-weight:bold;">
              ${o.price} EGP
            </td>
          </tr>
        `;
      }).join('');

      const win = window.open('', '_blank', 'width=420,height=680');
      win.document.write(`
        <!DOCTYPE html>
        <html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
        <head>
          <meta charset="UTF-8">
          <title>${invNo} — TRIO CENTER</title>
          <style>
            body { font-family: 'Cairo', 'Segoe UI', Tahoma, sans-serif; padding: 20px; color: #111; max-width: 380px; margin: auto; }
            .center { text-align: center; }
            .line { border-top: 2px dashed #222; margin: 12px 0; }
            table { width: 100%; border-collapse: collapse; font-size: 13px; }
            .totals div { display: flex; justify-content: space-between; margin: 5px 0; font-size: 14px; }
            .grand { font-size: 18px; font-weight: 800; border-top: 2px solid #111; padding-top: 8px; margin-top: 8px; }
            @media print { .no-print { display: none; } }
          </style>
        </head>
        <body>
          <div class="center">
            <h2 style="margin:0;letter-spacing:1px;">TRIO CENTER</h2>
            <p style="margin:4px 0;font-size:12px;color:#555;">${lang === 'ar' ? 'سيارات • كافيه • بلايستيشن' : 'Auto Zone • Cafe • Gaming'}</p>
            <p style="margin:4px 0;font-size:11px;font-family:monospace;">${invNo} | ${nowStr}</p>
          </div>
          <div class="line"></div>
          <div style="font-size:13px;line-height:1.6;">
            <div><strong>${lang === 'ar' ? 'العميل:' : 'Customer:'}</strong> ${custName}</div>
            <div><strong>${lang === 'ar' ? 'الهاتف:' : 'Phone:'}</strong> ${phone}</div>
          </div>
          <div class="line"></div>
          <table>
            <thead>
              <tr style="border-bottom:1px solid #111;font-size:12px;">
                <th style="text-align:start;padding-bottom:6px;">${lang === 'ar' ? 'الصنف / القسم' : 'Item / Dept'}</th>
                <th style="text-align:center;padding-bottom:6px;">${lang === 'ar' ? 'الحالة' : 'Status'}</th>
                <th style="text-align:end;padding-bottom:6px;">${lang === 'ar' ? 'السعر' : 'Price'}</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
          <div class="line"></div>
          <div class="totals">
            <div><span>${lang === 'ar' ? 'إجمالي الفاتورة:' : 'Total Bill:'}</span><strong>${total} EGP</strong></div>
            <div style="color:#059669;"><span>${lang === 'ar' ? 'المدفوع:' : 'Paid:'}</span><strong>${paid} EGP</strong></div>
            <div class="grand"><span>${lang === 'ar' ? 'المتبقي:' : 'Remaining Due:'}</span><span>${due} EGP</span></div>
          </div>
          <div class="line"></div>
          <p class="center" style="font-size:12px;color:#555;">${lang === 'ar' ? 'شكراً لزيارتكم TRIO CENTER!' : 'Thank you for visiting TRIO CENTER!'}</p>
          <button class="no-print" onclick="window.print()" style="width:100%;padding:12px;background:#F59E0B;border:none;border-radius:8px;font-weight:bold;cursor:pointer;margin-top:10px;">
            🖨️ ${lang === 'ar' ? 'طباعة / حفظ PDF' : 'Print / Save PDF'}
          </button>
          <script>setTimeout(() => window.print(), 300);<\/script>
        </body>
        </html>
      `);
      win.document.close();
    },
  };
})();