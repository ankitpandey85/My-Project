

// FIX: Removed file extension from import path.
import { SceneData, PresentationData } from '../sceneData';

export const insurancePresentation: PresentationData = {
    presentationAudioUrl: '/files/insourance%20in%20hindi.wav',
    scenes: [
    {
        "id": "sceneIntroIns1",
        "component": "SceneIntro",
        "title": "कागजी कार्रवाई। लंबे चक्र।",
        "subtitle": `बीमा उद्योग धीमी प्रक्रियाओं और अवैयक्तिक संचार से बाधित है, जिससे ग्राहक अनुभव खराब होता है।`,
        "narration": "इंश्योरेंस इंडस्ट्री पेपरवर्क, लंबे क्लेम साइकल्स, और इंपर्सनल कम्युनिकेशन में उलझा हुआ है।",
        "media": { "type": "image", "src": "/files/scaterd%20tools.jpeg", "alt": "Bikhre hue insurance tools" },
        "navTitle": "समस्या"
    },
    {
        "id": "sceneIntroIns2",
        "component": "SceneIntro",
        "title": "आपके पॉलिसीधारक व्हाट्सएप पर हैं।",
        "subtitle": "जब यह सबसे ज्यादा मायने रखता है, तो उस प्लेटफॉर्म पर त्वरित और व्यक्तिगत सेवा प्रदान करें जिस पर वे भरोसा करते हैं।",
        "narration": "आपके पॉलिसीहोल्डर्स WhatsApp पर हैं, और वे तुरंत सर्विस की उम्मीद करते हैं, ख़ास कर जब यह सबसे ज़रूरी हो।",
        "media": { "type": "image", "src": "/files/customers_wa.jpeg", "alt": "Customer on WhatsApp" },
        "navTitle": "अवसर"
    },
    {
        "id": "scene1Ins",
        "component": "Scene1",
        "narration": "पेश है वॉटसफॉर्म: पॉलिसीज़ बेचने, क्लेम्स मैनेज करने, और कस्टमर्स को सपोर्ट करने के लिए प्लेटफ़ॉर्म—सब कुछ WhatsApp के अंदर।",
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "परिचय"
    },
    {
        "id": "sceneFormMockupIns",
        "component": "SceneFormMockup",
        "title": "मिनटों में कोट्स जनरेट करें और पॉलिसीज़ बेचें।",
        "subtitle": "इंटरैक्टिव फ़ॉर्म्स के साथ प्रॉस्पेक्टिव क्लाइंट्स को एंगेज करें और तुरंत कोट्स जनरेट करें।",
        "narration": "सीधे चैट में पॉलिसीज़ बेचकर शुरुआत करें। प्रॉस्पेक्ट्स को इंटरैक्टिव फ़ॉर्म्स के साथ एंगेज करें जो उनकी ज़रूरतों को कैप्चर करते हैं, तुरंत कोट्स जनरेट करते हैं, और लीड्स को पॉलिसीहोल्डर्स में कन्वर्ट करते हैं।",
        "gradient": "bg-gradient-to-br from-rose-50 to-pink-50 dark:from-slate-900 dark:via-rose-950 dark:to-pink-950",
        "navTitle": "पॉलिसी सेल्स"
    },
    {
        "id": "sceneDocumentManagementIns",
        "component": "SceneDocumentManagement",
        "title": "तुरंत और आसान <span class=\"text-cyan-500 dark:text-sky-400\">क्लेम सबमिशन।</span>",
        "subtitle": "पॉलिसीहोल्डर्स को फर्स्ट नोटिस ऑफ़ लॉस (FNOL) फ़ाइल करने और सीधे एक्सीडेंट सीन से डॉक्यूमेंट्स अपलोड करने दें।",
        "narration": "अपने क्लेम्स प्रोसेस को बदलें। पॉलिसीहोल्डर्स को सीधे WhatsApp के अंदर से, अपने फ़ोन से तुरंत सभी ज़रूरी डॉक्यूमेंट्स और फ़ोटोज़ अपलोड करने और क्लेम्स फ़ाइल करने की अनुमति दें।",
        "gradient": "bg-gradient-to-br from-cyan-50 to-sky-50 dark:from-slate-900 dark:via-cyan-950 dark:to-sky-950",
        "navTitle": "क्लेम्स प्रोसेसिंग"
    },
    {
        "id": "sceneDripCampaignsIns",
        "component": "SceneDripCampaigns",
        "title": "रिन्यूअल्स और <span class=\"text-amber-500 dark:text-orange-400\">रिमाइंडर्स को ऑटोमेट करें।</span>",
        "subtitle": "ऑटोमेटेड प्रीमियम रिमाइंडर्स और पर्सनलाइज़्ड रिन्यूअल ऑफ़र्स भेजकर रिटेंशन बढ़ाएं।",
        "narration": "अपने रिटेंशन रेट्स को बढ़ाएं। ड्रिप कैंपेन्स के ज़रिए ऑटोमेटेड प्रीमियम रिमाइंडर्स और पर्सनलाइज़्ड रिन्यूअल ऑफ़र्स भेजें, यह सुनिश्चित करते हुए कि आप रिन्यूअल के समय कभी कस्टमर न खोएं।",
        "gradient": "bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-900 dark:via-amber-950 dark:to-orange-950",
        "navTitle": "रिन्यूअल्स"
    },
    {
        "id": "sceneAIChatbotIns",
        "component": "SceneAIChatbot",
        "title": "<span class=\"text-purple-500 dark:text-fuchsia-400\">AI क्लेम्स एजेंट</span> के साथ 24/7 सपोर्ट।",
        "subtitle": "पॉलिसी के सवालों के जवाब देने और क्लेम स्टेटस अपडेट्स प्रदान करने के लिए एक AI चैटबॉट डिप्लॉय करें।",
        "narration": "24/7 सपोर्ट प्रदान करें। हमारे AI एजेंट्स पॉलिसी के सवालों के जवाब दे सकते हैं, क्लेम स्टेटस अपडेट्स दे सकते हैं, और यूज़र्स को प्रोसेस के माध्यम से गाइड कर सकते हैं, जिससे कस्टमर सैटिस्फैक्शन बेहतर होता है।",
        "gradient": "bg-gradient-to-br from-purple-50 to-fuchsia-50 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "navTitle": "AI सपोर्ट"
    },
    {
        "id": "sceneCaseStudyIns",
        "component": "Scene5c",
        "narration": "सिक्योरलाइफ़ इंश्योरेंस ने क्लेम सबमिशन के लिए WhatsApp-बेस्ड सिस्टम लॉन्च करने के बाद अपने एवरेज क्लेम प्रोसेसिंग टाइम को 40% कम कर दिया, जिससे कस्टमर सैटिस्फैक्शन में भारी बढ़ोत्तरी हुई।",
        "gradient": "bg-gradient-to-br from-green-50 to-teal-50 dark:from-slate-900 dark:via-green-950 dark:to-teal-950",
        "caseStudy": {
            "customer": "SecureLife Insurance",
            "achievement": "क्लेम प्रोसेसिंग टाइम में 40% की कमी",
            "details": ["<span class=\"font-semibold text-emerald-500 dark:text-emerald-400\">वॉटसफॉर्म के फ़ॉर्म बिल्डर</span> का इस्तेमाल करके WhatsApp-बेस्ड फर्स्ट नोटिस ऑफ़ लॉस (FNOL) सिस्टम लॉन्च किया।", "पॉलिसीहोल्डर्स को <strong >तुरंत एक्सीडेंट सीन से</strong> क्लेम डिटेल्स और नुकसान की फ़ोटोज़ अपलोड करने की सुविधा दी।", "टीम इनबॉक्स में टिकट क्रिएशन को ऑटोमेट किया, जिससे क्लेम्स एडजस्टर्स तुरंत प्रोसेसिंग शुरू कर सकें।"],
            "flow": [{ "text": "कस्टमर घटना रिपोर्ट करता है", "icon": "WhatsAppIcon" }, { "text": "क्लेम फ़ॉर्म सबमिट करता है", "icon": "FormIcon" }, { "text": "एडजस्टर केस देखता है", "icon": "UserIcon" }],
            "quote": `"WhatsApp पर क्लेम फ़ाइल करने की गति और सुविधा ने हमारे कस्टमर सैटिस्फैक्शन में काफ़ी सुधार किया है। वॉटसफॉर्म ने पूरी प्रक्रिया को सरल और सुरक्षित बना दिया।"`,
            "cite": "चीफ़ क्लेम्स ऑफिसर, सिक्योरलाइफ़ इंश्योरेंस",
            "themeColor": "green"
        },
        "navTitle": "केस स्टडी"
    },
    {
        "id": "scene6Ins",
        "component": "Scene6",
        "title": "एक स्मार्टर इंश्योरेंस एजेंसी बनाने के लिए तैयार हैं?",
        "subtitle": "धीमे, पुराने प्रोसेस से कस्टमर्स खोना बंद करें। उस ऐप पर तुरंत, पर्सनलाइज़्ड सर्विस प्रदान करें जिस पर वे भरोसा करते हैं।",
        "narration": "धीमे प्रोसेस से कस्टमर्स खोना बंद करें। उस ऐप पर तुरंत, पर्सनलाइज़्ड सर्विस प्रदान करें जिस पर वे भरोसा करते हैं। अपना ट्रायल शुरू करें और अपने इंश्योरेंस बिज़नेस को WhatsApp के अंदर लाएं।",
        "gradient": "bg-gradient-to-br from-gray-50 to-amber-50 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "शुरू करें"
    }
]};