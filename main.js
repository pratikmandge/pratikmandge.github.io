/* ═══════════════════════════════════════════════════════════
   Pratik Mandge Portfolio — main.js v2
   GitHub Pages static site — all client-side
   ═══════════════════════════════════════════════════════════ */
'use strict';

/* ── 1. TRANSLATIONS ──────────────────────────────────────── */
const T = {
  en:{nav_about:'About',nav_exp:'Experience',nav_projects:'Projects',nav_skills:'Skills',nav_writing:'Writing',nav_contact:'Contact',nav_github:'GitHub',nav_resume:'Resume ↓',hero_label:'Open to senior IC roles · Pune / Nashik / Bangalore / Chennai · Remote, Hybrid & In-Office',hero_subtitle:'Software Engineer · Applied AI & Production ML · Regulated Fintech',hero_sub:'Building intelligent systems for fintech and credit infrastructure. Deep in loan management, machine learning, risk modelling, and AI-powered platforms — in production, at scale.',hero_btn_work:'View work',hero_btn_resume:'Download Resume',hero_btn_contact:'Get in touch →',metric_auc:'EWS AUC',metric_cost:'LLM cost cut',metric_loans:'loans scored',metric_yoe:'YoE',sec_about:'About',sec_exp:'Experience',sec_projects:'Projects',sec_skills:'Skills',sec_writing:'Writing',sec_contact:'Contact',about_p1:"I'm a software engineer focused on production AI in regulated finance. Three years in, I'm building systems where the software directly decides whether someone gets a loan — which concentrates the mind about correctness, calibration, and what \"working in production\" actually means.",about_p2:"My background is mechanical engineering, which I traded for code in 2022. That domain overlap turns out useful: manufacturing, lending, and logistics all share the same operational pathology — good data is hard to get, bad decisions have asymmetric costs, and the people who understand the system best usually aren't the ones building the software.",about_p3:"Right now I'm deepening system design and writing publicly about production ML. The goal is a senior IC role at a company where the engineering quality bar is a genuine constraint.",fact_currently:'Currently',fact_location:'Location',fact_stack:'Stack',fact_edu:'Education',fact_languages:'Languages',fact_open:'Open to',currently_badge:'Current',cert_heading:'Certifications & Achievements',edu_heading:'Education',skill_lang:'Languages',skill_fw:'Frameworks',skill_ai:'AI / ML',skill_cloud:'Data & Cloud',writing_intro:'Long-form posts on production ML, LLM engineering, and fintech systems. One every 5–6 weeks — depth over frequency.',post_soon:'Coming soon',contact_p1:'Open to senior IC conversations in AI/ML engineering, fintech infrastructure, or applied LLM systems. India-based preferred, open to remote for the right role.',contact_p2:"The fastest path: email with one sentence about what you're building and one about why you're reaching out. I respond to everything that isn't a mass-send.",btn_dl_resume:'Download Resume (PDF)',footer_built:'Crafted with precision · Deployed on GitHub Pages'},

  hi:{nav_about:'परिचय',nav_exp:'अनुभव',nav_projects:'परियोजनाएं',nav_skills:'कौशल',nav_writing:'लेखन',nav_contact:'संपर्क',nav_github:'गिटहब',nav_resume:'रेज़्यूमे ↓',hero_label:'वरिष्ठ IC भूमिकाओं के लिए उपलब्ध · पुणे / नासिक / बेंगलुरु / चेन्नई · दूरस्थ, हाइब्रिड और कार्यालय',hero_subtitle:'सॉफ़्टवेयर इंजीनियर · एप्लाइड AI & प्रोडक्शन ML · विनियमित फिनटेक',hero_sub:'फिनटेक और क्रेडिट इन्फ्रास्ट्रक्चर के लिए बुद्धिमान प्रणालियां निर्मित करना। उत्पादन में, बड़े पैमाने पर।',hero_btn_work:'काम देखें',hero_btn_resume:'रेज़्यूमे डाउनलोड करें',hero_btn_contact:'संपर्क करें →',metric_auc:'EWS AUC',metric_cost:'LLM लागत कटौती',metric_loans:'ऋण मूल्यांकित',metric_yoe:'वर्ष अनुभव',sec_about:'परिचय',sec_exp:'अनुभव',sec_projects:'परियोजनाएं',sec_skills:'कौशल',sec_writing:'लेखन',sec_contact:'संपर्क',about_p1:'मैं विनियमित वित्त में प्रोडक्शन AI पर केंद्रित सॉफ़्टवेयर इंजीनियर हूं। तीन वर्षों में, मैंने ऐसी प्रणालियां बनाई हैं जहां सॉफ़्टवेयर सीधे तय करता है कि किसी को ऋण मिलेगा या नहीं।',about_p2:'मेरी पृष्ठभूमि मैकेनिकल इंजीनियरिंग है, जिसे मैंने 2022 में कोडिंग के लिए छोड़ा। यह डोमेन ओवरलैप उपयोगी साबित होता है: उत्पादन, ऋण और लॉजिस्टिक्स सभी एक ही समस्या साझा करते हैं।',about_p3:'अभी मैं सिस्टम डिज़ाइन गहरा कर रहा हूं और प्रोडक्शन ML के बारे में सार्वजनिक रूप से लिख रहा हूं।',fact_currently:'वर्तमान में',fact_location:'स्थान',fact_stack:'टेक स्टैक',fact_edu:'शिक्षा',fact_languages:'भाषाएं',fact_open:'इच्छुक',currently_badge:'वर्तमान',cert_heading:'प्रमाणपत्र और उपलब्धियां',edu_heading:'शिक्षा',skill_lang:'प्रोग्रामिंग भाषाएं',skill_fw:'फ्रेमवर्क',skill_ai:'AI / ML',skill_cloud:'डेटा & क्लाउड',writing_intro:'प्रोडक्शन ML, LLM इंजीनियरिंग और फिनटेक सिस्टम पर गहन लेख।',post_soon:'जल्द आ रहा है',contact_p1:'AI/ML इंजीनियरिंग और फिनटेक इन्फ्रास्ट्रक्चर में वरिष्ठ भूमिकाओं के लिए उपलब्ध।',contact_p2:'सबसे तेज़ तरीका: एक वाक्य में बताएं आप क्या बना रहे हैं और संपर्क का कारण।',btn_dl_resume:'रेज़्यूमे डाउनलोड करें (PDF)',footer_built:'परिशुद्धता के साथ निर्मित · GitHub Pages पर तैनात'},

  mr:{nav_about:'माझ्याबद्दल',nav_exp:'अनुभव',nav_projects:'प्रकल्प',nav_skills:'कौशल्ये',nav_writing:'लेखन',nav_contact:'संपर्क',nav_github:'गिटहब',nav_resume:'रेझ्युमे ↓',hero_label:'वरिष्ठ IC भूमिकांसाठी उपलब्ध · पुणे / नाशिक / बेंगळूरु / चेन्नई · दूरस्थ, हायब्रिड आणि कार्यालय',hero_subtitle:'सॉफ्टवेअर इंजिनियर · अप्लाइड AI & प्रोडक्शन ML · रेग्युलेटेड फिनटेक',hero_sub:'फिनटेक आणि क्रेडिट इन्फ्रास्ट्रक्चरसाठी बुद्धिमान प्रणाली तयार करणे। उत्पादनात, मोठ्या प्रमाणावर।',hero_btn_work:'काम पहा',hero_btn_resume:'रेझ्युमे डाउनलोड करा',hero_btn_contact:'संपर्क करा →',metric_auc:'EWS AUC',metric_cost:'LLM खर्च कपात',metric_loans:'कर्जे मूल्यांकित',metric_yoe:'वर्षे अनुभव',sec_about:'माझ्याबद्दल',sec_exp:'अनुभव',sec_projects:'प्रकल्प',sec_skills:'कौशल्ये',sec_writing:'लेखन',sec_contact:'संपर्क',about_p1:'मी नियामक वित्तात प्रोडक्शन AI वर लक्ष केंद्रित केलेला सॉफ्टवेअर इंजिनियर आहे। तीन वर्षांत, मी अशा प्रणाली बनवल्या आहेत जिथे सॉफ्टवेअर थेट ठरवते की कोणाला कर्ज मिळेल की नाही।',about_p2:'माझी पार्श्वभूमी मेकॅनिकल इंजिनियरिंग आहे, जी मी 2022 मध्ये कोडिंगसाठी सोडली।',about_p3:'सध्या मी सिस्टम डिझाइन अधिक खोलवर करत आहे आणि प्रोडक्शन ML बद्दल लिहित आहे।',fact_currently:'सध्या',fact_location:'स्थान',fact_stack:'टेक स्टॅक',fact_edu:'शिक्षण',fact_languages:'भाषा',fact_open:'उत्सुक',currently_badge:'सध्याचे',cert_heading:'प्रमाणपत्रे आणि उपलब्धी',edu_heading:'शिक्षण',skill_lang:'प्रोग्रामिंग भाषा',skill_fw:'फ्रेमवर्क',skill_ai:'AI / ML',skill_cloud:'डेटा & क्लाउड',writing_intro:'प्रोडक्शन ML, LLM इंजिनियरिंग आणि फिनटेक सिस्टमवर दीर्घ लेख।',post_soon:'लवकरच येत आहे',contact_p1:'AI/ML इंजिनियरिंग आणि फिनटेक इन्फ्रास्ट्रक्चरमध्ये वरिष्ठ भूमिकांसाठी उपलब्ध।',contact_p2:'सर्वात जलद मार्ग: एका वाक्यात सांगा तुम्ही काय बनवत आहात।',btn_dl_resume:'रेझ्युमे डाउनलोड करा (PDF)',footer_built:'अचूकतेने तयार केले · GitHub Pages वर तैनात'},

  pa:{nav_about:'ਬਾਰੇ',nav_exp:'ਤਜ਼ਰਬਾ',nav_projects:'ਪ੍ਰੋਜੈਕਟ',nav_skills:'ਹੁਨਰ',nav_writing:'ਲਿਖਾਈ',nav_contact:'ਸੰਪਰਕ',nav_github:'ਗਿੱਟਹੱਬ',nav_resume:'ਰੈਜ਼ਿਊਮੇ ↓',hero_label:'ਸੀਨੀਅਰ IC ਭੂਮਿਕਾਵਾਂ ਲਈ ਉਪਲਬਧ · ਪੁਣੇ / ਨਾਸ਼ਿਕ / ਬੰਗਲੌਰ / ਚੇਨੱਈ',hero_subtitle:'ਸਾਫਟਵੇਅਰ ਇੰਜੀਨੀਅਰ · ਅਪਲਾਈਡ AI & ਪ੍ਰੋਡਕਸ਼ਨ ML · ਰੈਗੂਲੇਟਿਡ ਫਿਨਟੈਕ',hero_sub:'ਫਿਨਟੈਕ ਅਤੇ ਕ੍ਰੈਡਿਟ ਬੁਨਿਆਦੀ ਢਾਂਚੇ ਲਈ ਬੁੱਧੀਮਾਨ ਪ੍ਰਣਾਲੀਆਂ ਬਣਾਉਣਾ।',hero_btn_work:'ਕੰਮ ਦੇਖੋ',hero_btn_resume:'ਰੈਜ਼ਿਊਮੇ ਡਾਊਨਲੋਡ ਕਰੋ',hero_btn_contact:'ਸੰਪਰਕ ਕਰੋ →',metric_auc:'EWS AUC',metric_cost:'LLM ਲਾਗਤ ਕਟੌਤੀ',metric_loans:'ਕਰਜ਼ੇ ਮੁੱਲਾਂਕਿਤ',metric_yoe:'ਸਾਲ ਅਨੁਭਵ',sec_about:'ਬਾਰੇ',sec_exp:'ਤਜ਼ਰਬਾ',sec_projects:'ਪ੍ਰੋਜੈਕਟ',sec_skills:'ਹੁਨਰ',sec_writing:'ਲਿਖਾਈ',sec_contact:'ਸੰਪਰਕ',about_p1:'ਮੈਂ ਨਿਯੰਤ੍ਰਿਤ ਵਿੱਤ ਵਿੱਚ ਪ੍ਰੋਡਕਸ਼ਨ AI ਤੇ ਕੇਂਦ੍ਰਿਤ ਸਾਫਟਵੇਅਰ ਇੰਜੀਨੀਅਰ ਹਾਂ।',about_p2:'ਮੇਰੀ ਪਿਛੋਕੜ ਮਕੈਨੀਕਲ ਇੰਜੀਨੀਅਰਿੰਗ ਹੈ, ਜੋ ਮੈਂ 2022 ਵਿੱਚ ਕੋਡਿੰਗ ਲਈ ਛੱਡੀ।',about_p3:'ਹੁਣ ਮੈਂ ਸਿਸਟਮ ਡਿਜ਼ਾਈਨ ਡੂੰਘਾ ਕਰ ਰਿਹਾ ਹਾਂ।',fact_currently:'ਮੌਜੂਦਾ',fact_location:'ਟਿਕਾਣਾ',fact_stack:'ਟੈਕ ਸਟੈਕ',fact_edu:'ਸਿੱਖਿਆ',fact_languages:'ਭਾਸ਼ਾਵਾਂ',fact_open:'ਉਪਲਬਧ',currently_badge:'ਮੌਜੂਦਾ',cert_heading:'ਸਰਟੀਫਿਕੇਟ ਅਤੇ ਪ੍ਰਾਪਤੀਆਂ',edu_heading:'ਸਿੱਖਿਆ',skill_lang:'ਭਾਸ਼ਾਵਾਂ',skill_fw:'ਫਰੇਮਵਰਕ',skill_ai:'AI / ML',skill_cloud:'ਡੇਟਾ & ਕਲਾਊਡ',writing_intro:'ਪ੍ਰੋਡਕਸ਼ਨ ML ਅਤੇ ਫਿਨਟੈਕ ਸਿਸਟਮ ਤੇ ਲੰਮੇ ਲੇਖ।',post_soon:'ਜਲਦੀ ਆ ਰਿਹਾ ਹੈ',contact_p1:'AI/ML ਇੰਜੀਨੀਅਰਿੰਗ ਵਿੱਚ ਸੀਨੀਅਰ IC ਭੂਮਿਕਾਵਾਂ ਲਈ ਉਪਲਬਧ।',contact_p2:'ਸੰਪਰਕ ਲਈ ਈਮੇਲ ਕਰੋ।',btn_dl_resume:'ਰੈਜ਼ਿਊਮੇ ਡਾਊਨਲੋਡ ਕਰੋ (PDF)',footer_built:'ਸ਼ੁੱਧਤਾ ਨਾਲ ਬਣਾਇਆ · GitHub Pages ਤੇ ਤੈਨਾਤ'},

  kn:{nav_about:'ನನ್ನ ಬಗ್ಗೆ',nav_exp:'ಅನುಭವ',nav_projects:'ಯೋಜನೆಗಳು',nav_skills:'ಕೌಶಲ್ಯಗಳು',nav_writing:'ಬರಹ',nav_contact:'ಸಂಪರ್ಕ',nav_github:'ಗಿಟ್‌ಹಬ್',nav_resume:'ರೆಸ್ಯೂಮೆ ↓',hero_label:'ಹಿರಿಯ IC ಪಾತ್ರಗಳಿಗೆ ಲಭ್ಯ · ಪುಣೆ / ನಾಸಿಕ್ / ಬೆಂಗಳೂರು / ಚೆನ್ನೈ',hero_subtitle:'ಸಾಫ್ಟ್‌ವೇರ್ ಎಂಜಿನಿಯರ್ · ಅಪ್ಲೈಡ್ AI & ಪ್ರೊಡಕ್ಷನ್ ML · ರೆಗ್ಯುಲೇಟೆಡ್ ಫಿನ್‌ಟೆಕ್',hero_sub:'ಫಿನ್‌ಟೆಕ್ ಮತ್ತು ಕ್ರೆಡಿಟ್ ಮೂಲಸೌಕರ್ಯಕ್ಕಾಗಿ ಬುದ್ಧಿವಂತ ವ್ಯವಸ್ಥೆಗಳನ್ನು ನಿರ್ಮಿಸುವುದು।',hero_btn_work:'ಕೆಲಸ ನೋಡಿ',hero_btn_resume:'ರೆಸ್ಯೂಮೆ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',hero_btn_contact:'ಸಂಪರ್ಕಿಸಿ →',metric_auc:'EWS AUC',metric_cost:'LLM ವೆಚ್ಚ ಕಡಿತ',metric_loans:'ಸಾಲಗಳ ಮೌಲ್ಯಮಾಪನ',metric_yoe:'ವರ್ಷ ಅನುಭವ',sec_about:'ನನ್ನ ಬಗ್ಗೆ',sec_exp:'ಅನುಭವ',sec_projects:'ಯೋಜನೆಗಳು',sec_skills:'ಕೌಶಲ್ಯಗಳು',sec_writing:'ಬರಹ',sec_contact:'ಸಂಪರ್ಕ',about_p1:'ನಾನು ನಿಯಂತ್ರಿತ ಹಣಕಾಸಿನಲ್ಲಿ ಉತ್ಪಾದನ AI ಮೇಲೆ ಕೇಂದ್ರೀಕರಿಸಿದ ಸಾಫ್ಟ್‌ವೇರ್ ಎಂಜಿನಿಯರ್.',about_p2:'ನನ್ನ ಹಿನ್ನೆಲೆ ಮೆಕ್ಯಾನಿಕಲ್ ಎಂಜಿನಿಯರಿಂಗ್, ಅದನ್ನು 2022 ರಲ್ಲಿ ಕೋಡಿಂಗ್‌ಗಾಗಿ ಬಿಟ್ಟೆ.',about_p3:'ಈಗ ನಾನು ಸಿಸ್ಟಮ್ ಡಿಸೈನ್ ಮತ್ತಷ್ಟು ಆಳಗೊಳಿಸುತ್ತಿದ್ದೇನೆ.',fact_currently:'ಪ್ರಸ್ತುತ',fact_location:'ಸ್ಥಳ',fact_stack:'ಟೆಕ್ ಸ್ಟ್ಯಾಕ್',fact_edu:'ಶಿಕ್ಷಣ',fact_languages:'ಭಾಷೆಗಳು',fact_open:'ಆಸಕ್ತಿ',currently_badge:'ಪ್ರಸ್ತುತ',cert_heading:'ಪ್ರಮಾಣಪತ್ರಗಳು ಮತ್ತು ಸಾಧನೆಗಳು',edu_heading:'ಶಿಕ್ಷಣ',skill_lang:'ಭಾಷೆಗಳು',skill_fw:'ಫ್ರೇಮ್‌ವರ್ಕ್',skill_ai:'AI / ML',skill_cloud:'ಡೇಟಾ & ಕ್ಲೌಡ್',writing_intro:'ಉತ್ಪಾದನ ML ಮತ್ತು ಫಿನ್‌ಟೆಕ್ ವ್ಯವಸ್ಥೆಗಳ ಮೇಲೆ ದೀರ್ಘ ಲೇಖನಗಳು.',post_soon:'ಶೀಘ್ರದಲ್ಲೇ ಬರುತ್ತಿದೆ',contact_p1:'AI/ML ಎಂಜಿನಿಯರಿಂಗ್‌ನಲ್ಲಿ ಹಿರಿಯ ಪಾತ್ರಗಳಿಗೆ ಲಭ್ಯ.',contact_p2:'ಇಮೇಲ್ ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ.',btn_dl_resume:'ರೆಸ್ಯೂಮೆ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ (PDF)',footer_built:'ನಿಖರತೆಯಿಂದ ನಿರ್ಮಿಸಲಾಗಿದೆ · GitHub Pages ನಲ್ಲಿ ನಿಯೋಜಿಸಲಾಗಿದೆ'},

  ta:{nav_about:'என்னைப் பற்றி',nav_exp:'அனுபவம்',nav_projects:'திட்டங்கள்',nav_skills:'திறன்கள்',nav_writing:'எழுத்து',nav_contact:'தொடர்பு',nav_github:'கிட்ஹப்',nav_resume:'ரெஸ்யூம் ↓',hero_label:'மூத்த IC பாத்திரங்களுக்கு கிடைக்கிறேன் · புனே / நாசிக் / பெங்களூரு / சென்னை',hero_subtitle:'மென்பொருள் பொறியாளர் · பயன்பாட்டு AI & உற்பத்தி ML · ஒழுங்குபடுத்தப்பட்ட ஃபின்டெக்',hero_sub:'ஃபின்டெக் மற்றும் கடன் உள்கட்டமைப்புக்கான புத்திசாலி அமைப்புகளை உருவாக்குகிறேன்.',hero_btn_work:'வேலையைப் பார்க்க',hero_btn_resume:'ரெஸ்யூம் பதிவிறக்கம்',hero_btn_contact:'தொடர்புகொள்ளுங்கள் →',metric_auc:'EWS AUC',metric_cost:'LLM செலவு குறைப்பு',metric_loans:'கடன்கள் மதிப்பீடு',metric_yoe:'ஆண்டுகள் அனுபவம்',sec_about:'என்னைப் பற்றி',sec_exp:'அனுபவம்',sec_projects:'திட்டங்கள்',sec_skills:'திறன்கள்',sec_writing:'எழுத்து',sec_contact:'தொடர்பு',about_p1:'நான் ஒழுங்குபடுத்தப்பட்ட நிதியில் உற்பத்தி AI-ல் கவனம் செலுத்தும் மென்பொருள் பொறியாளர்.',about_p2:'என் பின்னணி மெக்கானிக்கல் இன்ஜினியரிங், 2022 இல் குறியீட்டிற்கு மாறினேன்.',about_p3:'இப்போது கணினி வடிவமைப்பை ஆழப்படுத்துகிறேன்.',fact_currently:'தற்போது',fact_location:'இடம்',fact_stack:'தொழில்நுட்ப அடுக்கு',fact_edu:'கல்வி',fact_languages:'மொழிகள்',fact_open:'திறந்திருக்கிறேன்',currently_badge:'தற்போது',cert_heading:'சான்றிதழ்கள் & சாதனைகள்',edu_heading:'கல்வி',skill_lang:'மொழிகள்',skill_fw:'கட்டமைப்புகள்',skill_ai:'AI / ML',skill_cloud:'தரவு & கிளவுட்',writing_intro:'உற்பத்தி ML மற்றும் ஃபின்டெக் அமைப்புகள் பற்றிய நீண்ட கட்டுரைகள்.',post_soon:'விரைவில் வருகிறது',contact_p1:'AI/ML இன்ஜினியரிங்கில் மூத்த பாத்திரங்களுக்கு கிடைக்கிறேன்.',contact_p2:'மின்னஞ்சல் மூலம் தொடர்புகொள்ளுங்கள்.',btn_dl_resume:'ரெஸ்யூம் பதிவிறக்கம் (PDF)',footer_built:'துல்லியத்துடன் உருவாக்கப்பட்டது · GitHub Pages இல் பயன்படுத்தப்பட்டது'},

  te:{nav_about:'నా గురించి',nav_exp:'అనుభవం',nav_projects:'ప్రాజెక్టులు',nav_skills:'నైపుణ్యాలు',nav_writing:'రచన',nav_contact:'సంప్రదించండి',nav_github:'గిట్‌హబ్',nav_resume:'రెజ్యూమే ↓',hero_label:'సీనియర్ IC పాత్రలకు అందుబాటులో · పుణే / నాసిక్ / బెంగళూరు / చెన్నై',hero_subtitle:'సాఫ్ట్‌వేర్ ఇంజనీర్ · అప్లైడ్ AI & ప్రొడక్షన్ ML · రెగ్యులేటెడ్ ఫిన్‌టెక్',hero_sub:'ఫిన్‌టెక్ మరియు క్రెడిట్ మౌలిక సదుపాయాల కోసం తెలివైన వ్యవస్థలు నిర్మించడం.',hero_btn_work:'పని చూడండి',hero_btn_resume:'రెజ్యూమే డౌన్‌లోడ్ చేయండి',hero_btn_contact:'సంప్రదించండి →',metric_auc:'EWS AUC',metric_cost:'LLM ఖర్చు తగ్గింపు',metric_loans:'రుణాలు మదింపు',metric_yoe:'సంవత్సరాల అనుభవం',sec_about:'నా గురించి',sec_exp:'అనుభవం',sec_projects:'ప్రాజెక్టులు',sec_skills:'నైపుణ్యాలు',sec_writing:'రచన',sec_contact:'సంప్రదించండి',about_p1:'నేను నియంత్రిత ఆర్థికంలో ప్రొడక్షన్ AI పై దృష్టి సారించిన సాఫ్ట్‌వేర్ ఇంజనీర్.',about_p2:'నా నేపథ్యం మెకానికల్ ఇంజనీరింగ్, 2022లో కోడింగ్‌కు మారాను.',about_p3:'ఇప్పుడు సిస్టమ్ డిజైన్‌ను మరింత లోతుగా అభ్యసిస్తున్నాను.',fact_currently:'ప్రస్తుతం',fact_location:'స్థానం',fact_stack:'టెక్ స్టాక్',fact_edu:'విద్య',fact_languages:'భాషలు',fact_open:'అందుబాటులో',currently_badge:'ప్రస్తుతం',cert_heading:'సర్టిఫికేట్లు & విజయాలు',edu_heading:'విద్య',skill_lang:'భాషలు',skill_fw:'ఫ్రేమ్‌వర్క్‌లు',skill_ai:'AI / ML',skill_cloud:'డేటా & క్లౌడ్',writing_intro:'ప్రొడక్షన్ ML మరియు ఫిన్‌టెక్ వ్యవస్థలపై సుదీర్ఘ వ్యాసాలు.',post_soon:'త్వరలో వస్తుంది',contact_p1:'AI/ML ఇంజనీరింగ్‌లో సీనియర్ IC పాత్రలకు అందుబాటులో.',contact_p2:'ఇమెయిల్ ద్వారా సంప్రదించండి.',btn_dl_resume:'రెజ్యూమే డౌన్‌లోడ్ చేయండి (PDF)',footer_built:'ఖచ్చితత్వంతో నిర్మించబడింది · GitHub Pages లో అమలు'},

  ml:{nav_about:'എന്നെ കുറിച്ച്',nav_exp:'അനുഭവം',nav_projects:'പ്രൊജക്ടുകൾ',nav_skills:'കഴിവുകൾ',nav_writing:'എഴുത്ത്',nav_contact:'ബന്ധപ്പെടുക',nav_github:'ഗിറ്റ്ഹബ്',nav_resume:'റെസ്യൂമെ ↓',hero_label:'സീനിയർ IC റോളുകൾക്ക് ലഭ്യം · പൂനെ / നാസിക് / ബെംഗളൂരു / ചെന്നൈ',hero_subtitle:'സോഫ്‌റ്റ്‌വെയർ എഞ്ചിനീയർ · അപ്ലൈഡ് AI & പ്രൊഡക്ഷൻ ML · റെഗുലേറ്റഡ് ഫിൻടെക്',hero_sub:'ഫിൻടെക്, ക്രെഡിറ്റ് ഇൻഫ്രാസ്ട്രക്ചർ എന്നിവയ്ക്കായി ബുദ്ധിമാനായ സിസ്റ്റങ്ങൾ നിർമ്മിക്കുന്നു.',hero_btn_work:'ജോലി കാണുക',hero_btn_resume:'റെസ്യൂമെ ഡൗൺലോഡ്',hero_btn_contact:'ബന്ധപ്പെടുക →',metric_auc:'EWS AUC',metric_cost:'LLM ചെലവ് കുറയ്ക്കൽ',metric_loans:'ലോണുകൾ മൂല്യനിർണ്ണയം',metric_yoe:'വർഷം അനുഭവം',sec_about:'എന്നെ കുറിച്ച്',sec_exp:'അനുഭവം',sec_projects:'പ്രൊജക്ടുകൾ',sec_skills:'കഴിവുകൾ',sec_writing:'എഴുത്ത്',sec_contact:'ബന്ധപ്പെടുക',about_p1:'ഞാൻ നിയന്ത്രിത ഫിനാൻസിൽ പ്രൊഡക്ഷൻ AI-ൽ ശ്രദ്ധ കേന്ദ്രീകരിക്കുന്ന ഒരു സോഫ്‌റ്റ്‌വെയർ എഞ്ചിനീയർ ആണ്.',about_p2:'എന്റെ പശ്ചാത്തലം മെക്കാനിക്കൽ എഞ്ചിനീയറിംഗ് ആണ്, 2022-ൽ കോഡിംഗിലേക്ക് മാറി.',about_p3:'ഇപ്പോൾ ഞാൻ സിസ്റ്റം ഡിസൈൻ കൂടുതൽ ആഴത്തിലാക്കുന്നു.',fact_currently:'നിലവിൽ',fact_location:'സ്ഥലം',fact_stack:'ടെക് സ്റ്റാക്ക്',fact_edu:'വിദ്യാഭ്യാസം',fact_languages:'ഭാഷകൾ',fact_open:'തൽപരൻ',currently_badge:'നിലവിൽ',cert_heading:'സർട്ടിഫിക്കറ്റുകൾ & നേട്ടങ്ങൾ',edu_heading:'വിദ്യാഭ്യാസം',skill_lang:'ഭാഷകൾ',skill_fw:'ഫ്രെയിംവർക്കുകൾ',skill_ai:'AI / ML',skill_cloud:'ഡാറ്റ & ക്ലൗഡ്',writing_intro:'പ്രൊഡക്ഷൻ ML, ഫിൻടെക് സിസ്റ്റങ്ങളെ കുറിച്ചുള്ള ദീർഘ ലേഖനങ്ങൾ.',post_soon:'ഉടൻ വരുന്നു',contact_p1:'AI/ML എഞ്ചിനീയറിംഗിൽ സീനിയർ IC റോളുകൾക്ക് ലഭ്യം.',contact_p2:'ഇമെയിൽ വഴി ബന്ധപ്പെടുക.',btn_dl_resume:'റെസ്യൂമെ ഡൗൺലോഡ് ചെയ്യുക (PDF)',footer_built:'കൃത്യതയോടെ നിർമ്മിച്ചത് · GitHub Pages-ൽ ഒരുക്കിയത്'},

  sa:{nav_about:'परिचयः',nav_exp:'अनुभवः',nav_projects:'परियोजनाः',nav_skills:'कौशलानि',nav_writing:'लेखनम्',nav_contact:'सम्पर्कः',nav_github:'गिटहबम्',nav_resume:'पुनर्ग्रहणम् ↓',hero_label:'वरिष्ठ-IC-कार्येषु रुचिः · पुणे / नासिक / बेंगलुरु / चेन्नई',hero_subtitle:'सॉफ्टवेयर-यन्त्रकः · प्रयुक्त-AI & ML · नियमित-वित्तक्षेत्रम्',hero_sub:'वित्त-प्रणालीनां कृते बुद्धिमद्-सॉफ्टवेयर-निर्माणम्।',hero_btn_work:'कार्यं पश्यतु',hero_btn_resume:'पुनर्ग्रहणम् आनयतु',hero_btn_contact:'सम्पर्कं करोतु →',metric_auc:'EWS AUC',metric_cost:'LLM व्ययह्रासः',metric_loans:'ऋणानि मूल्याङ्कितानि',metric_yoe:'वर्षाणि अनुभवः',sec_about:'परिचयः',sec_exp:'अनुभवः',sec_projects:'परियोजनाः',sec_skills:'कौशलानि',sec_writing:'लेखनम्',sec_contact:'सम्पर्कः',about_p1:'अहं नियमित-वित्त-क्षेत्रे उत्पादन-AI-विषये ध्यानं केन्द्रयामि। त्रयः वर्षाः अभवन् यत्र सॉफ्टवेयरेण ऋणस्य निर्णयः क्रियते।',about_p2:'मम पृष्ठभूमिः यान्त्रिक-अभियान्त्रिकी, या अहं 2022 तमे वर्षे सङ्केत-लेखनाय अत्यजम्।',about_p3:'सम्प्रति अहं प्रणाली-अभिकल्पनां गहनीकुर्वन् अस्मि।',fact_currently:'सम्प्रति',fact_location:'स्थानम्',fact_stack:'प्रौद्योगिकी-स्तूपः',fact_edu:'शिक्षणम्',fact_languages:'भाषाः',fact_open:'रुचिः',currently_badge:'वर्तमानम्',cert_heading:'प्रमाणपत्राणि & सिद्धयः',edu_heading:'शिक्षणम्',skill_lang:'भाषाः',skill_fw:'संरचनाः',skill_ai:'AI / ML',skill_cloud:'दत्तांशः & मेघः',writing_intro:'उत्पादन-ML, LLM-अभियान्त्रिकी च विषये दीर्घ-लेखाः।',post_soon:'शीघ्रमागमिष्यति',contact_p1:'AI/ML-अभियान्त्रिक्यां वरिष्ठ-पदेषु रुचिः।',contact_p2:'विद्युत्-पत्रेण सम्पर्कं करोतु।',btn_dl_resume:'पुनर्ग्रहणम् आनयतु (PDF)',footer_built:'परिशुद्धतया निर्मितम् · GitHub Pages इत्यत्र स्थापितम्'},

  ur:{nav_about:'تعارف',nav_exp:'تجربہ',nav_projects:'منصوبے',nav_skills:'مہارتیں',nav_writing:'تحریر',nav_contact:'رابطہ',nav_github:'گٹ ہب',nav_resume:'ریزیومے ↓',hero_label:'سینئر IC کرداروں کے لیے دستیاب · پونے / ناسک / بنگلورو / چنئی',hero_subtitle:'سافٹ ویئر انجینئر · اپلائیڈ AI اور پروڈکشن ML · منظم فن ٹیک',hero_sub:'فن ٹیک اور کریڈٹ بنیادی ڈھانچے کے لیے ذہین نظام تیار کرنا۔',hero_btn_work:'کام دیکھیں',hero_btn_resume:'ریزیومے ڈاؤنلوڈ',hero_btn_contact:'رابطہ کریں →',metric_auc:'EWS AUC',metric_cost:'LLM لاگت میں کمی',metric_loans:'قرضوں کا جائزہ',metric_yoe:'سال تجربہ',sec_about:'تعارف',sec_exp:'تجربہ',sec_projects:'منصوبے',sec_skills:'مہارتیں',sec_writing:'تحریر',sec_contact:'رابطہ',about_p1:'میں منظم مالیات میں پروڈکشن AI پر توجہ مرکوز کرنے والا سافٹ ویئر انجینئر ہوں۔',about_p2:'میرا پس منظر مکینیکل انجینئرنگ ہے، جسے میں نے 2022 میں کوڈنگ کے لیے چھوڑا۔',about_p3:'ابھی میں سسٹم ڈیزائن کو گہرا کر رہا ہوں۔',fact_currently:'فی الحال',fact_location:'مقام',fact_stack:'ٹیک اسٹیک',fact_edu:'تعلیم',fact_languages:'زبانیں',fact_open:'دلچسپی',currently_badge:'موجودہ',cert_heading:'سرٹیفکیٹ اور کامیابیاں',edu_heading:'تعلیم',skill_lang:'زبانیں',skill_fw:'فریم ورکس',skill_ai:'AI / ML',skill_cloud:'ڈیٹا اور کلاؤڈ',writing_intro:'پروڈکشن ML اور فن ٹیک سسٹمز پر طویل مضامین۔',post_soon:'جلد آ رہا ہے',contact_p1:'AI/ML انجینئرنگ میں سینئر IC کرداروں کے لیے دستیاب۔',contact_p2:'ای میل کے ذریعے رابطہ کریں۔',btn_dl_resume:'ریزیومے ڈاؤنلوڈ کریں (PDF)',footer_built:'درستگی کے ساتھ تیار · GitHub Pages پر تعینات'},

  ru:{nav_about:'Обо мне',nav_exp:'Опыт',nav_projects:'Проекты',nav_skills:'Навыки',nav_writing:'Публикации',nav_contact:'Контакты',nav_github:'GitHub',nav_resume:'Резюме ↓',hero_label:'Открыт к старшим IC-позициям · Пуне / Нашик / Бангалор / Ченнаи · Удалённо, Гибрид и Офис',hero_subtitle:'Программный инженер · Прикладной AI & ML в производстве · Регулируемый FinTech',hero_sub:'Разработка интеллектуальных систем для финтеха и кредитной инфраструктуры в производстве и в масштабе.',hero_btn_work:'Смотреть работы',hero_btn_resume:'Скачать резюме',hero_btn_contact:'Связаться →',metric_auc:'AUC модели EWS',metric_cost:'Снижение затрат LLM',metric_loans:'Оценено займов',metric_yoe:'Лет опыта',sec_about:'Обо мне',sec_exp:'Опыт',sec_projects:'Проекты',sec_skills:'Навыки',sec_writing:'Публикации',sec_contact:'Контакты',about_p1:'Я программный инженер, специализирующийся на производственном AI в регулируемых финансах. За три года я строю системы, где ПО напрямую решает, получит ли человек кредит.',about_p2:'Моя основа — машиностроение, которое я сменил на разработку в 2022 году. Пересечение областей оказалось полезным.',about_p3:'Сейчас углубляюсь в системное проектирование и публично пишу о ML в производстве.',fact_currently:'Сейчас',fact_location:'Город',fact_stack:'Стек',fact_edu:'Образование',fact_languages:'Языки',fact_open:'Открыт к',currently_badge:'Текущая',cert_heading:'Сертификаты и достижения',edu_heading:'Образование',skill_lang:'Языки',skill_fw:'Фреймворки',skill_ai:'AI / ML',skill_cloud:'Данные & Облако',writing_intro:'Развёрнутые статьи о ML в производстве, LLM-инжиниринге и финтех-системах.',post_soon:'Скоро',contact_p1:'Открыт к разговорам об AI/ML-инжиниринге и финтех-инфраструктуре.',contact_p2:'Напишите одно предложение о том, что вы строите, и одно — зачем связались.',btn_dl_resume:'Скачать резюме (PDF)',footer_built:'Сделано с точностью · Размещено на GitHub Pages'},

  de:{nav_about:'Über mich',nav_exp:'Erfahrung',nav_projects:'Projekte',nav_skills:'Fähigkeiten',nav_writing:'Blog',nav_contact:'Kontakt',nav_github:'GitHub',nav_resume:'Lebenslauf ↓',hero_label:'Offen für Senior-IC-Stellen · Pune / Nashik / Bangalore / Chennai · Remote, Hybrid & Büro',hero_subtitle:'Software Engineer · Angewandtes AI & ML in Produktion · Reguliertes Fintech',hero_sub:'Entwicklung intelligenter Systeme für Fintech und Kreditinfrastruktur — in Produktion, im großen Maßstab.',hero_btn_work:'Arbeiten ansehen',hero_btn_resume:'Lebenslauf herunterladen',hero_btn_contact:'Kontakt aufnehmen →',metric_auc:'EWS AUC',metric_cost:'LLM-Kostensenkung',metric_loans:'bewertete Kredite',metric_yoe:'Jahre Erfahrung',sec_about:'Über mich',sec_exp:'Erfahrung',sec_projects:'Projekte',sec_skills:'Fähigkeiten',sec_writing:'Blog',sec_contact:'Kontakt',about_p1:'Ich bin Software Engineer mit Fokus auf produktivem KI im regulierten Finanzbereich. In drei Jahren baue ich Systeme, bei denen Software direkt entscheidet, ob jemand einen Kredit bekommt.',about_p2:'Mein Hintergrund ist Maschinenbau, den ich 2022 für Programmierung aufgab. Diese Überschneidung erweist sich als nützlich.',about_p3:'Derzeit vertiefe ich Systemdesign und schreibe öffentlich über produktives ML.',fact_currently:'Aktuell',fact_location:'Standort',fact_stack:'Tech-Stack',fact_edu:'Ausbildung',fact_languages:'Sprachen',fact_open:'Offen für',currently_badge:'Aktuell',cert_heading:'Zertifikate & Erfolge',edu_heading:'Ausbildung',skill_lang:'Sprachen',skill_fw:'Frameworks',skill_ai:'AI / ML',skill_cloud:'Daten & Cloud',writing_intro:'Ausführliche Artikel über ML in Produktion, LLM-Engineering und Fintech-Systeme.',post_soon:'Demnächst',contact_p1:'Offen für Senior-IC-Gespräche im Bereich AI/ML-Engineering und Fintech.',contact_p2:'Der direkteste Weg: Eine E-Mail mit einem Satz über Ihr Projekt.',btn_dl_resume:'Lebenslauf herunterladen (PDF)',footer_built:'Mit Präzision entwickelt · Auf GitHub Pages bereitgestellt'},

  ga:{nav_about:'Fúm',nav_exp:'Taithí',nav_projects:'Tionscadail',nav_skills:'Scileanna',nav_writing:'Scríbhneoireacht',nav_contact:'Teagmháil',nav_github:'GitHub',nav_resume:'CV ↓',hero_label:'Ar fáil do róil IC shinsearacha · Pune / Nashik / Bangalore / Chennai · Cianda, Hibrideach & Oifig',hero_subtitle:'Innealtóir Bogearraí · AI Feidhmíoch & ML Táirgthe · Fiontas Airgeadais Rialaithe',hero_sub:'Ag tógáil córas cliste do bhonneagar fiontas agus creidmheasa — i dtáirgeadh, ar mhórscála.',hero_btn_work:'Féach ar an obair',hero_btn_resume:'Íosluchtaigh CV',hero_btn_contact:'Déan teagmháil →',metric_auc:'EWS AUC',metric_cost:'Laghdú costas LLM',metric_loans:'iasachtaí measúnaithe',metric_yoe:'bliana taithí',sec_about:'Fúm',sec_exp:'Taithí',sec_projects:'Tionscadail',sec_skills:'Scileanna',sec_writing:'Scríbhneoireacht',sec_contact:'Teagmháil',about_p1:'Is innealtóir bogearraí mé a dhíríonn ar AI táirgthe san airgeadas rialaithe. Le trí bliana, táim ag tógáil córas ina gcinneann an bogearraí go díreach an bhfaighidh duine iasacht.',about_p2:'Is innealtóireacht mheicniúil mo chúlra, a d\'fhág mé in 2022 ar son códú.',about_p3:'Faoi láthair táim ag géarú ar dhearadh córais agus ag scríobh go poiblí faoi ML táirgthe.',fact_currently:'Faoi láthair',fact_location:'Suíomh',fact_stack:'Cruach Theicniúil',fact_edu:'Oideachas',fact_languages:'Teangacha',fact_open:'Oscailte do',currently_badge:'Reatha',cert_heading:'Deimhnithe & Éachtaí',edu_heading:'Oideachas',skill_lang:'Teangacha',skill_fw:'Creataí',skill_ai:'AI / ML',skill_cloud:'Sonraí & Scamall',writing_intro:'Ailt fhada ar ML táirgthe agus ar chórais fiontas.',post_soon:'Ag teacht go luath',contact_p1:'Oscailte do chomhráití faoi innealtóireacht AI/ML agus bonneagar fiontas.',contact_p2:'An bealach is tapúla: ríomhphost le habairt amháin faoi do thionscadal.',btn_dl_resume:'Íosluchtaigh CV (PDF)',footer_built:'Déanta le cruinneas · Ar GitHub Pages'},

  ar:{nav_about:'عني',nav_exp:'الخبرة',nav_projects:'المشاريع',nav_skills:'المهارات',nav_writing:'المقالات',nav_contact:'التواصل',nav_github:'GitHub',nav_resume:'السيرة ↓',hero_label:'متاح لأدوار IC الكبيرة · بيون / ناسيك / بنغالور / تشيناي · عن بُعد وهجين ومكتب',hero_subtitle:'مهندس برمجيات · ذكاء اصطناعي تطبيقي وتعلم آلي في الإنتاج · فنتك منظَّم',hero_sub:'بناء أنظمة ذكية لبنية تحتية مالية وائتمانية — في بيئة الإنتاج، على نطاق واسع.',hero_btn_work:'استعرض الأعمال',hero_btn_resume:'تحميل السيرة الذاتية',hero_btn_contact:'تواصل معي →',metric_auc:'دقة نموذج EWS',metric_cost:'تخفيض تكلفة LLM',metric_loans:'قروض تم تقييمها',metric_yoe:'سنوات خبرة',sec_about:'عني',sec_exp:'الخبرة',sec_projects:'المشاريع',sec_skills:'المهارات',sec_writing:'المقالات',sec_contact:'التواصل',about_p1:'أنا مهندس برمجيات متخصص في الذكاء الاصطناعي الإنتاجي في القطاع المالي المنظَّم. على مدار ثلاث سنوات، أبني أنظمة يقرر فيها البرنامج مباشرةً منح القروض.',about_p2:'خلفيتي في الهندسة الميكانيكية، انتقلت منها إلى البرمجة عام 2022.',about_p3:'أعمق حالياً في تصميم الأنظمة وأكتب علناً عن التعلم الآلي الإنتاجي.',fact_currently:'حالياً',fact_location:'الموقع',fact_stack:'التقنيات',fact_edu:'التعليم',fact_languages:'اللغات',fact_open:'منفتح على',currently_badge:'الحالي',cert_heading:'الشهادات والإنجازات',edu_heading:'التعليم',skill_lang:'لغات البرمجة',skill_fw:'الأطر',skill_ai:'AI / ML',skill_cloud:'البيانات والسحابة',writing_intro:'مقالات معمّقة عن التعلم الآلي الإنتاجي وهندسة LLM وأنظمة الفنتك.',post_soon:'قريباً',contact_p1:'منفتح على فرص هندسة AI/ML والبنية التحتية للفنتك.',contact_p2:'أسرع طريقة: أرسل بريداً إلكترونياً بجملة عما تبني.',btn_dl_resume:'تحميل السيرة الذاتية (PDF)',footer_built:'مُصنوع بدقة · مُستضاف على GitHub Pages'},

  it:{nav_about:'Chi sono',nav_exp:'Esperienza',nav_projects:'Progetti',nav_skills:'Competenze',nav_writing:'Articoli',nav_contact:'Contatti',nav_github:'GitHub',nav_resume:'CV ↓',hero_label:'Disponibile per ruoli senior IC · Pune / Nashik / Bangalore / Chennai · Remoto, Ibrido e In sede',hero_subtitle:'Ingegnere del Software · AI Applicata & ML in Produzione · Fintech Regolamentato',hero_sub:'Costruisco sistemi intelligenti per fintech e infrastrutture creditizie — in produzione, su larga scala.',hero_btn_work:'Guarda i lavori',hero_btn_resume:'Scarica il CV',hero_btn_contact:'Contattami →',metric_auc:'EWS AUC',metric_cost:'Riduzione costi LLM',metric_loans:'prestiti valutati',metric_yoe:'anni di esperienza',sec_about:'Chi sono',sec_exp:'Esperienza',sec_projects:'Progetti',sec_skills:'Competenze',sec_writing:'Articoli',sec_contact:'Contatti',about_p1:'Sono un ingegnere del software focalizzato sulla AI in produzione nella finanza regolamentata. In tre anni ho costruito sistemi dove il software decide direttamente se qualcuno ottiene un prestito.',about_p2:'Il mio background è l\'ingegneria meccanica, che ho lasciato per il codice nel 2022.',about_p3:'Attualmente sto approfondendo il system design e scrivo pubblicamente di ML in produzione.',fact_currently:'Attualmente',fact_location:'Sede',fact_stack:'Stack Tecnologico',fact_edu:'Istruzione',fact_languages:'Lingue',fact_open:'Aperto a',currently_badge:'Attuale',cert_heading:'Certificazioni & Risultati',edu_heading:'Istruzione',skill_lang:'Linguaggi',skill_fw:'Framework',skill_ai:'AI / ML',skill_cloud:'Dati & Cloud',writing_intro:'Articoli approfonditi su ML in produzione, LLM engineering e sistemi fintech.',post_soon:'In arrivo',contact_p1:'Aperto a conversazioni per ruoli senior IC in AI/ML engineering e fintech.',contact_p2:'Il modo più rapido: un\'email con una frase su cosa stai costruendo.',btn_dl_resume:'Scarica il CV (PDF)',footer_built:'Creato con precisione · Distribuito su GitHub Pages'},

  es:{nav_about:'Sobre mí',nav_exp:'Experiencia',nav_projects:'Proyectos',nav_skills:'Habilidades',nav_writing:'Escritura',nav_contact:'Contacto',nav_github:'GitHub',nav_resume:'CV ↓',hero_label:'Disponible para roles IC senior · Pune / Nashik / Bangalore / Chennai · Remoto, Híbrido y Presencial',hero_subtitle:'Ingeniero de Software · IA Aplicada & ML en Producción · Fintech Regulado',hero_sub:'Construyendo sistemas inteligentes para fintech e infraestructura crediticia — en producción, a escala.',hero_btn_work:'Ver trabajos',hero_btn_resume:'Descargar CV',hero_btn_contact:'Contactar →',metric_auc:'EWS AUC',metric_cost:'Reducción costos LLM',metric_loans:'préstamos valorados',metric_yoe:'años de experiencia',sec_about:'Sobre mí',sec_exp:'Experiencia',sec_projects:'Proyectos',sec_skills:'Habilidades',sec_writing:'Escritura',sec_contact:'Contacto',about_p1:'Soy un ingeniero de software enfocado en IA de producción en finanzas reguladas. En tres años he construido sistemas donde el software decide directamente si alguien obtiene un préstamo.',about_p2:'Mi formación es ingeniería mecánica, que dejé por el código en 2022.',about_p3:'Actualmente estoy profundizando en diseño de sistemas y escribiendo públicamente sobre ML en producción.',fact_currently:'Actualmente',fact_location:'Ubicación',fact_stack:'Stack Tecnológico',fact_edu:'Educación',fact_languages:'Idiomas',fact_open:'Abierto a',currently_badge:'Actual',cert_heading:'Certificaciones y Logros',edu_heading:'Educación',skill_lang:'Lenguajes',skill_fw:'Frameworks',skill_ai:'AI / ML',skill_cloud:'Datos & Nube',writing_intro:'Artículos en profundidad sobre ML en producción, ingeniería LLM y sistemas fintech.',post_soon:'Próximamente',contact_p1:'Abierto a conversaciones sobre roles IC senior en ingeniería AI/ML y fintech.',contact_p2:'El camino más rápido: un email con una frase sobre lo que estás construyendo.',btn_dl_resume:'Descargar CV (PDF)',footer_built:'Creado con precisión · Desplegado en GitHub Pages'},
};

