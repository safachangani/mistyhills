/**
 * ============================================================================
 *  SINGLE-FILE RESORT CONFIGURATION
 *  Re-skin the entire website for a new resort by editing ONLY this file
 *  and replacing the photos inside /images (plus the static fallback SEO tags
 *  inside index.html for WhatsApp/social link previews).
 * ============================================================================
 */

window.SITE_CONFIG = {
  /* ------------------------------------------------------------------------
   * 1. BRAND, CONTACT & LOCATION (Edit these first for every new client)
   * ------------------------------------------------------------------------ */
  defaultLanguage: "en", // "en" or "ml"
  currencySymbol: "₹",
  priceRange: "₹5,400 – ₹11,500",

  contact: {
    phoneDisplay: "+91 7907250323",
    phoneHref: "+917907250323", // No spaces, used for tel: links
    whatsappNumber: "917907250323", // Country code + digits only (no +, spaces, or dashes)
    email: "stay@mistyhillsdemo.example",
    directionsUrl: "https://www.google.com/maps/search/?api=1&query=Vythiri,+Wayanad,+Kerala+673576",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Vythiri,+Wayanad,+Kerala+673576&output=embed",
  },

  geo: {
    latitude: 11.5529,
    longitude: 76.0402,
    streetAddress: "Estate Road, Vythiri",
    addressLocality: "Wayanad",
    addressRegion: "Kerala",
    postalCode: "673576",
    addressCountry: "IN",
  },

  seo: {
    canonicalUrl: "https://mistyhillsdemo.example/",
    ogImage: "images/og-cover.jpg",
    favicon: "images/favicon.svg",
  },

  social: [
    { key: "instagram", label: "Instagram", url: "https://instagram.com/" },
    { key: "facebook", label: "Facebook", url: "https://facebook.com/" },
    { key: "youtube", label: "YouTube", url: "https://youtube.com/" },
  ],

  /* ------------------------------------------------------------------------
   * 2. IMAGES (Replace files in /images keeping these names, or update paths)
   * ------------------------------------------------------------------------ */
  media: {
    hero: "images/hero-misty-hills.jpg",
    about: "images/about-plantation-walk.jpg",
  },

  /* ------------------------------------------------------------------------
   * 3. SHARED ROOM PRICING & PHOTO REFERENCES
   * ------------------------------------------------------------------------ */
  rooms: [
    {
      id: "mist-cottage",
      image: "images/room-mist-cottage.jpg",
      priceFrom: 5400,
      maxGuests: 2,
      sizeSqFt: 420,
    },
    {
      id: "canopy-villa",
      image: "images/room-canopy-villa.jpg",
      priceFrom: 7800,
      maxGuests: 3,
      sizeSqFt: 580,
      featured: true,
    },
    {
      id: "family-pool-villa",
      image: "images/room-family-pool-villa.jpg",
      priceFrom: 11500,
      maxGuests: 5,
      sizeSqFt: 980,
    },
  ],

  /* ------------------------------------------------------------------------
   * 4. AMENITY ICON KEYS (Icons are inline SVGs in js/app.js)
   *    Available keys: pool, restaurant, campfire, trekking, parking, wifi,
   *    plantation, hotwater
   * ------------------------------------------------------------------------ */
  amenities: [
    { key: "pool" },
    { key: "restaurant" },
    { key: "campfire" },
    { key: "trekking" },
    { key: "parking" },
    { key: "wifi" },
    { key: "plantation" },
    { key: "hotwater" },
  ],

  /* ------------------------------------------------------------------------
   * 5. GALLERY PHOTOS
   * ------------------------------------------------------------------------ */
  gallery: [
    { id: "pool", src: "images/gallery-infinity-pool.jpg", featured: true },
    { id: "dining", src: "images/gallery-malabar-dining.jpg" },
    { id: "veranda", src: "images/gallery-misty-veranda.jpg" },
    { id: "plunge", src: "images/gallery-plunge-pool.jpg" },
    { id: "deck", src: "images/gallery-rainforest-deck.jpg" },
    { id: "trail", src: "images/gallery-spice-trail.jpg" },
  ],

  /* ------------------------------------------------------------------------
   * 6. NEARBY ATTRACTIONS (Numeric distance & drive time are language-aware)
   * ------------------------------------------------------------------------ */
  nearby: [
    { id: "pookode", distanceKm: 6 },
    { id: "chembra", distanceKm: 20 },
    { id: "banasura", distanceKm: 24 },
    { id: "soochipara", distanceKm: 31 },
    { id: "edakkal", distanceKm: 38 },
  ],

  /* ------------------------------------------------------------------------
   * 7. LOCALIZED CONTENT — ENGLISH ("en") & MALAYALAM ("ml")
   *    Note: Please review the sample Malayalam strings before going live.
   * ------------------------------------------------------------------------ */
  languages: {
    en: {
      langLabel: "EN",
      switchToLabel: "മലയാളം",
      switchAriaLabel: "Switch language to Malayalam",
      meta: {
        title: "Misty Hills Resort, Wayanad — Boutique Forest Stay in Vythiri",
        description:
          "Wake up above the clouds at Misty Hills Resort in Vythiri, Wayanad. Heritage cottages, canopy villas, infinity pool, and warm Malabar hospitality.",
      },
      brand: {
        name: "Misty Hills Resort",
        location: "Wayanad",
        fullName: "Misty Hills Resort, Wayanad",
      },
      nav: {
        about: "About",
        rooms: "Rooms",
        amenities: "Amenities",
        gallery: "Gallery",
        nearby: "Explore",
        reviews: "Reviews",
        location: "Location",
        enquire: "Enquire",
        menuOpen: "Open navigation menu",
        menuClose: "Close navigation menu",
        skipToContent: "Skip to main content",
      },
      hero: {
        eyebrow: "Vythiri · Western Ghats · Kerala",
        headline: "Misty Hills Resort",
        tagline:
          "Wake above rolling tea slopes and spice-scented mist at a quiet forest retreat tucked inside the hills of Wayanad.",
        heroImageAlt:
          "Sunrise view from Misty Hills Resort infinity pool and timber pavilion overlooking misty green hills of Wayanad",
        primaryCta: "Enquire on WhatsApp",
        secondaryCta: "View Rooms",
        scrollHint: "Scroll to explore",
        whatsappPrefill:
          "Hello Misty Hills Resort, Wayanad! I would like to check room availability and tariff details.",
      },
      about: {
        eyebrow: "Our Sanctuary",
        title: "Slow mornings framed by cloud forests and cardamom hills",
        paragraphs: [
          "Set across twelve quiet acres of coffee, pepper, and silver oak in Vythiri, Misty Hills Resort was designed for unhurried escapes. Timber verandas open directly onto morning fog, while our kitchen serves slow-cooked Malabar meals sourced from neighbouring farms.",
          "Whether you arrive as a couple seeking stillness, a family ready for waterfall trails, or a small group celebrating together, our team welcomes you with genuine Wayanad warmth.",
        ],
        imageAlt:
          "Stone pathway winding through misty coffee and spice plantation under silver oak trees in Wayanad",
        imageCaption: "Private estate trail · 920m above sea level",
        stats: [
          { value: "12 Acres", label: "Coffee & Spice Estate" },
          { value: "920 m", label: "Cool Hill Elevation" },
          { value: "14 Stays", label: "Private Villas & Cottages" },
        ],
      },
      rooms: {
        eyebrow: "Stay With Us",
        title: "Rooms & Forest Cottages",
        subtitle:
          "Handcrafted in local laterite stone and seasoned teak, each stay pairs modern comfort with uninterrupted hillside views.",
        fromLabel: "From",
        perNightLabel: "/ night",
        guestsLabel: "Guests",
        areaLabel: "sq.ft",
        featuredBadge: "Guest Favourite",
        enquireCta: "Enquire for This Room",
        items: {
          "mist-cottage": {
            name: "Mist Cottage",
            description:
              "A cozy stone-and-timber hideaway with arched teak doors, warm brass lighting, and a breezy sit-out facing the valley.",
            alt: "Heritage stone and timber Mist Cottage bedroom opening to a misty green Wayanad veranda",
            features: ["Private Valley Sit-Out", "King Bed", "Complimentary Breakfast"],
          },
          "canopy-villa": {
            name: "Canopy Villa",
            description:
              "Elevated among silver oak treetops with floor-to-ceiling glass and a wide private deck overlooking the rainforest mist.",
            alt: "Elevated teak wood Canopy Villa interior with floor-to-ceiling glass doors and misty forest balcony",
            features: ["Panoramic Deck", "Rain Shower", "Breakfast Included"],
          },
          "family-pool-villa": {
            name: "Family Pool Villa",
            description:
              "Generous laterite courtyard residence featuring a private plunge pool, sunlit loungers, and space for families to unwind.",
            alt: "Laterite stone Family Pool Villa with private plunge pool and wooden loungers framed by palms",
            features: ["Private Plunge Pool", "Two Bedrooms", "Courtyard Loungers"],
          },
        },
      },
      amenities: {
        eyebrow: "Resort Experiences",
        title: "Thoughtful comforts, close to nature",
        subtitle:
          "Everything you need to disconnect gently—without giving up warm service, good food, or reliable connectivity.",
        items: {
          pool: {
            title: "Infinity Pool",
            description: "Hilltop stone pool with unobstructed views across the misty valley.",
          },
          restaurant: {
            title: "Malabar Kitchen",
            description: "Fresh estate breakfasts, sadya classics, and evening spice grills.",
          },
          campfire: {
            title: "Evening Campfire",
            description: "Fireside conversations under starlight with hot chai on cool nights.",
          },
          trekking: {
            title: "Guided Trekking",
            description: "Sunrise ridge walks and local trail guides arranged from the desk.",
          },
          parking: {
            title: "Free Parking",
            description: "Shaded, secure on-site parking with easy tarmac road access.",
          },
          wifi: {
            title: "High-Speed Wi-Fi",
            description: "Reliable fibre Wi-Fi across cottages and the main lounge pavilion.",
          },
          plantation: {
            title: "Spice Walk",
            description: "Morning strolls through coffee, black pepper, and cardamom plots.",
          },
          hotwater: {
            title: "24/7 Hot Water",
            description: "Solar-heated comfort after misty hikes or monsoon afternoons.",
          },
        },
      },
      gallery: {
        eyebrow: "Inside the Estate",
        title: "Moments in the mist",
        subtitle:
          "Select any photograph to view it full screen. Use arrow keys or click outside to close.",
        lightboxClose: "Close image viewer",
        lightboxPrev: "Previous photo",
        lightboxNext: "Next photo",
        items: {
          pool: {
            caption: "Golden-hour reflections along our valley infinity pool",
            alt: "Emerald infinity pool edge reflecting golden sunrise over misty Wayanad mountain ridges",
          },
          dining: {
            caption: "Twilight Malabar dinners beneath hand-forged brass lanterns",
            alt: "Open-air wooden resort restaurant at dusk with brass lanterns and Kerala feast on banana leaf",
          },
          veranda: {
            caption: "Quiet morning reads on the arched cottage veranda",
            alt: "Arched wooden cottage veranda with cane armchairs looking out over misty green hills",
          },
          plunge: {
            caption: "Private courtyard plunge pool framed by ferns and palms",
            alt: "Clear private plunge pool with wooden deck loungers beside lush tropical greenery",
          },
          deck: {
            caption: "Canopy-level views straight into the Western Ghats fog",
            alt: "Elevated wooden balcony deck opening directly toward misty green rainforest canopy",
          },
          trail: {
            caption: "Early-morning sunlight along the shaded spice trail",
            alt: "Sunbeams streaming through tall silver oak trees above a curved stone plantation path",
          },
        },
      },
      nearby: {
        eyebrow: "Around Vythiri",
        title: "Things to do nearby",
        subtitle:
          "Our hillside location puts Wayanad’s signature lakes, peaks, caves, and waterfalls within an easy scenic drive.",
        approxLabel: "approx.",
        kmUnit: "km",
        items: {
          pookode: {
            name: "Pookode Lake",
            driveTime: "12 min drive",
            description:
              "A tranquil freshwater lake cradled by evergreen forests, ideal for boating and quiet lakeside walks.",
          },
          chembra: {
            name: "Chembra Peak",
            driveTime: "40 min drive",
            description:
              "Wayanad’s highest peak, famed for its rolling grassland trail and heart-shaped high-altitude lake.",
          },
          banasura: {
            name: "Banasura Sagar Dam",
            driveTime: "45 min drive",
            description:
              "India’s largest earthen dam ringed by misty islands—lovely for speedboat rides and wide evening views.",
          },
          soochipara: {
            name: "Soochipara Falls",
            driveTime: "1 hr drive",
            description:
              "A dramatic three-tiered waterfall plunging through dense jungle rock pools and forest trails.",
          },
          edakkal: {
            name: "Edakkal Caves",
            driveTime: "1 hr 15 min drive",
            description:
              "Prehistoric rock shelters featuring ancient carvings estimated to be over 6,000 years old.",
          },
        },
      },
      reviews: {
        eyebrow: "Guest Voices",
        title: "Stories from recent stays",
        subtitle:
          "Sample guest reflections showing how your resort’s top reviews can shine on the page.",
        ratingAria: "{rating} out of 5 stars",
        items: [
          {
            quote:
              "We stepped onto the Canopy Villa deck at 6 a.m. and watched clouds drift right past the balcony. Every meal tasted like home-cooked Malabar comfort.",
            author: "Ananya & Karthik Nair",
            origin: "Bengaluru",
            stayType: "Canopy Villa · November 2026",
            rating: 5,
          },
          {
            quote:
              "Our kids lived in the private plunge pool while we enjoyed filter coffee beneath the palms. Reaching Pookode Lake and Vythiri town was effortless.",
            author: "Meera Menon",
            origin: "Kochi",
            stayType: "Family Pool Villa · October 2026",
            rating: 5,
          },
          {
            quote:
              "Peaceful, spotless, and deeply welcoming. The guided spice walk and evening campfire under clear Wayanad skies made our anniversary unforgettable.",
            author: "Rohan Deshmukh",
            origin: "Pune",
            stayType: "Mist Cottage · September 2026",
            rating: 5,
          },
        ],
      },
      location: {
        eyebrow: "Find Us",
        title: "Location & directions",
        subtitle:
          "Easy access off NH 766 near Vythiri town, with cool misty hills waiting just ten minutes from the highway.",
        addressLabel: "Address",
        addressLines: [
          "Misty Hills Resort",
          "Estate Road, Vythiri",
          "Wayanad, Kerala 673576, India",
        ],
        phoneLabel: "Phone & WhatsApp",
        emailLabel: "Email",
        checkInLabel: "Check-in / Check-out",
        checkInValue: "2:00 PM / 11:00 AM",
        directionsCta: "Get Directions",
        mapTitle: "Map showing Misty Hills Resort location in Vythiri, Wayanad",
      },
      enquiry: {
        eyebrow: "Direct Booking Enquiry",
        title: "Plan your Wayanad stay",
        subtitle:
          "No accounts or forms stored anywhere—send your stay dates straight to our front desk on WhatsApp or email for quick availability and best direct rates.",
        notePrivacy:
          "Privacy note: This form does not store or transmit your details to any server. It simply prepares a pre-filled WhatsApp message or email for you.",
        fields: {
          name: { label: "Full Name", placeholder: "Your name" },
          phone: { label: "Phone Number", placeholder: "+91 98470 00000" },
          checkIn: { label: "Check-in Date" },
          checkOut: { label: "Check-out Date" },
          guests: { label: "Guests" },
          room: { label: "Preferred Room Type", placeholder: "Select a room or cottage" },
          message: {
            label: "Special Requests / Message",
            placeholder: "Anniversary setup, airport pickup, early check-in, meal preferences…",
          },
        },
        guestOptions: ["1 Guest", "2 Guests", "3 Guests", "4 Guests", "5+ Guests"],
        roomAnyOption: "Any available room",
        submitWhatsapp: "Send Enquiry on WhatsApp",
        fallbackEmail: "Or send via Email instead",
        preselectedNotice: "Selected for your enquiry:",
        errors: {
          name: "Please enter your full name.",
          phone: "Please enter a valid phone number (at least 10 digits).",
          checkIn: "Please choose a valid check-in date (today or later).",
          checkOut: "Check-out date must be after your check-in date.",
          summary: "Please review the highlighted fields before sending.",
        },
        successMessage:
          "WhatsApp opened with your pre-filled enquiry. You can also use the email link below anytime.",
        waHeader: "Hello Misty Hills Resort, Wayanad! I would like to enquire about a stay:",
        emailSubject: "Stay Enquiry — Misty Hills Resort, Wayanad",
        labels: {
          name: "Name",
          phone: "Phone",
          checkIn: "Check-in",
          checkOut: "Check-out",
          guests: "Guests",
          room: "Room Type",
          message: "Notes",
        },
      },
      footer: {
        tagline:
          "A quiet boutique forest retreat in Vythiri, Wayanad—rooted in nature, spice trails, and warm Kerala hospitality.",
        quickLinksTitle: "Explore",
        contactTitle: "Contact",
        socialTitle: "Follow",
        copyright: "© {year} Misty Hills Resort, Wayanad. Demo website template.",
      },
      floating: {
        whatsappAria: "Chat with Misty Hills Resort on WhatsApp",
        whatsappLabel: "WhatsApp",
        callNow: "Call Now",
        callAria: "Call Misty Hills Resort",
      },
    },

    /* ----------------------------------------------------------------------
     * MALAYALAM ("ml") — Sample translations for review before client launch
     * ---------------------------------------------------------------------- */
    ml: {
      langLabel: "മലയാളം",
      switchToLabel: "English",
      switchAriaLabel: "Switch language to English",
      meta: {
        title: "മിസ്റ്റി ഹിൽസ് റിസോർട്ട്, വയനാട് — വൈത്തിരിയിലെ പ്രകൃതിരമണീയമായ താമസം",
        description:
          "വയനാട്ടിലെ വൈത്തിരിയിൽ കോടമഞ്ഞും തേയിലത്തോട്ടങ്ങളും നിറഞ്ഞ മിസ്റ്റി ഹിൽസ് റിസോർട്ടിൽ ശാന്തമായ അവധിക്കാലം ആസ്വദിക്കൂ.",
      },
      brand: {
        name: "മിസ്റ്റി ഹിൽസ് റിസോർട്ട്",
        location: "വയനാട്",
        fullName: "മിസ്റ്റി ഹിൽസ് റിസോർട്ട്, വയനാട്",
      },
      nav: {
        about: "ആമുഖം",
        rooms: "മുറികൾ",
        amenities: "സൗകര്യം",
        gallery: "ഗാലറി",
        nearby: "കാഴ്ചകൾ",
        reviews: "റിവ്യൂകൾ",
        location: "വിലാസം",
        enquire: "അന്വേഷണം",
        menuOpen: "മെനു തുറക്കുക",
        menuClose: "മെനു അടയ്ക്കുക",
        skipToContent: "പ്രധാന ഉള്ളടക്കത്തിലേക്ക് പോകുക",
      },
      hero: {
        eyebrow: "വൈത്തിരി · പശ്ചിമഘട്ടം · കേരളം",
        headline: "മിസ്റ്റി ഹിൽസ് റിസോർട്ട്",
        tagline:
          "വയനാടൻ കുന്നുകളിലെ കോടമഞ്ഞും സുഗന്ധവ്യഞ്ജനത്തോട്ടങ്ങളും നിറഞ്ഞ ശാന്തമായ പ്രകൃതിസുന്ദര റിസോർട്ടിൽ നിങ്ങളുടെ അവധിക്കാലം ആസ്വദിക്കൂ.",
        heroImageAlt:
          "വയനാട്ടിലെ കോടമഞ്ഞണിഞ്ഞ കുന്നുകളിലേക്ക് നോക്കുന്ന മിസ്റ്റി ഹിൽസ് റിസോർട്ടിലെ ഇൻഫിനിറ്റി പൂളും സൂര്യോദയ ദൃശ്യവും",
        primaryCta: "വാട്‌സ്ആപ്പിൽ അന്വേഷിക്കൂ",
        secondaryCta: "മുറികൾ കാണൂ",
        scrollHint: "താഴേക്ക് സ്ക്രോൾ ചെയ്യുക",
        whatsappPrefill:
          "നമസ്കാരം മിസ്റ്റി ഹിൽസ് റിസോർട്ട്, വയനാട്! മുറികളുടെ ലഭ്യതയും നിരക്കുകളും അറിയാൻ ആഗ്രഹിക്കുന്നു.",
      },
      about: {
        eyebrow: "ഞങ്ങളുടെ സങ്കേതം",
        title: "കോടമഞ്ഞും ഏലക്കാടുകളും ചൂഴ്ന്ന പ്രശാന്തമായ പ്രഭാതങ്ങൾ",
        paragraphs: [
          "വൈത്തിരിയിലെ 12 ഏക്കർ കാപ്പി, കുരുമുളക്, സിൽവർ ഓക്ക് തോട്ടത്തിന് നടുവിൽ സ്ഥിതി ചെയ്യുന്ന മിസ്റ്റി ഹിൽസ് റിസോർട്ട് തിരക്കുകളിൽ നിന്ന് മാറി വിശ്രമിക്കാനുള്ള മികച്ച ഇടമാണ്. തടി വരാന്തകൾ നേരെ പ്രഭാതത്തിലെ മഞ്ഞിലേക്കാണ് തുറക്കുന്നത്.",
          "കുടുംബവുമായോ സുഹൃത്തുക്കളുമായോ ശാന്തമായ ഒരു യാത്രയ്ക്കായി ആയാലും, നാടൻ മലബാർ ഭക്ഷണവും വയനാടൻ സ്നേഹോഷ്‌മളമായ സ്വീകരണവും നിങ്ങളെ ഇവിടെ കാത്തിരിക്കുന്നു.",
        ],
        imageAlt:
          "വയനാട്ടിലെ കാപ്പി, സുഗന്ധവ്യഞ്ജനത്തോട്ടത്തിലൂടെയുള്ള കല്ലുപാകിയ നടപ്പാത",
        imageCaption: "സ്വകാര്യ എസ്റ്റേറ്റ് നടപ്പാത · സമുദ്രനിരപ്പിൽ നിന്ന് 920 മീ. ഉയരത്തിൽ",
        stats: [
          { value: "12 ഏക്കർ", label: "കാപ്പി & സുഗന്ധത്തോട്ടം" },
          { value: "920 മീ", label: "കുളിർമയുള്ള മലയോര ഉയരം" },
          { value: "14 താമസങ്ങൾ", label: "സ്വകാര്യ വില്ലകളും കോട്ടേജുകളും" },
        ],
      },
      rooms: {
        eyebrow: "താമസസൗകര്യങ്ങൾ",
        title: "മുറികളും ഫോറസ്റ്റ് കോട്ടേജുകളും",
        subtitle:
          "പ്രകൃതിദത്ത ചെങ്കല്ലിലും തേക്കിലും നിർമ്മിച്ച ഓരോ മുറിയും ആധുനിക സൗകര്യങ്ങളോടൊപ്പം മനോഹരമായ മലയോര ദൃശ്യങ്ങളും നൽകുന്നു.",
        fromLabel: "ആരംഭം",
        perNightLabel: "/ രാത്രി",
        guestsLabel: "അതിഥികൾ",
        areaLabel: "ച.അടി",
        featuredBadge: "ഏറ്റവും പ്രിയപ്പെട്ടത്",
        enquireCta: "ഈ മുറിക്കായി അന്വേഷിക്കൂ",
        items: {
          "mist-cottage": {
            name: "മിസ്റ്റ് കോട്ടേജ്",
            description:
              "താഴ്‌വരയുടെ മനോഹരമായ കാഴ്ചകളുള്ള വരാന്തയും തടി നിർമ്മിതിയുടെ ചൂടും ചേർന്ന ശാന്തമായ കോട്ടേജ്.",
            alt: "കോടമഞ്ഞണിഞ്ഞ വരാന്തയിലേക്ക് തുറക്കുന്ന ചെങ്കല്ല്-തടി മിസ്റ്റ് കോട്ടേജ് മുറി",
            features: ["സ്വകാര്യ താഴ്‌വര വരാന്ത", "കിംഗ് ബെഡ്", "പ്രഭാതഭക്ഷണം ഉൾപ്പെടെ"],
          },
          "canopy-villa": {
            name: "കാനോപ്പി വില്ല",
            description:
              "സിൽവർ ഓക്ക് മരങ്ങൾക്കിടയിൽ ഉയരത്തിൽ സ്ഥിതി ചെയ്യുന്ന വില്ല, വിശാലമായ ഗ്ലാസ് ജനാലകളും സ്വകാര്യ ഡെക്കും സഹിതം.",
            alt: "വനമേഖലയിലെ മഞ്ഞിലേക്ക് തുറക്കുന്ന കാനോപ്പി വില്ലയുടെ ഉൾവശവും ബാൽക്കണിയും",
            features: ["പനോരമിക് ഡെക്ക്", "റെയിൻ ഷവർ", "പ്രഭാതഭക്ഷണം ഉൾപ്പെടെ"],
          },
          "family-pool-villa": {
            name: "ഫാമിലി പൂൾ വില്ല",
            description:
              "സ്വകാര്യ പ്ലഞ്ച് പൂളും വിശാലമായ മുറ്റവും രണ്ട് കിടപ്പുമുറികളും ഉള്ള കുടുംബങ്ങൾക്ക് അനുയോജ്യമായ വില്ല.",
            alt: "സ്വകാര്യ പ്ലഞ്ച് പൂളും വിശ്രമക്കസേരകളുമുള്ള ചെങ്കല്ലിൽ നിർമ്മിച്ച ഫാമിലി പൂൾ വില്ല",
            features: ["സ്വകാര്യ പ്ലഞ്ച് പൂൾ", "രണ്ട് കിടപ്പുമുറികൾ", "പൂൾ ഡെക്ക് ലോഞ്ചറുകൾ"],
          },
        },
      },
      amenities: {
        eyebrow: "റിസോർട്ട് അനുഭവങ്ങൾ",
        title: "പ്രകൃതിയോടൊപ്പമുള്ള മികച്ച സൗകര്യങ്ങൾ",
        subtitle:
          "ആധുനിക സൗകര്യങ്ങൾ കൈവിടാതെ തന്നെ പ്രകൃതിയുടെ ശാന്തത ആസ്വദിക്കാൻ ആവശ്യമായ എല്ലാം ഇവിടെയുണ്ട്.",
        items: {
          pool: {
            title: "ഇൻഫിനിറ്റി പൂൾ",
            description: "കോടമഞ്ഞണിഞ്ഞ താഴ്‌വരയുടെ കാഴ്ചയോടുകൂടിയ മനോഹരമായ പൂൾ.",
          },
          restaurant: {
            title: "മലബാർ കിച്ചൺ",
            description: "നാടൻ പ്രഭാതഭക്ഷണവും പരമ്പരാഗത കേരളീയ വിഭവങ്ങളും.",
          },
          campfire: {
            title: "ക്യാമ്പ് ഫയർ",
            description: "തണുപ്പുള്ള രാത്രികളിൽ ചൂടു ചായയ്‌ക്കൊപ്പം ആനന്ദകരമായ സായാഹ്നങ്ങൾ.",
          },
          trekking: {
            title: "ഗൈഡഡ് ട്രെക്കിംഗ്",
            description: "പരിചയസമ്പന്നരായ ഗൈഡുകളുടെ സഹായത്തോടെ സൂര്യോദയ മലകയറ്റം.",
          },
          parking: {
            title: "സൗജന്യ പാർക്കിംഗ്",
            description: "സുരക്ഷിതവും വിശാലവുമായ റിസോർട്ട് പാർക്കിംഗ് സൗകര്യം.",
          },
          wifi: {
            title: "ഹൈ-സ്പീഡ് വൈ-ഫൈ",
            description: "എല്ലാ കോട്ടേജുകളിലും ലോഞ്ചിലും മികച്ച ഇന്റർനെറ്റ് സൗകര്യം.",
          },
          plantation: {
            title: "സ്പൈസ് വാക്ക്",
            description: "കാപ്പി, കുരുമുളക്, ഏലം തോട്ടങ്ങളിലൂടെ പ്രഭാത നടത്തം.",
          },
          hotwater: {
            title: "24/7 ചൂടുവെള്ളം",
            description: "മഞ്ഞുള്ള പ്രഭാതത്തിലും മഴക്കാലത്തും എല്ലായ്‌പ്പോഴും ചൂടുവെള്ളം.",
          },
        },
      },
      gallery: {
        eyebrow: "റിസോർട്ടിനുള്ളിലെ കാഴ്ചകൾ",
        title: "മഞ്ഞിലെ നിമിഷങ്ങൾ",
        subtitle:
          "വലിയ രൂപത്തിൽ കാണാൻ ഏതെങ്കിലും ചിത്രത്തിൽ ക്ലിക്ക് ചെയ്യുക.",
        lightboxClose: "ചിത്രം അടയ്ക്കുക",
        lightboxPrev: "മുമ്പത്തെ ചിത്രം",
        lightboxNext: "അടുത്ത ചിത്രം",
        items: {
          pool: {
            caption: "താഴ്‌വരയിലെ ഇൻഫിനിറ്റി പൂളിൽ സൂര്യോദയത്തിന്റെ പ്രതിഫലനം",
            alt: "കോടമഞ്ഞണിഞ്ഞ വയനാടൻ കുന്നുകൾ പ്രതിഫലിപ്പിക്കുന്ന ഇൻഫിനിറ്റി പൂൾ",
          },
          dining: {
            caption: "വിളക്കുകളുടെ വെളിച്ചത്തിൽ സായാഹ്ന മലബാർ വിരുന്ന്",
            alt: "വാഴയിലയിൽ കേരളീയ വിഭവങ്ങൾ വിളമ്പുന്ന തുറന്ന തടി റെസ്റ്റോറന്റ്",
          },
          veranda: {
            caption: "കോട്ടേജ് വരാന്തയിലെ ശാന്തമായ പ്രഭാത സമയം",
            alt: "മലനിരകളിലേക്ക് നോക്കുന്ന ചൂരൽ കസേരകളുള്ള തടി വരാന്ത",
          },
          plunge: {
            caption: "പച്ചപ്പിന് നടുവിലെ സ്വകാര്യ പ്ലഞ്ച് പൂൾ",
            alt: "പച്ചപ്പ് നിറഞ്ഞ പൂന്തോട്ടത്തിന് നടുവിലെ സ്വകാര്യ പ്ലഞ്ച് പൂൾ",
          },
          deck: {
            caption: "പശ്ചിമഘട്ട മഞ്ഞിലേക്ക് തുറക്കുന്ന കാനോപ്പി ബാൽക്കണി",
            alt: "മഞ്ഞണിഞ്ഞ വനത്തിലേക്ക് തുറക്കുന്ന തടി ബാൽക്കണി",
          },
          trail: {
            caption: "സുഗന്ധത്തോട്ടത്തിലൂടെയുള്ള പ്രഭാത കിരണങ്ങൾ",
            alt: "മരങ്ങൾക്കിടയിലൂടെ പ്രഭാതവെളിച്ചം വീഴുന്ന എസ്റ്റേറ്റ് നടപ്പാത",
          },
        },
      },
      nearby: {
        eyebrow: "വൈത്തിരിക്ക് ചുറ്റും",
        title: "സമീപത്തുള്ള കാഴ്ചകൾ",
        subtitle:
          "വയനാട്ടിലെ പ്രധാന തടാകങ്ങളും കൊടുമുടികളും വെള്ളച്ചാട്ടങ്ങളും ഇവിടെ നിന്ന് കുറഞ്ഞ ദൂരത്തിൽ മാത്രമാണ്.",
        approxLabel: "ഏകദേശം",
        kmUnit: "കി.മീ",
        items: {
          pookode: {
            name: "പൂക്കോട് തടാകം",
            driveTime: "12 മിനിറ്റ് യാത്ര",
            description:
              "നിത്യഹരിത വനങ്ങൾക്കിടയിൽ സ്ഥിതി ചെയ്യുന്ന ശുദ്ധജല തടാകം; ബോട്ടിംഗിനും നടക്കാനും അനുയോജ്യം.",
          },
          chembra: {
            name: "ചെമ്പ്ര കൊടുമുടി",
            driveTime: "40 മിനിറ്റ് യാത്ര",
            description:
              "വയനാട്ടിലെ ഏറ്റവും ഉയർന്ന കൊടുമുടി; ഹൃദയാകൃതിയിലുള്ള തടാകവും ട്രെക്കിംഗ് പാതയും പ്രശസ്തം.",
          },
          banasura: {
            name: "ബാണാസുര സാഗർ ഡാം",
            driveTime: "45 മിനിറ്റ് യാത്ര",
            description:
              "ഇന്ത്യയിലെ ഏറ്റവും വലിയ മണ്ണണക്കെട്ട്; സ്പീഡ് ബോട്ട് സവാരിയും മനോഹരമായ കാഴ്ചകളും.",
          },
          soochipara: {
            name: "സൂചിപ്പാറ വെള്ളച്ചാട്ടം",
            driveTime: "1 മണിക്കൂർ യാത്ര",
            description:
              "ഇടതൂർന്ന വനത്തിലൂടെ മൂന്ന് തട്ടുകളായി ഒഴുകുന്ന അതിമനോഹരമായ വെള്ളച്ചാട്ടം.",
          },
          edakkal: {
            name: "എടക്കൽ ഗുഹകൾ",
            driveTime: "1 മണിക്കൂർ 15 മിനിറ്റ്",
            description:
              "6,000 വർഷത്തിലധികം പഴക്കമുള്ള ചരിത്രാതീത ശിലാചിത്രങ്ങൾ കാണാവുന്ന പ്രശസ്ത ഗുഹ.",
          },
        },
      },
      reviews: {
        eyebrow: "അതിഥികളുടെ വാക്കുകൾ",
        title: "സമീപകാല സന്ദർശകരുടെ അനുഭവങ്ങൾ",
        subtitle:
          "നിങ്ങളുടെ റിസോർട്ടിനെക്കുറിച്ചുള്ള മികച്ച അഭിപ്രായങ്ങൾ ഈ ഭാഗത്ത് പ്രദർശിപ്പിക്കാം (സാമ്പിൾ വിവരങ്ങൾ).",
        ratingAria: "5-ൽ {rating} നക്ഷത്രങ്ങൾ",
        items: [
          {
            quote:
              "രാവിലെ 6 മണിക്ക് കാനോപ്പി വില്ലയിലെ ബാൽക്കണിയിൽ നിന്ന് മേഘങ്ങൾ ഒഴുകുന്നത് കണ്ടത് മറക്കാനാവില്ല. വീട്ടിലെ ഭക്ഷണം പോലെ രുചികരമായ മലബാർ വിഭവങ്ങളും.",
            author: "അനന്യ & കാർത്തിക് നായർ",
            origin: "ബെംഗളൂരു",
            stayType: "കാനോപ്പി വില്ല · നവംബർ 2026",
            rating: 5,
          },
          {
            quote:
              "കുട്ടികൾ സ്വകാര്യ പൂളിൽ ആഘോഷിച്ചപ്പോൾ ഞങ്ങൾ കാപ്പി ആസ്വദിച്ചിരുന്നു. പൂക്കോട് തടാകത്തിലേക്ക് എളുപ്പത്തിൽ എത്താനും കഴിഞ്ഞു.",
            author: "മീര മേനോൻ",
            origin: "കൊച്ചി",
            stayType: "ഫാമിലി പൂൾ വില്ല · ഒക്ടോബർ 2026",
            rating: 5,
          },
          {
            quote:
              "ശാന്തമായ അന്തരീക്ഷവും മികച്ച ആതിഥ്യമര്യാദയും. സ്പൈസ് വാക്കും ക്യാമ്പ് ഫയറും ഞങ്ങളുടെ യാത്രയെ അവിസ്മരണീയമാക്കി.",
            author: "രോഹൻ ദേശ്മുഖ്",
            origin: "പൂനെ",
            stayType: "മിസ്റ്റ് കോട്ടേജ് · സെപ്റ്റംബർ 2026",
            rating: 5,
          },
        ],
      },
      location: {
        eyebrow: "വിലാസം",
        title: "ലൊക്കേഷനും വഴിയും",
        subtitle:
          "വൈത്തിരി ടൗണിന് സമീപം NH 766-ൽ നിന്ന് എളുപ്പത്തിൽ എത്തിച്ചേരാവുന്ന സുഗമമായ വഴി.",
        addressLabel: "വിലാസം",
        addressLines: [
          "മിസ്റ്റി ഹിൽസ് റിസോർട്ട്",
          "എസ്റ്റേറ്റ് റോഡ്, വൈത്തിരി",
          "വയനാട്, കേരളം 673576, ഇന്ത്യ",
        ],
        phoneLabel: "ഫോൺ & വാട്‌സ്ആപ്പ്",
        emailLabel: "ഇമെയിൽ",
        checkInLabel: "ചെക്ക്-ഇൻ / ചെക്ക്-ഔട്ട്",
        checkInValue: "ഉച്ചയ്ക്ക് 2:00 / രാവിലെ 11:00",
        directionsCta: "വഴി കാണുക",
        mapTitle: "വയനാട്ടിലെ വൈത്തിരിയിൽ മിസ്റ്റി ഹിൽസ് റിസോർട്ടിന്റെ സ്ഥാനം കാണിക്കുന്ന മാപ്പ്",
      },
      enquiry: {
        eyebrow: "നേരിട്ടുള്ള അന്വേഷണം",
        title: "വയനാട് യാത്ര പ്ലാൻ ചെയ്യൂ",
        subtitle:
          "നിങ്ങളുടെ വിവരങ്ങൾ എവിടെയും ശേഖരിക്കുന്നില്ല. ലഭ്യതയും നിരക്കുകളും അറിയാൻ നേരെ വാട്‌സ്ആപ്പ് അല്ലെങ്കിൽ ഇമെയിൽ വഴി സന്ദേശം അയക്കൂ.",
        notePrivacy:
          "സ്വകാര്യതാ കുറിപ്പ്: ഈ ഫോം നിങ്ങളുടെ വിവരങ്ങൾ സെർവറിൽ സൂക്ഷിക്കുന്നില്ല. വാട്‌സ്ആപ്പ് അല്ലെങ്കിൽ ഇമെയിൽ സന്ദേശം തയ്യാറാക്കി നൽകുക മാത്രമാണ് ചെയ്യുന്നത്.",
        fields: {
          name: { label: "പൂർണ്ണ പേര്", placeholder: "നിങ്ങളുടെ പേര്" },
          phone: { label: "ഫോൺ നമ്പർ", placeholder: "+91 98470 00000" },
          checkIn: { label: "ചെക്ക്-ഇൻ തീയതി" },
          checkOut: { label: "ചെക്ക്-ഔട്ട് തീയതി" },
          guests: { label: "അതിഥികളുടെ എണ്ണം" },
          room: { label: "തിരഞ്ഞെടുക്കുന്ന മുറി", placeholder: "മുറി തിരഞ്ഞെടുക്കുക" },
          message: {
            label: "പ്രത്യേക ആവശ്യങ്ങൾ / സന്ദേശം",
            placeholder: "ഭക്ഷണ രീതികൾ, പിക്കപ്പ്, പ്രത്യേക ക്രമീകരണങ്ങൾ…",
          },
        },
        guestOptions: ["1 അതിഥി", "2 അതിഥികൾ", "3 അതിഥികൾ", "4 അതിഥികൾ", "5+ അതിഥികൾ"],
        roomAnyOption: "ലഭ്യമായ ഏത് മുറിയും",
        submitWhatsapp: "വാട്‌സ്ആപ്പിൽ അന്വേഷണം അയക്കൂ",
        fallbackEmail: "പകരം ഇമെയിൽ വഴി അയക്കൂ",
        preselectedNotice: "തിരഞ്ഞെടുത്ത മുറി:",
        errors: {
          name: "ദയവായി നിങ്ങളുടെ പേര് നൽകുക.",
          phone: "ദയവായി ശരിയായ ഫോൺ നമ്പർ നൽകുക (കുറഞ്ഞത് 10 അക്കങ്ങൾ).",
          checkIn: "ദയവായി ശരിയായ ചെക്ക്-ഇൻ തീയതി തിരഞ്ഞെടുക്കുക.",
          checkOut: "ചെക്ക്-ഔട്ട് തീയതി ചെക്ക്-ഇൻ തീയതിക്ക് ശേഷമായിരിക്കണം.",
          summary: "അയക്കുന്നതിന് മുമ്പ് അടയാളപ്പെടുത്തിയ വിവരങ്ങൾ പരിശോധിക്കുക.",
        },
        successMessage:
          "നിങ്ങളുടെ സന്ദേശവുമായി വാട്‌സ്ആപ്പ് തുറന്നു. വേണമെങ്കിൽ താഴെയുള്ള ഇമെയിൽ ലിങ്കും ഉപയോഗിക്കാം.",
        waHeader: "നമസ്കാരം മിസ്റ്റി ഹിൽസ് റിസോർട്ട്, വയനാട്! താമസത്തെക്കുറിച്ച് അന്വേഷിക്കാൻ ആഗ്രഹിക്കുന്നു:",
        emailSubject: "താമസ അന്വേഷണം — മിസ്റ്റി ഹിൽസ് റിസോർട്ട്, വയനാട്",
        labels: {
          name: "പേര്",
          phone: "ഫോൺ",
          checkIn: "ചെക്ക്-ഇൻ",
          checkOut: "ചെക്ക്-ഔട്ട്",
          guests: "അതിഥികൾ",
          room: "മുറി",
          message: "കുറിപ്പ്",
        },
      },
      footer: {
        tagline:
          "പ്രകൃതിയും തോട്ടങ്ങളും കേരളീയ ആതിഥ്യമര്യാദയും ഒത്തുചേരുന്ന വൈത്തിരിയിലെ ശാന്തമായ ഫോറസ്റ്റ് റിസോർട്ട്.",
        quickLinksTitle: "കാണുക",
        contactTitle: "ബന്ധപ്പെടുക",
        socialTitle: "സോഷ്യൽ",
        copyright: "© {year} മിസ്റ്റി ഹിൽസ് റിസോർട്ട്, വയനാട്. ഡെമോ വെബ്‌സൈറ്റ് ടെംപ്ലേറ്റ്.",
      },
      floating: {
        whatsappAria: "വാട്‌സ്ആപ്പിൽ മിസ്റ്റി ഹിൽസ് റിസോർട്ടുമായി സംസാരിക്കുക",
        whatsappLabel: "വാട്‌സ്ആപ്പ്",
        callNow: "ഇപ്പോൾ വിളിക്കൂ",
        callAria: "മിസ്റ്റി ഹിൽസ് റിസോർട്ടിലേക്ക് വിളിക്കൂ",
      },
    },
  },
};
