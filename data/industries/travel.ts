// FIX: Removed file extension from import path.
import { SceneData, PresentationData } from '../sceneData';

const AUDIO_BASE_URL = 'https://storage.googleapis.com/aistudio-hosting/whatsform-demo/audio/travel';

export const travelPresentation: PresentationData = {
    scenes: [
    {
        "id": "sceneIntroTravel1",
        "component": "SceneIntro",
        "title": "खंडित यात्राएं। तनावग्रस्त मेहमान।",
        "subtitle": "बुकिंग साइटों, ईमेल और फोन कॉलों पर बिखरा हुआ संचार एक असंबद्ध और निराशाजनक अतिथि अनुभव बनाता है।",
        "narration": `ट्रैवल में, गेस्ट एक्सपीरियंस बुकिंग साइट्स, ईमेल्स, और फ़ोन कॉल्स में बिखरा हुआ है, जिससे कन्फ्यूजन और स्ट्रेस होता है।`,
        "narrationAudioUrl": `${AUDIO_BASE_URL}/sceneIntroTravel1.wav`,
        "media": { "type": "image", "src": "https://web.waflow.in/files/scaterd%20tools.jpeg", "alt": "Bikhre hue travel tools" },
        "navTitle": "समस्या"
    },
    {
        "id": "sceneIntroTravel2",
        "component": "SceneIntro",
        "title": "आपके मेहमान व्हाट्सएप पर हैं।",
        "subtitle": "बुकिंग से लेकर चेक-आउट तक एक सहज यात्रा प्रदान करने के लिए उनसे उस प्लेटफॉर्म पर मिलें, जिसकी वे उम्मीद करते हैं।",
        "narration": `आपके गेस्ट्स WhatsApp पर हैं, बुकिंग से लेकर चेकआउट तक एक आसान सफ़र की उम्मीद कर रहे हैं। अब इसे डिलीवर करने का समय है।`,
        "narrationAudioUrl": `${AUDIO_BASE_URL}/sceneIntroTravel2.wav`,
        "media": { "type": "image", "src": "https://web.waflow.in/files/customers_wa.jpeg", "alt": "Customer on WhatsApp" },
        "navTitle": "अवसर"
    },
    {
        "id": "scene1Travel",
        "component": "Scene1",
        "narration": `पेश है वॉटसफॉर्म: बुकिंग्स, गेस्ट सर्विसेज़, और ट्रैवल अपडेट्स के लिए आपका ऑल-इन-वन प्लेटफ़ॉर्म, सीधे WhatsApp के अंदर।`,
        "narrationAudioUrl": `${AUDIO_BASE_URL}/scene1Travel.wav`,
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "परिचय"
    },
    {
        "id": "sceneFormMockupTravel",
        "component": "SceneFormMockup",
        "title": "आसान बुकिंग्स। <span class=\"text-rose-500 dark:text-pink-400\">तुरंत कन्फर्मेशन्स।</span>",
        "subtitle": "गेस्ट्स को सिंपल, इंटरैक्टिव फ़ॉर्म्स के साथ रूम्स, टूर्स, और एक्सपीरियंसेज बुक करने की सुविधा दें।",
        "narration": `आसान बुकिंग्स के साथ शुरुआत करें। गेस्ट्स को सिंपल WhatsApp फ़ॉर्म्स के ज़रिए रूम्स, टूर्स, और पैकेजेज़ बुक करने की अनुमति दें, तुरंत कन्फर्मेशन्स और ऑटोमेटेड कैलेंडर इन्वाइट्स के साथ।`,
        "narrationAudioUrl": `${AUDIO_BASE_URL}/sceneFormMockupTravel.wav`,
        "gradient": "bg-gradient-to-br from-rose-50 to-pink-50 dark:from-slate-900 dark:via-rose-950 dark:to-pink-950",
        "navTitle": "डायरेक्ट बुकिंग्स"
    },
    {
        "id": "sceneAIChatbotTravel",
        "component": "SceneAIChatbot",
        "title": "आपका 24/7 <span class=\"text-purple-500 dark:text-fuchsia-400\">AI कंसीयज।</span>",
        "subtitle": "एमेनिटीज़, लोकल अट्रैक्शन्स के बारे में सवालों के जवाब देने और रूम सर्विस ऑर्डर्स हैंडल करने के लिए एक AI चैटबॉट डिप्लॉय करें।",
        "narration": `एक 24/7 AI कंसीयज डिप्लॉय करें। यह बॉट गेस्ट के सवालों के जवाब दे सकता है, रूम सर्विस रिक्वेस्ट्स हैंडल कर सकता है, और स्पा अपॉइंटमेंट्स बुक कर सकता है, किसी भी समय फाइव-स्टार सर्विस प्रदान करते हुए।`,
        "narrationAudioUrl": `${AUDIO_BASE_URL}/sceneAIChatbotTravel.wav`,
        "gradient": "bg-gradient-to-br from-purple-50 to-fuchsia-50 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "navTitle": "AI कंसीयज"
    },
    {
        "id": "sceneDripCampaignsTravel",
        "component": "SceneDripCampaigns",
        "title": "ऑटोमेटेड आइटिनरेरीज़ और <span class=\"text-amber-500 dark:text-orange-400\">अपडेट्स।</span>",
        "subtitle": "गेस्ट्स को ऑटोमेटेड ट्रैवल अपडेट्स, प्री-अराइवल इंफॉर्मेशन, और पर्सनलाइज़्ड आइटिनरेरीज़ भेजें।",
        "narration": `एक आसान यात्रा सुनिश्चित करें। गेस्ट्स को उनके ट्रैवल आइटिनरेरीज़, प्री-अराइवल इंफॉर्मेशन, और फ़्लाइट या बुकिंग चेंजेज़ पर रियल-टाइम अपडेट्स ऑटोमेटिकली भेजें।`,
        "narrationAudioUrl": `${AUDIO_BASE_URL}/sceneDripCampaignsTravel.wav`,
        "gradient": "bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-900 dark:via-amber-950 dark:to-orange-950",
        "navTitle": "गेस्ट कम्युनिकेशन"
    },
    {
        "id": "sceneCaseStudyHotel",
        "component": "Scene5c",
        "narration": `सेरीन रिसॉर्ट्स ने गेस्ट इन्क्वायरीज़ के 70% को हैंडल करने के लिए एक AI कंसीयज का इस्तेमाल किया और प्री-अराइवल कम्युनिकेशन को ऑटोमेट किया, जिससे स्पा ट्रीटमेंट्स जैसे अपसोल्ड सर्विसेज़ से एंसिलरी रेवेन्यू में 20% की बढ़ोत्तरी हुई।`,
        "narrationAudioUrl": `${AUDIO_BASE_URL}/sceneCaseStudyHotel.wav`,
        "gradient": "bg-gradient-to-br from-cyan-50 to-teal-50 dark:from-slate-900 dark:via-cyan-950 dark:to-teal-950",
        "caseStudy": {
            "customer": "Serene Resorts",
            "achievement": "एंसिलरी रेवेन्यू में 20% की बढ़ोत्तरी",
            "details": [ "70% आम गेस्ट इन्क्वायरीज़ को 24/7 हैंडल करने के लिए एक <span class=\"font-semibold text-cyan-500 dark:text-cyan-400\">AI कंसीयज</span> डिप्लॉय किया।", "ऑटोमेटेड प्री-अराइवल मेसेजेज़ का इस्तेमाल करके <strong >स्पा पैकेजेज़ और डिनर रिज़र्वेशन्स को अपसेल किया</strong>।", "टीम इनबॉक्स में स्पेशल रिक्वेस्ट्स को केंद्रीकृत किया, हर गेस्ट के लिए एक पर्सनलाइज़्ड टच सुनिश्चित करते हुए।" ],
            "flow": [ { "text": "गेस्ट रूम बुक करता है", "icon": "FormIcon" }, { "text": "AI स्पा अपसेल करता है", "icon": "WhatsAppIcon" }, { "text": "स्टाफ़ कन्फर्म करता है", "icon": "UserIcon" } ],
            "quote": `"AI कंसीयज क्रांतिकारी है। हमारा फ्रंट डेस्क कम तनाव में है, और हमने गेस्ट्स द्वारा उनके आने से पहले ही हमारी एक्स्ट्रा सर्विसेज़ बुक करने में एक महत्वपूर्ण, मापने योग्य बढ़ोत्तरी देखी है।"`,
            "cite": "जनरल मैनेजर, Serene Resorts",
            "themeColor": "emerald"
        },
        "navTitle": "केस स्टडी: Hotel"
    },
    {
        "id": "sceneCaseStudyTravelAgency",
        "component": "Scene5d",
        "narration": `वांडरलस्ट ट्रैवल्स ने वॉटसफॉर्म का इस्तेमाल करके डिटेल्ड ट्रैवलर प्रेफरेंसेज कैप्चर करके और ऑटोमेटेड, पर्सनलाइज़्ड टूर आइटिनरेरीज़ भेजकर अपने लीड कन्वर्जन को 35% बढ़ा दिया।`,
        "narrationAudioUrl": `${AUDIO_BASE_URL}/sceneCaseStudyTravelAgency.wav`,
        "gradient": "bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-slate-900 dark:via-indigo-950 dark:to-purple-950",
        "caseStudy": {
            "customer": "Wanderlust Travels",
            "achievement": "लीड कन्वर्जन में 35% की बढ़ोत्तरी",
            "details": [ "डिटेल्ड ट्रैवलर प्रेफरेंसेज और बजट कैप्चर करने के लिए इंटरैक्टिव फ़ॉर्म्स का इस्तेमाल किया <span class=\"font-semibold text-indigo-500 dark:text-indigo-400\"></span>।", "<strong >पर्सनलाइज़्ड टूर पैकेज प्रपोजल्स</strong> को WhatsApp के ज़रिए बनाने और डिलीवर करने को ऑटोमेट किया।", "डेस्टिनेशन हाइलाइट्स और अर्ली-बर्ड ऑफ़र्स के साथ ड्रिप कैंपेन्स के ज़रिए लीड्स को नर्चर किया।" ],
            "flow": [ { "text": "क्लाइंट इन्क्वायरी", "icon": "WhatsAppIcon" }, { "text": "प्रेफरेंस फ़ॉर्म भरता है", "icon": "FormIcon" }, { "text": "एजेंट फ़ॉलो अप करता है", "icon": "CrmIcon" } ],
            "quote": `"हम पहले दिनों तक ईमेल भेजते रहते थे। अब, हम घंटों में लीड्स क्वालिफ़ाई करते हैं और सुंदर, कस्टम आइटिनरेरीज़ भेजते हैं। हमारा सेल्स साइकिल छोटा है और हमारा कन्वर्जन रेट बहुत बढ़ गया है।"`,
            "cite": "फाउंडर, Wanderlust Travels",
            "themeColor": "indigo"
        },
        "navTitle": "केस स्टडी: Agency"
    },
    {
        "id": "scene6Travel",
        "component": "Scene6",
        "title": "परफेक्ट गेस्ट जर्नी डिज़ाइन करने के लिए तैयार हैं?",
        "subtitle": "पूरे अनुभव को उस ऐप पर मैनेज करें जिसे आपके गेस्ट्स सबसे ज़्यादा इस्तेमाल करते हैं।",
        "narration": `एक बिखरे हुए गेस्ट एक्सपीरियंस को मैनेज करना बंद करें। हर ट्रैवलर के पास मौजूद एक ऐप पर आसान, फाइव-स्टार सर्विस प्रदान करें। अपना ट्रायल शुरू करें और अपने हॉस्पिटैलिटी बिज़नेस को WhatsApp के अंदर लाएं।`,
        "narrationAudioUrl": `${AUDIO_BASE_URL}/scene6Travel.wav`,
        "gradient": "bg-gradient-to-br from-gray-50 to-amber-50 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "शुरू करें"
    }
]};