/* Language → region (for theme + font) */
const LANG_REGION = {
  en:'default', hi:'in-north', mr:'in-north', sa:'in-north',
  pa:'in-punjab', kn:'in-south', ta:'in-south', te:'in-south', ml:'in-south',
  ur:'ur', ru:'ru', de:'de', ga:'ga', ar:'ar', it:'it', es:'es'
};
const RTL_LANGS = new Set(['ur','ar']);
const LANG_DISPLAY_NAMES = {
  en:'EN',hi:'हिंदी',mr:'मराठी',pa:'ਪੰਜਾਬੀ',kn:'ಕನ್ನಡ',ta:'தமிழ்',te:'తెలుగు',
  ml:'മലയ്',sa:'संस्कृत',ur:'اردو',ru:'RU',de:'DE',ga:'GA',ar:'عربي',it:'IT',es:'ES'
};
const FONT_MAP = {
  hi:'Noto+Sans+Devanagari:wght@400;600',
  mr:'Noto+Sans+Devanagari:wght@400;600',
  sa:'Noto+Sans+Devanagari:wght@400;600',
  pa:'Noto+Sans+Gurmukhi:wght@400;600',
  kn:'Noto+Sans+Kannada:wght@400;600',
  ta:'Noto+Sans+Tamil:wght@400;600',
  te:'Noto+Sans+Telugu:wght@400;600',
  ml:'Noto+Sans+Malayalam:wght@400;600',
  ur:'Noto+Nastaliq+Urdu:wght@400;700',
  ar:'Noto+Naskh+Arabic:wght@400;600',
};

