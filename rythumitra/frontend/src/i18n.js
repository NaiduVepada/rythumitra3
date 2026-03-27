import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      nav: { dashboard: "Dashboard", advisory: "Crop Advisory", detection: "Disease Detection", market_prices: "Market Prices", marketplace: "RythuMarket", schemes: "Schemes", learning: "Training Center", chatbot: "Chatbot", notifications: "Notifications", challenges: "Challenges" },
      common: { search: "Search...", welcome: "Welcome", logout: "Logout", profile: "Profile", settings: "Settings", farmer: "Farmer", admin: "Administrator", view_all: "View All", open_tool: "Open Tool", today: "Today", close: "Close", analyzing: "Analyzing..." },
      auth: {
        login_success: "Login successful! Redirecting...",
        register_success: "Account created! You can now login.",
        tagline: "AI-Powered Smart Agriculture",
        welcome_back: "Welcome Back",
        signin_desc: "Sign in to access your farm dashboard",
        email_label: "Email Address",
        email_placeholder: "farmer@example.com",
        password_label: "Password",
        password_placeholder: "Enter your password",
        password_min: "Minimum 6 characters",
        signing_in: "🔄 Signing in...",
        signin_btn: "🔓 Sign In",
        no_account: "Don't have an account?",
        create_account_link: "Create an account",
        join_title: "Join RythuMitra",
        fullname_label: "Full Name",
        fullname_placeholder: "Enter your full name",
        role_label: "Role",
        location_label: "Location",
        location_placeholder: "City/Village",
        creating_account: "Creating Account...",
        register_btn: "Register Now",
        have_account: "Already have an account?",
        login_link: "Login here"
      },
      dashboard: { 
        welcome: "Welcome Back, {{name}}", subtitle: "Real-time insights and recommendations for your farm",
        live_market_prices: "Live Market Prices", prices_subtitle: "Updated hourly from local markets",
        smart_advisory: "Smart Advisory", advisory_subtitle: "AI-powered recommendations",
        get_analysis: "Get Detailed Analysis", farm_elevation: "Farm Elevation View (3D)",
        farm_elevation_desc: "Interactive visualization of crop zones and land elevation",
        quick_access: "Quick Access Tools",
        advisory_desc: "Get AI recommendations", detection_desc: "Analyze crop health",
        marketplace_desc: "Buy & sell products", prices_desc: "Live price updates",
        learning_desc: "Educational content", schemes_desc: "Subsidies & benefits"
      },
      learning: {
        title: "Farmer Training Center", subtitle: "Learn modern agricultural techniques through video tutorials by experts.",
        all_resources: "All Resources", loading: "Curating expert lessons..."
      },
      prices: {
        subtitle: "Real-time commodity prices from major mandi markets",
        filter_title: "Filter Prices", search_crop: "Search Crop", search_placeholder: "e.g. Rice, Wheat, Cotton...",
        select_market: "Select Market", all_markets: "All Markets", clear_filters: "Clear Filters",
        loading: "Fetching latest mandi rates...", showing: "Showing", records: "price records",
        last_updated: "Last updated", no_data: "No price data found for your filters. Try adjusting them.",
        modal_price: "Current Modal Price", per_quintal: "per quintal", min_label: "MINIMUM", max_label: "MAXIMUM",
        reported: "Reported", tip_title: "Pro Tip", 
        tip_content: "Modal price represents the most common price at which the commodity was traded. For best results, sell when the modal price is close to the maximum price."
      },
      advisory: {
        title: "AI Crop Advisory", subtitle: "Get data-driven recommendations for the best crops to grow.",
        form_title: "Enter Field Details", soil_type: "Soil Type", season: "Current/Next Season", 
        location: "Location (District/Village)", get_recommendation: "Get Recommendation",
        loading_text: "AI is analyzing soil and weather patterns...",
        ready_title: "Ready to Start?", ready_subtitle: "Fill out the form to see which crops will thrive in your field."
      },
      detection: {
        title: "Disease Detection", subtitle: "Upload a photo of your plant's leaves to identify diseases instantly.",
        upload_title: "Upload Plant Photo", dropzone_text: "Click to Upload or Drag & Drop",
        dropzone_subtext: "Supports JPG, PNG (Max 5MB)", run_diagnosis: "Run Diagnosis",
        loading_text: "AI is scanning leaf patterns for anomalies...",
        confidence: "Confidence", treatment_label: "Suggested Treatment", prevention_label: "Prevention Tips",
        ready_title: "Scan Your Plants", ready_subtitle: "Our AI can detect over 30 types of diseases across 15 different crops."
      }
    }
  }
};

