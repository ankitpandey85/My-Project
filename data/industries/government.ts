

// FIX: Removed file extension from import path.
import { SceneData, PresentationData } from '../sceneData';

export const governmentPresentation: PresentationData = {
    presentationAudioUrl: '/files/government%20in%20hindi.wav',
    scenes: [
    {
        "id": "sceneIntroGov1",
        "component": "SceneIntro",
        "title": "जटिल पोर्टल। लंबी कतारें।",
        "subtitle": `नागरिक सेवाएं अक्सर जटिल प्रणालियों के पीछे फंसी रहती हैं, जिससे सरकार और जनता के बीच निराशा और दूरी पैदा होती है।`,
        "narration": `नागरिक सेवाएं अक्सर जटिल वेब पोर्टल्स और लंबी कतारों के पीछे फंसी रहती हैं, जिससे सरकार और लोगों के बीच एक दूरी बन जाती है।`,
        "media": { "type": "image", "src": "https://i.imgur.com/n6i8n1j.jpeg", "alt": "बिखरे हुए सरकारी सिस्टम्स" },
        "navTitle": "समस्या"
    },
    {
        "id": "sceneIntroGov2",
        "component": "SceneIntro",
        "title": "आपके नागरिक व्हाट्सएप पर हैं।",
        "subtitle": "उस प्लेटफॉर्म पर शासन प्रदान करें जिसका वे हर दिन उपयोग करते हैं ताकि पहुंच में सुधार हो और विश्वास का निर्माण हो।",
        "narration": "आपके नागरिक WhatsApp पर हैं। अब समय है कि आप उन्हें उस प्लेटफ़ॉर्म पर शासन प्रदान करें जिसका वे हर दिन इस्तेमाल करते हैं।",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "नागरिक WhatsApp पर" },
        "navTitle": "अवसर"
    },
    {
        "id": "scene1Gov",
        "component": "Scene1",
        "narration": "पेश है वॉटसफॉर्म: डिजिटल गवर्नेंस के लिए सुरक्षित प्लेटफ़ॉर्म, सीधे WhatsApp पर प्रदान किया गया।",
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "परिचय"
    },
    {
        "id": "sceneFormMockupGov",
        "component": "SceneFormMockup",
        "title": "सुलभ शासन। <span class=\"text-orange-500 dark:text-amber-400\">तुरंत फ़ीडबैक।</span>",
        "subtitle": "नागरिकों को WhatsApp पर सरल, सुरक्षित फ़ॉर्म्स के ज़रिए शिकायतें, सुझाव, और सेवा अनुरोध सबमिट करने दें।",
        "narration": "यह शासन को सुलभ बनाकर शुरू होता है। नागरिकों को सरल WhatsApp फ़ॉर्म्स के ज़रिए शिकायतें सबमिट करने, सेवाओं के लिए आवेदन करने, और फ़ीडबैक देने की शक्ति दें। कोई जटिल ऐप्स नहीं, कोई भ्रमित करने वाली वेबसाइट्स नहीं।",
        "gradient": "bg-gradient-to-br from-orange-50 to-amber-50 dark:from-slate-900 dark:via-orange-950 dark:to-amber-950",
        "navTitle": "नागरिक सेवाएं"
    },
    {
        "id": "sceneFlowBuilderMockupGov",
        "component": "SceneFlowBuilderMockup",
        "title": "सबमिशन से <span class=\"text-sky-500 dark:text-blue-400\">समाधान तक।</span>",
        "subtitle": "अनुरोधों को सही विभागों तक पहुंचाएं, टिकट्स बनाएं, और नागरिकों को ऑटोमेटेड स्टेटस अपडेट्स भेजें।",
        "narration": "एक अनुरोध सबमिट होने के बाद, वर्कफ़्लो को ऑटोमेट करें। इसे तुरंत सही विभाग तक पहुंचाएं, एक सेवा टिकट बनाएं, और ऑटोमेटेड स्टेटस अपडेट्स भेजें, जिससे पारदर्शिता और जवाबदेही सुनिश्चित हो।",
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-sky-950 dark:to-blue-950",
        "navTitle": "ऑटोमेशन"
    },
    {
        "id": "sceneInboxMockupGov",
        "component": "SceneInboxMockup",
        "title": "एकीकृत नागरिक सेवा। <span class=\"text-teal-500 dark:text-cyan-400\">सहयोगी कार्यवाही।</span>",
        "subtitle": "सभी नागरिक इंटरैक्शन को एक शेयर्ड इनबॉक्स में मैनेज करें। विभागों के बीच कार्य सौंपें और प्रगति ट्रैक करें।",
        "narration": "सभी इंटरैक्शन को एक एकीकृत शेयर्ड इनबॉक्स में मैनेज करें। विभागों के बीच कार्य सौंपें, प्राइवेट नोट्स के साथ प्रगति ट्रैक करें, और सहयोग करें ताकि हर नागरिक का मुद्दा कुशलता से हल हो।",
        "gradient": "bg-gradient-to-br from-cyan-50 to-teal-50 dark:from-slate-900 dark:via-cyan-950 dark:to-teal-950",
        "media": { "type": "image", "src": "https://i.imgur.com/VBEw7d7.png", "alt": "सरकारी टीम इनबॉक्स" },
        "navTitle": "सहयोग"
    },
    {
        "id": "sceneCaseStudyCMGov",
        "component": "Scene5c",
        "narration": "एक अभिनव कदम में, राजस्थान के मुख्यमंत्री कार्यालय ने अपॉइंटमेंट अनुरोधों के لیے एक सीधी WhatsApp लाइन शुरू की। नागरिक एक फ़ॉर्म भरते हैं, डॉक्यूमेंट्स अपलोड करते हैं, और अपडेट्स प्राप्त करते हैं, सब कुछ चैट के अंदर।",
        "gradient": "bg-gradient-to-br from-purple-50 to-fuchsia-50 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "caseStudy": {
            "customer": "CMO Rajasthan Initiative",
            "achievement": "मुख्यमंत्री तक सीधी नागरिक पहुंच",
            "details": ["नागरिकों के लिए <span class=\"font-semibold text-purple-500 dark:text-purple-400\">मुख्यमंत्री</span> से अपॉइंटमेंट्स रिक्वेस्ट करने के लिए एक सीधा WhatsApp नंबर बनाया।","डिटेल्स के लिए एक फ़ॉर्म और एक ज़रूरी <strong >डॉक्यूमेंट अपलोड</strong> के साथ प्रक्रिया को आसान बनाया, सब कुछ चैट के अंदर।","CM का सचिवालय सभी रिक्वेस्ट्स को रियल-टाइम में मैनेज करता है, समीक्षा करने, रिजेक्ट करने, या अपॉइंटमेंट्स शेड्यूल करने के लिए, ऑटोमेटेड स्टेटस अपडेट्स नागरिकों को भेजे जाते हैं।"],
            "flow": [{ "text": "नागरिक 'CM' भेजता है", "icon": "WhatsAppIcon" },{ "text": "अपॉइंटमेंट फ़ॉर्म भरता है", "icon": "FormIcon" },{ "text": "सचिवालय समीक्षा करता है", "icon": "UserIcon" }],
            "quote": `"इस पहल ने पहुंच को लोकतांत्रिक बना दिया। कोई भी नागरिक अब सिर्फ़ एक WhatsApp मेसेज के साथ उच्चतम कार्यालय तक पहुंच सकता है, नौकरशाही की बाधाओं को खत्म करते हुए। यह अपने शुद्धतम रूप में ई-गवर्नेंस है।"`,
            "cite": "सदस्य, CM का निजी सचिवालय",
            "themeColor": "purple"
        },
        "navTitle": "केस स्टडी: CMO Access"
    },
    {
        "id": "sceneCaseStudyBikri",
        "component": "Scene5d",
        "narration": "एक राज्य सरकार के वेंडर्स के लिए ई-सेल्स पोर्टल ने WhatsApp पर एक सरल रजिस्ट्रेशन और प्रोडक्ट लिस्टिंग फ़ॉर्म लागू करने के बाद ऑनबोर्डिंग में 300% की बढ़ोतरी देखी, जिससे यह हज़ारों लोगों के लिए सुलभ हो गया।",
        "gradient": "bg-gradient-to-br from-emerald-50 to-green-50 dark:from-slate-900 dark:via-emerald-950 dark:to-green-950",
        "caseStudy": {
            "customer": "Rajasthan e-Bikri Portal",
            "achievement": "वेंडर ऑनबोर्डिंग में 300% की बढ़ोतरी",
            "details": [ "जटिल वेंडर रजिस्ट्रेशन प्रोसेस को एक आसान <span class=\"font-semibold text-emerald-500 dark:text-emerald-400\">WhatsApp-बेस्ड फ़ॉर्म</span> पर ले जाकर सरल बनाया।", "वेंडर डेटा और प्रोडक्ट लिस्टिंग्स के सिंक को सीधे <strong >सरकारी पोर्टल के बैकएंड सिस्टम्स</strong> के साथ ऑटोमेट किया।", "बिज़नेस ट्रांजैक्शन के लिए एक परिचित, मोबाइल-फर्स्ट इंटरफ़ेस प्रदान करके वेंडर भागीदारी और पोर्टल गतिविधि को बढ़ाया।" ],
            "flow": [ { "text": "वेंडर QR कोड स्कैन करता है", "icon": "WhatsAppIcon" }, { "text": "रजिस्ट्रेशन फ़ॉर्म भरता है", "icon": "FormIcon" }, { "text": "e-बिक्री पोर्टल पर लाइव", "icon": "CrmIcon" } ],
            "quote": `"हमारे ई-बिक्री पोर्टल को अपनाना एक चुनौती थी। वॉटसफॉर्म का इस्तेमाल करके एक WhatsApp फ्रंट-एंड बनाने से, हमने इसे रातों-रात हज़ारों वेंडर्स के लिए सुलभ बना दिया।"`,
            "cite": "प्रोजेक्ट डायरेक्टर, Dept. of Commerce",
            "themeColor": "emerald"
        },
        "navTitle": "केस स्टडी: e-Portal"
    },
    {
        "id": "sceneSocialProofGov",
        "component": "SceneSocialProof",
        "title": "सार्वजनिक अधिकारियों और <span class=\"text-indigo-500 dark:text-pink-400\">सरकारी एजेंसियों</span> का भरोसा।",
        "subtitle": "आगे की सोच रखने वाले सरकारी निकाय अधिक पारदर्शी और नागरिक-केंद्रित सेवाएं बनाने के लिए वॉटसफॉर्म का इस्तेमाल कर रहे हैं।",
        "narration": "आगे की सोच रखने वाले सरकारी निकायों में शामिल हों जो अधिक पारदर्शी और नागरिक-केंद्रित सेवाएं बनाने के लिए वॉटसफॉर्म का इस्तेमाल कर रहे हैं।",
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
        "id": "scene6Gov", 
        "component": "Scene6",
        "title": "एक अधिक जुड़ा हुआ सरकार बनाने के लिए तैयार हैं?",
        "subtitle": "सार्वजनिक सेवा प्रदान को आधुनिक बनाएं। नागरिकों को उस प्लेटफ़ॉर्म पर एंगेज करें जिस पर वे हर दिन भरोसा करते हैं।",
        "narration": "पुराने पोर्टल्स पर निर्भर रहना बंद करें। सार्वजनिक सेवा को आधुनिक बनाएं और नागरिकों को उस एक ऐप पर एंगेज करें जिस पर वे विश्वास करते हैं। अपना ट्रायल शुरू करें और अपने प्रशासन को WhatsApp के अंदर लाएं।",
        "gradient": "bg-gradient-to-br from-gray-50 to-amber-50 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "शुरू करें"
    }
]};