import type { Language } from '../types';

export interface Translations {
  // Navigation & General
  brandName: string;
  tagline: string;
  navLanding: string;
  navDashboard: string;
  navPatientMode: string;
  navMedicines: string;
  navMemories: string;
  navAlerts: string;
  signIn: string;
  signOut: string;
  simulateDose: string;
  switchLanguage: string;

  // Patient Mode UI (Large Type)
  patientGreeting: string;
  patientDoseReady: string;
  patientTakeInstruction: string;
  listenToVoice: string;
  playingVoice: string;
  btnTaken: string;
  btnTakenSub: string;
  btnMissed: string;
  btnMissedSub: string;
  doseTakenSuccess: string;
  doseTakenSubtitle: string;
  videoRewardHeading: string;
  skipVideo: string;
  doseMissedNotice: string;
  doseMissedSubtitle: string;
  callGuardian: string;
  noActiveDose: string;
  nextScheduledDose: string;
  testDoseBtn: string;

  // Guardian App
  todayDoses: string;
  adherenceRate: string;
  activeAlerts: string;
  patientList: string;
  addPatient: string;
  addMedicine: string;
  recordVoice: string;
  generateVideo: string;
  alertSettings: string;
  doseHistory: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    brandName: "Smaran",
    tagline: "The voice they love. The care they need.",
    navLanding: "Overview",
    navDashboard: "Guardian Dashboard",
    navPatientMode: "Patient Mode",
    navMedicines: "Medicines",
    navMemories: "Family Memories & AI Video",
    navAlerts: "Alerts Log",
    signIn: "Guardian Sign In",
    signOut: "Sign Out",
    simulateDose: "Simulate Dose Time",
    switchLanguage: "Language",

    patientGreeting: "Namaste! Time for your dose",
    patientDoseReady: "Your family prepared this reminder with love",
    patientTakeInstruction: "Please drink warm water with your tablet.",
    listenToVoice: "🔊 Listen to Voice Reminder",
    playingVoice: "Playing your family's voice...",
    btnTaken: "TAKEN",
    btnTakenSub: "I took my medicine",
    btnMissed: "MISSED",
    btnMissedSub: "Cannot take / need help",
    doseTakenSuccess: "Wonderful! You took your medicine.",
    doseTakenSubtitle: "Here is a memory your family wanted you to see today...",
    videoRewardHeading: "A Special Message from Kabir & Priya",
    skipVideo: "Close & Return",
    doseMissedNotice: "It is okay. We have informed your family.",
    doseMissedSubtitle: "Your daughter Priya will call you shortly to assist.",
    callGuardian: "Call Priya Directly",
    noActiveDose: "All doses for right now are complete!",
    nextScheduledDose: "Next dose scheduled at",
    testDoseBtn: "Simulate Upcoming Dose Now",

