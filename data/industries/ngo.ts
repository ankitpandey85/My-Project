

// FIX: Removed file extension from import path.
import { SceneData, PresentationData } from '../sceneData';

export const ngoPresentation: PresentationData = {
    presentationAudioUrl: '/files/ngo%20in%20hindi.wav',
    scenes: [
    {
        "id": "sceneIntroNgo1",
        "component": "SceneIntro",
        "title": "बिखरा हुआ संचार। सीमित प्रभाव।",
        "subtitle": `गैर-लाभकारी संस्थाएं स्वयंसेवकों, दान और लाभार्थियों के प्रबंधन में अनंत कागजी कार्रवाई और अक्षमताओं से जूझती हैं।`,
        "narration": `गैर-लाभकारी संस्थाओं के लिए, वालंटियर्स को मैनेज करना, दान एकत्र करना, और लाभार्थियों तक पहुंचना अनंत पेपरवर्क और बिखरे हुए संचार में शामिल है।`,
        "media": { "type": "image", "src": "https://i.imgur.com/n6i8n1j.jpeg", "alt": "बिखरे हुए NGO टूल्स" },
        "navTitle": "समस्या"
    },
    {
        "id": "sceneIntroNgo2",
        "component": "SceneIntro",
        "title": "आपका समुदाय व्हाट्सएप पर है।",
        "subtitle": `अपने समर्थकों, स्वयंसेवकों और लाभार्थियों से उस प्लेटफॉर्म पर जुड़ें जिसका वे हर दिन उपयोग करते हैं और जिस पर वे भरोसा करते हैं।`,
        "narration": "आपके समर्थक, वालंटियर्स, और समुदाय सभी WhatsApp पर हैं। अब उनसे उस प्लेटफ़ॉर्म पर जुड़ने का समय है जिसका वे इस्तेमाल करते हैं और विश्वास करते हैं।",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "समुदाय WhatsApp पर" },
        "navTitle": "अवसर"
    },
    {
        "id": "scene1Ngo",
        "component": "Scene1",
        "narration": "पेश है वॉटसफॉर्म: अपने प्रभाव को बढ़ाने, कार्यों को स्ट्रीमलाइन करने, और WhatsApp पर एक मज़बूत समुदाय बनाने के लिए ऑल-इन-वन प्लेटफ़ॉर्म।",
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "परिचय"
    },
    {
        "id": "sceneFormMockupNgoDonations",
        "component": "SceneFormMockup",
        "title": "बिना रुकावट <span class=\"text-green-500 dark:text-lime-400\">दान</span> के साथ अपने उद्देश्य को सशक्त बनाएं।",
        "subtitle": "दान देना आसान बनाएं। WhatsApp पर सरल, सुरक्षित दान फ़ॉर्म बनाएं जिन्हें समर्थक सेकंड्स में पूरा कर सकते हैं।",
        "narration": "पहले, बिना रुकावट के दान के साथ अपने उद्देश्य को सशक्त बनाएं। सरल, सुरक्षित फ़ॉर्म बनाएं जिन्हें समर्थक सेकंड्स में, सीधे WhatsApp में पूरा कर सकते हैं, जिससे आपके फ़ंडरेज़िंग प्रयास बढ़ते हैं।",
        "gradient": "bg-gradient-to-br from-green-50 to-lime-50 dark:from-slate-900 dark:via-green-950 dark:to-lime-950",
        "navTitle": "दान"
    },
    {
        "id": "sceneFormBuilderNgoVolunteers",
        "component": "SceneFormBuilder",
        "title": "वालंटियर्स को <span class=\"text-blue-500 dark:text-sky-400\">तुरंत</span> जुटाएं।",
        "subtitle": "आसानी से बनाने वाले रजिस्ट्रेशन फ़ॉर्म्स के साथ वालंटियर्स को ऑनबोर्ड करें और साइन-अप प्रोसेस को ऑटोमेट करें।",
        "narration": "आगे, वालंटियर्स को तुरंत जुटाएं। इवेंट्स और अभियानों के लिए रजिस्ट्रेशन फ़ॉर्म्स बनाने के लिए हमारे ड्रैग-एंड-ड्रॉप बिल्डर का इस्तेमाल करें, पूरे साइन-अप प्रोसेस को ऑटोमेट करते हुए।",
        "gradient": "bg-gradient-to-br from-blue-50 to-sky-50 dark:from-slate-900 dark:via-blue-950 dark:to-sky-950",
        "navTitle": "वालंटियर साइन-अप्स"
    },
    {
        "id": "sceneDripCampaignsNgoImpact",
        "component": "SceneDripCampaigns",
        "title": "अपना प्रभाव साझा करें। <span class=\"text-amber-500 dark:text-orange-400\">विश्वास बनाएं।</span>",
        "subtitle": "अपने समर्थकों को एंगेज रखें। उनके योगदान से कैसे फ़र्क पड़ रहा है, इस पर ऑटोमेटेड अपडेट्स भेजें।",
        "narration": "अपना प्रभाव साझा करके विश्वास बनाएं। दान-दाताओं और वालंटियर्स को ऑटोमेटेड अपडेट्स, सफलता की कहानियां, और अभियान की प्रगति रिपोर्ट्स भेजें, उन्हें अपने मिशन से जोड़े रखते हुए।",
        "gradient": "bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-900 dark:via-amber-950 dark:to-orange-950",
        "navTitle": "प्रभाव अपडेट्स"
    },
    {
        "id": "sceneCaseStudyAdani",
        "component": "Scene5c",
        "narration": "जयपुर में अडानी फ़ाउंडेशन ने बड़े पैमाने पर वृक्षारोपण अभियानों के लिए वालंटियर रजिस्ट्रेशन को मैनेज करने के लिए वॉटसफॉर्म का इस्तेमाल करके अपने सामुदायिक परियोजनाओं को स्ट्रीमलाइन किया, जिससे भागीदारी में 40% की वृद्धि हुई।",
        "gradient": "bg-gradient-to-br from-emerald-50 to-green-50 dark:from-slate-900 dark:via-emerald-950 dark:to-green-950",
        "caseStudy": {
            "customer": "Adani Foundation (Jaipur)",
            "achievement": "वालंटियर एंगेजमेंट में 40% की बढ़ोतरी",
            "details": [ "एक प्लांटेशन ड्राइव के लिए वालंटियर साइन-अप्स बढ़ाने के लिए स्थानीय कार्यक्रमों में एक सरल <span class=\"font-semibold text-emerald-500 dark:text-emerald-400\">WhatsApp QR कोड</span> का इस्तेमाल किया।", "इवेंट डिटेल्स, रिमाइंडर्स, और निर्देशों को भेजने को ऑटोमेट किया, <strong >उच्च उपस्थिति और एंगेजमेंट सुनिश्चित करते हुए</strong>।", "एक WhatsApp फ़ॉर्म के ज़रिए पोस्ट-इवेंट फ़ीडबैक कलेक्ट किया, भविष्य की पहलों के लिए वालंटियर्स का एक समर्पित समुदाय बनाते हुए।" ],
            "flow": [ { "text": "QR कोड स्कैन करता है", "icon": "WhatsAppIcon" }, { "text": "फ़ॉर्म के ज़रिए रजिस्टर करता है", "icon": "FormIcon" }, { "text": "वालंटियर बनता है", "icon": "UserIcon" } ],
            "quote": `"वॉटसफॉर्म ने हमें जयपुर के स्थानीय समुदाय से तुरंत जुड़ने की अनुमति दी। हमारी पर्यावरण पहलों के लिए सैकड़ों वालंटियर्स को मैनेज करना सरल, कुशल, और अत्यंत प्रभावी हो गया।"`,
            "cite": "प्रोग्राम कोऑर्डिनेटर, Adani Foundation (Jaipur)",
            "themeColor": "emerald"
        },
        "navTitle": "केस स्टडी"
    },
    {
        "id": "scene6Ngo",
        "component": "Scene6",
        "title": "अपने प्रभाव को बढ़ाने के लिए तैयार हैं?",
        "subtitle": "अपने समुदाय से जुड़ें, अपने कार्यों को स्ट्रीमलाइन करें, और उस मिशन पर फ़ोकस करें जो सचमुच मायने रखता है।",
        "narration": "पुराने टूल्स के साथ संघर्ष करना बंद करें। अपने समर्थकों और लाभार्थियों से उस प्लेटफ़ॉर्म पर जुड़ें जिसे वे हर दिन इस्तेमाल करते हैं। अपना ट्रायल शुरू करें और अपने मिशन को WhatsApp के अंदर लाएं।",
        "gradient": "bg-gradient-to-br from-gray-50 to-amber-50 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "शुरू करें"
    }
]};