/* ── 2. STATE ─────────────────────────────────────────────── */
let currentLang = 'en';
let geoData = null;
let weatherCode = 0;
let weatherTimer = null;


const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE_POINTER = window.matchMedia('(pointer:fine)').matches;
let accentRGB = '200,151,42';
function refreshAccent() {
  const v = getComputedStyle(document.body).getPropertyValue('--accent-rgb').trim();
  if (v) accentRGB = v.replace(/\s+/g,'');
}

/* ── 3. LOADER ────────────────────────────────────────────── */
/* Non-blocking: the page is usable immediately; the splash only covers
   the first paint + font swap and never waits on the network. */
const loader = document.getElementById('loader');
const loaderFill = document.getElementById('loader-fill');
const loaderText = document.getElementById('loader-text');
function advanceLoader(pct, msg) {
  if (loaderFill) loaderFill.style.transform = 'scaleX(' + pct / 100 + ')';
  if (msg && loaderText) loaderText.textContent = msg;
}
function hideLoader() {
  if (!loader) return;
  loader.classList.add('hidden');
  setTimeout(() => loader.remove(), 500);
}

/* ── 4. i18n ──────────────────────────────────────────────── */
function applyLang(lang) {
  const dict = T[lang] || T['en'];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] != null) el.textContent = dict[key];
  });
  // RTL
  const isRTL = RTL_LANGS.has(lang);
  document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
  document.documentElement.setAttribute('lang', lang);
  // Region theme
  const region = LANG_REGION[lang] || 'default';
  document.body.removeAttribute('data-region');
  if (region !== 'default') document.body.setAttribute('data-region', region);
  // Update lang name display
  document.getElementById('lang-name').textContent = LANG_DISPLAY_NAMES[lang] || lang.toUpperCase();
  // Lazy-load script font
  loadLangFont(lang);
  // Mark active button
  document.querySelectorAll('.lang-opt').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });
  currentLang = lang;
  try { localStorage.setItem('pm_lang', lang); } catch {}
  refreshAccent();
  initStatement();
}

