import { SceneData, PresentationData } from '../sceneData';

export const automotivePresentation: PresentationData = {
  presentationAudioUrl: '/files/automotive%20in%20hindi%20(2).wav',
  scenes: [
    {
        "id": "sceneIntroAuto1",
        "component": "SceneIntro",
        "title": "बिखरी हुई बातचीत। छूटे हुए अवसर।",
        "subtitle": `पारंपरिक बिक्री और सेवा अक्षमताओं और छूटे हुए राजस्व से ग्रस्त है।`,
        "narration": `ऑटोमोटिव दुनिया में, सेल्स और सर्विस फ़ोन टैग, मिस्ड अपॉइंटमेंट्स, और एक क्लंकी कस्टमर एक्सपीरियंस से धीमे हो जाते हैं।`,
        "media": { "type": "image", "src": "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "बिखरे हुए automotive tools" },
        "navTitle": "समस्या"
    },
    {
        "id": "sceneIntroAuto2",
        "component": "SceneIntro",
        "title": "आपके ग्राहक व्हाट्सएप पर हैं।",
        "subtitle": "उनसे वहीं मिलें जहां वे हैं और वह सहज, त्वरित अनुभव प्रदान करें।",
        "narration": `आपके कस्टमर्स WhatsApp पर हैं, तुरंत जवाब और आसान शेड्यूलिंग की उम्मीद कर रहे हैं। अब उन्हें फ़ास्ट लेन में मिलने का समय है।`,
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "Customer on WhatsApp" },
        "navTitle": "अवसर"
    },
    {
        "id": "scene1Auto",
        "component": "Scene1",
        "narration": `पेश है वॉटसफॉर्म: आपके डीलरशिप के लिए सेल्स को तेज़ी देने और सर्विस को स्ट्रीमलाइन करने के लिए हाई-परफॉर्मेंस प्लेटफ़ॉर्म, सब कुछ WhatsApp पर।`,
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "परिचय"
    },
    {
        "id": "sceneFormMockupAuto",
        "component": "SceneFormMockup",
        "title": "QR कोड से <span class=\"text-sky-500 dark:text-blue-400\">क्वालिफाइड लीड तक।</span>",
        "subtitle": "QR कोड से कस्टमर्स को तुरंत टेस्ट ड्राइव बुक करने की सुविधा दें।",
        "narration": `हर गाड़ी को एक लीड जनरेशन मशीन बनाएं। एक कस्टमर QR कोड स्कैन करता है और तुरंत स्पेक्स पाता है, एक वीडियो देखता है, और एक WhatsApp फ़ॉर्म के ज़रिए टेस्ट ड्राइव बुक करता है।`,
        "gradient": "bg-gradient-to-br from-sky-50 to-blue-50 dark:from-slate-900 dark:via-sky-950 dark:to-blue-950",
        "navTitle": "तुरंत लीड्स"
    },
    {
        "id": "sceneSchedulingAuto",
        "component": "SceneScheduling",
        "title": "<span class=\"text-green-500 dark:text-lime-400\">सेकंड्स</span> में टेस्ट ड्राइव्स और सर्विस बुक करें।",
        "subtitle": "फ़ोन टैग को खत्म करें और कस्टमर्स को सीधे चैट में अपॉइंटमेंट बुक करने दें।",
        "narration": `फ़ोन टैग को पूरी तरह से खत्म करें। कस्टमर्स एक ऑटोमेटेड शेड्यूलर के ज़रिए सेकंड्स में टेस्ट ड्राइव्स या सर्विस अपॉइंटमेंट्स बुक कर सकते हैं जो सीधे आपकी टीम के कैलेंडर से सिंक होता है।`,
        "gradient": "bg-gradient-to-br from-green-50 to-lime-50 dark:from-slate-900 dark:via-green-950 dark:to-lime-950",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/5412431/pexels-photo-5412431.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Scheduling Interface" },
        "navTitle": "शेड्यूलिंग"
    },
    {
        "id": "sceneDocumentManagementAuto",
        "component": "SceneDocumentManagement",
        "title": "फाइनेंसिंग और <span class=\"text-cyan-500 dark:text-sky-400\">पेपरवर्क</span> को तेज़ी दें।",
        "subtitle": "एन्क्रिप्टेड फ़ॉर्म्स के ज़रिए ज़रूरी डॉक्यूमेंट्स सुरक्षित रूप से कलेक्ट करें।",
        "narration": `पेपरवर्क में तेज़ी लाएं। फाइनेंसिंग और रजिस्ट्रेशन के लिए सभी ज़रूरी डॉक्यूमेंट्स—जैसे ड्राइवर्स लाइसेंसेज़ और इंश्योरेंस प्रूफ़्स—को एक एन्क्रिप्टेड WhatsApp फ़ॉर्म के ज़रिए सुरक्षित रूप से कलेक्ट करें।`,
        "gradient": "bg-gradient-to-br from-cyan-50 to-sky-50 dark:from-slate-900 dark:via-cyan-950 dark:to-sky-950",
        "navTitle": "डॉक्यूमेंट कलेक्शन"
    },
    {
        "id": "sceneCaseStudyDealer",
        "component": "Scene5c",
        "narration": `एपेक्स मोटर्स ने QR कोड्स और WhatsApp फ़ॉर्म्स का इस्तेमाल करके अपने लीड रिस्पॉन्स टाइम को घंटों से सेकंड्स में ला दिया, जिसके परिणामस्वरूप शेड्यूल्ड टेस्ट ड्राइव्स में 40% की बढ़ोत्तरी हुई और सेल्स साइकिल छोटा हो गया।`,
        "gradient": "bg-gradient-to-br from-red-50 to-rose-50 dark:from-slate-900 dark:via-red-950 dark:to-rose-950",
        "caseStudy": {
            "customer": "Apex Motors",
            "achievement": "टेस्ट ड्राइव्स में 40% की बढ़ोतरी",
            "details": [ "हर गाड़ी पर QR कोड्स लगाए, जो सीधे <span class=\"font-semibold text-red-500 dark:text-red-400\">टेस्ट ड्राइव बुकिंग के लिए वॉटसफॉर्म</span> से लिंक होते हैं।", "लीड रिस्पॉन्स टाइम को घंटों से सेकंड्स में काट दिया, <strong >कस्टमर्स को पीक इंटरेस्ट पर एंगेज करते हुए</strong>।", "उनके CRM में लीड एंट्री को ऑटोमेट किया, जिससे सेल्स रेप्स तुरंत क्वालिफाइड बायर्स के साथ फ़ॉलो अप कर सकें।" ],
            "flow": [ { "text": "कस्टमर QR स्कैन करता है", "icon": "WhatsAppIcon" }, { "text": "टेस्ट ड्राइव बुक करता है", "icon": "FormIcon" }, { "text": "CRM में लीड", "icon": "CrmIcon" } ],
            "quote": `"लॉट पर ही लीड कैप्चर करने और टेस्ट ड्राइव बुक करने की क्षमता एक गेम-चेंजर रही है। हमारी सेल्स टीम पहले से ज़्यादा बिज़ी और प्रभावी है।"`,
            "cite": "जनरल मैनेजर, Apex Motors",
            "themeColor": "purple"
        },
        "navTitle": "केस स्टडी: डीलरशिप"
    },
    {
        "id": "sceneCaseStudyService",
        "component": "Scene5d",
        "narration": `प्रिसिजन ऑटो केयर ने अपने सर्विस रिमाइंडर्स को ऑटोमेट किया और WhatsApp के ज़रिए रियल-टाइम स्टेटस अपडेट्स भेजे, जिससे नो-शोज़ में 25% की कमी आई और कस्टमर सैटिस्फैक्शन स्कोर्स में एक महत्वपूर्ण बढ़ोत्तरी हुई।`,
        "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:via-slate-800 dark:to-gray-900",
        "caseStudy": {
            "customer": "Precision Auto Care",
            "achievement": "कस्टमर सैटिस्फैक्शन बढ़ाना",
            "details": [ "ऑटोमेटेड सर्विस रिमाइंडर्स इम्प्लीमेंट किए, <span class=\"font-semibold text-gray-600 dark:text-gray-400\">नो-शोज़ को 25% कम करते हुए</span>।", "WhatsApp के ज़रिए रियल-टाइम व्हीकल स्टेटस अपडेट्स भेजे (जैसे, 'आपकी गाड़ी पिकअप के लिए तैयार है')।", "ऑटोमेटेड फ़ॉर्म्स के ज़रिए पोस्ट-सर्विस फ़ीडबैक कलेक्ट किया, <strong >उनके CSI स्कोर्स को बेहतर बनाते हुए</strong>।" ],
            "flow": [ { "text": "सर्विस रिमाइंडर भेजा गया", "icon": "CalendarIcon" }, { "text": "कस्टमर कन्फर्म करता है", "icon": "WhatsAppIcon" }, { "text": "गाड़ी तैयार अलर्ट", "icon": "CrmIcon" } ],
            "quote": `"हमारे कस्टमर्स को पारदर्शिता पसंद है। उनकी सर्विस पर लाइव अपडेट्स मिलने से वे सूचित और खुश रहते हैं। यह प्रोफेशनल, कुशल है, और हमारे कस्टमर्स इसकी सराहना करते हैं।"`,
            "cite": "सर्विस मैनेजर, Precision Auto Care",
            "themeColor": "indigo"
        },
        "navTitle": "केस स्टडी: सर्विस"
    },
    {
        "id": "sceneTemplateIntro-automotive",
        "component": "Scene_FeatureShowcase",
        "title": "व्हाट्सएप टेम्प्लेट्स में <span class=\"text-violet-500\">महारत हासिल करना</span>",
        "subtitle": "ग्राहकों के साथ कुशलतापूर्वक और बड़े पैमाने पर संवाद करने के लिए पूर्व-अनुमोदित संदेश।",
        "narration": `आइए व्हाट्सएप बिजनेस टेम्प्लेट्स के बारे में बात करते हैं। ये पूर्व-अनुमोदित, मानकीकृत संदेश हैं जो व्यवसायों को त्वरित, प्रासंगिक सूचनाएं और प्रतिक्रियाएं भेजने में सक्षम बनाते हैं, जो प्रभावी व्हाट्सएप संचार की रीढ़ बनते हैं।`,
        "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800",
        "navTitle": "टेम्पलेट प्रबंधन",
        "mediaPosition": "left",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/7130498/pexels-photo-7130498.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "सार डिजाइन टेम्पलेट्स" },
        "bullets": [
            "**ये क्या हैं?** सक्रिय संचार के लिए पूर्व-अनुमोदित संदेश।",
            "**उद्देश्य क्या है?** सामान्य परिदृश्यों के लिए तेज, मानकीकृत और स्केलेबल आउटरीच को सक्षम करना।"
        ]
    },
    {
        "id": "scene6Auto",
        "component": "Scene6",
        "title": "अपनी डीलरशिप को तेज़ी देने के लिए तैयार हैं?",
        "subtitle": "लीड्स को ठंडा होने देना बंद करें और अपने ग्राहकों को तुरंत एंगेज करें।",
        "narration": `लीड्स को ठंडा होने देना बंद करें और अपने ग्राहकों को तुरंत एंगेज करें।`,
        "gradient": "bg-gradient-to-br from-gray-50 to-amber-50 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "शुरू करें"
    }
]};