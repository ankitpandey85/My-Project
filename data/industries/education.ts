

// FIX: Removed file extension from import path.
import { SceneData, PresentationData } from '../sceneData';

export const educationPresentation: PresentationData = {
    presentationAudioUrl: '/files/education%20in%20hindi.wav',
    scenes: [
    {
        "id": "sceneIntro1",
        "component": "SceneIntro",
        "title": "बिखरा हुआ संचार। छूटे हुए अवसर।",
        "subtitle": `अनाड़ी पोर्टल, ईमेल और फोन कॉल छात्रों और अभिभावकों के लिए निराशा पैदा करते हैं, जिससे नामांकन कम हो जाता है।`,
        "narration": "स्टूडेंट और पेरेंट कम्युनिकेशन पोर्टल्स, ईमेल्स, और फ़ोन कॉल्स में बिखरे हुए हैं, जिससे कन्फ्यूजन और देरी होती है।",
        "media": { "type": "image", "src": "https://i.imgur.com/n6i8n1j.jpeg", "alt": "Scattered business tools" },
        "navTitle": "समस्या"
    },
    {
        "id": "sceneIntro2",
        "component": "SceneIntro",
        "title": "आपका पूरा छात्र निकाय व्हाट्सएप पर है।",
        "subtitle": "उनसे वहीं मिलें जहां वे हैं, एक ऐसे मंच के साथ जो आधुनिक शिक्षा के लिए बनाया गया है ताकि जुड़ाव बढ़ाया जा सके और प्रक्रियाओं को सुव्यवस्थित किया जा सके।",
        "narration": "आपके सभी स्टूडेंट्स WhatsApp पर हैं। अब उनसे वहाँ मिलने का समय है, एक मॉडर्न एजुकेशन के लिए बनाए गए प्लेटफ़ॉर्म के साथ।",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "Customer on WhatsApp" },
        "navTitle": "अवसर"
    },
    {
        "id": "scene1",
        "component": "Scene1",
        "narration": "पेश है वॉटसफॉर्म: स्टूडेंट एडमिशंस, एंगेजमेंट, और कम्युनिकेशन के लिए ऑल-इन-वन प्लेटफ़ॉर्म, सीधे WhatsApp के अंदर।",
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-fuchsia-950 dark:to-pink-950",
        "navTitle": "परिचय"
    },
    {
        "id": "sceneFormMockupEducation",
        "component": "SceneFormMockup",
        "title": "एडमिशंस और <span class=\"text-indigo-500 dark:text-purple-400\">रजिस्ट्रेशन को आसान बनाएं।</span>",
        "subtitle": "इंटरैक्टिव WhatsApp फ़ॉर्म्स के ज़रिए आसानी से एप्लीकेशंस, डॉक्यूमेंट्स, और फ़ीस कलेक्ट करें।",
        "narration": "एजुकेशन के लिए, वॉटसफॉर्म एडमिशंस को आसान बनाता है। इंटरैक्टिव WhatsApp फ़ॉर्म्स के ज़रिए एप्लीकेशंस, डॉक्यूमेंट्स, और फ़ीस कलेक्ट करें, जिससे रुकावट कम होती है और कंप्लीशन रेट्स बढ़ते हैं।",
        "gradient": "bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-slate-900 dark:via-indigo-950 dark:to-purple-950",
        "navTitle": "एडमिशंस"
    },
    {
        "id": "sceneAIChatbotEducation",
        "component": "SceneAIChatbot",
        "title": "भावी स्टूडेंट्स के लिए <span class=\"text-purple-500 dark:text-fuchsia-400\">24/7 सपोर्ट।</span>",
        "subtitle": "आम सवालों के जवाब देने और लीड्स क्वालिफ़ाई करने के लिए एक AI चैटबॉट डिप्लॉय करें, जब आपका ऑफ़िस बंद हो तब भी।",
        "narration": "24/7 तुरंत जवाब प्रदान करें। हमारे AI चैटबॉट्स कोर्सेज़, फ़ीस, और एडमिशन डेडलाइन्स के बारे में हज़ारों सवालों को हैंडल कर सकते हैं, यह सुनिश्चित करते हुए कि कोई भी पोटेंशियल स्टूडेंट इंतज़ार न करे।",
        "gradient": "bg-gradient-to-br from-purple-50 to-fuchsia-50 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "navTitle": "एडमिशन के लिए AI"
    },
    {
        "id": "sceneDripCampaigns",
        "component": "SceneDripCampaigns",
        "title": "<span class=\"text-amber-500 dark:text-orange-400\">ऑटोपायलट</span> पर स्टूडेंट्स को एंगेज करें।",
        "subtitle": "डेडलाइन्स, कोर्स अपडेट्स, और इवेंट्स के लिए ऑटोमेटेड रिमाइंडर्स भेजें। भावी स्टूडेंट्स को नर्चर करें।",
        "narration": "ऑटोपायलट पर स्टूडेंट्स को एंगेज करें। डेडलाइन्स के लिए ऑटोमेटेड रिमाइंडर्स भेजें, कैंपस न्यूज़ ब्रॉडकास्ट करें, और भावी स्टूडेंट्स को पर्सनलाइज़्ड मेसेजेज़ के साथ नर्चर करें।",
        "gradient": "bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-900 dark:via-amber-950 dark:to-orange-950",
        "navTitle": "एंगेजमेंट"
    },
    {
        "id": "sceneCaseStudyJcaf",
        "component": "Scene5c",
        "narration": "JCAF ने अपने पूरे एडमिशंस वर्कफ़्लो को ऑटोमेट किया, जिससे मैनुअल फ़ॉलो-अप्स में 60% की कमी आई और उनकी टीम को सबसे ज़रूरी चीज़ पर फ़ोकस करने का मौक़ा मिला: स्टूडेंट एंगेजमेंट।",
        "gradient": "bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-slate-900 dark:via-indigo-950 dark:to-purple-950",
        "caseStudy": {
            "customer": "JCAF",
            "achievement": "ऑटोमेशन के साथ एडमिशंस को आसान बनाना",
            "details": ["<span class=\"font-semibold text-emerald-500 dark:text-emerald-400\">WhatsApp</span> पर स्टूडेंट एडमिशन और डॉक्यूमेंट कलेक्शन को ऑटोमेट किया।", "मैनुअल फ़ॉलो-अप के प्रयासों में <strong>60% की कमी</strong> हासिल की।", "एडमिशंस टीम को हाई-वैल्यू स्टूडेंट इंटरैक्शन के लिए फ़्री किया।"],
            "flow": [{ "text": "स्टूडेंट इन्क्वायरी", "icon": "WhatsAppIcon" }, { "text": "ऑटोमेटेड फ़ॉर्म", "icon": "FormIcon" }, { "text": "एडमिशन कन्फर्म्ड", "icon": "UserIcon" }],
            "quote": "\"WhatsApp पर हमारे एडमिशंस को ऑटोमेट करना एक गेम-चेंजर था। हम एप्लीकेशंस तेज़ी से प्रोसेस करते हैं और स्टूडेंट्स के साथ कनेक्ट करने के लिए ज़्यादा समय मिलता है।\"",
            "cite": "एडमिशंस हेड, JCAF",
            "themeColor": "indigo"
        },
        "navTitle": "केस स्टडी"
    },
    {
        "id": "sceneSocialProof",
        "component": "SceneSocialProof",
        "title": "अग्रणी यूनिवर्सिटीज़ और स्कूल्स का भरोसा।",
        "subtitle": "शिक्षण संस्थान अपने स्टूडेंट्स के साथ बेहतर रिश्ते बनाने के लिए वॉटसफॉर्म का इस्तेमाल करते हैं।",
        "narration": "उन अग्रणी शिक्षण संस्थानों में शामिल हों जो अपने स्टूडेंट कम्युनिकेशन को मॉडर्न बनाने के लिए वॉटसफॉर्म पर भरोसा करते हैं।",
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
        "title": "एक स्मार्टर कैंपस बनाने के लिए तैयार हैं?",
        "subtitle": "अपने स्टूडेंट्स को उस प्लेटफ़ॉर्म पर एंगेज करें जिसे वे हर दिन इस्तेमाल करते हैं।",
        "narration": "वॉटसफॉर्म के साथ, आप क्लंकी पोर्टल्स मैनेज करना बंद कर देते हैं। आप स्टूडेंट्स को उस ऐप पर एंगेज करते हैं जिसे वे लगातार इस्तेमाल करते हैं। अपना 14-दिन का गाइडेड ट्रायल शुरू करें, और अपने संस्थान को WhatsApp के अंदर लाएं।",
        "gradient": "bg-gradient-to-br from-gray-50 to-amber-50 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "शुरू करें"
    }
]};