    todayDoses: "Today's Schedule",
    adherenceRate: "Adherence Rate",
    activeAlerts: "Caregiver Alerts",
    patientList: "Patients",
    addPatient: "Add Elderly Patient",
    addMedicine: "Add Medicine",
    recordVoice: "Record Voice Reminder",
    generateVideo: "Create Emotional Video",
    alertSettings: "Escalation & Alert Settings",
    doseHistory: "Adherence History",
  },

  hi: {
    brandName: "स्मरण",
    tagline: "अपनों की आवाज़, संपूर्ण देखभाल।",
    navLanding: "अवलोकन",
    navDashboard: "अभिभावक डैशबोर्ड",
    navPatientMode: "मरीज़ मोड",
    navMedicines: "दवाइयाँ",
    navMemories: "पारिवारिक यादें और AI वीडियो",
    navAlerts: "अलर्ट लॉग",
    signIn: "लॉगिन करें",
    signOut: "लॉग आउट",
    simulateDose: "दवाई का समय सिमुलेट करें",
    switchLanguage: "भाषा बदलें",

    patientGreeting: "नमस्ते! दवाई का समय हो गया है",
    patientDoseReady: "आपके परिवार ने प्यार से यह संदेश भेजा है",
    patientTakeInstruction: "कृपया हल्के गुनगुने पानी के साथ गोली लें।",
    listenToVoice: "🔊 अपनों की आवाज़ में सुनें",
    playingVoice: "पारिवारिक आवाज़ चल रही है...",
    btnTaken: "दवाई ले ली",
    btnTakenSub: "मैंने अपनी दवाई खा ली है",
    btnMissed: "नहीं ली",
    btnMissedSub: "मदद चाहिए / नहीं खा सका",
    doseTakenSuccess: "बहुत खूब! आपने समय पर दवाई ली।",
    doseTakenSubtitle: "परिवार ने आपके लिए यह प्यारी याद भेजी है...",
    videoRewardHeading: "कबीर और प्रिया का प्यार भरा वीडियो",
    skipVideo: "बंद करें",
    doseMissedNotice: "कोई बात नहीं, हमने प्रिया को बता दिया है।",
    doseMissedSubtitle: "आपकी बेटी प्रिया आपसे बात करने के लिए तुरंत कॉल करेगी।",
    callGuardian: "प्रिया को सीधे कॉल करें",
    noActiveDose: "इस समय की सभी दवाइयाँ पूरी हो चुकी हैं!",
    nextScheduledDose: "अगली दवाई का समय:",
    testDoseBtn: "दवाई का समय अभी शुरू करें",

    todayDoses: "आज का शेड्यूल",
    adherenceRate: "दवा लेने की दर",
    activeAlerts: "परिवार को अलर्ट",
    patientList: "मरीज़",
    addPatient: "नया मरीज़ जोड़ें",
    addMedicine: "दवाई जोड़ें",
    recordVoice: "आवाज़ में रिकॉर्ड करें",
    generateVideo: "AI वीडियो बनाएं",
    alertSettings: "अलर्ट सेटिंग्स",
    doseHistory: "दवाइयों का इतिहास",
  },

  kn: {
    brandName: "ಸ್ಮರಣ",
    tagline: "ಪ್ರೀತಿಯ ಧ್ವನಿ, ಹಿರಿಯರ ಆರೋಗ್ಯ ರಕ್ಷಣೆ.",
    navLanding: "ಪರಿಚಯ",
    navDashboard: "ಪಾಲಕರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    navPatientMode: "ಹಿರಿಯರ ಮೋಡ್",
    navMedicines: "ಔಷಧಿಗಳು",
    navMemories: "ಕುಟುಂಬದ ನೆನಪುಗಳು ಮತ್ತು ವೀಡಿಯೊ",
    navAlerts: "ಎಚ್ಚರಿಕೆ ದಾಖಲೆ",
    signIn: "ಲಾಗಿನ್",
    signOut: "ಲಾಗ್ ಔಟ್",
    simulateDose: "ಮಾತ್ರೆ ಸಮಯ ಪರೀಕ್ಷಿಸಿ",
    switchLanguage: "ಭಾಷೆ",

    patientGreeting: "ನಮಸ್ಕಾರ! ಔಷಧಿ ತೆಗೆದುಕೊಳ್ಳುವ ಸಮಯ",
    patientDoseReady: "ನಿಮ್ಮ ಕುಟುಂಬವು ಪ್ರೀತಿಯಿಂದ ಈ ಜ್ಞಾಪನೆಯನ್ನು ಕಳುಹಿಸಿದೆ",
    patientTakeInstruction: "ದಯವಿಟ್ಟು ಉಗುರುಬೆಚ್ಚಗಿನ ನೀರಿನೊಂದಿಗೆ ಮಾತ್ರೆ ತೆಗೆದುಕೊಳ್ಳಿ.",
    listenToVoice: "🔊 ಪ್ರೀತಿಯ ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಿ",
    playingVoice: "ಧ್ವನಿ ಪ್ಲೇ ಆಗುತ್ತಿದೆ...",
    btnTaken: "ತೆಗೆದುಕೊಂಡೆ",
    btnTakenSub: "ನಾನು ಔಷಧಿ ತೆಗೆದುಕೊಂಡಿದ್ದೇನೆ",
    btnMissed: "ತೆಗೆದುಕೊಳ್ಳಲಿಲ್ಲ",
    btnMissedSub: "ಸಹಾಯ ಬೇಕು / ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
    doseTakenSuccess: "ತುಂಬಾ ಒಳ್ಳೆಯದು! ಸರಿಯಾದ ಸಮಯಕ್ಕೆ ಔಷಧಿ ಸೇವಿಸಿದ್ದೀರಿ.",
    doseTakenSubtitle: "ನಿಮ್ಮ ಕುಟುಂಬವು ನಿಮಗಾಗಿ ಸುಂದರ ವೀಡಿಯೊ ಕಳುಹಿಸಿದೆ...",
    videoRewardHeading: "ಮೊಮ್ಮಕ್ಕಳ ಪ್ರೀತಿಯ ಸಂದೇಶ",
    skipVideo: "ಮುಚ್ಚಿ",
    doseMissedNotice: "ಪರವಾಗಿಲ್ಲ, ನಾವು ನಿಮ್ಮ ಮಕ್ಕಳಿಗೆ ಮಾಹಿತಿ ನೀಡಿದ್ದೇವೆ.",
    doseMissedSubtitle: "ನಿಮ್ಮ ಮಗಳು ಪ್ರಿಯಾ ಶೀಘ್ರದಲ್ಲೇ ನಿಮಗೆ ಕರೆ ಮಾಡಲಿದ್ದಾರೆ.",
    callGuardian: "ಪ್ರಿಯಾಗೆ ನೇರ ಕರೆ ಮಾಡಿ",
    noActiveDose: "ಈ ಸಮಯದ ಎಲ್ಲಾ ಔಷಧಿಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಲಾಗಿದೆ!",
    nextScheduledDose: "ಮುಂದಿನ ಔಷಧಿಯ ಸಮಯ:",
    testDoseBtn: "ಈಗಲೇ ಪರೀಕ್ಷಿಸಿ",

    todayDoses: "ಇಂದಿನ ವೇಳಾಪಟ್ಟಿ",
    adherenceRate: "ಔಷಧಿ ಸೇವನೆಯ ಶೇಕಡಾವಾರು",
    activeAlerts: "ಎಚ್ಚರಿಕೆಗಳು",
    patientList: "ಹಿರಿಯರು",
    addPatient: "ಹೊಸ ಹಿರಿಯರನ್ನು ಸೇರಿಸಿ",
    addMedicine: "ಔಷಧಿ ಸೇರಿಸಿ",
    recordVoice: "ಧ್ವನಿ ರೆಕಾರ್ಡ್ ಮಾಡಿ",
    generateVideo: "ವೀಡಿಯೊ ರಚಿಸಿ",
    alertSettings: "ಎಚ್ಚರಿಕೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    doseHistory: "ಔಷಧಿ ಇತಿಹಾಸ",
  },

  ta: {
    brandName: "ஸ்மரணா",
    tagline: "அன்பான குரல், முழுமையான பராமரிப்பு.",
    navLanding: "முகப்பு",
    navDashboard: "பாதுகாவலர் பலகை",
    navPatientMode: "நோயாளி முறை",
    navMedicines: "மருந்துகள்",
    navMemories: "குடும்ப நினைவுகள் & காணொளி",
    navAlerts: "எச்சரிக்கை பதிவு",
    signIn: "உள்நுழைவு",
    signOut: "வெளியேறு",
    simulateDose: "மருந்து நேரத்தை சோதிக்க",
    switchLanguage: "மொழி",

    patientGreeting: "வணக்கம்! மருந்து எடுத்துக்கொள்ளும் நேரம்",
    patientDoseReady: "உங்கள் குடும்பம் அன்புடன் அனுப்பிய நினைவூட்டல்",
    patientTakeInstruction: "தயவுசெய்து மிதமான வெந்நீருடன் மாத்திரையை உட்கொள்ளுங்கள்.",
    listenToVoice: "🔊 அன்பான குரலைக் கேட்கவும்",
    playingVoice: "குரல் பதிவு ஒலிக்கிறது...",
    btnTaken: "எடுத்தேன்",
    btnTakenSub: "மருந்தை உட்கொண்டேன்",
    btnMissed: "எடுக்கவில்லை",
    btnMissedSub: "உதவி தேவை / எடுக்க முடியவில்லை",
    doseTakenSuccess: "மிக நன்று! மருந்தைச் சரியாக எடுத்துக்கொண்டீர்கள்.",
    doseTakenSubtitle: "உங்களுக்காக உங்கள் குடும்பம் அனுப்பிய இனிய நினைவு...",
    videoRewardHeading: "பேரக்குழந்தைகளின் அன்பான காணொளி",
    skipVideo: "மூடு",
    doseMissedNotice: "பரவாயில்லை, உங்கள் குடும்பத்திற்குத் தகவல் அனுப்பப்பட்டுள்ளது.",
    doseMissedSubtitle: "மகள் பிரியா விரைவில் உங்களுக்கு அழைப்பார்.",
    callGuardian: "பிரியாவுக்கு நேரடியாக அழைக்கவும்",
    noActiveDose: "இப்போதைக்கான மருந்துகள் அனைத்தும் முடிக்கப்பட்டன!",
    nextScheduledDose: "அடுத்த மருந்து நேரம்:",
    testDoseBtn: "இப்போதே சோதிக்கவும்",

    todayDoses: "இன்றைய அட்டவணை",
    adherenceRate: "மருந்து எடுத்த விகிதம்",
    activeAlerts: "எச்சரிக்கைகள்",
    patientList: "நோயாளிகள்",
    addPatient: "நோயாளி சேர்க்க",
    addMedicine: "மருந்து சேர்க்க",
    recordVoice: "குரல் பதிவு செய்க",
    generateVideo: "காணொளி உருவாக்கு",
    alertSettings: "எச்சரிக்கை அமைப்புகள்",
    doseHistory: "மருந்து வரலாறு",
  },

  te: {
    brandName: "స్మరణ",
    tagline: "ఆత్మీయుల గొంతు, అమ్మ-నాన్నల సంరక్షణ.",
    navLanding: "సమీక్ష",
    navDashboard: "రక్షకుని డాష్‌బోర్డ్",
    navPatientMode: "రోగి మోడ్",
    navMedicines: "మందులు",
    navMemories: "కుటుంబ జ్ఞాపకాలు & వీడియో",
    navAlerts: "హెచ్చరికల లాగ్",
    signIn: "లాగిన్",
    signOut: "లాగ్ అవుట్",
    simulateDose: "మందు సమయాన్ని పరీక్షించండి",
    switchLanguage: "భాష",

    patientGreeting: "నమస్కారం! మందులు వేసుకునే సమయం",
    patientDoseReady: "మీ కుటుంబం ప్రేమతో పంపిన జ్ఞాపిక",
    patientTakeInstruction: "దయచేసి గోరువెచ్చని నీటితో మాత్ర తీసుకోండి.",
    listenToVoice: "🔊 ఆత్మీయుల గొంతులో వినండి",
    playingVoice: "వాయిస్ ప్లే అవుతోంది...",
    btnTaken: "వేసుకున్నాను",
    btnTakenSub: "నేను మందు తీసుకున్నాను",
    btnMissed: "వేసుకోలేదు",
    btnMissedSub: "సహాయం కావాలి / తీసుకోలేకపోయాను",
    doseTakenSuccess: "చాలా మంచిది! సరైన సమయానికి మందు వేసుకున్నారు.",
    doseTakenSubtitle: "మీ కుటుంబం మీ కోసం పంపిన జ్ఞాపకాల వీడియో...",
    videoRewardHeading: "మనవలు, మనవరాళ్ళ ప్రేమ పూర్వక వీడియో",
    skipVideo: "మూసివేయి",
    doseMissedNotice: "ఫర్వాలేదు, మీ కుటుంబ సభ్యులకు తెలియజేశాము.",
    doseMissedSubtitle: "మీ అమ్మాయి ప్రియ వెంటనే మీకు ఫోన్ చేస్తుంది.",
    callGuardian: "ప్రియకు నేరుగా కాల్ చేయండి",
    noActiveDose: "ప్రస్తుతానికి మందులు అన్నీ పూర్తయ్యాయి!",
    nextScheduledDose: "తదుపరి మందు సమయం:",
    testDoseBtn: "ఇప్పుడే పరీక్షించండి",

    todayDoses: "నేటి షెడ్యూల్",
    adherenceRate: "మందుల వినియోగ రేటు",
    activeAlerts: "రక్షకులకు హెచ్చరికలు",
    patientList: "రోగులు",
    addPatient: "రోగిని చేర్చండి",
    addMedicine: "మందును చేర్చండి",
    recordVoice: "వాయిస్ రికార్డ్ చేయండి",
    generateVideo: "వీడియో రూపొందించండి",
    alertSettings: "హెచ్చరిక సెట్టింగులు",
    doseHistory: "మందుల చరిత్ర",
  }
};
