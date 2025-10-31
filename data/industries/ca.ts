

// FIX: Removed file extension from import path.
import { SceneData, PresentationData } from '../sceneData';

export const caPresentation: PresentationData = {
    presentationAudioUrl: '/files/Ca%20in%20Hindi.wav',
    scenes: [
    {
        "id": "sceneIntro1",
        "component": "SceneIntro",
        "title": "दस्तावेजों का पीछा करना। छूटी हुई समय सीमा।",
        "subtitle": `पारंपरिक सीए प्रैक्टिस में मैनुअल फॉलो-अप और बिखरे हुए संचार का बोलबाला है, जिससे अक्षमताएं पैदा होती हैं।`,
        "narration": "क्या आप क्लाइंट्स से डॉक्यूमेंट्स मांगते-मांगते थक गए हैं?",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "बिखरे हुए बिज़नेस टूल्स" },
        "navTitle": "समस्या"
    },
    {
        "id": "sceneIntro2",
        "component": "SceneIntro",
        "title": "आपके क्लाइंट व्हाट्सएप पर हैं।",
        "subtitle": "संचार को सुव्यवस्थित करें और उस प्लेटफ़ॉर्म पर एक बेहतर सेवा प्रदान करें जिसका वे हर दिन उपयोग करते हैं।",
        "narration": "आपके क्लाइंट्स WhatsApp पर हैं। उनसे वहीं मिलें।",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "कस्टमर WhatsApp पर" },
        "navTitle": "अवसर"
    },
    {
        "id": "scene1",
        "component": "Scene1",
        "title": "आपकी ऑटोमेटेड प्रैक्टिस। अब <span class=\"text-emerald-500\">WhatsApp</span> पर।",
        "narration": "पेश है वॉटसफॉर्म: अनुपालन को सुव्यवस्थित करें, दस्तावेज़ विनिमय को सुरक्षित करें, और दुनिया के सबसे लोकप्रिय मैसेजिंग ऐप पर ग्राहकों का प्रबंधन करें।",
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-fuchsia-950 dark:to-pink-950",
        "navTitle": "परिचय"
    },
    {
        "id": "sceneFormMockupCA",
        "component": "SceneFormMockup",
        "title": "सुरक्षित क्लाइंट ऑनबोर्डिंग। <span class=\"text-blue-500 dark:text-indigo-400\">सरल।</span>",
        "subtitle": "एन्क्रिप्टेड WhatsApp फ़ॉर्म्स के ज़रिए KYC डॉक्यूमेंट्स और वित्तीय विवरण कलेक्ट करें। अब कोई लंबा ईमेल नहीं।",
        "narration": "सिक्योर WhatsApp फ़ॉर्म्स से क्लाइंट्स को आसानी से ऑनबोर्ड करें।",
        "gradient": "bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-900 dark:via-blue-950 dark:to-indigo-950",
        "navTitle": "क्लाइंट ऑनबोर्डिंग"
    },
    {
        "id": "sceneDocumentManagement",
        "component": "SceneDocumentManagement",
        "title": "आपका सुरक्षित <span class=\"text-cyan-500 dark:text-sky-400\">डिजिटल वॉल्ट।</span>",
        "subtitle": "हर क्लाइंट फ़ाइल को सुरक्षित रूप से स्टोर करें। ITRs से लेकर ऑडिट रिपोर्ट्स तक, सब कुछ परमानेंटली सेव करें।",
        "narration": "हर क्लाइंट फ़ाइल को अपने डिजिटल वॉल्ट में सुरक्षित रखें।",
        "gradient": "bg-gradient-to-br from-cyan-50 to-sky-50 dark:from-slate-900 dark:via-cyan-950 dark:to-sky-950",
        "navTitle": "डॉक्यूमेंट सुरक्षा"
    },
    {
        "id": "sceneSchedulingCA",
        "component": "SceneScheduling",
        "title": "डेडलाइन्स और <span class=\"text-green-500 dark:text-lime-400\">रिमाइंडर्स</span> को ऑटोमेट करें।",
        "subtitle": "ऑटोमेटेड रिमाइंडर्स के साथ फाइलिंग डेडलाइन कभी मिस न करें। टैक्स पेमेंट्स और डॉक्यूमेंट सबमिशन के लिए अलर्ट्स भेजें।",
        "narration": "फाइलिंग रिमाइंडर्स ऑटोमेट करें और कोई डेडलाइन मिस न करें।",
        "gradient": "bg-gradient-to-br from-green-50 to-lime-50 dark:from-slate-900 dark:via-green-950 dark:to-lime-950",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/5412431/pexels-photo-5412431.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "कैलेंडर और शेड्यूलिंग इंटरफ़ेस" },
        "navTitle": "ऑटोमेटेड रिमाइंडर्स"
    },
    {
        "id": "sceneInboxMockup",
        "component": "SceneInboxMockup",
        "title": "<span class=\"text-teal-500 dark:text-cyan-400\">क्लाइंट क्वेरीज</span> पर सहयोग करें।",
        "subtitle": "सभी क्लाइंट संचार को एक शेयर्ड इनबॉक्स में मैनेज करें। टीम मेंबर्स को क्वेरीज़ सौंपें और आसानी से ट्रैक करें।",
        "narration": "एक शेयर्ड इनबॉक्स में क्लाइंट प्रश्नों पर सहयोग करें।",
        "gradient": "bg-gradient-to-br from-cyan-50 to-teal-50 dark:from-slate-900 dark:via-cyan-950 dark:to-teal-950",
        "media": { "type": "image", "src": "https://i.imgur.com/VBEw7d7.png", "alt": "सहयोगी टीम इनबॉक्स" },
        "navTitle": "टीम इनबॉक्स"
    },
    {
        "id": "sceneCaseStudyCA",
        "component": "Scene5c",
        "narration": "केस स्टडी: मेहता एंड एसोसिएट्स ने 70% मैनुअल काम कम किया।",
        "gradient": "bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-slate-900 dark:via-indigo-950 dark:to-purple-950",
        "caseStudy": {
            "customer": "Mehta & Associates",
            "achievement": "क्लाइंट अनुपालन 50% बढ़ाया",
            "details": ["WhatsApp के ज़रिए <span class=\"font-semibold text-emerald-500 dark:text-emerald-400\">टैक्स फाइलिंग डेडलाइन्स</span> के लिए ऑटोमेटेड रिमाइंडर्स।", "<strong>मैनुअल फॉलो-अप समय को 70% तक कम किया</strong>, जिससे स्टाफ़ हाई-वैल्यू एडवाइजरी सेवाओं पर ध्यान केंद्रित कर सका।", "टीम इनबॉक्स में क्लाइंट प्रश्नों को केंद्रीकृत किया, जिससे तेज़ी से और अधिक संगठित प्रतिक्रियाएं मिलीं।"],
            "flow": [{ "text": "डेडलाइन नज़दीक", "icon": "CalendarIcon" }, { "text": "ऑटोमेटेड रिमाइंडर", "icon": "WhatsAppIcon" }, { "text": "क्लाइंट डॉक्स भेजता है", "icon": "FormIcon" }],
            "quote": `"वॉटसफॉर्म ने हमारे क्लाइंट संचार को प्रोफेशनल बना दिया है। ऑटोमेटेड रिमाइंडर्स टैक्स सीजन के दौरान एक वरदान हैं, और हमारे क्लाइंट्स सुविधा को पसंद करते हैं।"`,
            "cite": "अंकित मेहता, पार्टनर, Mehta & Associates",
            "themeColor": "indigo"
        },
        "navTitle": "केस स्टडी"
    },
    {
        "id": "sceneSocialProof",
        "component": "SceneSocialProof",
        "title": "आधुनिक अकाउंटिंग फ़र्म्स का भरोसा।",
        "subtitle": "आधुनिक CA फ़र्म्स अपनी प्रैक्टिस को कुशल बनाने के लिए वॉटसफॉर्म पर भरोसा करते हैं।",
        "narration": "वॉटसफॉर्म पर भरोसा करने वाले आधुनिक CAs में शामिल हों।",
        "gradient": "bg-gradient-to-br from-gray-50 to-slate-100 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-800",
        "navTitle": "इन पर भरोसा है",
        "logos": [
            { "name": "Kneexpert", "src": "/files/k.png", "alt": "Kneexpert Logo" },
            { "name": "JCAF", "src": "/files/j.png", "alt": "JCAF Logo" },
            { "name": "Dr. Agarwals", "src": "/files/d.png", "alt": "Dr. Agarwals Logo" },
            { "name": "Aditya Birla Capital", "src": "/files/a.png", "alt": "Aditya Birla Capital Logo" },
            { "name": "TVS", "src": "/files/t.png", "alt": "TVS Logo" }
        ]
    },
    { 
        "id": "scene6", 
        "component": "Scene6",
        "title": "अपनी प्रैक्टिस को आधुनिक बनाने के लिए तैयार हैं?",
        "subtitle": "डॉक्यूमेंट्स का पीछा करना बंद करें और सलाह देना शुरू करें। अपनी प्रैक्टिस को WhatsApp पर मैनेज करें।",
        "narration": "डॉक्यूमेंट्स का पीछा करना बंद करें। आज ही अपना ट्रायल शुरू करें।",
        "gradient": "bg-gradient-to-br from-gray-50 to-amber-50 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "शुरू करें"
    }
]};