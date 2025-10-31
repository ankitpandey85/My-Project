

// FIX: Removed file extension from import path.
import { SceneData, PresentationData } from '../sceneData';

export const logisticsPresentation: PresentationData = {
    presentationAudioUrl: '/files/logistics%20in%20hindi.wav',
    scenes: [
    {
        "id": "sceneIntroLogistics1",
        "component": "SceneIntro",
        "title": "अराजक संचालन। निराश ग्राहक।",
        "subtitle": `फोन कॉल, ईमेल और मैनुअल ट्रैकिंग का मिश्रण देरी, गलत संचार और ग्राहकों के असंतोष का कारण बनता है।`,
        "narration": `लॉजिस्टिक्स में, ऑपरेशन्स फ़ोन कॉल्स, ईमेल्स, और मैनुअल ट्रैकिंग का एक अव्यवस्थित मिश्रण है, जिससे देरी और निराश कस्टमर्स होते हैं।`,
        "media": { "type": "image", "src": "https://i.imgur.com/n6i8n1j.jpeg", "alt": "बिखरे हुए लॉजिस्टिक्स टूल्स" },
        "navTitle": "समस्या"
    },
    {
        "id": "sceneIntroLogistics2",
        "component": "SceneIntro",
        "title": "आपकी पूरी आपूर्ति श्रृंखला व्हाट्सएप पर है।",
        "subtitle": `ग्राहकों, ड्राइवरों और टीमों से उस प्लेटफॉर्म पर जुड़ें जिसका वे लगातार उपयोग करते हैं ताकि दृश्यता और दक्षता में सुधार हो सके।`,
        "narration": "आपके कस्टमर्स, क्लाइंट्स, और ड्राइवर्स सभी WhatsApp पर हैं। अब समय है कि आप अपने पूरे ऑपरेशन को उस प्लेटफ़ॉर्म पर मैनेज करें जिसका वे लगातार इस्तेमाल करते हैं।",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "कस्टमर WhatsApp पर" },
        "navTitle": "अवसर"
    },
    {
        "id": "scene1Logistics",
        "component": "Scene1",
        "narration": "पेश है वॉटसफॉर्म: लॉजिस्टिक्स के लिए आपका केंद्रीय कमांड सेंटर, शिपमेंट ट्रैकिंग से लेकर प्रूफ ऑफ़ डिलीवरी तक, सब कुछ WhatsApp पर।",
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "परिचय"
    },
    {
        "id": "sceneAIChatbotLogistics",
        "component": "SceneAIChatbot",
        "title": "24/7 ऑटोमेटेड <span class=\"text-purple-500 dark:text-fuchsia-400\">शिपमेंट ट्रैकिंग।</span>",
        "subtitle": "एक AI बॉट को 'मेरा ऑर्डर कहाँ है?' जैसे सवालों को हैंडल करने दें। कस्टमर्स को चैट में तुरंत ट्रैकिंग अपडेट्स प्रदान करें।",
        "narration": "अनंत स्टेटस अपडेट कॉल्स को समाप्त करें। हमारा AI चैटबॉट कस्टमर्स को 24/7 रियल-टाइम ट्रैकिंग जानकारी प्रदान करता है, सीधे WhatsApp में, जिससे आपकी सपोर्ट टीम फ़्री हो जाती है।",
        "gradient": "bg-gradient-to-br from-purple-50 to-fuchsia-50 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "navTitle": "ऑटोमेटेड ट्रैकिंग"
    },
    {
        "id": "sceneDocumentManagementLogistics",
        "component": "SceneDocumentManagement",
        "title": "तुरंत प्रूफ ऑफ़ डिलीवरी। <span class=\"text-cyan-500 dark:text-sky-400\">तेज़ बिलिंग।</span>",
        "subtitle": "ड्राइवर्स को एक सरल WhatsApp फ़ॉर्म के ज़रिए शिपमेंट डिलीवर होते ही प्रूफ ऑफ़ डिलीवरी (POD) डॉक्यूमेंट्स अपलोड करने दें।",
        "narration": "अपने बिलिंग साइकिल को तेज़ी दें। ड्राइवर्स एक सरल WhatsApp फ़ॉर्म के ज़रिए तुरंत प्रूफ ऑफ़ डिलीवरी डॉक्यूमेंट्स अपलोड कर सकते हैं, जिससे आपकी अकाउंट्स टीम को ज़रूरी पेपरवर्क तक तुरंत पहुंच मिल जाती है।",
        "gradient": "bg-gradient-to-br from-cyan-50 to-sky-50 dark:from-slate-900 dark:via-cyan-950 dark:to-sky-950",
        "navTitle": "तुरंत PODs"
    },
    {
        "id": "sceneInboxMockupLogistics",
        "component": "SceneInboxMockup",
        "title": "आपका केंद्रीकृत <span class=\"text-teal-500 dark:text-cyan-400\">ऑपरेशन्स हब।</span>",
        "subtitle": "क्लाइंट्स, ड्राइवर्स, और इंटरनल टीम्स के साथ सभी संचार को एक यूनिफाइड टीम इनबॉक्स में मैनेज करें।",
        "narration": "अपने पूरे ऑपरेशन को एक ही स्क्रीन से चलाएं। टीम इनबॉक्स ड्राइवर्स, कस्टमर्स, और इंटरनल स्टाफ़ के साथ संचार को केंद्रीकृत करता है, यह सुनिश्चित करते हुए कि सभी सिंक में हैं।",
        "gradient": "bg-gradient-to-br from-cyan-50 to-teal-50 dark:from-slate-900 dark:via-cyan-950 dark:to-teal-950",
        "media": { "type": "image", "src": "https://i.imgur.com/VBEw7d7.png", "alt": "लॉजिस्टिक्स ऑपरेशन्स हब" },
        "navTitle": "ड्राइवर हब"
    },
    {
        "id": "sceneCaseStudyLogistics",
        "component": "Scene5c",
        "narration": "स्विफ्टमूव लॉजिस्टिक्स ने ऑटोमेटेड ट्रैकिंग और तुरंत POD कलेक्शन के लिए वॉटसफॉर्म का इस्तेमाल करके कस्टमर सपोर्ट कॉल्स में 40% की कमी की और अपने बिलिंग साइकिल को 3 दिन कम कर दिया।",
        "gradient": "bg-gradient-to-br from-blue-50 to-sky-50 dark:from-slate-900 dark:via-blue-950 dark:to-sky-950",
        "caseStudy": {
            "customer": "SwiftMove Logistics",
            "achievement": "सपोर्ट कॉल्स में 40% की कमी",
            "details": ["ऑटोमेटेड शिपमेंट ट्रैकिंग के लिए एक <span class=\"font-semibold text-blue-500 dark:text-blue-400\">AI चैटबॉट</span> डिप्लॉय किया, जिससे पूछताछ कॉल्स कम हो गए।", "WhatsApp फ़ॉर्म्स के ज़रिए इंस्टेंट प्रूफ ऑफ़ डिलीवरी अपलोड्स इम्प्लीमेंट किए, <strong >बिलिंग साइकिल को 3 दिन तेज़ी से बढ़ाते हुए</strong>।", "ड्राइवर कम्युनिकेशन को टीम इनबॉक्स में केंद्रीकृत किया, अधिक कुशल डिस्पैच और समस्या समाधान के लिए।"],
            "flow": [{ "text": "कस्टमर स्टेटस पूछता है", "icon": "WhatsAppIcon" }, { "text": "ड्राइवर POD अपलोड करता है", "icon": "FormIcon" }, { "text": "अकाउंट्स टीम को सूचित किया जाता है", "icon": "CrmIcon" }],
            "quote": `"वॉटसफॉर्म ने हमारे पूरे ऑपरेशन को स्ट्रीमलाइन कर दिया है। हमारे कस्टमर्स तुरंत अपडेट्स से खुश हैं, और तुरंत PODs मिलना हमारे कैश फ़्लो के लिए एक बड़ा बढ़ावा रहा है।"`,
            "cite": "ऑपरेशंस मैनेजर, SwiftMove Logistics",
            "themeColor": "indigo"
        },
        "navTitle": "केस स्टडी"
    },
    {
        "id": "scene6Logistics",
        "component": "Scene6",
        "title": "एक स्मार्टर सप्लाई चेन बनाने के लिए तैयार हैं?",
        "subtitle": "बिखरे हुए सिस्टम्स को मैनेज करना बंद करें। अपने पूरे लॉजिस्टिक्स ऑपरेशन को उस एक ऐप से मैनेज करें जो हमेशा ऑन रहता है।",
        "narration": "पुराने सिस्टम्स के साथ संघर्ष करना बंद करें। अपने शिपमेंट्स, ड्राइवर्स, और कस्टमर्स को उस प्लेटफ़ॉर्म पर मैनेज करें जिसे वे हर दिन इस्तेमाल करते हैं। अपना ट्रायल शुरू करें और अपने लॉजिस्टिक्स बिज़नेस को WhatsApp के अंदर लाएं।",
        "gradient": "bg-gradient-to-br from-gray-50 to-amber-50 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "शुरू करें"
    }
]};