function loadLangFont(lang) {
  if (!FONT_MAP[lang]) return;
  const id = 'font-' + lang;
  if (document.getElementById(id)) return;
  const link = document.createElement('link');
  link.id = id; link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${FONT_MAP[lang]}&display=swap`;
  document.head.appendChild(link);
}

/* ── 5. LANGUAGE SELECTOR ─────────────────────────────────── */
const langTrigger  = document.getElementById('lang-trigger');
const langDropdown = document.getElementById('lang-dropdown');
langTrigger.addEventListener('click', (e) => {
  e.stopPropagation();
  const open = langDropdown.classList.toggle('open');
  langTrigger.setAttribute('aria-expanded', open);
});
document.addEventListener('click', () => {
  langDropdown.classList.remove('open');
  langTrigger.setAttribute('aria-expanded', 'false');
});
langDropdown.addEventListener('click', e => e.stopPropagation());
document.querySelectorAll('.lang-opt').forEach(btn => {
  btn.addEventListener('click', () => {
    applyLang(btn.dataset.lang);
    langDropdown.classList.remove('open');
    langTrigger.setAttribute('aria-expanded', 'false');
  });
});

/* ── 6. WEATHER & GEOLOCATION ─────────────────────────────── */
const WMO_ICONS = {
  0:'☀️',1:'🌤',2:'⛅',3:'☁️',
  45:'🌫',48:'🌫',
  51:'🌦',53:'🌦',55:'🌧',
  61:'🌧',63:'🌧',65:'🌧',
  71:'❄️',73:'❄️',75:'❄️',
  80:'🌦',81:'🌦',82:'⛈',
  95:'⛈',96:'⛈',99:'⛈'
};
function getWmoIcon(code) {
  return WMO_ICONS[code] || WMO_ICONS[Math.floor(code/10)*10] || '🌡';
}
function getWeatherClass(code) {
  if (code >= 95) return 'weather-storm';
  if (code >= 71 && code <= 77) return 'weather-snow';
  if (code >= 51 && code <= 82) return 'weather-rain';
  if (code === 45 || code === 48) return 'weather-fog';
  if (code <= 1) return 'weather-sunny';
  return 'weather-cloudy';
}

/* fetch with a hard timeout so a slow API can never stall anything */
async function fetchJSON(url, ms = 3500) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(url, { signal: ctl.signal });
    return r.ok ? await r.json() : null;
  } catch { return null; }
  finally { clearTimeout(t); }
}

function paintWeather(c) {
  document.getElementById('w-icon').textContent = getWmoIcon(c.code);
  document.getElementById('w-temp').textContent = c.temp + '°C';
  document.getElementById('w-city').textContent = c.city;
  const cls = getWeatherClass(c.code);
  document.body.classList.remove('weather-sunny','weather-rain','weather-snow','weather-fog','weather-cloudy','weather-storm');
  document.body.classList.add(cls);
  weatherCode = c.code;
  startWeatherParticles(cls);
  refreshAccent();
}

/* Runs in the background after first paint. Result is cached for 20 min
   so repeat visits show weather instantly with zero network. */
async function initWeather() {
  const KEY = 'pm_weather_v1', TTL = 20 * 60 * 1000;
  let cached = null;
  try { cached = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch {}
  if (cached && Date.now() - cached.at < TTL) {
    paintWeather(cached); startClock(cached.tz); return;
  }
  let lat = 12.9716, lon = 77.5946, city = 'Bangalore', tz = 'Asia/Kolkata';
  const d = await fetchJSON('https://get.geojs.io/v1/ip/geo.json');
  if (d) {
    lat = parseFloat(d.latitude) || lat; lon = parseFloat(d.longitude) || lon;
    city = d.city || city; tz = d.timezone || tz; geoData = d;
  }
  startClock(tz);
  const w = await fetchJSON(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&timezone=auto`);
  if (w && w.current) {
    const c = { temp: Math.round(w.current.temperature_2m), code: w.current.weather_code, city, tz, at: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {}
    paintWeather(c);
  } else {
    document.getElementById('w-city').textContent = city;
  }
}

