import { SceneData, PresentationData } from '../sceneData';

export const compliancePresentation: PresentationData = {
    presentationAudioUrl: '/files/compliance%20in%20hindi.wav',
    scenes: [
    {
        "id": "sceneIntroCompliance1",
        "component": "SceneIntro",
        "title": "अनुपालन की अराजकता।",
        "subtitle": `प्रशिक्षण को ट्रैक करना, नीतियों को प्रमाणित करना और बिखरे हुए डेटा के साथ ऑडिट की तैयारी करना एक अक्षम और जोखिम भरा काम है।`,
        "narration": `कंपनी-वाइड कंप्लायंस मैनेज करना एक बुरा सपना है जिसमें कर्मचारियों का पीछा करना, ट्रेनिंग ट्रैक करना, और बिखरे हुए डेटा के साथ ऑडिट्स की तैयारी करना शामिल है।`,
        "media": { "type": "image", "src": "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "बिखरे हुए कंप्लायंस टूल्स" },
        "navTitle": "समस्या"
    },
    {
        "id": "sceneIntroCompliance2",
        "component": "SceneIntro",
        "title": "आपकी पूरी टीम व्हाट्सएप पर है।",
        "subtitle": "उस एकमात्र ऐप का लाभ उठाएं जिसका हर कोई उपयोग करता है ताकि अनुपालन को आसान, आकर्षक और ट्रैक करने योग्य बनाया जा सके।",
        "narration": "आपकी पूरी टीम WhatsApp पर है। यह ट्रेनिंग देने, प्रमाण पत्र लेने, और सभी को अनुपालन में रखने का सबसे प्रभावी चैनल है।",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "कर्मचारी WhatsApp पर" },
        "navTitle": "समाधान"
    },
    {
        "id": "scene1Compliance",
        "component": "Scene1",
        "narration": "पेश है वॉटसफॉर्म: ट्रेनिंग, घटना रिपोर्टिंग, और पॉलिसी प्रमाण पत्र मैनेज करने का सबसे सरल तरीका, सब कुछ WhatsApp पर।",
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "परिचय"
    },
    {
        "id": "sceneFormBuilderCompliance",
        "component": "SceneFormBuilder",
        "title": "पॉलिसी <span class=\"text-blue-500 dark:text-sky-400\">प्रमाण पत्र</span> को ऑटोमेट करें।",
        "subtitle": "नई कंपनी पॉलिसीज़ ब्रॉडकास्ट करें और एक सरल फ़ॉर्म के साथ डिजिटल साइन-ऑफ़्स कलेक्ट करें।",
        "narration": "सुनिश्चित करें कि सभी एक ही पेज पर हैं। नई पॉलिसीज़ ब्रॉडकास्ट करें और डिजिटल प्रमाण पत्र कलेक्ट करने के लिए एक सरल फ़ॉर्म का इस्तेमाल करें, पूर्णता दर एक स्प्रेडशीट में ऑटोमेटिकली ट्रैक की जाती है।",
        "gradient": "bg-gradient-to-br from-blue-50 to-sky-50 dark:from-slate-900 dark:via-blue-950 dark:to-sky-950",
        "navTitle": "पॉलिसी प्रमाण पत्र"
    },
    {
        "id": "sceneFormMockupCompliance",
        "component": "SceneFormMockup",
        "title": "गोपनीय घटना <span class=\"text-rose-500 dark:text-pink-400\">रिपोर्टिंग।</span>",
        "subtitle": "कर्मचारियों के लिए सुरक्षा चिंताओं या अनुपालन उल्लंघनों को गोपनीय रूप से रिपोर्ट करने के लिए एक आसान चैनल बनाएं।",
        "narration": "कर्मचारियों के लिए एक सुरक्षित और सुलभ चैनल बनाएं। एक सरल WhatsApp फ़ॉर्म उन्हें अनुपालन उल्लंघनों या सुरक्षा घटनाओं को गोपनीय और तुरंत रिपोर्ट करने की अनुमति देता है।",
        "gradient": "bg-gradient-to-br from-rose-50 to-pink-50 dark:from-slate-900 dark:via-rose-950 dark:to-pink-950",
        "navTitle": "घटना रिपोर्टिंग"
    },
    {
        "id": "sceneFlowBuilderMockupCompliance",
        "component": "SceneFlowBuilderMockup",
        "title": "अपनी <span class=\"text-sky-500 dark:text-blue-400\">ऑडिट तैयारी</span> को आसान बनाएं।",
        "subtitle": "ट्रेनिंग रिकॉर्ड्स, घटना रिपोर्ट्स, और पॉलिसी साइन-ऑफ़्स का कलेक्शन एक केंद्रीय डैशबोर्ड में ऑटोमेट करें।",
        "narration": "ऑडिट तैयारी को दर्द-रहित बनाएं। ट्रेनिंग रिकॉर्ड्स, घटना रिपोर्ट्स, और प्रमाण पत्रों का कलेक्शन एक केंद्रीय स्प्रेडशीट में ऑटोमेट करें, जो आपको एक संगठित, ऑडिट-के-लिए-तैयार डैशबोर्ड देता है।",
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-sky-950 dark:to-blue-950",
        "navTitle": "ऑडिट तैयारी"
    },
    {
        "id": "sceneCaseStudyCompliance",
        "component": "Scene5c",
        "narration": "एक प्रमुख मैन्युफैक्चरिंग फ़र्म ने अनिवार्य सुरक्षा ट्रेनिंग मैनेज करने के लिए वॉटसफॉर्म का इस्तेमाल किया। उन्होंने WhatsApp के ज़रिए रिमाइंडर्स और क्विज़ भेजकर पहली बार 100% पूर्णता हासिल की, अपने वार्षिक ऑडिट में सफल रहे।",
        "gradient": "bg-gradient-to-br from-green-50 to-teal-50 dark:from-slate-900 dark:via-green-950 dark:to-teal-950",
        "caseStudy": {
            "customer": "Apex Manufacturing",
            "achievement": "100% सुरक्षा अनुपालन हासिल किया",
            "details": [ "अनिवार्य सुरक्षा ट्रेनिंग वीडियो को सीधे कर्मचारियों के <span class=\"font-semibold text-emerald-500 dark:text-emerald-400\">WhatsApp</span> पर ब्रॉडकास्ट किया।", "समझ का परीक्षण करने और पूर्णता को ट्रैक करने के लिए एक सरल क्विज़ फ़ॉर्म का इस्तेमाल किया, <strong >पूरे रिकॉर्ड-रखने की प्रक्रिया को ऑटोमेट करते हुए</strong>।", "ऑटोमेटेड रिमाइंडर्स सिर्फ़ उन कर्मचारियों को भेजे जिन्होंने अभी तक ट्रेनिंग पूरी नहीं की थी, वार्षिक ऑडिट से पहले पूर्ण अनुपालन सुनिश्चित करते हुए।" ],
            "flow": [ { "text": "ट्रेनिंग ब्रॉडकास्ट", "icon": "WhatsAppIcon" }, { "text": "कर्मचारी क्विज़ देता है", "icon": "FormIcon" }, { "text": "शीट में रिकॉर्ड", "icon": "CrmIcon" } ],
            "quote": `"अनिवार्य ट्रेनिंग पूरी करने के लिए कर्मचारियों का पीछा करना एक फुल-टाइम काम था। वॉटसफॉर्म के साथ, हमने पूरी प्रक्रिया को ऑटोमेट किया और एक हफ़्ते में 100% अनुपालन हासिल किया। हमारे ऑडिटर्स प्रभावित थे।"`,
            "cite": "चीफ़ कंप्लायंस ऑफिसर, Apex Mfg.",
            "themeColor": "emerald"
        },
        "navTitle": "केस स्टडी"
    },
    {
        "id": "scene6Compliance",
        "component": "Scene6",
        "title": "अनुपालन की संस्कृति बनाने के लिए तैयार हैं?",
        "subtitle": "पेपरवर्क का पीछा करना बंद करें। अपने वर्कफ़ोर्स को एंगेज करें और WhatsApp के साथ अनुपालन को शामिल करें।",
        "narration": "पेपरवर्क का पीछा करना बंद करें। अनुपालन की एक सच्ची संस्कृति बनाना शुरू करें। अपने पूरे वर्कफ़ोर्स को उस प्लेटफ़ॉर्म पर एंगेज करें जिसे वे हर दिन इस्तेमाल करते हैं। अपना ट्रायल आज ही शुरू करें।",
        "gradient": "bg-gradient-to-br from-gray-50 to-amber-50 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "शुरू करें"
    }
]};