const LANGUAGES = [
  { code: 'hi', name: 'हिन्दी', welcome: "वापसी पर स्वागत है, {{name}}", subtitle: "आपके खेत के लिए वास्तविक समय की जानकारी", dashboard: "डैशबोर्ड", advisory: "फसल सलाहकार", challenges: "चुनौतियां", notifications: "सूचनाएं" },
  { code: 'te', name: 'తెలుగు', welcome: "తిరిగి స్వాగతం, {{name}}", subtitle: "మీ ఫారం కోసం నిజ-സമయ అంతర్దృష్తులు", dashboard: "డాష్‌బోర్డ్", advisory: "పంట సలహా", challenges: "సవాళ్లు", notifications: "నోటిఫിക്കేషన్లు" },
  { code: 'ta', name: 'தமிழ்', welcome: "வரவேற்கிறோம், {{name}}", subtitle: "உங்கள் பண்ணைக்கான நேரடி தகவல்கள்", dashboard: "டாஷ்போர்டு", advisory: "பயிர் ஆலோசனை", challenges: "சவால்கள்", notifications: "அறிவிப்புகள்" },
  { code: 'kn', name: 'ಕನ್ನಡ', welcome: "ಸ್ವಾಗತ, {{name}}", subtitle: "ನಿಮ್ಮ ఫార్మ్ కోసం నైజ సమయ సమాచారం", dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", advisory: "ಬೆಳೆ ಸಲಹೆ", challenges: "ಸವಾಲುಗಳು", notifications: "അധസൂചനകൾ" },
  { code: 'mr', name: 'मराठी', welcome: "स्वागत आहे, {{name}}", subtitle: "तुमच्या शेतीसाठी रिअल-टाइम माहिती", dashboard: "डॅशबोर्ड", advisory: "पीक सल्ला", challenges: "आव्हाने", notifications: "सूचना" },
  { code: 'gu', name: 'ગુજરાતી', welcome: "સ્વાગત છે, {{name}}", subtitle: "તમારા ખેતર માટે માહિતી", dashboard: "ડેશબોર્ડ", advisory: "પાક સલાહ", challenges: "પડકારો", notifications: "સૂચનાઓ" },
  { code: 'bn', name: 'বাংলা', welcome: "স্বাগতম, {{name}}", subtitle: "আপনার খামারের জন্য রিয়েল-টাইম তথ্য", dashboard: "ড্যাশবোর্ড", advisory: "শস্য পরামর্শ", challenges: "চ্যালেঞ্জ", notifications: "বিজ্ঞপ্তি" },
  { code: 'pa', name: 'ਪੰਜਾਬੀ', welcome: "ਜੀ ਆਇਆਂ ਨੂੰ, {{name}}", subtitle: "ਤੁਹਾਡੇ ਫਾਰਮ ਲਈ ਜਾਣਕਾਰੀ", dashboard: "ਡੈਸ਼ਬੋਰਡ", advisory: "ਫਸਲ ਸਲਾਹ", challenges: "ਚੁਣੌਤੀਆਂ", notifications: "ਨੋਟੀਫਿਕੇਸ਼ਨ" },
  { code: 'ml', name: 'മലയാളം', welcome: "സ്വാഗതം, {{name}}", subtitle: "നിങ്ങളുടെ ഫാമിലെ തത്സമയ വിവരങ്ങൾ", dashboard: "ഡാഷ്‌ബോർഡ്", advisory: "വിള ഉപദേശം", challenges: "വെല്ലുവിളികൾ", notifications: "അറിയിപ്പുകൾ" }
];

LANGUAGES.forEach(l => {
  resources[l.code] = {
    translation: {
      nav: { 
        dashboard: l.dashboard, advisory: l.advisory, detection: "Health Scan", market_prices: "Mandi Prices", 
        marketplace: "Market", schemes: "Schemes", learning: "Learning", chatbot: "Chatbot", 
        notifications: l.notifications, challenges: l.challenges 
      },
      common: { search: "खोजें...", welcome: l.welcome, logout: "लॉगआउट", today: "आज", close: "बंद करें", analyzing: "विश्लेषण कर रहा है..." },
      auth: {
        login_success: "लॉगिन सफल!", tagline: "AI-संचालित स्मार्ट कृषि", welcome_back: "वापसी पर स्वागत है",
        signin_desc: "अपने फार्म डैशबोर्ड तक पहुँचने के लिए साइन इन करें", email_label: "ईमेल पता",
        email_placeholder: "farmer@example.com", password_label: "पासवर्ड", 
        password_placeholder: "अपना पासवर्ड डालें", password_min: "कम से कम 6 अक्षर",
        signing_in: "साइन इन हो रहा है...", signin_btn: "साइन इन करें", no_account: "खाता नहीं है?",
        create_account_link: "खाता बनाएं", join_title: "RythuMitra से जुड़ें", 
        fullname_label: "पूरा नाम", fullname_placeholder: "अपना पूरा नाम डालें",
        role_label: "भूमिका", location_label: "स्थान", location_placeholder: "शहर/गांव",
        creating_account: "खाता बनाया जा रहा है...", register_btn: "अभी पंजीकरण करें",
        have_account: "पहले से खाता है?", login_link: "यहाँ लॉगिन करें", register_success: "खाता बन गया! अब लॉगिन करें।"
      },
      dashboard: { 
        welcome: l.welcome, subtitle: l.subtitle, live_market_prices: "लाइव बाजार भाव", prices_subtitle: "स्थानीय मंडी दरें",
        smart_advisory: "स्मार्ट सलाह", advisory_subtitle: "AI सिफारिशें", get_analysis: "विश्लेषण देखें",
        farm_elevation: "फार्म 3D", farm_elevation_desc: "Interactive View", quick_access: "त्वरित पहुँच",
        advisory_desc: "AI सिफारिशें", detection_desc: "स्वास्थ्य विश्लेषण", marketplace_desc: "खरीदें और बेचें",
        prices_desc: "लाइव अपडेट", learning_desc: "शिक्षा", schemes_desc: "योजनाएं"
      },
      learning: { title: "प्रशिक्षण केंद्र", subtitle: "विशेषज्ञों से आधुनिक तकनीकें सीखें", all_resources: "सभी संसाधन", loading: "लोड हो रहा है..." },
      prices: { subtitle: "नजदीकी मंडी के ताजा भाव", filter_title: "मूल्य खोजें", search_crop: "फसल खोजें", search_placeholder: "उदा. चावल, गेहूं...", modal_price: "औसत भाव", per_quintal: "प्रति कुंतल", reported: "दिनांक" },
      advisory: { title: "AI फसल सलाहकार", subtitle: "मिट्टी और मौसम के आधार पर सही फसल चुनें", form_title: "खेत का विवरण भरें", soil_type: "मिट्टी का प्रकार", season: "मौसम", get_recommendation: "सलाह प्राप्त करें", loading_text: "AI मिट्टी का विश्लेषण कर रहा है..." },
      detection: { title: "रोग पहचान", subtitle: "पत्ते की फोटो अपलोड करें और बीमारी पहचानें", upload_title: "फोटो अपलोड करें", dropzone_text: "अपलोड करने के लिए क्लिक करें", run_diagnosis: "जांच शुरू करें" }
    }
  };
});

i18n.use(LanguageDetector).use(initReactI18next).init({
  resources,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  detection: { order: ['queryString', 'cookie', 'localStorage', 'navigator', 'htmlTag'], caches: ['localStorage', 'cookie'] }
});

export default i18n;
