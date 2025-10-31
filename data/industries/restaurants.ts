

// FIX: Removed file extension from import path.
import { SceneData, PresentationData } from '../sceneData';

export const restaurantsPresentation: PresentationData = {
    presentationAudioUrl: '/files/restaurants%20in%20hindi.wav',
    scenes: [
    {
        "id": "sceneIntroResto1",
        "component": "SceneIntro",
        "title": "उच्च कमीशन। छूटे हुए आरक्षण।",
        "subtitle": `फोन पर आरक्षण, महंगे डिलीवरी ऐप और अपने वफादार ग्राहकों तक पहुंचने का कोई सीधा तरीका न होने के बीच फंसे रेस्टोरेंट लाभ और नियंत्रण खो देते हैं।`,
        "narration": `रेस्टोरेंट्स फ़ोन पर रिज़र्वेशन्स, महंगे ऐप्स पर ऑर्डर्स के बीच फंसे हुए हैं, और उनके पास अपने लॉयल कस्टमर्स तक पहुँचने का कोई सीधा तरीक़ा नहीं है।`,
        "media": { "type": "image", "src": "https://i.imgur.com/n6i8n1j.jpeg", "alt": "Bikhre hue restaurant tools" },
        "navTitle": "समस्या"
    },
    {
        "id": "sceneIntroResto2",
        "component": "SceneIntro",
        "title": "आपके डाइनर्स व्हाट्सएप पर हैं।",
        "subtitle": "उस प्लेटफॉर्म पर उनसे मिलें, जिसका वे हर दिन उपयोग करते हैं, ताकि वे आरक्षण कर सकें, ऑर्डर कर सकें और सीधे आपके साथ जुड़ सकें।",
        "narration": "आपके डाइनर्स WhatsApp पर हैं, टेबल बुक करने या अपना पसंदीदा खाना ऑर्डर करने का सबसे आसान तरीक़ा ढूंढ रहे हैं।",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "Customer on WhatsApp" },
        "navTitle": "अवसर"
    },
    {
        "id": "scene1Resto",
        "component": "Scene1",
        "narration": "पेश है वॉटसफॉर्म: रिज़र्वेशन्स, ऑर्डर्स, और प्रमोशन्स मैनेज करने के लिए आपका डायरेक्ट चैनल, सब कमीशन-फ़्री WhatsApp पर।",
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "परिचय"
    },
    {
        "id": "sceneSchedulingResto",
        "component": "SceneScheduling",
        "title": "रिज़र्वेशन्स, बिना <span class=\"text-green-500 dark:text-lime-400\">सर दर्द के।</span>",
        "subtitle": "डाइनर्स को एक सिंपल WhatsApp फ़ॉर्म के ज़रिए टेबल्स बुक करने दें। नो-शोज़ कम करने के लिए ऑटोमेटेड रिमाइंडर्स भेजें।",
        "narration": "बेफ़ालतू के फ़ोन कॉल्स को छोड़ दें। डाइनर्स को एक सिंपल WhatsApp फ़ॉर्म के ज़रिए टेबल बुक करने दें, ऑटोमेटेड कन्फर्मेशन्स और रिमाइंडर्स के साथ जो नो-शोज़ को काफ़ी कम करते हैं।",
        "gradient": "bg-gradient-to-br from-green-50 to-lime-50 dark:from-slate-900 dark:via-green-950 dark:to-lime-950",
        "media": { "type": "image", "src": "https://i.imgur.com/RkNE2yD.png", "alt": "Scheduling Interface" },
        "navTitle": "रिज़र्वेशन्स"
    },
    {
        "id": "sceneFormMockupResto",
        "component": "SceneFormMockup",
        "title": "डायरेक्ट ऑर्डरिंग। <span class=\"text-rose-500 dark:text-pink-400\">ज़ीरो कमीशन।</span>",
        "subtitle": "अपने टेबल्स या फ़्लायर्स पर एक QR कोड लगाएं। कस्टमर्स स्कैन करके टेकअवे ऑर्डर्स सीधे आपके पास दे सकते हैं।",
        "narration": "थर्ड-पार्टी ऐप्स से कंट्रोल वापस लें। आपके मेन्यू पर एक QR कोड कस्टमर्स को सीधे आपसे पिकअप या डिलीवरी के लिए ऑर्डर करने देता है, जिससे आपको कमीशन फ़ीस में हज़ारों की बचत होती है।",
        "gradient": "bg-gradient-to-br from-rose-50 to-pink-50 dark:from-slate-900 dark:via-rose-950 dark:to-pink-950",
        "navTitle": "डायरेक्ट ऑर्डरिंग"
    },
    {
        "id": "sceneDripCampaignsResto",
        "component": "SceneDripCampaigns",
        "title": "एक लॉयल फ़ॉलोइंग बनाएं। <span class=\"text-amber-500 dark:text-orange-400\">रिपीट बिज़नेस बढ़ाएं।</span>",
        "subtitle": "अपने कस्टमर लिस्ट को स्पेशल ऑफ़र्स, नए मेन्यू अलर्ट्स, और डिस्काउंट्स भेजें ताकि वे बार-बार आते रहें।",
        "narration": "अपना खुद का मार्केटिंग चैनल बनाएं। स्पेशल ऑफ़र्स भेजें, नए मेन्यूज़ की घोषणा करें, और प्रमोशन्स सीधे अपने कस्टमर्स के WhatsApp पर चलाएं, जिससे डिमांड पर रिपीट बिज़नेस बढ़ता है।",
        "gradient": "bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-900 dark:via-amber-950 dark:to-orange-950",
        "navTitle": "प्रमोशन्स"
    },
    {
        "id": "sceneCaseStudyFineDining",
        "component": "Scene5c",
        "narration": "द गिल्डेड स्पून ने अपना रिज़र्वेशन सिस्टम वॉटसफॉर्म पर शिफ़्ट किया और ऑटोमेटेड रिमाइंडर्स की वजह से नो-शोज़ में 15% की कमी देखी, सब कुछ स्टाफ़ के घंटों के समय की बचत करते हुए।",
        "gradient": "bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-slate-900 dark:via-indigo-950 dark:to-purple-950",
        "caseStudy": {
            "customer": "The Gilded Spoon",
            "achievement": "नो-शोज़ में 15% की कमी",
            "details": [ "फ़ोन-बेस्ड रिज़र्वेशन को एक आसान <span class=\"font-semibold text-indigo-500 dark:text-indigo-400\">WhatsApp बुकिंग फ़ॉर्म</span> से बदल दिया।", "ऑटोमेटेड कन्फर्मेशन और 24-घंटे के रिमाइंडर मेसेज भेजे, <strong >नो-शोज़ को काफ़ी कम करते हुए</strong>।", "फ्रंट-ऑफ़-हाउस स्टाफ़ को बेहतर इन-पर्सन गेस्ट एक्सपीरियंस प्रदान करने पर फ़ोकस करने के लिए फ़्री किया।" ],
            "flow": [ { "text": "डाइनर टेबल बुक करता है", "icon": "WhatsAppIcon" }, { "text": "ऑटोमेटेड रिमाइंडर", "icon": "CalendarIcon" }, { "text": "रिज़र्वेशन कन्फर्म्ड", "icon": "UserIcon" } ],
            "quote": `"हमारा रिज़र्वेशन प्रोसेस अब बहुत आसान हो गया है। हमारे पास नो-शोज़ से कम खाली टेबल्स हैं, और हमारे होस्ट्स गेस्ट्स का स्वागत करने पर फ़ोकस कर सकते हैं बजाय फ़ोन पर बंधे रहने के।"`,
            "cite": "मैनेजर, The Gilded Spoon",
            "themeColor": "indigo"
        },
        "navTitle": "केस स्टडी: Fine Dining"
    },
    {
        "id": "sceneCaseStudyQSR",
        "component": "Scene5d",
        "narration": "क्विकबाइट्स कैफ़े ने WhatsApp पर एक QR-बेस्ड डायरेक्ट ऑर्डरिंग सिस्टम लॉन्च किया और अपने टेकअवे वॉल्यूम को 50% बढ़ा दिया, सब कुछ थर्ड-पार्टी ऐप कमीशन्स में हर महीने $1,000 से ज़्यादा की बचत करते हुए।",
        "gradient": "bg-gradient-to-br from-green-50 to-teal-50 dark:from-slate-900 dark:via-green-950 dark:to-teal-950",
        "caseStudy": {
            "customer": "QuickBites Cafe",
            "achievement": "टेकअवे ऑर्डर्स में 50% की बढ़ोतरी",
            "details": [ "डायरेक्ट <span class=\"font-semibold text-emerald-500 dark:text-emerald-400\">WhatsApp ऑर्डरिंग</span> के लिए अपने मेन्यू पर एक QR कोड इम्प्लीमेंट किया।", "हाई-कमीशन थर्ड-पार्टी ऐप्स को बायपास किया, <strong >हर महीने $1,000 से ज़्यादा की बचत करते हुए</strong>।", "वीकली स्पेशल्स भेजने के लिए एक डायरेक्ट मार्केटिंग लिस्ट बनाई, जिससे लगातार रिपीट बिज़नेस बढ़ा।" ],
            "flow": [ { "text": "कस्टमर QR स्कैन करता है", "icon": "WhatsAppIcon" }, { "text": "फ़ॉर्म के ज़रिए ऑर्डर देता है", "icon": "FormIcon" }, { "text": "किचन को ऑर्डर मिलता है", "icon": "CrmIcon" } ],
            "quote": `"WhatsApp पर डायरेक्ट ऑर्डरिंग हमारे बॉटम लाइन के लिए एक क्रांति रही है। हम सिर्फ़ फ़ीस नहीं बचा रहे हैं; हम अपने कस्टमर्स के साथ एक सीधा रिश्ता बना रहे हैं।"`,
            "cite": "ओनर, QuickBites Cafe",
            "themeColor": "emerald"
        },
        "navTitle": "केस स्टडी: QSR"
    },
    {
        "id": "scene6Resto",
        "component": "Scene6",
        "title": "अपने कस्टमर रिलेशनशिप्स के मालिक बनने के लिए तैयार हैं?",
        "subtitle": "हाई कमीशन्स देना बंद करें। WhatsApp पर एक फलता-फूलता, डायरेक्ट-टू-कस्टमर बिज़नेस बनाना शुरू करें।",
        "narration": "कमीशन्स देना बंद करें और अपना ब्रांड बनाना शुरू करें। अपने कस्टमर रिलेशनशिप्स पर कंट्रोल लें उस ऐप पर जिसे वे हर चीज़ के लिए इस्तेमाल करते हैं। अपना ट्रायल शुरू करें और अपने रेस्टोरेंट को WhatsApp के अंदर लाएं।",
        "gradient": "bg-gradient-to-br from-gray-50 to-amber-50 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "शुरू करें"
    }
]};