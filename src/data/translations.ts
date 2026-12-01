export const translations = {
  hi: {
    brandName: "फसल रक्षा",
    tagline: "आपकी फसल के अगले 24 घंटे तय करते हैं उसकी कीमत।",
    subheadline: "फसलरक्षा किसानों को कटाई के बाद के जोखिम पहचानने, पास का शीतगृह (कोल्ड स्टोरेज) खोजने और फसल खराब होने से पहले त्वरित कदम उठाने में मदद करती है।",
    corePromise: "फसल की कीमत गिरने से पहले, हम आपको बताएंगे क्या खराबी है, कितना समय बचा है और सबसे सही कदम क्या है।",
    
    // Navigation
    nav: {
      home: "मुख्य पृष्ठ",
      checkCrop: "फसल जांचें",
      storage: "शीतगृह खोजें",
      myBatches: "मेरी फसलें",
      operator: "ऑपरेटर डैशबोर्ड",
      alerts: "चेतावनी",
      judgeDemo: "जज डेमो पैनल",
      offlineMode: "ऑफलाइन मोड",
      onlineMode: "ऑनलाइन",
    },

    // Badges & Labels
    prototypeBadge: "प्रोटोटाइप डेमो डेटा",
    simulatedSensorLabel: "जज प्रदर्शन नियंत्रण — सिम्युलेटेड सेंसर फीड",
    sensorVerified: "सेंसर सत्यापित",
    operatorUpdated: "ऑपरेटर द्वारा अपडेटेड",
    lastKnownAvailability: "अंतिम ज्ञात उपलब्धता",
    offlineBanner: "इंटरनेट कनेक्शन उपलब्ध नहीं है। डेटा आपके फोन में सुरक्षित है और इंटरनेट आने पर स्वतः सिंक हो जाएगा।",
    offlineSyncNotice: "इस फोन पर सहेजा गया। कनेक्शन वापस आने पर सिंक होगा।",

    // Landing Page
    hero: {
      headline: "आपकी फसल के अगले 24 घंटे तय करते हैं उसकी कीमत।",
      subheadline: "फसलरक्षा किसानों को कटाई के बाद के जोखिम पहचानने, पास का शीतगृह खोजने और फसल खराब होने से पहले सुरक्षा कदम उठाने में मदद करती है।",
      checkCropBtn: "अपनी फसल जांचें",
      viewLiveDemoBtn: "लाइव डेमो देखें",
      operatorPortalBtn: "शीतगृह ऑपरेटर लॉगिन",
      sunitaStoryTitle: "सुनीता देवी की सच्ची कहानी",
      sunitaStoryText: "सुनीता जी ने आज 100 किलो टमाटर तोड़े। अगले 24 घंटों में गर्मी और उमस से उनकी पूरी मेहनत और मुनाफा नुकसान में बदल सकता था। फसलरक्षा ने उन्हें 24 घंटे में ₹1,350 बचाने का रास्ता दिखाया।",
      steps: [
        { title: "1. फसल स्कैन करें", desc: "फोटो खींचें या चुनें" },
        { title: "2. जोखिम जानें", desc: "खराबी व सुरक्षित समय" },
        { title: "3. शीतगृह बुक करें", desc: "तुरंत जगह सुरक्षित करें" },
        { title: "4. आय सुरक्षित करें", desc: "पूरा मुनाफा पाएं" },
      ],
      stats: {
        valueProtected: "₹1.8 करोड़+",
        valueProtectedLabel: "किसानों की आय सुरक्षित",
        safeTime: "24-48 घंटे",
        safeTimeLabel: "औसत अग्रिम चेतावनी",
        storages: "120+ शीतगृह",
        storagesLabel: "सत्यापित पार्टनर",
      }
    },

    // Onboarding
    onboarding: {
      title: "किसान पंजीकरण एवं फसल विवरण",
      subtitle: "सरल फॉर्म भरें ताकि हम आपकी फसल के लिए सही सुरक्षा सुझाव दे सकें।",
      quickFillSunita: "सुनीता देवी (डेमो डेटा) भरें",
      name: "किसान का नाम",
      namePlaceholder: "उदा. सुनीता देवी",
      phone: "मोबाइल नंबर",
      phonePlaceholder: "उदा. 9876543210",
      village: "गांव",
      villagePlaceholder: "उदा. रामपुर",
      district: "जिला",
      districtPlaceholder: "उदा. समस्तीपुर",
      preferredLanguage: "पसंदीदा भाषा",
      cropType: "फसल का प्रकार",
      quantity: "कटाई की मात्रा (किलोग्राम में)",
      quantityPlaceholder: "उदा. 100",
      harvestDateTime: "कटाई की तारीख और समय",
      crops: {
        Tomato: "टमाटर (Tomato)",
        Potato: "आलू (Potato)",
        Mango: "आम (Mango)",
        Apple: "सेब (Apple)",
        Other: "अन्य फसल",
      },
      submitBtn: "फसल जांच के लिए आगे बढ़ें",
    },

    // Scan
    scan: {
      title: "फसल की फोटो लें या डेमो चुनें",
      subtitle: "कैमरा से फोटो लें या त्वरित जांच के लिए नीचे दिए गए डेमो नमूनों में से चुनें।",
      uploadPrompt: "कैमरा खोलें या फोटो अपलोड करें",
      demoTitle: "या त्वरित डेमो नमूना चुनें:",
      demoPresets: {
        healthyTomato: "स्वस्थ टमाटर (Healthy Tomato)",
        spoiledTomato: "खराब/फंगल टमाटर (Spoiled Tomato - Sunita)",
        potatoBatch: "आलू भंडारण खेप (Potato Storage Batch)",
      },
      notesLabel: "फसल की स्थिति के बारे में बोलकर या लिखकर बताएं (वैकल्पिक)",
      notesPlaceholder: "उदा. कल शाम को बारिश हुई थी, कुछ टमाटरों पर काले धब्बे दिख रहे हैं...",
      voiceBtn: "बोलकर दर्ज करें (आवाज से)",
      analyzingTitle: "फसल का विश्लेषण किया जा रहा है...",
      step1: "फसल की स्थिति जांची जा रही है...",
      step2: "सुरक्षित भंडारण समय का अनुमान लगाया जा रहा है...",
      step3: "उचित शीतगृह तलाशा जा रहा है...",
      disclaimer: "यह एक प्रारंभिक चेतावनी है और प्रयोगशाला प्रमाण पत्र नहीं है।",
    },

    // Results
    result: {
      title: "फसल जोखिम विश्लेषण रिपोर्ट",
      batchSubtitle: "बैच आईडी",
      cropDetails: "फसल विवरण",
      detectedIssue: "पहचानी गई समस्या",
      riskLevel: "जोखिम स्तर",
      confidence: "मॉडल विश्वसनीयता",
      safeWindow: "सुरक्षित बिक्री/भंडारण समय",
      potentialLoss: "बिना कदम उठाए संभावित नुकसान",
      valueProtected: "सुझाए गए कदम से सुरक्षित मूल्य",
      
      // Dual Cards
      noActionTitle: "1. यदि कोई कदम नहीं उठाया गया:",
      noActionToday: "आज का संभावित मूल्य",
      noActionTomorrow: "कल का संभावित मूल्य",
      noAction48h: "48 घंटे बाद का मूल्य",
      
      recommendedActionTitle: "2. अनुशंसित कदम (सर्वोत्तम विकल्प):",
      actionItem1: "दिखने में खराब टमाटर तुरंत अलग करें।",
      actionItem2: "60 किग्रा अच्छी फसल पास के उपलब्ध शीतगृह में रखें।",
      actionItem3: "शेष बची स्वस्थ उपज को अगले 24 घंटे में स्थानीय मंडी में बेचें।",
      
      whyTitle: "मुझे यह परिणाम क्यों दिखाई दे रहा है? (विस्तार से समझें)",
      whyReasons: [
        "फोटो में टमाटर पर फंगल संक्रमण और प्रारंभिक सड़न के धब्बे दिखाई दे रहे हैं।",
        "वर्तमान तापमान और उच्च आर्द्रता (Humidity) से सड़न तेजी से फैलने का खतरा है।",
        "टमाटर अत्यधिक संवेदनशील और जल्दी खराब होने वाली फसल है।",
        "यह एक प्रारंभिक चेतावनी है, किसी लैब निदान का विकल्प नहीं।",
      ],
      
      threeUrgentActionsTitle: "आपके लिए 3 सबसे जरूरी कदम",
      urgentActions: [
        {
          num: "1",
          title: "खराब टमाटर तुरंत अलग करें",
          desc: "संक्रमित टमाटर बाकी 100 किग्रा फसल को भी खराब कर देंगे। अभी छांट लें।",
          priority: "तत्काल",
        },
        {
          num: "2",
          title: "पास का शीतगृह आरक्षित करें",
          desc: "ग्रीनफ्रेश कोल्ड स्टोर में 180 किग्रा जगह उपलब्ध है। 60 किग्रा तुरंत सुरक्षित करें।",
          priority: "महत्वपूर्ण",
        },
        {
          num: "3",
          title: "शेष स्वस्थ उपज 24 घंटे में बेचें",
          desc: "मंडी में तुरंत बेचकर पूरी कीमत प्राप्त करें और नुकसान से बचें।",
          priority: "आज ही करें",
        }
      ],
      
      findStorageBtn: "शीतगृह खोजें और बुक करें",
      listenHindiBtn: "हिंदी में सुनें (आवाज)",
      whatsappBtn: "व्हाट्सएप पर भेजें",
      krishiMitraBtn: "कृषि मित्र से बात करें",
    },

    // Storage Finder
    storage: {
      title: "निकटतम शीतगृह (कोल्ड स्टोरेज)",
      subtitle: "आपकी फसल के अनुकूल और सत्यापित तापमान वाले नजदीकी कोल्ड स्टोरेज।",
      mapView: "नक्शा (Map)",
      listView: "सूची (List)",
      bestOptionBadge: "आपकी फसल के लिए सर्वोत्तम विकल्प",
      bestOptionDesc: "उपलब्ध क्षमता आपकी आवश्यकता से मेल खाती है और आपकी फसल 24-36 घंटों के लिए सुरक्षित रहेगी।",
      distance: "दूरी",
      availableCapacity: "उपलब्ध क्षमता",
      totalCapacity: "कुल क्षमता",
      rate: "किराया",
      perKgPerDay: "प्रति किग्रा / दिन",
      lastUpdated: "अंतिम अपडेट",
      bookNowBtn: "जगह आरक्षित करें",
      facilityFull: "पूरी तरह भरा हुआ (स्थान उपलब्ध नहीं)",
      status: {
        Available: "उपलब्ध",
        'Filling Fast': "शीघ्र भर रहा है",
        Full: "फुल (भरा हुआ)"
      }
    },

    // Booking Flow
    booking: {
      title: "शीतगृह स्थान आरक्षण",
      subtitle: "अपनी फसल को सुरक्षित रखने के लिए तुरंत बुकिंग फॉर्म भरें।",
      facility: "चुना गया शीतगृह",
      farmerInfo: "किसान का विवरण",
      cropQuantity: "भंडारण मात्रा (किग्रा)",
      duration: "भंडारण के दिन",
      daysCount: "दिन",
      arrivalTime: "अपेक्षित आगमन समय",
      costSummary: "अनुमानित किराया विवरण",
      ratePerDay: "दैनिक दर",
      totalCost: "कुल अनुमानित किराया",
      confirmBtn: "आरक्षण अनुरोध भेजें",
      successTitle: "आपका आरक्षण अनुरोध भेज दिया गया है!",
      bookingIdLabel: "बुकिंग संदर्भ संख्या",
      successNotice: "शीतगृह ऑपरेटर को सूचना भेज दी गई है। स्वीकृति मिलते ही एसएमएस व ऐप पर अपडेट मिलेगा।",
      viewBatchesBtn: "मेरी फसल इतिहास देखें",
    },

    // Farmer Batches History
    myBatches: {
      title: "मेरी फसलें और भंडारण इतिहास",
      subtitle: "आपके द्वारा जांची गई सभी फसलें और उनकी वर्तमान स्थिति।",
      batchId: "बैच संख्या",
      quantity: "मात्रा",
      risk: "जोखिम",
      safeWindow: "सुरक्षित समय",
      bookingStatus: "बुकिंग स्थिति",
      lastAction: "अंतिम कदम",
      timelineTitle: "गतिविधि एवं चेतावनी टाइमलाइन",
      noBatches: "अभी तक कोई फसल जांच दर्ज नहीं है।",
      checkNewBtn: "नई फसल जांचें",
      statuses: {
        Pending: "स्वीकृति लंबित (Pending)",
        Confirmed: "पुष्टि हो गई (Confirmed)",
        Rejected: "अस्वीकृत",
        Completed: "सफलतापूर्वक भंडारित",
      }
    },

    // Operator Dashboard
    operator: {
      title: "शीतगृह ऑपरेटर डैशबोर्ड",
      subtitle: "रियल-टाइम कक्ष तापमान, आर्द्रता एवं किसान आरक्षण प्रबंधन।",
      totalCapacity: "कुल क्षमता",
      occupiedCapacity: "भंडारित क्षमता",
      availableCapacity: "उपलब्ध स्थान",
      activeChambers: "सक्रिय कक्ष",
      criticalAlerts: "गंभीर चेतावनियां",
      chambersTitle: "कोल्ड स्टोरेज कक्ष स्थिति (लाइव टेलीमेट्री)",
      incomingReservationsTitle: "किसानों के नए आरक्षण अनुरोध",
      acceptBtn: "स्वीकार करें (Accept)",
      rejectBtn: "अस्वीकार करें",
      acceptedBadge: "स्वीकृत (Confirmed)",
      tempHumidityChartTitle: "कक्ष तापमान एवं आर्द्रता 24 घंटे का ट्रेंड",
      chambers: {
        temp: "तापमान",
        humidity: "आर्द्रता (Humidity)",
        spoilageRisk: "सड़न जोखिम",
        status: "स्थिति",
      }
    },

    // Alerts
    alerts: {
      title: "सक्रिय सिस्टम चेतावनियां",
      subtitle: "तापमान, आर्द्रता और फसल जोखिम से संबंधित गंभीर अलर्ट।",
      criticalCount: "गंभीर",
      highCount: "उच्च जोखिम",
      severity: "तीव्रता",
      chamber: "प्रभावित कक्ष",
      timestamp: "समय",
      actionRequired: "आवश्यक तकनीकी कदम",
      acknowledgeBtn: "कार्रवाई स्वीकार करें और ठीक करें",
      resolvedBadge: "हल हो गया (Resolved)",
      noAlerts: "सभी कक्ष सामान्य तापमान पर सुचारू रूप से कार्य कर रहे हैं।",
    },

    // Demo Panel
    demo: {
      title: "SIH जज डेमो कंट्रोल पैनल",
      subtitle: "प्रतियोगिता और लाइव प्रदर्शन के लिए त्वरित नियंत्रण एवं परिदृश्य परीक्षण।",
      simulatedNotice: "जज प्रदर्शन नियंत्रण — सिम्युलेटेड सेंसर फीड",
      resetAllBtn: "🔄 संपूर्ण डेमो डेटा रीसेट करें",
      triggerHumidityBtn: "💧 उच्च आर्द्रता अलर्ट ट्रिगर करें (कक्ष B-01 -> 94%)",
      triggerFreezingBtn: "❄️ फ्रीजिंग तापमान अलर्ट ट्रिगर करें (कक्ष B-02 -> -0.5°C)",
      acceptSunitaBtn: "🤝 सुनीता देवी की बुकिंग स्वीकार करें (GF-1042)",
      toggleOfflineBtn: "📶 नेटवर्क ऑफलाइन मोड टॉगल करें",
      toggleLangBtn: "🌐 हिंदी / अंग्रेजी किसान दृश्य बदलें",
      liveFeedTitle: "लाइव सिम्युलेटेड सेंसर फीड (हर 3 सेकंड अपडेट)",
      quickScenariosTitle: "त्वरित जज डेमो परिदृश्य (1-क्लिक नेविगेशन)",
      scenario1: "1. किसान परिदृश्य (सुनीता देवी का टमाटर विश्लेषण)",
      scenario2: "2. कोल्ड स्टोरेज खोज एवं आरक्षण (GF-1042)",
      scenario3: "3. ऑपरेटर नियंत्रण कक्ष एवं रीयलटाइम स्वीकृति",
      scenario4: "4. कोल्ड स्टोरेज चेतावनी समाधान (Alerts)",
    },

    common: {
      rupees: "₹",
      kg: "किग्रा",
      km: "किमी",
      hours: "घंटे",
      days: "दिन",
      back: "वापस जाएं",
      close: "बंद करें",
      call: "कॉल करें",
      verified: "सत्यापित",
      prototypeNotice: "यह प्रोटोटाइप डेमो डेटा है",
    }
  },

  en: {
    brandName: "FasalRaksha",
    tagline: "Your crop’s next 24 hours decide its value.",
    subheadline: "FasalRaksha helps farmers detect post-harvest risk, find storage and take action before crops spoil.",
    corePromise: "Before your crop loses value, we tell you what is wrong, how much time is left, and the best next action.",

    // Navigation
    nav: {
      home: "Home",
      checkCrop: "Check Crop",
      storage: "Find Storage",
      myBatches: "My Batches",
      operator: "Operator Dashboard",
      alerts: "Alerts",
      judgeDemo: "Judge Demo Panel",
      offlineMode: "Offline Mode",
      onlineMode: "Online",
    },

    // Badges & Labels
    prototypeBadge: "Prototype demo data",
    simulatedSensorLabel: "Judge demonstration controls — simulated sensor feed",
    sensorVerified: "Sensor verified",
    operatorUpdated: "Operator updated",
    lastKnownAvailability: "Last known availability",
    offlineBanner: "Network connection unavailable. Data is saved locally and will sync when connected.",
    offlineSyncNotice: "Saved on this phone. It will sync when the connection returns.",

    // Landing Page
    hero: {
      headline: "Your crop’s next 24 hours decide its value.",
      subheadline: "FasalRaksha helps farmers detect post-harvest risk, find storage and take action before crops spoil.",
      checkCropBtn: "Check my crop",
      viewLiveDemoBtn: "View live demo",
      operatorPortalBtn: "Cold Storage Operator Portal",
      sunitaStoryTitle: "Sunita Devi's Real Scenario",
      sunitaStoryText: "Sunita harvested 100 kg of tomatoes today. Within 24 hours, heat and humidity could turn a profitable harvest into a loss. FasalRaksha gave her clear actions to protect ₹1,350 in value.",
      steps: [
        { title: "1. Scan crop", desc: "Snap photo or select demo" },
        { title: "2. Know the risk", desc: "Issue & safe window" },
        { title: "3. Reserve storage", desc: "Instant space lock" },
        { title: "4. Protect income", desc: "Maximize your profit" },
      ],
      stats: {
        valueProtected: "₹1.8 Cr+",
        valueProtectedLabel: "Farmer income protected",
        safeTime: "24-48 hrs",
        safeTimeLabel: "Average early warning",
        storages: "120+ Facilities",
        storagesLabel: "Verified Cold Storages",
      }
    },

    // Onboarding
    onboarding: {
      title: "Farmer Profile & Crop Batch",
      subtitle: "Simple form to provide tailored post-harvest risk protection.",
      quickFillSunita: "Fill Sunita Devi (Demo Data)",
      name: "Farmer Name",
      namePlaceholder: "e.g. Sunita Devi",
      phone: "Mobile Number",
      phonePlaceholder: "e.g. 9876543210",
      village: "Village",
      villagePlaceholder: "e.g. Rampur",
      district: "District",
      districtPlaceholder: "e.g. Samastipur",
      preferredLanguage: "Preferred Language",
      cropType: "Crop Type",
      quantity: "Harvest Quantity (in kg)",
      quantityPlaceholder: "e.g. 100",
      harvestDateTime: "Harvest Date & Time",
      crops: {
        Tomato: "Tomato",
        Potato: "Potato",
        Mango: "Mango",
        Apple: "Apple",
        Other: "Other Produce",
      },
      submitBtn: "Proceed to Crop Scan",
    },

    // Scan
    scan: {
      title: "Capture Crop Photo or Select Demo",
      subtitle: "Upload a camera photo or choose one of our verified demonstration samples.",
      uploadPrompt: "Take a photo or upload crop image",
      demoTitle: "Or choose a verified demonstration sample:",
      demoPresets: {
        healthyTomato: "Healthy Tomato",
        spoiledTomato: "Spoiled / Fungal Tomato (Sunita)",
        potatoBatch: "Potato Storage Batch",
      },
      notesLabel: "Condition notes by voice or text (Optional)",
      notesPlaceholder: "e.g. It rained yesterday evening, some tomatoes have small dark spots...",
      voiceBtn: "Speak Notes (Voice)",
      analyzingTitle: "Analyzing Crop Condition...",
      step1: "Checking crop condition…",
      step2: "Estimating safe storage window…",
      step3: "Finding suitable storage…",
      disclaimer: "This is an early warning and not a certified laboratory diagnosis.",
    },

    // Results
    result: {
      title: "Crop Risk Analysis Report",
      batchSubtitle: "Batch ID",
      cropDetails: "Crop Details",
      detectedIssue: "Detected Issue",
      riskLevel: "Risk Level",
      confidence: "Model Confidence",
      safeWindow: "Safe Selling/Storage Window",
      potentialLoss: "Potential Loss Without Action",
      valueProtected: "Estimated Value Protected By Action",

      // Dual Cards
      noActionTitle: "1. If no action is taken:",
      noActionToday: "Today expected value",
      noActionTomorrow: "Tomorrow expected value",
      noAction48h: "In 48 hours expected value",

      recommendedActionTitle: "2. Recommended action:",
      actionItem1: "Sort visibly damaged produce immediately.",
      actionItem2: "Store 60 kg in a nearby available cold storage.",
      actionItem3: "Sell remaining healthy crop within 24 hours at the local market.",

      whyTitle: "Why am I seeing this? (Click to expand)",
      whyReasons: [
        "Image indicates early visible surface damage and potential fungal spots.",
        "Current ambient humidity and temperature create high spoilage acceleration risk.",
        "Tomatoes are highly perishable produce with high respiration rate.",
        "This is an early warning decision support tool and not a laboratory diagnosis.",
      ],

      threeUrgentActionsTitle: "Exactly 3 Urgent Actions for You",
      urgentActions: [
        {
          num: "1",
          title: "Separate damaged tomatoes now",
          desc: "Infected produce will accelerate rot in the remaining 100 kg batch. Sort immediately.",
          priority: "Immediate",
        },
        {
          num: "2",
          title: "Reserve nearby cold storage",
          desc: "GreenFresh Cold Store has 180 kg available. Lock 60 kg space right away.",
          priority: "Urgent",
        },
        {
          num: "3",
          title: "Sell remaining healthy produce within 24 hours",
          desc: "Liquidate healthy stock at local market to capture peak value.",
          priority: "Within 24h",
        }
      ],

      findStorageBtn: "Find & Reserve Storage",
      listenHindiBtn: "Listen in Hindi",
      whatsappBtn: "Send to WhatsApp",
      krishiMitraBtn: "Talk to a Krishi Mitra",
    },

    // Storage Finder
    storage: {
      title: "Nearby Cold Storage Facilities",
      subtitle: "Live sensor-verified and operator-updated storage spaces near your village.",
      mapView: "Map View",
      listView: "List View",
      bestOptionBadge: "Best option for your crop",
      bestOptionDesc: "Available space matches your quantity and your crop is safe for 24–36 hours.",
      distance: "Distance",
      availableCapacity: "Available Capacity",
      totalCapacity: "Total Capacity",
      rate: "Price",
      perKgPerDay: "per kg / day",
      lastUpdated: "Last updated",
      bookNowBtn: "Reserve Storage Space",
      facilityFull: "Facility Full (No space available)",
      status: {
        Available: "Available",
        'Filling Fast': "Filling Fast",
        Full: "Full"
      }
    },

    // Booking Flow
    booking: {
      title: "Cold Storage Reservation",
      subtitle: "Reserve space before facility reaches capacity.",
      facility: "Selected Facility",
      farmerInfo: "Farmer Information",
      cropQuantity: "Quantity to Store (kg)",
      duration: "Storage Duration (Days)",
      daysCount: "Days",
      arrivalTime: "Expected Arrival Time",
      costSummary: "Estimated Cost Breakdown",
      ratePerDay: "Daily Rate",
      totalCost: "Total Estimated Cost",
      confirmBtn: "Send Reservation Request",
      successTitle: "Your reservation request has been sent!",
      bookingIdLabel: "Booking Reference ID",
      successNotice: "Facility operator has been alerted. You will receive an instant confirmation update.",
      viewBatchesBtn: "View Crop History",
    },

    // Farmer Batches History
    myBatches: {
      title: "My Crop Batches & History",
      subtitle: "Track your assessed harvests, risk alerts, and cold-storage booking status.",
      batchId: "Batch ID",
      quantity: "Quantity",
      risk: "Risk",
      safeWindow: "Safe Window",
      bookingStatus: "Booking Status",
      lastAction: "Last Action",
      timelineTitle: "Action & Alert Timeline",
      noBatches: "No crop assessments recorded yet.",
      checkNewBtn: "Assess New Crop",
      statuses: {
        Pending: "Pending Approval",
        Confirmed: "Confirmed",
        Rejected: "Rejected",
        Completed: "Safely Stored",
      }
    },

    // Operator Dashboard
    operator: {
      title: "Cold Storage Operator Dashboard",
      subtitle: "Real-time chamber telemetry, sensor risk analytics & reservation management.",
      totalCapacity: "Total Capacity",
      occupiedCapacity: "Occupied Capacity",
      availableCapacity: "Available Capacity",
      activeChambers: "Active Chambers",
      criticalAlerts: "Critical Alerts",
      chambersTitle: "Chamber Cold Rooms (Live Telemetry)",
      incomingReservationsTitle: "Incoming Farmer Reservations",
      acceptBtn: "Accept Booking",
      rejectBtn: "Reject",
      acceptedBadge: "Confirmed",
      tempHumidityChartTitle: "Chamber Temperature & Humidity 24-Hour Trends",
      chambers: {
        temp: "Temperature",
        humidity: "Humidity",
        spoilageRisk: "Spoilage Risk",
        status: "Status",
      }
    },

    // Alerts
    alerts: {
      title: "Active Cold Storage Alerts",
      subtitle: "Facility hazards ranked by severity with recommended corrective action.",
      criticalCount: "Critical",
      highCount: "High Risk",
      severity: "Severity",
      chamber: "Affected Chamber",
      timestamp: "Timestamp",
      actionRequired: "Recommended Engineering Action",
      acknowledgeBtn: "Acknowledge & Resolve",
      resolvedBadge: "Resolved",
      noAlerts: "All storage chambers are currently operating within safe parameters.",
    },

    // Demo Panel
    demo: {
      title: "SIH Judge Demo Control Panel",
      subtitle: "Interactive controls and real-time state simulator for live judging demonstration.",
      simulatedNotice: "Judge demonstration controls — simulated sensor feed",
      resetAllBtn: "🔄 Reset Entire Demo Data",
      triggerHumidityBtn: "💧 Trigger High Humidity Alert (Chamber B-01 -> 94%)",
      triggerFreezingBtn: "❄️ Trigger Low Temperature Alert (Chamber B-02 -> -0.5°C)",
      acceptSunitaBtn: "🤝 Accept Sunita Booking (GF-1042)",
      toggleOfflineBtn: "📶 Toggle Network Offline Mode",
      toggleLangBtn: "🌐 Toggle Hindi / English Farmer View",
      liveFeedTitle: "Simulated Live Sensor Feed (Tick every 3s)",
      quickScenariosTitle: "Judge Quick Scenarios (1-Click Jump)",
      scenario1: "1. Farmer Flow (Sunita Devi Tomato Analysis)",
      scenario2: "2. Cold Storage Finder & Booking (GF-1042)",
      scenario3: "3. Operator Dashboard & Realtime Approval",
      scenario4: "4. Storage Hazard Alerts & Resolution",
    },

    common: {
      rupees: "₹",
      kg: "kg",
      km: "km",
      hours: "hours",
      days: "days",
      back: "Go Back",
      close: "Close",
      call: "Call",
      verified: "Verified",
      prototypeNotice: "Prototype demo data",
    }
  }
};