/* ── 7. CLOCK ─────────────────────────────────────────────── */
function startClock(tz) {
  function tick() {
    const now = new Date();
    const opts = { hour:'2-digit', minute:'2-digit', second:'2-digit', hour12: false };
    const timeStr = tz
      ? now.toLocaleTimeString('en-GB', { ...opts, timeZone: tz })
      : now.toLocaleTimeString('en-GB', opts);
    document.getElementById('w-time').textContent = timeStr;
    const h = parseInt(timeStr.split(':')[0]);
    document.body.classList.remove('time-day','time-night');
    document.body.classList.add((h >= 6 && h < 19) ? 'time-day' : 'time-night');
  }
  tick();
  weatherTimer = setInterval(tick, 1000);
}

/* ── 8. WEATHER PARTICLE SYSTEMS ─────────────────────────── */
const wCanvas = document.getElementById('weather-canvas');
const wCtx = wCanvas.getContext('2d');
let wParticles = [], wAnimId = null, wActive = false;

function resizeWeatherCanvas() {
  wCanvas.width  = window.innerWidth;
  wCanvas.height = window.innerHeight;
}
resizeWeatherCanvas();
let _wr; window.addEventListener('resize', () => { clearTimeout(_wr); _wr = setTimeout(resizeWeatherCanvas, 150); });

