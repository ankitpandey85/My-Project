import { SceneData, PresentationData } from '../sceneData';

export const corporateLawPresentation: PresentationData = {
    presentationAudioUrl: '/files/corporate%20Law%20in%20hindi.wav',
    scenes: [
    {
        "id": "sceneIntroLaw1",
        "component": "SceneIntro",
        "title": "कागजी कार्रवाई में दबे हुए। अवसरों से चूके हुए।",
        "subtitle": `मैन्युअल प्रक्रियाएं और बिखरा संचार कानूनी टीमों के लिए अक्षमता पैदा करते हैं।`,
        "narration": `कॉर्पोरेट लीगल टीम्स और कंपनी सेक्रेटरीज़ पेपरवर्क में दबे हुए हैं, सिग्नेचर के पीछे भाग रहे हैं, और अनेकों ईमेल्स पर कंप्लायंस मैनेज कर रहे हैं।`,
        "media": { "type": "image", "src": "https://i.imgur.com/n6i8n1j.jpeg", "alt": "बिखरे हुए लीगल टूल्स" },
        "navTitle": "समस्या"
    },
    {
        "id": "sceneIntroLaw2",
        "component": "SceneIntro",
        "title": "आपके ग्राहक व्हाट्सएप पर हैं।",
        "subtitle": `अपनी प्रैक्टिस को उस प्लेटफॉर्म पर आधुनिक बनाएं जिसका आपके ग्राहक उपयोग करते हैं।`,
        "narration": `आपके क्लाइंट्स और बोर्ड मेंबर्स WhatsApp पर हैं। अब समय है कि आप अपनी प्रैक्टिस को 21वीं सदी में लाएं, सिक्योर और इंस्टेंट कम्युनिकेशन के साथ।`,
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "क्लाइंट्स WhatsApp पर" },
        "navTitle": "अवसर"
    },
    {
        "id": "scene1Law",
        "component": "Scene1",
        "narration": `पेश है वॉटसफॉर्म: कॉर्पोरेट गवर्नेंस, कंप्लायंस, और क्लाइंट मैनेजमेंट के लिए सिक्योर प्लेटफ़ॉर्म, सब कुछ WhatsApp पर।`,
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "परिचय"
    },
    {
        "id": "sceneDocumentManagementLaw",
        "component": "SceneDocumentManagement",
        "title": "ड्यू डिलिजेंस के लिए <span class=\"text-cyan-500 dark:text-sky-400\">सिक्योर डॉक्यूमेंट एक्सचेंज।</span>",
        "subtitle": "M&A, ऑडिट्स, या कंप्लायंस के लिए संवेदनशील डॉक्यूमेंट्स सुरक्षित रूप से मांगें।",
        "narration": `अपने ट्रांजैक्शन को स्ट्रीमलाइन करें। ड्यू डिलिजेंस या कंप्लायंस के लिए संवेदनशील डॉक्यूमेंट्स सुरक्षित रूप से मांगें और प्राप्त करें। सभी फाइल्स परमानेंटली और एन्क्रिप्टेड रूप से स्टोर की जाती हैं।`
    }]
};