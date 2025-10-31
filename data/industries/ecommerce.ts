

// FIX: Removed file extension from import path.
import { SceneData, PresentationData } from '../sceneData';

export const ecommercePresentation: PresentationData = {
    presentationAudioUrl: '/files/ecommrce%20in%20hindi.wav',
    scenes: [
    {
        "id": "sceneIntro1",
        "component": "SceneIntro",
        "title": "आपका सेल्स फ़नल लीक हो रहा है।",
        "subtitle": `ग्राहक आपकी वेबसाइट से चले जाते हैं, कार्ट छोड़ देते हैं, और आपके मार्केटिंग ईमेल पढ़े नहीं जाते, जिससे राजस्व का नुकसान होता है।`,
        "narration": "आपका सेल्स फ़नल लीक हो रहा है। कस्टमर्स आपकी वेबसाइट से चले जाते हैं, कार्ट्स छोड़ देते हैं, और आपके मार्केटिंग ईमेल्स पढ़े नहीं जाते।",
        "media": { "type": "image", "src": "https://i.imgur.com/n6i8n1j.jpeg", "alt": "Scattered business tools" },
        "navTitle": "समस्या"
    },
    {
        "id": "sceneIntro2",
        "component": "SceneIntro",
        "title": "आपके ग्राहक व्हाट्सएप पर रहते हैं।",
        "subtitle": "उन्हें एक अलग चैनल पर ले जाना बंद करें। उस ऐप के अंदर बेचना शुरू करें जिसे वे हर दिन इस्तेमाल करते हैं।",
        "narration": "आपके कस्टमर्स WhatsApp पर रहते हैं। अब उन्हें वहां से दूर ले जाना बंद करें और उन्हें उसके अंदर ही बेचना शुरू करें।",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "Customer on WhatsApp" },
        "navTitle": "अवसर"
    },
    {
        "id": "scene1",
        "component": "Scene1",
        "narration": "पेश है वॉटसफॉर्म: WhatsApp पर कस्टमर्स को बेचने, सपोर्ट करने, और री-एंगेज करने के लिए कंप्लीट कन्वर्सेशनल कॉमर्स प्लेटफ़ॉर्म।",
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-fuchsia-950 dark:to-pink-950",
        "navTitle": "परिचय"
    },
    {
        "id": "sceneFormMockupEcommerce",
        "component": "SceneFormMockup",
        "title": "कन्वर्सेशनल कॉमर्स जो <span class=\"text-rose-500 dark:text-pink-400\">कन्वर्ट करता है।</span>",
        "subtitle": "स्मूथ, इन-चैट फ़ॉर्म्स के ज़रिए ऑर्डर्स कैप्चर करें जो कंप्लीशन रेट्स को बढ़ाता है।",
        "narration": "चैट्स को चेकआउट्स में बदलें। वॉटसफॉर्म के साथ, आप आसान इन-चैट फ़ॉर्म्स के ज़रिए ऑर्डर्स कैप्चर कर सकते हैं, पेमेंट्स प्रोसेस कर सकते हैं, और कस्टमर प्रेफरेंसेज जमा कर सकते हैं, जिससे कन्वर्जन रेट्स नाटकीय रूप से बढ़ जाते हैं।",
        "gradient": "bg-gradient-to-br from-rose-50 to-pink-50 dark:from-slate-900 dark:via-rose-950 dark:to-pink-950",
        "navTitle": "सेल्स"
    },
    {
        "id": "sceneAIChatbot",
        "component": "SceneAIChatbot",
        "title": "<span class=\"text-purple-500 dark:text-fuchsia-400\">AI एजेंट्स</span> के साथ कार्ट्स रिकवर करें।",
        "subtitle": "छोड़े गए कार्ट्स पर ऑटोमेटिकली फ़ॉलो अप करने और यूज़र्स को 24/7 चेकआउट के लिए गाइड करने के लिए AI चैटबॉट्स डिप्लॉय करें।",
        "narration": "छोड़े गए कार्ट्स पर ऑटोमेटिकली फ़ॉलो अप करने के लिए AI चैटबॉट्स डिप्लॉय करें। वे प्रोडक्ट के सवालों के जवाब दे सकते हैं, डिस्काउंट्स ऑफ़र कर सकते हैं, और यूज़र्स को चेकआउट के लिए गाइड कर सकते हैं, जिससे आपका रिकवरी रेट बढ़ जाता है।",
        "gradient": "bg-gradient-to-br from-purple-50 to-fuchsia-50 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "navTitle": "कार्ट रिकवरी"
    },
    {
        "id": "sceneDripCampaigns",
        "component": "SceneDripCampaigns",
        "title": "<span class=\"text-amber-500 dark:text-orange-400\">ऑटोपायलट</span> पर री-एंगेज और अपसेल करें।",
        "subtitle": "वन-टाइम बायर्स को लॉयल कस्टमर्स में बदलने के लिए ऑटोमेटेड फ़ॉलो-अप्स और पर्सनलाइज़्ड ऑफ़र्स भेजें।",
        "narration": "वन-टाइम बायर्स को लॉयल कस्टमर्स में बदलें। लाइफ़टाइम वैल्यू बढ़ाने के लिए ऑटोमेटेड पोस्ट-परचेज़ फ़ॉलो-अप्स भेजें, न्यू अराइवल्स ब्रॉडकास्ट करें, और पर्सनलाइज़्ड प्रमोशनल कैंपेन्स चलाएं।",
        "gradient": "bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-900 dark:via-amber-950 dark:to-orange-950",
        "navTitle": "री-एंगेजमेंट"
    },
     {
        "id": "sceneInboxMockup",
        "component": "SceneInboxMockup",
        "title": "<span class=\"text-teal-500 dark:text-cyan-400\">एक इनबॉक्स</span> में 5-स्टार सपोर्ट।",
        "subtitle": "एक सिंगल टीम इनबॉक्स से ऑर्डर इन्क्वायरीज़, रिटर्न्स, और सपोर्ट रिक्वेस्ट्स मैनेज करें।",
        "narration": "एक टीम इनबॉक्स से 5-स्टार सपोर्ट प्रदान करें। ऑर्डर इन्क्वायरीज़, रिटर्न्स, और सभी कस्टमर कम्युनिकेशन को मैनेज करें ताकि फ़ास्ट, पर्सनलाइज़्ड सर्विस दे सकें जो लॉयल्टी बनाता है।",
        "gradient": "bg-gradient-to-br from-cyan-50 to-teal-50 dark:from-slate-900 dark:via-cyan-950 dark:to-teal-950",
        "media": { "type": "image", "src": "https://i.imgur.com/VBEw7d7.png", "alt": "E-commerce के लिए Collaborative Team Inbox" },
        "navTitle": "सपोर्ट"
    },
    {
        "id": "sceneCaseStudyEcommerce",
        "component": "Scene5c",
        "narration": "ई-कॉमर्स ब्रांड्स वॉटसफॉर्म का इस्तेमाल करके सीधे WhatsApp में छोड़े गए कार्ट्स को रिकवर कर रहे हैं, जिससे रिकवर्ड सेल्स में 25% की बढ़ोत्तरी हुई है। यह कन्वर्सेशनल कॉमर्स है जो कन्वर्ट करता है।",
        "gradient": "bg-gradient-to-br from-rose-50 to-pink-50 dark:from-slate-900 dark:via-rose-950 dark:to-pink-950",
        "caseStudy": {
            "customer": "Glow & Co.",
            "achievement": "कन्वर्सेशनल कॉमर्स के साथ सेल्स बढ़ाना",
            "details": ["<span class=\"font-semibold text-emerald-500 dark:text-emerald-400\">WhatsApp</span> पर ऑटोमेटेड एबंडंड कार्ट रिकवरी फ़्लोज़ इम्प्लीमेंट किए।", "रिकवर्ड कार्ट्स से कन्वर्जन्स में <strong>25% की बढ़ोत्तरी</strong> देखी।", "इंस्टेंट, पर्सनलाइज़्ड रिमाइंडर्स के साथ कस्टमर एक्सपीरियंस को बेहतर बनाया।"],
            "flow": [{ "text": "कार्ट छोड़ दिया", "icon": "WhatsAppIcon" }, { "text": "ऑटोमेटेड रिमाइंडर", "icon": "CrmIcon" }, { "text": "खरीदारी पूरी हुई", "icon": "FormIcon" }],
            "quote": "\"वॉटसफॉर्म ने हमारे WhatsApp को एक रेवेन्यू मशीन बना दिया। एबंडंड कार्ट वर्कफ़्लो हमारे D2C ब्रांड के लिए एक गेम-चेंजर है।\"",
            "cite": "फाउंडर, Glow & Co.",
            "themeColor": "purple"
        },
        "navTitle": "केस स्टडी"
    },
    {
        "id": "sceneSocialProof",
        "component": "SceneSocialProof",
        "title": "टॉप D2C और ई-कॉमर्स ब्रांड्स का भरोसा।",
        "subtitle": "सबसे तेज़ी से बढ़ने वाले ऑनलाइन रिटेलर्स WhatsApp पर सेल्स बढ़ाने के लिए वॉटसफॉर्म का इस्तेमाल करते हैं।",
        "narration": "उन सबसे तेज़ी से बढ़ने वाले ऑनलाइन ब्रांड्स में शामिल हों जो WhatsApp पर सेल्स बढ़ाने के लिए वॉटसफॉर्म का इस्तेमाल करते हैं।",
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
        "title": "कन्वर्सेशन्स को कन्वर्जन्स में बदलने के लिए तैयार हैं?",
        "subtitle": "अपनी वेबसाइट पर कस्टमर्स को खोना बंद करें। उस ऐप पर बेचना शुरू करें जिसे वे दिन में 50 बार खोलते हैं।",
        "narration": "वॉटसफॉर्म के साथ, आप रुकावट के कारण कस्टमर्स को खोना बंद कर देते हैं। आप उस ऐप पर बेचना शुरू करते हैं जिसे वे दिन में 50 बार खोलते हैं। अपना 14-दिन का गाइडेड ट्रायल शुरू करें, और WhatsApp पर अपना ई-कॉमर्स साम्राज्य बनाएं।",
        "gradient": "bg-gradient-to-br from-gray-50 to-amber-50 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "शुरू करें"
    }
]};