function startWeatherParticles(cls) {
  if (REDUCED) return;
  if (wAnimId) { cancelAnimationFrame(wAnimId); wAnimId = null; }
  wParticles = [];
  wCanvas.classList.remove('active');
  if (cls === 'weather-rain' || cls === 'weather-storm') {
    initRain(cls === 'weather-storm' ? 280 : 180);
    wCanvas.classList.add('active');
    animateRain();
  } else if (cls === 'weather-snow') {
    initSnow(120);
    wCanvas.classList.add('active');
    animateSnow();
  } else if (cls === 'weather-sunny') {
    initSparkles(60);
    wCanvas.classList.add('active');
    animateSparkles();
  }
}

function initRain(count) {
  for (let i = 0; i < count; i++) wParticles.push({
    x: Math.random() * wCanvas.width,
    y: Math.random() * wCanvas.height,
    speed: 8 + Math.random() * 10,
    len: 18 + Math.random() * 25,
    op: 0.08 + Math.random() * 0.18
  });
}
function animateRain() {
  wCtx.clearRect(0, 0, wCanvas.width, wCanvas.height);
  wParticles.forEach(p => {
    wCtx.beginPath();
    wCtx.moveTo(p.x, p.y);
    wCtx.lineTo(p.x + 1.5, p.y + p.len);
    wCtx.strokeStyle = `rgba(${accentRGB},${p.op})`;
    wCtx.lineWidth = 1;
    wCtx.stroke();
    p.y += p.speed;
    if (p.y > wCanvas.height + p.len) { p.y = -p.len; p.x = Math.random() * wCanvas.width; }
  });
  wAnimId = requestAnimationFrame(animateRain);
}
function initSnow(count) {
  for (let i = 0; i < count; i++) wParticles.push({
    x: Math.random() * wCanvas.width, y: Math.random() * wCanvas.height,
    r: 1.5 + Math.random() * 3.5, speed: 0.8 + Math.random() * 1.5,
    drift: (Math.random() - 0.5) * 0.6, op: 0.3 + Math.random() * 0.5
  });
}
function animateSnow() {
  wCtx.clearRect(0, 0, wCanvas.width, wCanvas.height);
  wParticles.forEach(p => {
    wCtx.beginPath();
    wCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    wCtx.fillStyle = `rgba(${accentRGB},${p.op})`;
    wCtx.fill();
    p.y += p.speed; p.x += p.drift;
    if (p.y > wCanvas.height) { p.y = -p.r; p.x = Math.random() * wCanvas.width; }
  });
  wAnimId = requestAnimationFrame(animateSnow);
}
function initSparkles(count) {
  for (let i = 0; i < count; i++) wParticles.push({
    x: Math.random() * wCanvas.width, y: Math.random() * wCanvas.height,
    r: 1 + Math.random() * 2, life: Math.random() * Math.PI * 2,
    speed: 0.02 + Math.random() * 0.03
  });
}
function animateSparkles() {
  wCtx.clearRect(0, 0, wCanvas.width, wCanvas.height);
  wParticles.forEach(p => {
    p.life += p.speed;
    const op = (Math.sin(p.life) + 1) / 2 * 0.25;
    wCtx.beginPath();
    wCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    wCtx.fillStyle = `rgba(${accentRGB},${op})`;
    wCtx.fill();
  });
  wAnimId = requestAnimationFrame(animateSparkles);
}

