

// FIX: Removed file extension from import path.
import { SceneData, PresentationData } from '../sceneData';

export const salesPresentation: PresentationData = {
    presentationAudioUrl: 'https://web.waflow.in/files/sales%20in%20hindi.wav',
    scenes: [
    {
        "id": "scene1Sales",
        "component": "Scene1",
        "title": "आपका हाई-परफॉर्मेंस सेल्स इंजन। अब <span class=\"text-emerald-500\">WhatsApp</span> पर।",
        "narration": "ज़्यादा डील्स, तेज़ी से क्लोज़ करें। अपनी पूरी सेल्स प्रक्रिया, क्वालिफिकेशन से लेकर क्लोजिंग तक, WhatsApp के अंदर लाएं।",
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-fuchsia-950 dark:to-pink-950",
        "navTitle": "परिचय"
    },
    {
        "id": "sceneAIChatbotSales",
        "component": "SceneAIChatbot",
        "title": "<span class=\"text-purple-500 dark:text-fuchsia-400\">तुरंत</span> लीड्स को एंगेज और क्वालिफ़ाई करें।",
        "subtitle": "हमारे AI चैटबॉट्स इनबाउंड लीड्स को सेकंड्स में एंगेज करते हैं, उन्हें क्वालिफ़ाई करते हैं, और हॉट लीड्स को सीधे आपकी सेल्स टीम तक पहुंचाते हैं।",
        "narration": "सेल्स में, स्पीड सब कुछ है। हमारे AI चैटबॉट्स तुरंत नए लीड्स से जुड़ते हैं, क्वालिफाइंग सवाल पूछते हैं, और सिर्फ़ सबसे हॉट प्रॉस्पेक्ट्स को आपके सेल्स रेप्स तक 24/7 पहुंचाते हैं।",
        "gradient": "bg-gradient-to-br from-purple-50 to-fuchsia-50 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "navTitle": "तुरंत एंगेजमेंट"
    },
    {
        "id": "sceneSchedulingSales",
        "component": "SceneScheduling",
        "title": "बिना <span class=\"text-green-500 dark:text-lime-400\">आना-कानी के</span> डेमो बुक करें।",
        "subtitle": "क्वालिफाइड लीड्स को सीधे चैट से डेमो या कॉल बुक करने दें। हमारा शेड्यूलर आपके कैलेंडर से सिंक होता है।",
        "narration": "शेड्यूलिंग की अनंत आना-कानी को खत्म करें। क्वालिफाइड लीड्स को सीधे चैट से, आपकी टीम की रियल-टाइम अवेलेबिलिटी के आधार पर, एक डेमो या सेल्स कॉल बुक करने दें।",
        "gradient": "bg-gradient-to-br from-green-50 to-lime-50 dark:from-slate-900 dark:via-green-950 dark:to-lime-950",
        "media": { "type": "image", "src": "https://web.waflow.in/files/calander.png", "alt": "Scheduling Interface" },
        "navTitle": "डेमो बुकिंग"
    },
    {
        "id": "sceneDocumentManagementSales",
        "component": "SceneDocumentManagement",
        "title": "चैट में प्रपोजल भेजें और <span class=\"text-cyan-500 dark:text-sky-400\">डील्स क्लोज़ करें</span>।",
        "subtitle": "सीधे WhatsApp में प्रपोजल, कोट्स, और कॉन्ट्रैक्ट्स भेजें। क्लाइंट्स रिव्यू कर सकते हैं और आपको तुरंत सूचित किया जाता है।",
        "narration": "अपने डील साइकिल को तेज़ी दें। सीधे WhatsApp के ज़रिए प्रपोजल, कोट्स, और कॉन्ट्रैक्ट्स भेजें और जब आपका प्रॉस्पेक्ट डॉक्यूमेंट खोले तो तुरंत सूचित हो जाएं।",
        "gradient": "bg-gradient-to-br from-cyan-50 to-sky-50 dark:from-slate-900 dark:via-cyan-950 dark:to-sky-950",
        "navTitle": "प्रपोजल भेजें"
    },
    {
        "id": "sceneFlowBuilderMockupSales",
        "component": "SceneFlowBuilderMockup",
        "title": "कभी कोई लीड न छोड़ें। <span class=\"text-sky-500 dark:text-blue-400\">कभी नहीं।</span>",
        "subtitle": "जब एक लीड क्वालिफ़ाई हो या डेमो बुक हो तो अपने CRM को तुरंत अपडेट करें। अब कोई मैनुअल डेटा एंट्री नहीं।",
        "narration": "और फिर कभी कोई लीड न छोड़ें। वॉटसफॉर्म हर इंटरैक्शन को आपके CRM से ऑटोमेटिकली सिंक करता है, नए लीड्स बनाता है, डील स्टेज अपडेट करता है, और बिना किसी मैनुअल काम के कन्वर्सेशन लॉग करता है।",
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-sky-950 dark:to-blue-950",
        "navTitle": "CRM सिंक"
    },
    {
        "id": "sceneInboxMockupSales",
        "component": "SceneInboxMockup",
        "title": "<span class=\"text-teal-500 dark:text-cyan-400\">टीम इनबॉक्स</span> के साथ डील्स पर सहयोग करें।",
        "subtitle": "सेल्स मैनेजर्स को कन्वर्सेशन में लाएं, लीड्स को हैंडऑफ करें, और एक टीम के रूप में डील्स क्लोज़ करें।",
        "narration": "जटिल डील्स क्लोज़ करने के लिए एक टीम के रूप में सहयोग करें। लीड्स को हैंडऑफ करने के लिए टीम इनबॉक्स का इस्तेमाल करें, अप्रूवल के लिए मैनेजर्स को लाएं, और पूरे सेल्स प्रोसेस को एक ही जगह पर रखें।",
        "gradient": "bg-gradient-to-br from-cyan-50 to-teal-50 dark:from-slate-900 dark:via-cyan-950 dark:to-teal-950",
        "media": { "type": "image", "src": "https://web.waflow.in/files/team_inbox.png", "alt": "Collaborative Team Inbox" },
        "navTitle": "टीम सेलिंग"
    },
    {
        "id": "sceneEngineSales",
        "component": "SceneEngine",
        "title": "आपका हाई-परफॉर्मेंस <span class=\"text-violet-500 dark:text-violet-400\">सेल्स इंजन।</span>",
        "subtitle": "यह इंजन आपके पूरे सेल्स साइकिल को ऑटोमेट करता है, पहले संपर्क से लेकर अंतिम क्लोज़ तक, सब कुछ WhatsApp के अंदर।",
        "narration": "यह आपका सेल्स इंजन है। AI लीड्स क्वालिफ़ाई करता है, फ़ॉर्म्स डिटेल्स जमा करते हैं, फ़्लोज़ आपके CRM को सिंक करते हैं, और इनबॉक्स वो जगह है जहां आपकी टीम डील्स क्लोज़ करने के लिए सहयोग करती है।",
        "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-[#1e1e2c] dark:via-slate-900 dark:to-black",
        "navTitle": "द इंजन",
        "data": {
            "nodes": [
                { "icon": "AIIcon", "title": "AI चैटबॉट" },
                { "icon": "FormIcon", "title": "फ़ॉर्म्स" },
                { "icon": "WorkflowIcon", "title": "फ़्लोज़" },
                { "icon": "ChatIcon", "title": "टीम इनबॉक्स" }
            ]
        }
    },
    {
        "id": "scene6Sales", 
        "component": "Scene6",
        "title": "अपने सेल्स साइकिल को तेज़ी देने के लिए तैयार हैं?",
        "subtitle": "लीड्स का पीछा करना बंद करें, डील्स क्लोज़ करना शुरू करें। WhatsApp की शक्ति के साथ अपने सेल्स प्रोसेस को बदलें।",
        "narration": "ठंडे लीड्स का पीछा करना बंद करें और ज़्यादा डील्स क्लोज़ करना शुरू करें। WhatsApp की तेज़ी और सुविधा के साथ अपने सेल्स प्रोसेस को बदलें। अपना ट्रायल आज ही शुरू करें।",
        "gradient": "bg-gradient-to-br from-gray-50 to-amber-50 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "शुरू करें"
    }
]};