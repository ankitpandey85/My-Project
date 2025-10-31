

// FIX: Removed file extension from import path.
import { SceneData, PresentationData } from '../sceneData';

export const realEstatePresentation: PresentationData = {
    presentationAudioUrl: '/files/real%20estate%20in%20hindi.wav',
    scenes: [
    {
        "id": "sceneIntro1",
        "component": "SceneIntro",
        "title": "धीमी लीड्स। ठंडे सौदे।",
        "subtitle": "पोर्टल, कॉल और ईमेल से लीड्स को मैनेज करने से अवसर चूक जाते हैं और डील ठंडी पड़ जाती हैं।",
        "narration": "रियल एस्टेट में, स्पीड सब कुछ है। लेकिन आप पोर्टल्स, कॉल्स, और ईमेल्स से लीड्स को जगल करने में फंसे हुए हैं, जबकि डील्स ठंडे पड़ जाते हैं।",
        "media": { "type": "image", "src": "https://i.imgur.com/n6i8n1j.jpeg", "alt": "बिखरे हुए बिज़नेस टूल्स" },
        "navTitle": "समस्या"
    },
    {
        "id": "sceneIntro2",
        "component": "SceneIntro",
        "title": "आपके क्लाइंट्स व्हाट्सएप पर हैं।",
        "subtitle": "तुरंत जुड़ने के लिए तैयार हैं। वहां डील क्लोज करें जहां बातचीत हो रही है।",
        "narration": "आपके क्लाइंट्स WhatsApp पर हैं, तुरंत एंगेज होने के लिए तैयार। अब वहां डील्स क्लोज़ करने का समय है जहां बात हो रही है।",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "कस्टमर WhatsApp पर" },
        "navTitle": "अवसर"
    },
    {
        "id": "scene1",
        "component": "Scene1",
        "narration": "पेश है वॉटसफॉर्म: रियल एस्टेट एजेंट्स के लिए लीड्स कैप्चर करने, क्लाइंट्स को नर्चर करने, और WhatsApp पर तेज़ी से डील्स क्लोज़ करने के लिए अल्टीमेट प्लेटफ़ॉर्म।",
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-fuchsia-950 dark:to-pink-950",
        "navTitle": "परिचय"
    },
    {
        "id": "sceneFormMockupRealEstate",
        "component": "SceneFormMockup",
        "title": "<span class=\"text-sky-500 dark:text-blue-400\">तुरंत</span> लीड्स कैप्चर और क्वालिफ़ाई करें।",
        "subtitle": "अपनी लिस्टिंग्स पर एक WhatsApp QR कोड लगाएं। भावी खरीदार स्कैन करके तुरंत एक प्री-क्वालिफिकेशन फ़ॉर्म भर सकते हैं।",
        "narration": "रियल एस्टेट के लिए, यह सब तुरंत लीड कैप्चर से शुरू होता है। भावी खरीदार आपकी लिस्टिंग पर एक QR कोड स्कैन करते हैं और तुरंत एक कन्वर्सेशन शुरू करते हैं, सेकंड्स में एक क्वालिफिकेशन फ़ॉर्म भरते हुए।",
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-sky-950 dark:to-blue-950",
        "navTitle": "लीड कैप्चर"
    },
    {
        "id": "sceneAIChatbotRealEstate",
        "component": "SceneAIChatbot",
        "title": "आपका 24/7 वर्चुअल <span class=\"text-purple-500 dark:text-fuchsia-400\">असिस्टेंट।</span>",
        "subtitle": "एक AI चैटबॉट को शुरुआती पूछताछ हैंडल करने, व्यूइंग्स शेड्यूल करने, और आम सवालों के जवाब देने दें।",
        "narration": "आपका AI-पावर्ड वर्चुअल असिस्टेंट चौबीसों घंटे काम करता है। यह शुरुआती पूछताछ हैंडल करता है, व्यूइंग्स शेड्यूल करता है, और प्रॉपर्टी FAQs का जवाब देता है, यह सुनिश्चित करते हुए कि आप कभी कोई लीड न मिस करें।",
        "gradient": "bg-gradient-to-br from-purple-50 to-fuchsia-50 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "navTitle": "AI असिस्टेंट"
    },
    {
        "id": "sceneDripCampaigns",
        "component": "SceneDripCampaigns",
        "title": "<span class=\"text-amber-500 dark:text-orange-400\">ऑटोपायलट</span> पर बायर्स को नर्चर करें।",
        "subtitle": "अपने पाइपलाइन में नए लिस्टिंग अलर्ट्स और मार्केट इनसाइट्स ऑटोमेटिकली भेजें ताकि क्लाइंट्स एंगेज्ड रहें।",
        "narration": "अपने लीड्स को ऑटोमेटिकली नर्चर करें। ड्रिप कैंपेन के ज़रिए नए लिस्टिंग अलर्ट्स, प्राइस अपडेट्स, और लोकल मार्केट इनसाइट्स भेजें, हर पोटेंशियल बायर के दिमाग में सबसे ऊपर रहते हुए।",
        "gradient": "bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-900 dark:via-amber-950 dark:to-orange-950",
        "navTitle": "क्लाइंट नर्चरिंग"
    },
    {
        "id": "sceneCaseStudyRealEstate",
        "component": "Scene5c",
        "narration": "एक अग्रणी ब्रोकरेज फ़र्म ने वॉटसफॉर्म का इस्तेमाल करके लीड क्वालिफिकेशन और फॉलो-अप को ऑटोमेट किया, जिसके परिणामस्वरूप शेड्यूल किए गए प्रॉपर्टी व्यूइंग्स में 30% की बढ़ोतरी हुई और सेल्स साइकिल तेज़ी से पूरा हुआ।",
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-sky-950 dark:to-blue-950",
        "caseStudy": {
            "customer": "Prestige Properties",
            "achievement": "सेल्स साइकिल को तेज़ी देना",
            "details": ["<span class=\"font-semibold text-emerald-500 dark:text-emerald-400\">WhatsApp</span> पर प्रॉपर्टी पोर्टल्स से लीड क्वालिफिकेशन को ऑटोमेट किया।", "शेड्यूल किए गए प्रॉपर्टी व्यूइंग्स में <strong>30% की बढ़ोतरी</strong> हासिल की।", "सभी क्लाइंट डेटा को सीधे उनके CRM में सिंक किया, मैनुअल एंट्री को खत्म करते हुए।"],
            "flow": [{ "text": "पोर्टल इंक्वायरी", "icon": "WhatsAppIcon" }, { "text": "AI क्वालिफिकेशन", "icon": "FormIcon" }, { "text": "एजेंट को अलर्ट", "icon": "CrmIcon" }],
            "quote": "\"वॉटसफॉर्म हमारा गुप्त हथियार बन गया है। हम लीड्स को तेज़ी से एंगेज करते हैं, और हमारे एजेंट्स हाई-इंटेंट क्लाइंट्स पर फ़ोकस कर सकते हैं। यह एक ज़रूरी चीज़ है।\"",
            "cite": "सेल्स डायरेक्टर, Prestige Properties",
            "themeColor": "emerald"
        },
        "navTitle": "केस स्टडी"
    },
    {
        "id": "sceneSocialProof",
        "component": "SceneSocialProof",
        "title": "टॉप एजेंट्स और ब्रोकरेज का भरोसा।",
        "subtitle": "हाई-परफॉर्मिंग रियल एस्टेट प्रोफेशनल्स अपने सेल्स प्रोसेस को स्ट्रीमलाइन करने के लिए वॉटसफॉर्म चुनते हैं।",
        "narration": "उन हाई-परफॉर्मिंग रियल एस्टेट प्रोफेशनल्स में शामिल हों जो ज़्यादा डील्स क्लोज़ करने के लिए वॉटसफॉर्म का इस्तेमाल करते हैं।",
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
        "title": "डील्स तेज़ी से क्लोज़ करने के लिए तैयार हैं?",
        "subtitle": "ठंडे लीड्स का पीछा करना बंद करें। रिश्ते बनाएं और उस ऐप पर डील्स क्लोज़ करें जिसे आपके क्लाइंट्स पसंद करते हैं।",
        "narration": "वॉटसफॉर्म के साथ, आप ठंडे लीड्स का पीछा करना बंद कर देते हैं। आप उस ऐप पर रिश्ते बनाते हैं जिसे आपके क्लाइंट्स पसंद करते हैं। अपना 14-दिन का गाइडेड ट्रायल शुरू करें, और अपने रियल एस्टेट बिज़नेस को WhatsApp के अंदर लाएं।",
        "gradient": "bg-gradient-to-br from-gray-50 to-amber-50 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "शुरू करें"
    }
]};