/* ── 9. HERO RISK GRAPH (lightweight 2D canvas) ───────────── */
/* A drifting node graph that reaches toward the pointer. Pauses when
   off-screen or when the tab is hidden; static under reduced motion. */
function initHeroCanvas() {
  const cv = document.getElementById('hero-canvas');
  if (!cv) return;
  const panel = cv.parentElement;
  const ctx = cv.getContext('2d');
  const isMobile = window.innerWidth < 768;
  const N = isMobile ? 30 : 58;
  const LINK = isMobile ? 110 : 150, REACH = isMobile ? 130 : 190;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let W = 0, H = 0, running = false, visible = true, hasPtr = false, ptrX = 0, ptrY = 0;
  const nodes = [];

  function resize() {
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  for (let i = 0; i < N; i++) {
    nodes.push({ x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3, r: 1.2 + Math.random() * 1.8 });
  }

  function frame() {
    if (!running) return;
    ctx.clearRect(0, 0, W, H);
    for (const n of nodes) {
      if (hasPtr) {
        const dx = ptrX - n.x, dy = ptrY - n.y, d2 = dx * dx + dy * dy;
        if (d2 < REACH * REACH && d2 > 1) { const f = 0.012; n.x += dx * f; n.y += dy * f; }
      }
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
    }
    ctx.lineWidth = 1;
    for (let i = 0; i < N; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < N; j++) {
        const b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, dd = dx * dx + dy * dy;
        if (dd < LINK * LINK) {
          ctx.strokeStyle = `rgba(${accentRGB},${(1 - Math.sqrt(dd) / LINK) * 0.3})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      if (hasPtr) {
        const dx = a.x - ptrX, dy = a.y - ptrY, dd = dx * dx + dy * dy;
        if (dd < REACH * REACH) {
          ctx.strokeStyle = `rgba(${accentRGB},${(1 - Math.sqrt(dd) / REACH) * 0.65})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(ptrX, ptrY); ctx.stroke();
        }
      }
      ctx.fillStyle = `rgba(${accentRGB},0.75)`;
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.2832); ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  const start = () => { if (!running && visible && !document.hidden && !REDUCED) { running = true; requestAnimationFrame(frame); } };
  const stop  = () => { running = false; };

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }).observe(cv);
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  if (FINE_POINTER) {
    panel.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); ptrX = e.clientX - r.left; ptrY = e.clientY - r.top; hasPtr = true; }, { passive: true });
    panel.addEventListener('pointerleave', () => { hasPtr = false; });
  }
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resize, 150); });
  if (REDUCED) { running = true; frame(); running = false; } else start();
}

