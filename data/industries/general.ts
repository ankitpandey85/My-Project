

// FIX: Removed file extension from import path.
import { SceneData, PresentationData } from '../sceneData';

export const generalPresentation: PresentationData = {
    presentationAudioUrl: '/files/general%20in%20hindi.wav',
    scenes: [
    {
        "id": "sceneIntro1",
        "component": "Scene_Hero",
        "title": "बिखरी हुई बातचीत। छूटे हुए अवसर।",
        "subtitle": "बिखरे हुए उपकरण ग्राहक अनुभव को खराब करते हैं और विकास को रोकते हैं।",
        "narration": "आपके बिज़नेस कन्वर्सेशन हर जगह बिखरे हैं।",
        "media": { "type": "image", "src": "/files/scaterd%20tools.jpeg", "alt": "बिखरे हुए बिज़नेस टूल्स" },
        "navTitle": "समस्या",
        "duration": 5000
    },
    {
        "id": "sceneIntro2",
        "component": "Scene_Hero",
        "title": "आपके ग्राहक व्हाट्सएप पर हैं। आपके उपकरण नहीं।",
        "subtitle": "अपने ग्राहकों से उस प्लेटफॉर्म पर मिलें जिसे वे पहले से पसंद करते हैं और भरोसा करते हैं।",
        "narration": "आपके कस्टमर्स WhatsApp पर हैं। आपके टूल्स नहीं।",
        "media": { "type": "image", "src": "/files/customers_wa.jpeg", "alt": "कस्टमर WhatsApp पर" },
        "navTitle": "अवसर",
        "duration": 5000
    },
    {
        "id": "scene1",
        "component": "Scene_BrandIntro",
        "title": "आपका पूरा बिज़नेस, अब <span class=\"text-emerald-500\">WhatsApp</span> के अंदर।",
        "narration": "पेश है वॉटसफॉर्म। आपका बिज़नेस, WhatsApp के अंदर। यह वह कमांड सेंटर है जिसकी आपको हमेशा से ज़रूरत थी।",
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-fuchsia-950 dark:to-pink-950",
        "navTitle": "परिचय",
        "duration": 8000
    },
    {
        "id": "whatsform-summary-problem",
        "component": "Scene_TwoColumnLayout",
        "title": "The Problem: Scattered & Inefficient",
        "narration": "Businesses rely on WhatsApp but struggle with scattered chats and lost context, leading to missed opportunities.",
        "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800",
        "navTitle": "Platform: Problem",
        "data": {
            "columns": [{
                "title": "The Problem",
                "items": [
                    { "icon": "ChatIcon", "text": "Businesses rely on WhatsApp but struggle with scattered chats and lost context." },
                    { "icon": "ExclamationIcon", "text": "This chaos leads to missed opportunities and a fragmented customer experience." }
                ]
            }]
        },
        "duration": 8000
    },
    {
        "id": "whatsform-summary-solution",
        "component": "Scene_TwoColumnLayout",
        "title": "The Solution: Structure & Automation",
        "narration": "WhatsForm converts that chaos into structured data, collaborative workflows, and automated engagement.",
        "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800",
        "navTitle": "Platform: Solution",
        "data": {
            "columns": [{
                "title": "The Solution",
                "items": [
                    { "icon": "KanbanIcon", "text": "Structure from Chaos: Centralize contacts & conversations." },
                    { "icon": "UsersIcon", "text": "Team Collaboration: Shared inbox, assignments & notes." },
                    { "icon": "WorkflowIcon", "text": "Scalable Automation: Scheduling, templates & campaigns." }
                ]
            }]
        },
        "duration": 6000
    },
    {
        "id": "sceneFormMockup",
        "component": "Scene_DeviceMockup",
        "title": "फ़ॉर्म्स बनाएं, <span class=\"text-red-500 dark:text-pink-400\">रुकावट नहीं।</span>",
        "subtitle": "सुंदर, नेटिव फ़ॉर्म्स डिज़ाइन करें जिन्हें यूज़र्स सीधे चैट में भर सकते हैं।",
        "narration": "सुंदर, नेटिव फ़ॉर्म्स बनाएं जिन्हें यूज़र्स सीधे चैट में भर सकते हैं। अब कोई अजीब वेब लिंक नहीं।",
        "gradient": "bg-gradient-to-br from-rose-50 to-pink-50 dark:from-slate-900 dark:via-rose-950 dark:to-red-950",
        "navTitle": "फ़ॉर्म्स",
        "duration": 8000,
        "cardSetId": "registrationForms"
    },
    {
        "id": "sceneFlowBuilderMockup",
        "component": "Scene_WorkflowDiagram",
        "title": "फ़ॉर्म से लेकर <span class=\"text-sky-500 dark:text-blue-400\">पूरी तरह ऑटोमेटेड तक।</span>",
        "subtitle": "फ़ॉर्म डेटा को CRM अपडेट्स और टीम नोटिफ़िकन्स जैसे एक्शन से कनेक्ट करें।",
        "narration": "डेटा को एक्शन से कनेक्ट करें। फ़ॉर्म सबमिशन से CRM अपडेट्स, टीम नोटिफ़िकन्स, और बहुत कुछ ऑटोमेट करें।",
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-sky-950 dark:to-blue-950",
        "navTitle": "ऑटोमेशन",
        "duration": 8000
    },
    {
        "id": "sceneInboxMockup",
        "component": "Scene_ProductScreenshot",
        "title": "अपनी टीम को एकजुट करें। <span class=\"text-teal-500 dark:text-cyan-400\">अपने इनबॉक्स पर विजय प्राप्त करें।</span>",
        "subtitle": "सभी कस्टमर कन्वर्सेशन को एक शेयर्ड इनबॉक्स में लाकर तेज़ी से समाधान करें।",
        "narration": "सभी कस्टमर कन्वर्सेशन को एक शेयर्ड इनबॉक्स में मैनेज करें। चैट्स असाइन करें, सहयोग करें, और तेज़ी से समाधान करें।",
        "gradient": "bg-gradient-to-br from-cyan-50 to-teal-50 dark:from-slate-900 dark:via-cyan-950 dark:to-teal-950",
        "media": { "type": "image", "src": "https://i.imgur.com/VBEw7d7.png", "alt": "सहयोगी टीम इनबॉक्स" },
        "navTitle": "टीम इनबॉक्स",
        "duration": 8000
    },
    {
        "id": "sceneAIChatbot",
        "component": "Scene_ChatConversation",
        "title": "<span class=\"text-purple-500 dark:text-fuchsia-400\">AI-पावर्ड चैटबॉट्स</span> के साथ स्केल करें।",
        "subtitle": "हमारे AI एजेंट्स लीड्स क्वालिफ़ाई करते हैं और 24/7 सवालों के जवाब देते हैं।",
        "narration": "AI चैटबॉट्स के साथ 24/7 सपोर्ट को स्केल करें जो लीड्स क्वालिफ़ाई करते हैं, सवालों के जवाब देते हैं, और आपके लिए काम करते हैं।",
        "gradient": "bg-gradient-to-br from-purple-50 to-fuchsia-50 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "navTitle": "AI चैटबॉट",
        "duration": 9000
    },
    {
        "id": "sceneEngine",
        "component": "Scene_Diagram",
        "title": "एक सिंगल, पावरफुल <span class=\"text-violet-500 dark:text-violet-400\">इंजन।</span>",
        "subtitle": "यह एक इंटीग्रेटेड इंजन है जो आपके बिज़नेस को WhatsApp पर चलाता है।",
        "narration": "यह सिर्फ़ एक टूल नहीं है। यह एक इंटीग्रेटेड इंजन है जो आपके बिज़नेस को शक्ति देता है।",
        "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-[#1e1e2c] dark:via-slate-900 dark:to-black",
        "navTitle": "द इंजन",
        "data": {
            "nodes": [
                { "icon": "FormIcon", "title": "फ़ॉर्म्स" },
                { "icon": "WorkflowIcon", "title": "फ़्लोज़" },
                { "icon": "ChatIcon", "title": "टीम इनबॉक्स" },
                { "icon": "AIIcon", "title": "AI चैटबॉट" }
            ]
        },
        "duration": 7000
    },
     {
        "id": "sceneFormSliderGeneral",
        "component": "Scene_FormSlider",
        "title": "हर जरूरत के लिए एक <span class=\"text-violet-500\">फ़ॉर्म।</span>",
        "subtitle": "किसी भी व्यावसायिक लक्ष्य के लिए डिज़ाइन किए गए हमारे टेम्प्लेट्स के साथ मिनटों में शुरुआत करें।",
        "narration": "लीड जनरेशन से लेकर ग्राहक फ़ीडबैक तक, हमारे सुंदर टेम्प्लेट्स के साथ कुछ ही मिनटों में शुरुआत करें जो किसी भी व्यावसायिक लक्ष्य के लिए डिज़ाइन किए गए हैं।",
        "cardSetId": "formTemplates",
        "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-[#1e1e2c] dark:via-slate-900 dark:to-black",
        "navTitle": "फ़ॉर्म टेम्प्लेट्स",
        "duration": 12000
    },
    {
        "id": "sceneVideoPlayer",
        "component": "Scene_VideoPlayer",
        "title": "See What's Possible",
        "subtitle": "Watch a short demonstration of our powerful features in action.",
        "narration": "Sometimes, seeing is believing. Watch this short video to see a demonstration of how our powerful features come together to create a seamless experience.",
        "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-[#1e1e2c] dark:via-slate-900 dark:to-black",
        "media": {
            "type": "video",
            "src": "https://videos.pexels.com/video-files/3209828/3209828-sd_640_360_30fps.mp4"
        },
        "navTitle": "Video Demo",
        "duration": 15000
    },
    { 
        "id": "sceneUseCases",
        "component": "Scene_CardGrid",
        "title": "एक प्लेटफ़ॉर्म, <span class=\"text-emerald-500 dark:text-emerald-400\">अनंत संभावनाएं।</span>",
        "subtitle": "वॉटसफॉर्म हेल्थकेयर से लेकर ई-कॉमर्स तक, किसी भी वर्कफ़्लो के अनुकूल है।",
        "narration": "हेल्थकेयर से लेकर ई-कॉमर्स तक, वॉटसफॉर्म किसी भी इंडस्ट्री के लिए अनुकूल है।",
        "cardSetId": "mainUseCases",
        "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-[#1e1e2c] dark:via-slate-900 dark:to-black",
        "navTitle": "यूज़ केस",
        "duration": 6000
    },
    {
        "id": "sceneIntegrations",
        "component": "Scene_IntegrationLogos",
        "title": "उन <span class=\"text-indigo-500 dark:text-fuchsia-400\">टूल्स से जुड़ें</span> जिन्हें आप पसंद करते हैं।",
        "subtitle": "अपने पसंदीदा CRMs, स्प्रेडशीट्स, और 350+ ऐप्स के साथ इंटीग्रेट करें।",
        "narration": "अपने पसंदीदा CRMs, स्प्रेडशीट्स, और 350+ से ज़्यादा ऐप्स के साथ आसानी से इंटीग्रेट करें।",
        "gradient": "bg-gradient-to-br from-indigo-50 to-slate-100 dark:from-slate-900 dark:via-indigo-950 dark:to-fuchsia-950",
        "navTitle": "इंटीग्रेशन",
        "duration": 7000
    },
    {
        "id": "sceneSocialProof",
        "component": "Scene_LogoCloud",
        "title": "बिज़नेस का भरोसा, <span class=\"text-indigo-500 dark:text-pink-400\">टीम्स का प्यार।</span>",
        "subtitle": "हज़ारों बिज़नेस अपनी सबसे ज़रूरी कन्वर्सेशन के लिए वॉटसफॉर्म पर भरोसा करते हैं।",
        "narration": "उन हज़ारों बिज़नेस में शामिल हों जो अपनी सबसे ज़रूरी कन्वर्सेशन के लिए वॉटसफॉर्म पर भरोसा करते हैं।",
        "gradient": "bg-gradient-to-br from-gray-50 to-slate-100 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-800",
        "navTitle": "सोशल प्रूफ़",
        "logos": [
            { "name": "Kneexpert", "src": "/files/k.png", "alt": "Kneexpert Logo" },
            { "name": "JCAF", "src": "/files/j.png", "alt": "JCAF Logo" },
            { "name": "Dr. Agarwals", "src": "/files/d.png", "alt": "Dr. Agarwals Logo" },
            { "name": "Aditya Birla Capital", "src": "/files/a.png", "alt": "Aditya Birla Capital Logo" },
            { "name": "TVS", "src": "/files/t.png", "alt": "TVS Logo" }
        ],
        "duration": 8000
    },
    { 
        "id": "scene6", 
        "component": "Scene_CallToAction",
        "title": "अपने बिज़नेस को WhatsApp के अंदर लाने के लिए तैयार हैं?",
        "subtitle": "अपने कस्टमर्स के पसंदीदा ऐप के लिए बनाएं, दर्जनों ऐप्स के लिए नहीं।",
        "narration": "शुरू करने के लिए तैयार हैं? अपना 14-दिन का गाइडेड ट्रायल अभी शुरू करें।",
        "gradient": "bg-gradient-to-br from-gray-50 to-amber-50 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "शुरू करें",
        "duration": 6000
    }
]};