

// FIX: Removed file extension from import path.
import { SceneData, PresentationData } from '../sceneData';

export const healthcarePresentation: PresentationData = {
    presentationAudioUrl: '/files/healthcare%20in%20hindi.wav',
    scenes: [
    {
        "id": "sceneIntro1",
        "component": "SceneIntro",
        "title": "बिखरा हुआ डेटा। खंडित देखभाल।",
        "subtitle": `ईमेल, फोन कॉल और कागजी फॉर्म में रोगी डेटा बिखरा होने से अक्षमता, जोखिम और एक असंबद्ध रोगी अनुभव होता है।`,
        "narration": "हेल्थकेयर में, कम्युनिकेशन ज़रूरी है, लेकिन पेशेंट डेटा ईमेल्स, फ़ोन कॉल्स, और पेपर फ़ॉर्म्स में बिखरा हुआ है।",
        "media": { "type": "image", "src": "https://i.imgur.com/n6i8n1j.jpeg", "alt": "Scattered business tools" },
        "navTitle": "समस्या"
    },
    {
        "id": "sceneIntro2",
        "component": "SceneIntro",
        "title": "आपके मरीज व्हाट्सएप पर हैं।",
        "subtitle": "उस प्लेटफॉर्म पर सुरक्षित और कुशल सेवा प्रदान करके सुविधा और देखभाल के बीच की खाई को पाटें जिस पर वे भरोसा करते हैं।",
        "narration": "आपके पेशेंट्स WhatsApp पर हैं, और सुविधा चाहते हैं। आपकी प्रैक्टिस को सिक्योरिटी और एफिशिएंसी चाहिए। अब इस फ़रक को मिटाने का समय है।",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "Customer on WhatsApp" },
        "navTitle": "अवसर"
    },
    {
        "id": "scene1",
        "component": "Scene1",
        "title": "आधुनिक मरीज़ अनुभव। सुरक्षित रूप से <span class=\"text-emerald-500\">WhatsApp</span> पर।",
        "narration": "पेश है वॉटसफॉर्म: मरीज़ संचार और वर्कफ़्लो ऑटोमेशन के लिए आपका सुरक्षित, HIPAA-अनुपालक हब।",
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-fuchsia-950 dark:to-pink-950",
        "navTitle": "परिचय"
    },
    {
        "id": "sceneFormMockupHealthcare",
        "component": "SceneFormMockup",
        "title": "WhatsApp पर सिक्योर पेशेंट इनटेक।",
        "subtitle": "एन्क्रिप्टेड फ़ॉर्म्स के ज़रिए पेशेंट डिटेल्स, मेडिकल हिस्ट्री, और कंसेंट फ़ॉर्म्स कलेक्ट करें।",
        "narration": "यह सिक्योर पेशेंट इनटेक से शुरू होता है। सीधे WhatsApp के अंदर एन्क्रिप्टेड, यूज़र-फ्रेंडली फ़ॉर्म्स के ज़रिए सेंसिटिव डिटेल्स, मेडिकल हिस्ट्री, और कंसेंट फ़ॉर्म्स कलेक्ट करें, जिससे पेपरवर्क और मैनुअल एंट्री खत्म हो जाती है।",
        "gradient": "bg-gradient-to-br from-green-50 to-teal-50 dark:from-slate-900 dark:via-green-950 dark:to-teal-950",
        "navTitle": "पेशेंट इनटेक"
    },
    {
        "id": "sceneDocumentManagement",
        "component": "SceneDocumentManagement",
        "title": "कभी कोई फ़ाइल <span class=\"text-cyan-500 dark:text-sky-400\">न खोएं।</span>",
        "subtitle": "हर पेशेंट फ़ाइल को सिक्योर, परमानेंट स्टोरेज में ऑटोमेटिकली सेव करें, रिपोर्ट्स से लेकर प्रिस्क्रिप्शंस तक।",
        "narration": "वॉटसफॉर्म यह सुनिश्चित करता है कि आप कभी कोई फ़ाइल न खोएं। जबकि WhatsApp मीडिया डिलीट कर सकता है, हमारा प्लेटफ़ॉर्म हर डॉक्यूमेंट को सिक्योर, परमानेंट स्टोरेज में ऑटोमेटिकली सेव करता है—पेशेंट रिकॉर्ड्स और कंप्लायंस के लिए ज़रूरी।",
        "gradient": "bg-gradient-to-br from-cyan-50 to-sky-50 dark:from-slate-900 dark:via-cyan-950 dark:to-sky-950",
        "navTitle": "डॉक्यूमेंट सिक्योरिटी"
    },
    {
        "id": "sceneScheduling",
        "component": "SceneScheduling",
        "title": "अपॉइंटमेंट्स ऑटोमेट करें। <span class=\"text-blue-500 dark:text-indigo-400\">नो-शोज़ कम करें।</span>",
        "subtitle": "कंसल्टेशन्स बुक करें, ऑटोमेटेड रिमाइंडर्स भेजें, और शेड्यूल्स को आसानी से मैनेज करें।",
        "narration": "अपने अपॉइंटमेंट वर्कफ़्लो को ऑटोमेट करें। कंसल्टेशन्स बुक करें, आने वाले विज़िट्स और फ़ॉलो-अप्स के लिए ऑटोमेटेड रिमाइंडर्स भेजें, और नो-शोज़ कम करने और अपने स्टाफ़ को पेशेंट केयर के लिए फ़्री करने के लिए शेड्यूल्स मैनेज करें।",
        "gradient": "bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-900 dark:via-blue-950 dark:to-indigo-950",
        "media": { "type": "image", "src": "https://i.imgur.com/RkNE2yD.png", "alt": "Calendar and Scheduling Interface" },
        "navTitle": "शेड्यूलिंग"
    },
    {
        "id": "sceneCaseStudyKneexpert",
        "component": "Scene5c",
        "narration": "नीएक्सपर्ट ने वॉटसफॉर्म के साथ अपने पेशेंट ऑनबोर्डिंग को बदल दिया। WhatsApp पर रजिस्ट्रेशन ले जाकर, उन्होंने सक्सेसफुल अपॉइंटमेंट्स में 40% की बढ़ोत्तरी हासिल की और स्टाफ़ को पेशेंट केयर पर फ़ोकस करने के लिए फ़्री कर दिया।",
        "gradient": "bg-gradient-to-br from-green-50 to-teal-50 dark:from-slate-900 dark:via-green-950 dark:to-teal-950",
        "caseStudy": {
            "customer": "KneeXpert",
            "achievement": "पेशेंट ऑनबोर्डिंग में क्रांति",
            "details": [
                "**WhatsApp** पर पूरे पेशेंट रजिस्ट्रेशन प्रोसेस को ऑटोमेट किया।",
                "बुक किए गए सक्सेसफुल अपॉइंटमेंट्स में **40% की बढ़ोत्तरी** हासिल की।",
                "स्टाफ़ का वर्कलोड और मैनुअल डेटा एंट्री की ग़लतियों को काफ़ी कम किया।"
            ],
            "flow": [
                { "text": "पेशेंट इन्क्वायरी", "icon": "WhatsAppIcon" },
                { "text": "ऑटोमेटेड रजिस्ट्रेशन", "icon": "FormIcon" },
                { "text": "अपॉइंटमेंट बुक्ड", "icon": "CalendarIcon" }
            ],
            "quote": "\"वॉटसफॉर्म ने हमारे पेशेंट्स के साथ इंटरैक्शन करने का तरीक़ा बदल दिया है। रजिस्ट्रेशन प्रोसेस अब बहुत स्मूथ हो गया है।\"",
            "cite": "डॉ. ए. जोशी, नीएक्सपर्ट",
            "themeColor": "green"
        },
        "navTitle": "केस स्टडी"
    },
    {
        "id": "sceneSocialProof",
        "component": "SceneSocialProof",
        "title": "टॉप क्लिनिक्स और हॉस्पिटल्स का भरोसा।",
        "subtitle": "अग्रणी हेल्थकेयर प्रोवाइडर्स पेशेंट कम्युनिकेशन को स्ट्रीमलाइन करने के लिए वॉटसफॉर्म पर भरोसा करते हैं।",
        "narration": "उन अग्रणी हेल्थकेयर प्रोवाइडर्स में शामिल हों जो अपने सबसे ज़रूरी पेशेंट कम्युनिकेशंस के लिए वॉटसफॉर्म पर भरोसा करते हैं।",
        "gradient": "bg-gradient-to-br from-gray-50 to-slate-100 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-800",
        "navTitle": "सोशल प्रूफ़",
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
        "title": "अपनी प्रैक्टिस को मॉडर्न बनाने के लिए तैयार हैं?",
        "subtitle": "पेशेंट्स के साथ उस ऐप पर कम्युनिकेट करें जिसे वे हर दिन इस्तेमाल करते हैं और भरोसा करते हैं।",
        "narration": "वॉटसफॉर्म के साथ, आप अलग-अलग सिस्टम्स बनाना बंद कर देते हैं। आप उस एक ऐप के लिए बनाते हैं जिसे आपके पेशेंट्स इस्तेमाल करते हैं और भरोसा करते हैं। अपना 14-दिन का गाइडेड ट्रायल शुरू करें, और अपनी प्रैक्टिस को WhatsApp के अंदर लाएं।",
        "gradient": "bg-gradient-to-br from-gray-50 to-amber-50 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "शुरू करें"
    }
]};