/* ── 10. CUSTOM CURSOR ────────────────────────────────────── */
/* GPU-composited (transform only) with a rAF-driven lerp for the ring. */
function initCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring || !FINE_POINTER) return;
  document.documentElement.classList.add('has-cursor');
  let tx = -100, ty = -100, rx = -100, ry = -100, raf = 0;
  const loop = () => {
    rx += (tx - rx) * 0.18; ry += (ty - ry) * 0.18;
    dot.style.transform = `translate3d(${tx}px,${ty}px,0) translate(-50%,-50%)`;
    ring.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%)`;
    raf = (Math.abs(tx - rx) + Math.abs(ty - ry) > 0.1) ? requestAnimationFrame(loop) : 0;
  };
  window.addEventListener('mousemove', e => {
    tx = e.clientX; ty = e.clientY;
    if (!raf) raf = requestAnimationFrame(loop);
  }, { passive: true });
  document.addEventListener('mousedown', () => ring.classList.add('clicking'));
  document.addEventListener('mouseup',   () => ring.classList.remove('clicking'));
  /* delegated so dynamically filtered / added elements work too */
  const HOVER = 'a,button,.lang-opt';
  document.addEventListener('mouseover', e => { if (e.target.closest(HOVER)) ring.classList.add('hovering'); });
  document.addEventListener('mouseout',  e => { if (e.target.closest(HOVER)) ring.classList.remove('hovering'); });
}

/* ── 12. HERO NAME: split, fit, parallax ──────────────────── */
function initHeroName() {
  const name = document.getElementById('hero-name');
  if (!name) return { fit() {} };
  let i = 0;
  name.querySelectorAll('.hn-line').forEach(line => {
    const t = line.textContent;
    line.textContent = '';
    for (const c of t) {
      const sp = document.createElement('span');
      sp.className = 'ch'; sp.style.setProperty('--i', i++); sp.textContent = c;
      line.appendChild(sp);
    }
  });
  const panel = name.closest('.hero-panel');
  const slide = FINE_POINTER && !REDUCED ? 14 : 0;   // px the name may travel each way
  name.style.paddingInlineStart = slide + 'px';
  const fit = () => {
    const mobile = window.innerWidth <= 560;
    name.style.fontSize = '100px';
    const avail = panel.clientWidth - parseFloat(getComputedStyle(panel).paddingLeft) * 2 - slide * 2;
    const lines = [...name.querySelectorAll('.hn-line')];
    const extent = ls => ls[ls.length - 1].lastElementChild.getBoundingClientRect().right - ls[0].firstElementChild.getBoundingClientRect().left;
    const widest = mobile ? Math.max(...lines.map(l => extent([l]))) : extent(lines);
    name.style.fontSize = Math.min(100 * avail / widest, 400) + 'px';
  };
  fit();
  if (slide) {
    let tx = 0, cx = 0, raf = 0;
    const tick = () => { cx += (tx - cx) * 0.08; name.style.transform = `translate3d(${cx}px,0,0)`; raf = Math.abs(tx - cx) > 0.05 ? requestAnimationFrame(tick) : 0; };
    panel.addEventListener('pointermove', e => { const r = panel.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - 0.5) * -2 * (slide - 1); if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
  }
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(fit, 120); });
  return { fit };
}

/* ── 12b. STATEMENT: words light up as you read ───────────── */
var _stmtBound = false;
function initStatement() {
  const el = document.getElementById('statement');
  if (!el) return;
  const text = el.textContent.trim();
  el.textContent = '';
  const words = text.split(/\s+/).map(w => {
    const sp = document.createElement('span');
    sp.className = 'w'; sp.textContent = w;
    el.appendChild(sp); el.appendChild(document.createTextNode(' '));
    return sp;
  });
  const update = () => {
    const r = el.getBoundingClientRect(), vh = window.innerHeight;
    // 0 when the block enters the lower third, 1 when its end passes the middle
    const p = Math.min(Math.max((vh * 0.85 - r.top) / (r.height + vh * 0.3), 0), 1);
    const lit = Math.round(p * words.length * 1.15);
    words.forEach((w, i) => w.classList.toggle('on', REDUCED || i < lit));
  };
  el._update = update;
  update();
  if (!_stmtBound) {
    _stmtBound = true;
    let t = false;
    window.addEventListener('scroll', () => { if (!t) { t = true; requestAnimationFrame(() => { t = false; const e = document.getElementById('statement'); e && e._update && e._update(); }); } }, { passive: true });
  }
}

/* ── 12c. STACKED PROJECT CARDS ───────────────────────────── */
function initStack() {
  const cards = [...document.querySelectorAll('.stack-card')];
  if (!cards.length || REDUCED) return;
  const mq = window.matchMedia('(max-width: 900px)');
  let ticking = false;
  const update = () => {
    ticking = false;
    cards.forEach((c, i) => {
      if (mq.matches) { c.style.transform = ''; c.style.removeProperty('--dim'); return; }
      const next = cards[i + 1];
      if (!next) return;
      const top = parseFloat(getComputedStyle(c).top) || 0;
      const h = c.offsetHeight;
      const t = Math.min(Math.max(1 - (next.getBoundingClientRect().top - top) / h, 0), 1);
      c.style.transform = `scale(${1 - t * 0.05})`;
      c.style.setProperty('--dim', (t * 0.55).toFixed(3));
    });
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', update);
  update();
}

/* ── 12d. THEME TOGGLE (circular reveal) ──────────────────── */
function initTheme() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const root = document.documentElement;
  const sync = () => {
    const dark = root.getAttribute('data-theme') === 'dark';
    btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', dark ? '#080c18' : '#edf0f5');
    refreshAccent();
  };
  sync();
  btn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    const apply = () => { root.setAttribute('data-theme', next); try { localStorage.setItem('pm_theme', next); } catch {} sync(); };
    if (!document.startViewTransition || REDUCED) { apply(); return; }
    const r = btn.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(0.65,0,0.35,1)', pseudoElement: '::view-transition-new(root)' }
      );
    });
  });
}

/* ── 13. COUNTER ANIMATION ────────────────────────────────── */
function animateCounters() {
  document.querySelectorAll('.metric-val[data-target]').forEach(el => {
    const target  = parseFloat(el.dataset.target);
    const decimal = parseInt(el.dataset.decimal || '0');
    const suffix  = el.dataset.suffix || '';
    const dur = 1600;
    const start = performance.now();
    function step(now) {
      const p = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      const val = target * ease;
      el.textContent = val.toFixed(decimal) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

/* ── 14. SCROLL ANIMATIONS ────────────────────────────────── */
function initReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => {
    if (!el.closest('.hero')) obs.observe(el);
    else el.classList.add('visible');
  });
}

function initSkillBars() {
  const bars = document.querySelectorAll('.skill-level[data-level]');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.setProperty('--l', e.target.dataset.level);
        e.target.classList.add('animated');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  bars.forEach(b => obs.observe(b));
}


/* ── 15. ACTIVE NAV ───────────────────────────────────────── */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#'+e.target.id));
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => obs.observe(s));
}

/* ── 16. SCROLL PROGRESS + HEADER (one rAF-throttled handler) ─ */
function initScroll() {
  const bar = document.getElementById('progress-bar');
  const header = document.getElementById('site-header');
  let ticking = false;
  const update = () => {
    ticking = false;
    const y = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = `scaleX(${total > 0 ? Math.min(y / total, 1) : 0})`;
    if (header) header.classList.toggle('scrolled', y > 10);
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

/* ── 18. HAMBURGER MOBILE NAV ─────────────────────────────── */
function initMobileNav() {
  const ham = document.getElementById('hamburger');
  const nav = document.getElementById('nav-links');
  if (!ham || !nav) return;
  ham.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    ham.classList.toggle('open', open);
    ham.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      ham.classList.remove('open');
      ham.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ── 19. MAGNETIC BUTTONS ─────────────────────────────────── */
function initMagnetic() {
  if (!FINE_POINTER || REDUCED) return;
  document.querySelectorAll('.magnetic').forEach(el => {
    let raf = 0, ex = 0, ey = 0;
    el.addEventListener('mousemove', e => {
      ex = e.clientX; ey = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = el.getBoundingClientRect();
        el.style.transform = `translate3d(${(ex - r.left - r.width/2)*0.18}px, ${(ey - r.top - r.height/2)*0.18}px, 0)`;
      });
    }, { passive: true });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}

/* ── 20. YEAR ─────────────────────────────────────────────── */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ── 21. RESTORE SAVED LANGUAGE ───────────────────────────── */
let savedLang = null;
try { savedLang = localStorage.getItem('pm_lang'); } catch {}
if (savedLang && T[savedLang]) applyLang(savedLang); else refreshAccent();

/* ── 22. BOOT SEQUENCE ────────────────────────────────────── */
/* Critical path = HTML + CSS + this file. Everything else is deferred
   to idle time so first paint and interaction are never blocked. */
const idle = window.requestIdleCallback ? (fn) => requestIdleCallback(fn, { timeout: 1200 }) : (fn) => setTimeout(fn, 200);

function boot() {
  advanceLoader(100);
  const nameApi = initHeroName();
  initStatement();
  initTheme();

  const hero = document.getElementById('hero');
  const fontsReady = (document.fonts && document.fonts.ready) ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 600))]) : Promise.resolve();
  fontsReady.then(() => {
    nameApi.fit();                       // re-measure once real fonts are in
    requestAnimationFrame(() => {
      hideLoader();
      requestAnimationFrame(() => { hero && hero.classList.add('is-in'); setTimeout(animateCounters, 500); });
    });
  });

  initSkillBars();
  initActiveNav();
  initScroll();
  initMobileNav();
  initCursor();
  initMagnetic();
  initStack();
  initSmoothAnchors();

  // Non-critical, off the main path
  idle(() => { initHeroCanvas(); });
  idle(() => { initWeather(); });
}

/* Smooth in-page navigation with a header offset + focus management */
function initSmoothAnchors() {
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute('href') === '#') return;
    const t = document.querySelector(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
    history.pushState(null, '', a.getAttribute('href'));
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
