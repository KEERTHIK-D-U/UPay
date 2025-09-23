import type { Language } from '@/contexts/language-context';

export const translations = {
  en: {
    // General
    appName: 'UPay',
    // Auth
    loginTitle: 'Welcome to UPay',
    loginSubtitle: 'Secure, simple payments for everyone.',
    phoneLabel: 'Phone Number',
    phonePlaceholder: 'Enter your 10-digit mobile number',
    sendOtp: 'Send OTP',
    otpLabel: 'One-Time Password',
    otpPlaceholder: 'Enter OTP',
    login: 'Login',
    logout: 'Logout',
    // Nav
    dashboard: 'Dashboard',
    transactions: 'Transactions',
    community: 'Community',
    profile: 'Profile',
    // Dashboard
    welcome: 'Welcome',
    fraudGuard: 'Fraud Guard',
    statusActive: 'Active',
    sendMoney: 'Send Money',
    scanQr: 'Scan QR',
    requestMoney: 'Request Money',
    bills: 'Bills',
    recentTransactions: 'Recent Transactions',
    noTransactions: 'No transactions yet.',
    viewAll: 'View All',
    // Payment
    paymentTitle: 'Send Money',
    recipientLabel: 'Recipient Phone',
    recipientPlaceholder: 'Enter recipient\'s phone number',
    amountLabel: 'Amount (₹)',
    amountPlaceholder: '0.00',
    confirmPayment: 'Confirm Payment',
    // Fraud Alert
    fraudWarningTitle: 'Potential Fraud Detected!',
    fraudWarningDescription: 'Our system has flagged this transaction as potentially fraudulent.',
    fraudReason: 'Reason',
    proceedAnyway: 'Proceed Anyway',
    cancel: 'Cancel',
    // Transaction Status
    completed: 'Completed',
    flagged: 'Flagged',
    // Community
    communityTitle: 'Community Awareness',
    communityDescription: 'Learn to identify scams with our interactive chatbot. Select a scenario to begin.',
    fraudType: 'Fraud Type',
    phishing: 'Phishing Scam',
    vishing: 'Impersonation Call (Vishing)',
    smishing: 'Fake SMS (Smishing)',
    romance: 'Romance Scam',
    startSimulation: 'Start Simulation',
    yourScenario: 'Your Simulated Scenario',
    redFlags: 'Red Flags to Watch For',
    // Profile
    yourProfile: 'Your Profile',
    language: 'Language',
  },
  hi: {
    // General
    appName: 'यूपीआई',
    // Auth
    loginTitle: 'यूपीआई में आपका स्वागत है',
    loginSubtitle: 'सभी के लिए सुरक्षित, सरल भुगतान।',
    phoneLabel: 'फ़ोन नंबर',
    phonePlaceholder: 'अपना 10 अंकों का मोबाइल नंबर दर्ज करें',
    sendOtp: 'ओटीपी भेजें',
    otpLabel: 'एक बारगी पासवर्ड',
    otpPlaceholder: 'ओटीपी दर्ज करें',
    login: 'लॉग इन करें',
    logout: 'लॉग आउट',
    // Nav
    dashboard: 'डैशबोर्ड',
    transactions: 'लेन-देन',
    community: 'समुदाय',
    profile: 'प्रोफ़ाइल',
    // Dashboard
    welcome: 'स्वागत है',
    fraudGuard: 'धोखाधड़ी से सुरक्षा',
    statusActive: 'सक्रिय',
    sendMoney: 'पैसे भेजें',
    scanQr: 'क्यूआर स्कैन करें',
    requestMoney: 'पैसे का अनुरोध करें',
    bills: 'बिल',
    recentTransactions: 'हाल के लेन-देन',
    noTransactions: 'अभी तक कोई लेन-देन नहीं हुआ है।',
    viewAll: 'सभी देखें',
    // Payment
    paymentTitle: 'पैसे भेजें',
    recipientLabel: 'प्राप्तकर्ता का फ़ोन',
    recipientPlaceholder: 'प्राप्तकर्ता का फ़ोन नंबर दर्ज करें',
    amountLabel: 'राशि (₹)',
    amountPlaceholder: '0.00',
    confirmPayment: 'भुगतान की पुष्टि करें',
    // Fraud Alert
    fraudWarningTitle: 'संभावित धोखाधड़ी का पता चला!',
    fraudWarningDescription: 'हमारे सिस्टम ने इस लेन-देन को संभावित धोखाधड़ी के रूप में चिह्नित किया है।',
    fraudReason: 'कारण',
    proceedAnyway: 'फिर भी आगे बढ़ें',
    cancel: 'रद्द करें',
    // Transaction Status
    completed: 'पूर्ण',
    flagged: 'चिह्नित',
    // Community
    communityTitle: 'सामुदायिक जागरूकता',
    communityDescription: 'हमारे इंटरैक्टिव चैटबॉट से घोटालों को पहचानना सीखें। शुरू करने के लिए एक परिदृश्य चुनें।',
    fraudType: 'धोखाधड़ी का प्रकार',
    phishing: 'फ़िशिंग घोटाला',
    vishing: 'प्रतिरूपण कॉल (विशिंग)',
    smishing: 'नकली एसएमएस (स्मिशिंग)',
    romance: 'रोमांस घोटाला',
    startSimulation: 'सिमुलेशन शुरू करें',
    yourScenario: 'आपका नकली परिदृश्य',
    redFlags: 'ध्यान देने योग्य खतरे के संकेत',
    // Profile
    yourProfile: 'आपकी प्रोफ़ाइल',
    language: 'भाषा',
  },
  kn: {
    // General
    appName: 'ಯುಪೇ',
    // Auth
    loginTitle: 'ಯುಪೇಗೆ ಸುಸ್ವಾಗತ',
    loginSubtitle: 'ಎಲ್ಲರಿಗೂ ಸುರಕ್ಷಿತ, ಸರಳ ಪಾವತಿಗಳು.',
    phoneLabel: 'ಫೋನ್ ಸಂಖ್ಯೆ',
    phonePlaceholder: 'ನಿಮ್ಮ 10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ',
    sendOtp: 'ಒಟಿಪಿ ಕಳುಹಿಸಿ',
    otpLabel: 'ಒಂದು-ಬಾರಿ ಪಾಸ್‌ವರ್ಡ್',
    otpPlaceholder: 'ಒಟಿಪಿ ನಮೂದಿಸಿ',
    login: 'ಲಾಗಿನ್',
    logout: 'ಲಾಗ್ ಔಟ್',
    // Nav
    dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    transactions: 'ವಹಿವಾಟುಗಳು',
    community: 'ಸಮುದಾಯ',
    profile: 'ಪ್ರೊಫೈಲ್',
    // Dashboard
    welcome: 'ಸ್ವಾಗತ',
    fraudGuard: 'ವಂಚನೆ ತಡೆ',
    statusActive: 'ಸಕ್ರಿಯ',
    sendMoney: 'ಹಣ ಕಳುಹಿಸಿ',
    scanQr: 'ಕ್ಯೂಆರ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ',
    requestMoney: 'ಹಣವನ್ನು ವಿನಂತಿಸಿ',
    bills: 'ಬಿಲ್ಲುಗಳು',
    recentTransactions: 'ಇತ್ತೀಚಿನ ವಹಿವಾಟುಗಳು',
    noTransactions: 'ಇನ್ನೂ ಯಾವುದೇ ವಹಿವಾಟುಗಳಿಲ್ಲ.',
    viewAll: 'ಎಲ್ಲವನ್ನೂ ನೋಡಿ',
    // Payment
    paymentTitle: 'ಹಣ ಕಳುಹಿಸಿ',
    recipientLabel: 'ಸ್ವೀಕರಿಸುವವರ ಫೋನ್',
    recipientPlaceholder: 'ಸ್ವೀಕರಿಸುವವರ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ',
    amountLabel: 'ಮೊತ್ತ (₹)',
    amountPlaceholder: '0.00',
    confirmPayment: 'ಪಾವತಿಯನ್ನು ಖಚಿತಪಡಿಸಿ',
    // Fraud Alert
    fraudWarningTitle: 'ಸಂಭಾವ್ಯ ವಂಚನೆ ಪತ್ತೆಯಾಗಿದೆ!',
    fraudWarningDescription: 'ನಮ್ಮ ಸಿಸ್ಟಂ ಈ ವಹಿವಾಟನ್ನು ಸಂಭಾವ್ಯ ವಂಚನೆ ಎಂದು ಫ್ಲ್ಯಾಗ್ ಮಾಡಿದೆ.',
    fraudReason: 'ಕಾರಣ',
    proceedAnyway: 'ಹೇಗಾದರೂ ಮುಂದುವರಿಸಿ',
    cancel: 'ರದ್ದುಮಾಡಿ',
    // Transaction Status
    completed: 'ಪೂರ್ಣಗೊಂಡಿದೆ',
    flagged: 'ಫ್ಲ್ಯಾಗ್ ಮಾಡಲಾಗಿದೆ',
    // Community
    communityTitle: 'ಸಮುದಾಯ ಜಾಗೃತಿ',
    communityDescription: 'ನಮ್ಮ ಸಂವಾದಾತ್ಮಕ ಚಾಟ್‌ಬಾಟ್‌ನೊಂದಿಗೆ ಹಗರಣಗಳನ್ನು ಗುರುತಿಸಲು ಕಲಿಯಿರಿ. ಪ್ರಾರಂಭಿಸಲು ಸನ್ನಿವೇಶವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    fraudType: 'ವಂಚನೆ ಪ್ರಕಾರ',
    phishing: 'ಫಿಶಿಂಗ್ ಹಗರಣ',
    vishing: 'ನಕಲಿ ಕರೆ (ವಿಶಿಂಗ್)',
    smishing: 'ನಕಲಿ ಎಸ್‌ಎಂಎಸ್ (ಸ್ಮಿಶಿಂಗ್)',
    romance: 'ರೋಮ್ಯಾನ್ಸ್ ಹಗರಣ',
    startSimulation: 'ಸಿಮ್ಯುಲೇಶನ್ ಪ್ರಾರಂಭಿಸಿ',
    yourScenario: 'ನಿಮ್ಮ ಸಿಮ್ಯುಲೇಟೆಡ್ ಸನ್ನಿವೇಶ',
    redFlags: 'ಗಮನಹರಿಸಬೇಕಾದ ಕೆಂಪು ಬಾವುಟಗಳು',
    // Profile
    yourProfile: 'ನಿಮ್ಮ ಪ್ರೊಫೈಲ್',
    language: 'ಭಾಷೆ',
  },
};

export type TranslationKey = keyof (typeof translations)['en'];

export const getTranslation = (
  lang: Language,
  key: TranslationKey
): string => {
  return translations[lang][key] || translations['en'][key];
};
