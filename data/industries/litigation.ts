import { SceneData, PresentationData } from '../sceneData';

export const litigationPresentation: PresentationData = {
    presentationAudioUrl: '/files/litigation%20in%20hindi.wav',
    scenes: [
    {
        "id": "sceneIntroLitigation1",
        "component": "SceneIntro",
        "title": "सबूत का पीछा करना। छूटे हुए विवरण।",
        "subtitle": `मुकदमेबाजी का प्रबंधन अक्सर ग्राहकों का पीछा करने, समय सीमा का प्रबंधन करने और फॉलो-अप करने का एक उच्च-दांव वाला खेल है।`,
        "narration": `वकीलों के लिए, केस मैनेजमेंट एक हाई-स्टेक्स खेल है जिसमें सबूत के लिए क्लाइंट्स का पीछा करना, डेडलाइन मैनेज करना, और लगातार फॉलो-अप्स करना शामिल है।`,
        "media": { "type": "image", "src": "https://i.imgur.com/n6i8n1j.jpeg", "alt": "बिखरे हुए वकालत के टूल्स" },
        "navTitle": "समस्या"
    },
    {
        "id": "sceneIntroLitigation2",
        "component": "SceneIntro",
        "title": "आपके ग्राहक व्हाट्सएप पर हैं।",
        "subtitle": "जब सबूत ताज़ा हो, तो उनसे तुरंत संवाद करें और उस प्लेटफ़ॉर्म पर मौजूद रहें जिस पर वे भरोसा करते हैं।",
        "narration": `आपके क्लाइंट्स को तुरंत कम्युनिकेट करने की ज़रूरत है, ख़ास कर जब सबूत ताज़ा हो। आपको उनके लिए WhatsApp पर मौजूद रहना होगा।`,
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "क्लाइंट्स WhatsApp पर" },
        "navTitle": "अवसर"
    },
    {
        "id": "scene1Litigation",
        "component": "Scene1",
        "narration": `पेश है वॉटसफॉर्म: वकीलों के लिए केस मैनेज करने, सबूत जमा करने, और WhatsApp पर क्लाइंट्स से कम्युनिकेट करने के लिए ज़रूरी टूल।`,
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "परिचय"
    },
    {
        "id": "sceneDocumentManagementLitigation",
        "component": "SceneDocumentManagement",
        "title": "तुरंत सबूत जमा करें। <span class=\"text-cyan-500 dark:text-sky-400\">कहीं से भी।</span>",
        "subtitle": "क्लाइंट्स को एक सरल, सुरक्षित WhatsApp फ़ॉर्म का इस्तेमाल करके घटना स्थल से सीधे फ़ोटोज़, वीडियोज़, और डॉक्यूमेंट्स भेजने दें।",
        "narration": `जिस पल कोई घटना होती है, आपका क्लाइंट आपका सबसे अच्छा जांचकर्ता बन सकता है। उन्हें WhatsApp के ज़रिए सीधे फ़ोटोज़, वीडियोज़, और गवाहों के बयान सुरक्षित रूप से अपलोड करने की शक्ति दें।`,
        "gradient": "bg-gradient-to-br from-cyan-50 to-sky-50 dark:from-slate-900 dark:via-cyan-950 dark:to-sky-950",
        "navTitle": "सबूत जमा करना"
    },
    {
        "id": "sceneDripCampaignsLitigation",
        "component": "SceneDripCampaigns",
        "title": "ऑटोमेटेड केस अपडेट्स। <span class=\"text-amber-500 dark:text-orange-400\">क्लाइंट की चिंता कम।</span>",
        "subtitle": "क्लाइंट्स को सुनवाई की तारीखों, फाइलिंग स्टेटस, और केस माइलस्टोन्स पर ऑटोमेटेड अपडेट्स के साथ सूचित रखें।",
        "narration": `क्लाइंट की चिंता और अनंत फ़ोन कॉल्स कम करें। क्लाइंट्स को सुनवाई की तारीखों, फाइलिंग स्टेटस, और केस माइलस्टोन्स पर ऑटोमेटेड अपडेट्स के साथ सूचित रखें, जिससे विश्वास बढ़ता है और आपका समय बचता है।`,
        "gradient": "bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-900 dark:via-amber-950 dark:to-orange-950",
        "navTitle": "केस अपडेट्स"
    },
    {
        "id": "sceneFormMockupLitigation",
        "component": "SceneFormMockup",
        "title": "आसान क्लाइंट इनटेक। <span class=\"text-rose-500 dark:text-pink-400\">तेज़ केस मूल्यांकन।</span>",
        "subtitle": "संभावित क्लाइंट्स को QR कोड स्कैन करके शुरुआती केस डिटेल्स प्रदान करने दें, ताकि आप केस को तेज़ी से क्वालिफ़ाई कर सकें।",
        "narration": `अपने इनटेक प्रोसेस को स्ट्रीमलाइन करें। एक सरल QR कोड संभावित क्लाइंट्स को उनके केस डिटेल्स तुरंत सबमिट करने की अनुमति देता है, जिससे आपको हाई-वैल्यू केस को तेज़ी से पहचानने और प्राथमिकता देने में मदद मिलती है।`,
        "gradient": "bg-gradient-to-br from-rose-50 to-pink-50 dark:from-slate-900 dark:via-rose-950 dark:to-pink-950",
        "navTitle": "क्लाइंट इनटेक"
    },
    {
        "id": "sceneCaseStudyLitigation",
        "component": "Scene5c",
        "narration": `एक पर्सनल इंजरी लॉ फ़र्म ने क्लाइंट इनटेक के लिए WhatsApp QR कोड का इस्तेमाल किया और दुर्घटना पीड़ितों को तुरंत केस डिटेल्स और फ़ोटोज़ सबमिट करने की अनुमति देकर क्वालिफाइड लीड्स में 50% की बढ़ोतरी देखी।`,
        "gradient": "bg-gradient-to-br from-red-50 to-rose-50 dark:from-slate-900 dark:via-red-950 dark:to-rose-950",
        "caseStudy": {
            "customer": "Veritas Legal Associates",
            "achievement": "क्वालिफाइड लीड्स में 50% की बढ़ोतरी",
            "details": [ "अपनी वेबसाइट और मार्केटिंग मटेरियल्स पर एक WhatsApp QR कोड लगाया <span class=\"font-semibold text-rose-500 dark:text-rose-400\">तुरंत केस मूल्यांकन</span> के लिए।", "दुर्घटना पीड़ितों को अपने फ़ोन से सीधे घटना की डिटेल्स सबमिट करने और फ़ोटोज़ अपलोड करने की अनुमति दी, <strong >महत्वपूर्ण सबूत तुरंत कैप्चर करते हुए</strong>।", "होनहार मामलों के लिए ऑटोमेटेड फॉलो-अप्स, पोटेंशियल क्लाइंट्स के साथ तेज़ी से एंगेजमेंट सुनिश्चित करते हुए।" ],
            "flow": [ { "text": "क्लाइंट QR स्कैन करता है", "icon": "WhatsAppIcon" }, { "text": "केस डिटेल्स सबमिट करता है", "icon": "FormIcon" }, { "text": "वकील समीक्षा करता है", "icon": "UserIcon" } ],
            "quote": `"पर्सनल इंजरी कानून में इनटेक की गति महत्वपूर्ण है। वॉटसफॉर्म के साथ, हमें घटना के मिनट्स के अंदर केस डिटेल्स और सबूत मिल जाते हैं, जिससे हमें एक बड़ा फायदा मिलता है।"`,
            "cite": "मैनेजिंग पार्टनर, Veritas Legal",
            "themeColor": "purple"
        },
        "navTitle": "केस स्टडी"
    },
    {
        "id": "scene6Litigation",
        "component": "Scene6",
        "title": "एक अधिक प्रभावी प्रैक्टिस बनाने के लिए तैयार हैं?",
        "subtitle": "क्लाइंट्स को तुरंत एंगेज करें, सबूत तेज़ी से जमा करें, और अपने केस को WhatsApp पर अधिक कुशलता से मैनेज करें।",
        "narration": `महत्वपूर्ण सबूत को हाथ से निकलने न दें। अपने केस को उस गति और कुशलता के साथ मैनेज करना शुरू करें जिसके आपकी प्रैक्टिस हकदार है। अपना ट्रायल शुरू करें और अपनी वकालत प्रैक्टिस को WhatsApp के अंदर लाएं।`,
        "gradient": "bg-gradient-to-br from-gray-50 to-amber-50 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "शुरू करें"
    }
]};