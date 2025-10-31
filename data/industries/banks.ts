import { SceneData, PresentationData } from '../sceneData';

export const banksPresentation: PresentationData = {
  presentationAudioUrl: '/files/Bank%20In%20Hindi.wav',
  scenes: [
    {
        "id": "sceneIntroBank1",
        "component": "SceneIntro",
        "title": "पुराने सिस्टम। निराश ग्राहक।",
        "subtitle": `पारंपरिक बैंकिंग अनुभव अक्सर धीमा, असुविधाजनक और खंडित होता है, जो आधुनिक अपेक्षाओं को पूरा करने में विफल रहता है।`,
        "narration": `आज की बैंकिंग पुराने सिस्टम्स और मुश्किल डिजिटल पोर्टल्स के बीच फंसी हुई है, जिससे कस्टमर्स के लिए परेशानी होती है।`,
        "media": { "type": "image", "src": "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "बिखरे हुए बैंकिंग टूल्स" },
        "navTitle": "समस्या"
    },
    {
        "id": "sceneIntroBank2",
        "component": "SceneIntro",
        "title": "बैंकिंग का भविष्य व्हाट्सएप पर है।",
        "subtitle": "अपने ग्राहकों को उनके पसंदीदा ऐप पर त्वरित, सुरक्षित और सुविधाजनक बैंकिंग सेवाएं प्रदान करें।",
        "narration": `आपके कस्टमर्स WhatsApp पर आसान और तुरंत सर्विस चाहते हैं। अब उन्हें वहां मॉडर्न बैंकिंग देने का समय है।`,
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "कस्टमर WhatsApp पर" },
        "navTitle": "अवसर"
    },
    {
        "id": "scene1Bank",
        "component": "Scene1",
        "title": "व्हाट्सएप बैंकिंग",
        "subtitle": "आपका संपूर्ण बैंकिंग अनुभव, व्हाट्सएप के भीतर।",
        "narration": `पेश है वॉटसफॉर्म: आपके पूरे बैंकिंग अनुभव को WhatsApp के अंदर लाने के लिए सिक्योर, ऑटोमेटेड और कन्वर्सेशनल प्लेटफ़ॉर्म।`,
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "परिचय"
    },
    {
        "id": "sceneFormMockupBank",
        "component": "SceneFormMockup",
        "title": "मिनटों में अकाउंट खोलें, <span class=\"text-indigo-500 dark:text-purple-400\">घंटों में नहीं।</span>",
        "subtitle": "सिक्योर WhatsApp फ़ॉर्म के ज़रिए नए कस्टमर्स को ऑनबोर्ड करें और KYC डॉक्यूमेंट्स सीधे चैट में कलेक्ट करें।",
        "narration": `यह सिक्योर, तुरंत ऑनबोर्डिंग से शुरू होता है। नए कस्टमर्स KYC डॉक्यूमेंट्स सीधे एक एन्क्रिप्टेड WhatsApp फ़ॉर्म में अपलोड कर सकते हैं, जिससे अकाउंट खोलने का समय दिनों से मिनटों में कम हो जाता है।`,
        "gradient": "bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-slate-900 dark:via-indigo-950 dark:to-purple-950",
        "navTitle": "ऑनबोर्डिंग और KYC"
    },
    {
        "id": "sceneAIChatbotBank",
        "component": "SceneAIChatbot",
        "title": "आपका 24/7 <span class=\"text-purple-500 dark:text-fuchsia-400\">पर्सनल बैंकर।</span>",
        "subtitle": "एक AI चैटबॉट डिप्लॉय करें जो कस्टमर्स को बैलेंस चेक करने और सवालों के जवाब तुरंत पाने में मदद करे।",
        "narration": `अपने कस्टमर्स को 24/7 इंस्टेंट सर्विस दें। एक AI चैटबॉट बैलेंस इंक्वायरी, मिनी-स्टेटमेंट्स, और आम बैंकिंग सवालों को हैंडल कर सकता है, जिससे आपके स्टाफ़ को जटिल मुद्दों के लिए फ़्री किया जा सके।`,
        "gradient": "bg-gradient-to-br from-purple-50 to-fuchsia-50 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "navTitle": "AI सपोर्ट"
    },
    {
        "id": "sceneDocumentManagementBank",
        "component": "SceneDocumentManagement",
        "title": "<span class=\"text-cyan-500 dark:text-sky-400\">लोन एप्लीकेशन</span> को आसान बनाएं।",
        "subtitle": "एक गाइडेड WhatsApp फ़ॉर्म के ज़रिए लोन एप्लीकेशन और ज़रूरी डॉक्यूमेंट्स कलेक्ट करें, जिससे प्रोसेस तेज़ हो जाए।",
        "narration": `लोन एप्लीकेशन प्रोसेस को आसान बनाएं। कस्टमर्स एक इंटरैक्टिव फ़ॉर्म भर सकते हैं और सभी ज़रूरी डॉक्यूमेंट्स सीधे चैट में अपलोड कर सकते हैं, जिससे अप्रूवल टाइम में तेज़ी आती है।`,
        "gradient": "bg-gradient-to-br from-cyan-50 to-sky-50 dark:from-slate-900 dark:via-cyan-950 dark:to-sky-950",
        "navTitle": "लोन ओरिजिनेशन"
    },
    {
        "id": "sceneCaseStudyBank",
        "component": "Scene5c",
        "narration": `कैपिटल बैंक ने लोन एप्लीकेशन के लिए वॉटसफॉर्म का इस्तेमाल करके अपने एप्लीकेशन टाइम को 70% कम कर दिया और लीड-टू-कन्वर्जन रेट में सुधार किया, यह सब कुछ एक सिक्योर WhatsApp एनवायरनमेंट में।`,
        "gradient": "bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-slate-900 dark:via-indigo-950 dark:to-purple-950",
        "caseStudy": {
            "customer": "Capital Bank",
            "achievement": "लोन एप्लीकेशन टाइम में 70% की कमी",
            "details": [
                "भारी वेब फ़ॉर्म्स को एक इंटरैक्टिव <span class=\"font-semibold text-indigo-500 dark:text-indigo-400\">WhatsApp लोन एप्लीकेशन</span> से बदला।",
                "डॉक्यूमेंट कलेक्शन और शुरुआती वेरिफिकेशन को ऑटोमेट किया, <strong>प्रोसेसिंग टाइम को दिनों से घंटों में कम करते हुए</strong>।",
                "लीड डेटा को सीधे उनके कोर बैंकिंग CRM में सिंक किया, जिससे लोन ऑफ़िसर्स को तुरंत क्वालिफाइड लीड्स मिले।"
            ],
            "flow": [
                { "text": "कस्टमर इन्क्वायरी करता है", "icon": "WhatsAppIcon" },
                { "text": "एप्लीकेशन फ़ॉर्म भरता है", "icon": "FormIcon" },
                { "text": "CRM में लीड", "icon": "CrmIcon" }
            ],
            "quote": `"वॉटसफॉर्म ने हमारे रिटेल बैंकिंग के लिए एक नया आयाम स्थापित किया है। हम पहले से कहीं ज़्यादा तेज़ी से लोन्स क्वालिफ़ाई और प्रोसेस कर रहे हैं, सब कुछ उस प्लेटफ़ॉर्म पर जिसे हमारे कस्टमर्स पसंद करते हैं।"`,
            "cite": "डिजिटल स्ट्रैटेजी हेड, कैपिटल बैंक",
            "themeColor": "indigo"
        },
        "navTitle": "केस स्टडी"
    },
    {
        "id": "scene6Bank",
        "component": "Scene6",
        "title": "बैंकिंग का भविष्य बनाने के लिए तैयार हैं?",
        "subtitle": "कस्टमर्स को पुराने सिस्टम्स पर मजबूर करना बंद करें। उस प्लेटफ़ॉर्म पर सुविधाजनक, सुरक्षित सर्विस प्रदान करें जिस पर वे हर दिन भरोसा करते हैं।",
        "narration": `कस्टमर्स को पुराने सिस्टम्स से परेशान करना बंद करें। उस एक ऐप पर सुविधाजनक, सुरक्षित सर्विस प्रदान करें जिस पर वे भरोसा करते हैं। अपना ट्रायल शुरू करें और अपनी बैंकिंग को WhatsApp के अंदर लाएं।`,
        "gradient": "bg-gradient-to-br from-gray-50 to-amber-50 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "शुरू करें"
    }
]};