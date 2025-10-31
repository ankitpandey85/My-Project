

// FIX: Removed file extension from import path.
import { SceneData, PresentationData } from '../sceneData';

export const retailPresentation: PresentationData = {
    presentationAudioUrl: '/files/Retails.wav',
    scenes: [
    {
        "id": "sceneIntroRetail1",
        "component": "SceneIntro",
        "title": "टूटा हुआ अनुभव। खोई हुई बिक्री।",
        "subtitle": `ऑनलाइन ब्राउज़िंग और इन-स्टोर शॉपिंग के बीच की खाई एक असंबद्ध ग्राहक यात्रा बनाती है, जिससे अवसर चूक जाते हैं।`,
        "narration": "रिटेलर्स के लिए, ऑनलाइन ब्राउज़िंग और इन-स्टोर शॉपिंग के बीच की रेखा टूटी हुई है, जिससे सेल्स का नुकसान और एक डिस्कनेक्टेड कस्टमर एक्सपीरियंस होता है।",
        "media": { "type": "image", "src": "https://i.imgur.com/n6i8n1j.jpeg", "alt": "बिखरे हुए रिटेल टूल्स" },
        "navTitle": "समस्या"
    },
    {
        "id": "sceneIntroRetail2",
        "component": "SceneIntro",
        "title": "आपके ग्राहक व्हाट्सएप पर हैं।",
        "subtitle": "चाहे वे घर पर हों या आपके स्टोर में, एक सहज ओमनीचैनल अनुभव बनाने के लिए उनके पसंदीदा ऐप का लाभ उठाएं।",
        "narration": "आपके कस्टमर्स WhatsApp पर हैं, चाहे वे घर पर हों या आपके स्टोर में। अब उनके लिए एक आसान ओमनीचैनल अनुभव बनाने का समय है।",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "कस्टमर WhatsApp पर" },
        "navTitle": "अवसर"
    },
    {
        "id": "scene1Retail",
        "component": "Scene1",
        "narration": "पेश है वॉटसफॉर्म: आपके डिजिटल और फिजिकल रिटेल को मिलाने के लिए अल्टीमेट प्लेटफ़ॉर्म, WhatsApp पर एक आसान यात्रा बनाते हुए।",
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "परिचय"
    },
    {
        "id": "sceneFormMockupRetail",
        "component": "SceneFormMockup",
        "title": "चैट से चेकआउट तक, <span class=\"text-rose-500 dark:text-pink-400\">क्लिक और कलेक्ट तक।</span>",
        "subtitle": "कस्टमर्स को WhatsApp के ज़रिए आइटम्स रिज़र्व करने और उन्हें इन-स्टोर पिकअप करने दें।",
        "narration": "ऑनलाइन और ऑफ़लाइन के बीच के अंतर को कम करें। कस्टमर्स को ऑनलाइन ब्राउज़ करने, एक सरल WhatsApp फ़ॉर्म के ज़रिए अपने पसंदीदा आइटम्स रिज़र्व करने, और उन्हें अपने नज़दीकी स्टोर से पिकअप करने की अनुमति दें।",
        "gradient": "bg-gradient-to-br from-rose-50 to-pink-50 dark:from-slate-900 dark:via-rose-950 dark:to-pink-950",
        "navTitle": "क्लिक और कलेक्ट"
    },
    {
        "id": "sceneAIChatbotRetail",
        "component": "SceneAIChatbot",
        "title": "आपका इन-स्टोर <span class=\"text-purple-500 dark:text-fuchsia-400\">AI सहायक।</span>",
        "subtitle": "खरीदारों को QR कोड स्कैन करके स्टॉक चेक करने, प्रोडक्ट डिटेल्स पूछने, या सहायता मांगने की शक्ति दें।",
        "narration": "हर आइल में एक AI सहायक रखें। खरीदार प्रोडक्ट की उपलब्धता के बारे में पूछने, अन्य साइज़ के लिए चेक करने, या मदद मांगने के लिए एक QR कोड स्कैन कर सकते हैं, सब बिना किसी स्टाफ़ मेंबर को ढूंढे।",
        "gradient": "bg-gradient-to-br from-purple-50 to-fuchsia-50 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "navTitle": "लाइव इन्वेंटरी"
    },
    {
        "id": "sceneDripCampaignsRetail",
        "component": "SceneDripCampaigns",
        "title": "एक ओमनीचैनल <span class=\"text-amber-500 dark:text-orange-400\">लॉयल्टी प्रोग्राम।</span>",
        "subtitle": "कस्टमर्स को अपने लॉयल्टी प्रोग्राम में ऑनबोर्ड करें और उन्हें पर्सनलाइज़्ड ऑफ़र्स भेजें।",
        "narration": "एक लॉयल्टी प्रोग्राम बनाएं जो हर जगह काम करे। WhatsApp के ज़रिए कस्टमर्स को ऑनबोर्ड करें और उन्हें विशेष ऑफ़र्स और QR कोड्स भेजें जिन्हें वे आसानी से, आपकी वेबसाइट और आपके फिजिकल स्टोर्स दोनों जगह रिडीम कर सकते हैं।",
        "gradient": "bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-900 dark:via-amber-950 dark:to-orange-950",
        "navTitle": "ओमनीचैनल लॉयल्टी"
    },
    {
        "id": "sceneCaseStudyRetail",
        "component": "Scene5c",
        "narration": "फ़ैशन रिटेलर अर्बनथ्रेड्स ने वॉटसफॉर्म पर अपने 'रिज़र्व और कलेक्ट' सर्विस के साथ इन-स्टोर फुट ट्रैफ़िक को 25% बढ़ा दिया और 60% इन-स्टोर स्टॉक क्वेरीज को हैंडल करने के लिए एक AI बॉट का इस्तेमाल किया।",
        "gradient": "bg-gradient-to-br from-teal-50 to-green-50 dark:from-slate-900 dark:via-teal-950 dark:to-green-950",
        "caseStudy": {
            "customer": "UrbanThreads",
            "achievement": "फुट ट्रैफ़िक में 25% की बढ़ोतरी",
            "details": ["WhatsApp पर एक 'रिज़र्व और कलेक्ट' सर्विस लॉन्च की, जिससे कस्टमर्स <span class=\"font-semibold text-teal-500 dark:text-teal-400\">इन-स्टोर पिकअप</span> के लिए ऑनलाइन आइटम्स रिज़र्व कर सकें।", "रियल-टाइम इन्वेंट्री चेक्स हैंडल करने के लिए एक AI बॉट डिप्लॉय किया, <strong >स्टोर एसोसिएट्स को फ़्री करते हुए</strong> सेल्स पर फ़ोकस करने के लिए।", "लॉयल्टी प्रोग्राम के ज़रिए ऑनलाइन और इन-स्टोर दोनों खरीदारियों को ट्रैक करते हुए एक यूनिफाइड कस्टमर प्रोफ़ाइल बनाया।"],
            "flow": [{ "text": "कस्टमर आइटम रिज़र्व करता है", "icon": "WhatsAppIcon" }, { "text": "AI स्टॉक कन्फर्म करता है", "icon": "FormIcon" }, { "text": "इन-स्टोर पिकअप करता है", "icon": "UserIcon" }],
            "quote": `"वॉटसफॉर्म ने आखिरकार हमारी ई-कॉमर्स साइट को हमारे फिजिकल स्टोर्स से जोड़ दिया। क्लिक-एंड-कलेक्ट फ़ीचर फुट ट्रैफ़िक का एक बड़ा ड्राइवर है, और हमारे कस्टमर्स को सुविधा पसंद है।"`,
            "cite": "हेड ऑफ़ रिटेल ऑपरेशंस, UrbanThreads",
            "themeColor": "emerald"
        },
        "navTitle": "केस स्टडी"
    },
    {
        "id": "scene6Retail",
        "component": "Scene6",
        "title": "रिटेल का भविष्य बनाने के लिए तैयार हैं?",
        "subtitle": "अपने ऑनलाइन और ऑफ़लाइन चैनल्स को एक करें। अपने कस्टमर्स के पसंदीदा ऐप पर आसान शॉपिंग अनुभव बनाएं।",
        "narration": "अपने ऑनलाइन और ऑफ़लाइन चैनल्स को अलग-अलग बिज़नेस के रूप में ट्रीट करना बंद करें। उस एक ऐप पर एक सचमुच एकीकृत अनुभव बनाएं जिसे आपके कस्टमर्स हर दिन इस्तेमाल करते हैं। अपना ट्रायल आज ही शुरू करें।",
        "gradient": "bg-gradient-to-br from-gray-50 to-amber-50 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "शुरू करें"
    }
]};