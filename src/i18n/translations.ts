import { LanguageCode } from '../types';

export interface Translations {
  appName: string;
  tagline: string;
  // Navigation
  navHome: string;
  navRooms: string;
  navBookings: string;
  navChat: string;
  navProfile: string;
  navDashboard: string;
  navReservations: string;
  navCheckIn: string;
  navCheckOut: string;
  navGuests: string;
  navUsers: string;
  navReports: string;
  navSettings: string;
  // Common Actions
  search: string;
  filter: string;
  bookNow: string;
  viewDetails: string;
  cancel: string;
  confirm: string;
  save: string;
  edit: string;
  delete: string;
  checkAvailability: string;
  apply: string;
  close: string;
  back: string;
  submit: string;
  login: string;
  register: string;
  logout: string;
  switchRole: string;
  changeLanguage: string;
  // Customer labels
  welcomeBack: string;
  exploreLuxury: string;
  searchRoomsPrompt: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  adults: string;
  children: string;
  perNight: string;
  night: string;
  nights: string;
  total: string;
  amenities: string;
  roomFeatures: string;
  cancellationPolicy: string;
  myBookings: string;
  bookingHistory: string;
  activeBookings: string;
  pastBookings: string;
  cancelledBookings: string;
  bookingConfirmed: string;
  bookingRef: string;
  guestDetails: string;
  paymentMethod: string;
  cancellationRequested: string;
  refundStatus: string;
  eligibleForRefund: string;
  nonRefundable: string;
  submitFeedback: string;
  askAssistant: string;
  // Receptionist labels
  todayArrivals: string;
  todayDepartures: string;
  inHouseGuests: string;
  roomStatus: string;
  assignRoom: string;
  completeCheckIn: string;
  completeCheckOut: string;
  walkInBooking: string;
  // Admin labels
  adminDashboard: string;
  totalRevenue: string;
  occupancyRate: string;
  manageRooms: string;
  managePricing: string;
  manageUsers: string;
  analyticsReports: string;
  hotelPolicies: string;
}

export const translations: Record<LanguageCode, Translations> = {
  en: {
    appName: 'ARISE Grand Luxury Resort',
    tagline: 'Experience Timeless Elegance & Comfort',
    navHome: 'Home',
    navRooms: 'Rooms',
    navBookings: 'Bookings',
    navChat: 'Assistant',
    navProfile: 'Profile',
    navDashboard: 'Dashboard',
    navReservations: 'Reservations',
    navCheckIn: 'Check-In',
    navCheckOut: 'Check-Out',
    navGuests: 'Guests',
    navUsers: 'Staff & Users',
    navReports: 'Reports',
    navSettings: 'Settings',
    search: 'Search',
    filter: 'Filter',
    bookNow: 'Book Now',
    viewDetails: 'View Details',
    cancel: 'Cancel',
    confirm: 'Confirm',
    save: 'Save Changes',
    edit: 'Edit',
    delete: 'Delete',
    checkAvailability: 'Check Availability',
    apply: 'Apply',
    close: 'Close',
    back: 'Back',
    submit: 'Submit',
    login: 'Log In',
    register: 'Sign Up',
    logout: 'Log Out',
    switchRole: 'Switch Role / Account',
    changeLanguage: 'Change Language',
    welcomeBack: 'Welcome to ARISE',
    exploreLuxury: 'Explore Our Luxury Rooms & Suites',
    searchRoomsPrompt: 'Find your perfect stay',
    checkIn: 'Check-In',
    checkOut: 'Check-Out',
    guests: 'Guests',
    adults: 'Adults',
    children: 'Children',
    perNight: '/ night',
    night: 'night',
    nights: 'nights',
    total: 'Total',
    amenities: 'Hotel Amenities',
    roomFeatures: 'Room Features',
    cancellationPolicy: 'Cancellation Policy',
    myBookings: 'My Bookings',
    bookingHistory: 'Booking History',
    activeBookings: 'Active & Upcoming',
    pastBookings: 'Past Stays',
    cancelledBookings: 'Cancelled & Refunds',
    bookingConfirmed: 'Booking Confirmed!',
    bookingRef: 'Booking Reference',
    guestDetails: 'Guest Details',
    paymentMethod: 'Payment Method',
    cancellationRequested: 'Cancellation Requested',
    refundStatus: 'Refund Status',
    eligibleForRefund: 'Eligible for Refund',
    nonRefundable: 'Non-Refundable',
    submitFeedback: 'Rate & Review Your Stay',
    askAssistant: 'Chat with ARISE Concierge AI',
    todayArrivals: "Today's Arrivals",
    todayDepartures: "Today's Departures",
    inHouseGuests: 'In-House Guests',
    roomStatus: 'Room Status',
    assignRoom: 'Assign Room',
    completeCheckIn: 'Complete Check-In',
    completeCheckOut: 'Complete Check-Out',
    walkInBooking: 'New Walk-In Booking',
    adminDashboard: 'Admin Executive Console',
    totalRevenue: 'Total Revenue',
    occupancyRate: 'Occupancy Rate',
    manageRooms: 'Manage Rooms',
    managePricing: 'Manage Pricing',
    manageUsers: 'Manage Users & Staff',
    analyticsReports: 'Analytics & Revenue',
    hotelPolicies: 'Hotel Policies & Rules',
  },
  kn: {
    appName: 'ಅರೈಸ್ ಗ್ರ್ಯಾಂಡ್ ಐಷಾರಾಮಿ ರೆಸಾರ್ಟ್',
    tagline: 'ಅತ್ಯುನ್ನತ ಆತಿಥ್ಯ ಮತ್ತು ಸೌಕರ್ಯದ ಅನುಭವ',
    navHome: 'ಮುಖಪುಟ',
    navRooms: 'ಕೊಠಡಿಗಳು',
    navBookings: 'ಬುಕಿಂಗ್‌ಗಳು',
    navChat: 'ಸಹಾಯಕ',
    navProfile: 'ಪ್ರೊಫೈಲ್',
    navDashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    navReservations: 'ಮೀಸಲಾತಿಗಳು',
    navCheckIn: 'ಚೆಕ್-ಇನ್',
    navCheckOut: 'ಚೆಕ್-ಔಟ್',
    navGuests: 'ಅತಿಥಿಗಳು',
    navUsers: 'ಸಿಬ್ಬಂದಿ ಮತ್ತು ಬಳಕೆದಾರರು',
    navReports: 'ವರದಿಗಳು',
    navSettings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    search: 'ಹುಡುಕಿ',
    filter: 'ಫಿಲ್ಟರ್',
    bookNow: 'ಈಗಲೇ ಬುಕ್ ಮಾಡಿ',
    viewDetails: 'ವಿವರಗಳನ್ನು ನೋಡಿ',
    cancel: 'ರದ್ದುಮಾಡಿ',
    confirm: 'ದೃಢೀಕರಿಸಿ',
    save: 'ಉಳಿಸಿ',
    edit: 'ತಿದ್ದಿ',
    delete: 'ಅಳಿಸಿ',
    checkAvailability: 'ಲಭ್ಯತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ',
    apply: 'ಅನ್ವಯಿಸಿ',
    close: 'ಮುಚ್ಚಿ',
    back: 'ಹಿಂದಕ್ಕೆ',
    submit: 'ಸಲ್ಲಿಸಿ',
    login: 'ಲಾಗಿನ್',
    register: 'ನೋಂದಣಿ',
    logout: 'ಲಾಗ್ ಔಟ್',
    switchRole: 'ಪಾತ್ರ / ಖಾತೆ ಬದಲಾಯಿಸಿ',
    changeLanguage: 'ಭಾಷೆ ಬದಲಾಯಿಸಿ',
    welcomeBack: 'ಅರೈಸ್‌ಗೆ ಸುಸ್ವಾಗತ',
    exploreLuxury: 'ನಮ್ಮ ಐಷಾರಾಮಿ ಕೊಠಡಿಗಳು ಮತ್ತು ಸೂಟ್‌ಗಳು',
    searchRoomsPrompt: 'ನಿಮ್ಮ ಪರಿಪೂರ್ಣ ವಾಸ್ತವ್ಯವನ್ನು ಹುಡುಕಿ',
    checkIn: 'ಚೆಕ್-ಇನ್',
    checkOut: 'ಚೆಕ್-ಔಟ್',
    guests: 'ಅತಿಥಿಗಳು',
    adults: 'ವಯಸ್ಕರು',
    children: 'ಮಕ್ಕಳು',
    perNight: '/ ರಾತ್ರಿ',
    night: 'ರಾತ್ರಿ',
    nights: 'ರಾತ್ರಿಗಳು',
    total: 'ಒಟ್ಟು ಮೊತ್ತ',
    amenities: 'ರೆಸಾರ್ಟ್ ಸೌಲಭ್ಯಗಳು',
    roomFeatures: 'ಕೊಠಡಿಯ ವೈಶಿಷ್ಟ್ಯಗಳು',
    cancellationPolicy: 'ರದ್ದತಿ ನಿಯಮಾವಳಿ',
    myBookings: 'ನನ್ನ ಬುಕಿಂಗ್‌ಗಳು',
    bookingHistory: 'ಬುಕಿಂಗ್ ಇತಿಹಾಸ',
    activeBookings: 'ಸಕ್ರಿಯ ಮತ್ತು ಮುಂಬರುವ',
    pastBookings: 'ಹಿಂದಿನ ವಾಸ್ತವ್ಯಗಳು',
    cancelledBookings: 'ರದ್ದುಗೊಳಿಸಿದ ಮತ್ತು ಮರುಪಾವತಿಗಳು',
    bookingConfirmed: 'ಬುಕಿಂಗ್ ದೃಢೀಕರಿಸಲಾಗಿದೆ!',
    bookingRef: 'ಬುಕಿಂಗ್ ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ',
    guestDetails: 'ಅತಿಥಿ ವಿವರಗಳು',
    paymentMethod: 'ಪಾವತಿ ವಿಧಾನ',
    cancellationRequested: 'ರದ್ದತಿ ವಿನಂತಿಸಲಾಗಿದೆ',
    refundStatus: 'ಮರುಪಾವತಿ ಸ್ಥಿತಿ',
    eligibleForRefund: 'ಮರುಪಾವತಿಗೆ ಅರ್ಹವಾಗಿದೆ',
    nonRefundable: 'ಮರುಪಾವತಿಸಲಾಗುವುದಿಲ್ಲ',
    submitFeedback: 'ನಿಮ್ಮ ವಾಸ್ತವ್ಯದ ವಿಮರ್ಶೆ ನೀಡಿ',
    askAssistant: 'ಅರೈಸ್ AI ಕನ್ಸಿಯರ್ಜ್ ಜೊತೆ ಚಾಟ್ ಮಾಡಿ',
    todayArrivals: 'ಇಂದಿನ ಆಗಮನಗಳು',
    todayDepartures: 'ಇಂದಿನ ನಿರ್ಗಮನಗಳು',
    inHouseGuests: 'ಪ್ರಸ್ತುತ ಅತಿಥಿಗಳು',
    roomStatus: 'ಕೊಠಡಿ ಸ್ಥಿತಿ',
    assignRoom: 'ಕೊಠಡಿ ನಿಗದಿಪಡಿಸಿ',
    completeCheckIn: 'ಚೆಕ್-ಇನ್ ಪೂರ್ಣಗೊಳಿಸಿ',
    completeCheckOut: 'ಚೆಕ್-ಔಟ್ ಪೂರ್ಣಗೊಳಿಸಿ',
    walkInBooking: 'ಹೊಸ ನೇರ ಬುಕಿಂಗ್',
    adminDashboard: 'ನಿರ್ವಾಹಕ ಕನ್ಸೋಲ್',
    totalRevenue: 'ಒಟ್ಟು ಆದಾಯ',
    occupancyRate: 'ಆಕ್ಯುಪೆನ್ಸಿ ದರ',
    manageRooms: 'ಕೊಠಡಿಗಳ ನಿರ್ವಹಣೆ',
    managePricing: 'ದರಗಳ ನಿರ್ವಹಣೆ',
    manageUsers: 'ಬಳಕೆದಾರರು ಮತ್ತು ಸಿಬ್ಬಂದಿ ನಿರ್ವಹಣೆ',
    analyticsReports: 'ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ವರದಿಗಳು',
    hotelPolicies: 'ಹೋಟೆಲ್ ನಿಯಮಾವಳಿಗಳು',
  },
  ta: {
    appName: 'அரைஸ் கிராண்ட் லக்ஷரி ரிசார்ட்',
    tagline: 'காலமற்ற ஆடம்பரம் மற்றும் விருந்தோம்பல்',
    navHome: 'முகப்பு',
    navRooms: 'அறைகள்',
    navBookings: 'பதிவுகள்',
    navChat: 'உதவியாளர்',
    navProfile: 'சுயவிவரம்',
    navDashboard: 'டாஷ்போர்டு',
    navReservations: 'முன்பதிவுகள்',
    navCheckIn: 'செக்-இன்',
    navCheckOut: 'செக்-அவுட்',
    navGuests: 'விருந்தினர்கள்',
    navUsers: 'ஊழியர்கள் & பயனர்கள்',
    navReports: 'அறிக்கைகள்',
    navSettings: 'அமைப்புகள்',
    search: 'தேடு',
    filter: 'வடிகட்டு',
    bookNow: 'இப்போதே பதிவு செய்',
    viewDetails: 'விவரங்களை காண்க',
    cancel: 'ரத்து செய்',
    confirm: 'உறுதிப்படுத்து',
    save: 'சேமிக்க',
    edit: 'திருத்து',
    delete: 'நீக்கு',
    checkAvailability: 'இருப்புநிலையை சரிபார்',
    apply: 'பயன்படுத்து',
    close: 'மூடு',
    back: 'பின்செல்',
    submit: 'சமர்ப்பி',
    login: 'உள்நுழை',
    register: 'பதிவு செய்',
    logout: 'வெளியேறு',
    switchRole: 'பயனர் பங்கை மாற்றவும்',
    changeLanguage: 'மொழியை மாற்றவும்',
    welcomeBack: 'அரைஸுக்கு நல்வரவு',
    exploreLuxury: 'எங்கள் சொகுசு அறைகள் & சூட்கள்',
    searchRoomsPrompt: 'உங்கள் சிறந்த தங்குமிடத்தைக் கண்டறியவும்',
    checkIn: 'செக்-இன்',
    checkOut: 'செக்-அவுட்',
    guests: 'விருந்தினர்கள்',
    adults: 'பெரியவர்கள்',
    children: 'குழந்தைகள்',
    perNight: '/ இரவு',
    night: 'இரவு',
    nights: 'இரவுகள்',
    total: 'மொத்த தொகை',
    amenities: 'ரிசார்ட் வசதிகள்',
    roomFeatures: 'அறை அம்சங்கள்',
    cancellationPolicy: 'ரத்து செய்யும் கொள்கை',
    myBookings: 'எனது முன்பதிவுகள்',
    bookingHistory: 'முன்பதிவு வரலாறு',
    activeBookings: 'செயலில் உள்ளவை',
    pastBookings: 'கடந்த தங்குதல்கள்',
    cancelledBookings: 'ரத்து & பணத்திருப்பம்',
    bookingConfirmed: 'முன்பதிவு உறுதி செய்யப்பட்டது!',
    bookingRef: 'முன்பதிவு குறிப்பு எண்',
    guestDetails: 'விருந்தினர் விவரங்கள்',
    paymentMethod: 'பணம் செலுத்தும் முறை',
    cancellationRequested: 'ரத்து செய்ய கோரப்பட்டது',
    refundStatus: 'பணத்திருப்ப நிலை',
    eligibleForRefund: 'பணத்திருப்பிற்கு தகுதியானது',
    nonRefundable: 'பணத்திருப்பம் செய்ய முடியாது',
    submitFeedback: 'உங்கள் கருத்தை பகிரவும்',
    askAssistant: 'அரைஸ் AI உதவியாளரிடம் கேளுங்கள்',
    todayArrivals: 'இன்றைய வருகைகள்',
    todayDepartures: 'இன்றைய புறப்பாடுகள்',
    inHouseGuests: 'தங்கியுள்ள விருந்தினர்கள்',
    roomStatus: 'அறை நிலை',
    assignRoom: 'அறையை ஒதுக்குங்கள்',
    completeCheckIn: 'செக்-இன் முடிக்கவும்',
    completeCheckOut: 'செக்-அவுட் முடிக்கவும்',
    walkInBooking: 'புதிய நேரடி முன்பதிவு',
    adminDashboard: 'நிர்வாக டாஷ்போர்டு',
    totalRevenue: 'மொத்த வருவாய்',
    occupancyRate: 'நிரம்பல் விகிதம்',
    manageRooms: 'அறைகள் மேலாண்மை',
    managePricing: 'கட்டண மேலாண்மை',
    manageUsers: 'பயனர்கள் மேலாண்மை',
    analyticsReports: 'பகுப்பாய்வு மற்றும் அறிக்கைகள்',
    hotelPolicies: 'ஹோட்டல் விதிகள் மற்றும் கொள்கைகள்',
  },
  hi: {
    appName: 'अराइज ग्रैंड लक्ज़री रिज़ॉर्ट',
    tagline: 'अद्वितीय विलासिता और आतिथ्य का अनुभव',
    navHome: 'होम',
    navRooms: 'कमरे',
    navBookings: 'बुकिंग्स',
    navChat: 'असिस्टेंट',
    navProfile: 'प्रोफाइल',
    navDashboard: 'डैशबोर्ड',
    navReservations: 'आरक्षण',
    navCheckIn: 'चेक-इन',
    navCheckOut: 'चेक-आउट',
    navGuests: 'अतिथि',
    navUsers: 'स्टाफ और उपयोगकर्ता',
    navReports: 'रिपोर्ट्स',
    navSettings: 'सेटिंग्स',
    search: 'खोजें',
    filter: 'फ़िल्टर',
    bookNow: 'अभी बुक करें',
    viewDetails: 'विवरण देखें',
    cancel: 'रद्द करें',
    confirm: 'पुष्टि करें',
    save: 'सुरक्षित करें',
    edit: 'संपादित करें',
    delete: 'हटाएं',
    checkAvailability: 'उपलब्धता जांचें',
    apply: 'लागू करें',
    close: 'बंद करें',
    back: 'पीछे जाएं',
    submit: 'जमा करें',
    login: 'लॉग इन',
    register: 'साइन अप',
    logout: 'लॉग आउट',
    switchRole: 'रोल / खाता बदलें',
    changeLanguage: 'भाषा बदलें',
    welcomeBack: 'अराइज में आपका स्वागत है',
    exploreLuxury: 'हमारे प्रीमियम कमरे और सुइट्स',
    searchRoomsPrompt: 'अपने प्रवास के लिए सर्वोत्तम कमरा खोजें',
    checkIn: 'चेक-इन',
    checkOut: 'चेक-आउट',
    guests: 'अतिथि',
    adults: 'वयस्क',
    children: 'बच्चे',
    perNight: '/ रात',
    night: 'रात',
    nights: 'रातें',
    total: 'कुल राशि',
    amenities: 'होटल सुविधाएं',
    roomFeatures: 'कमरे की विशेषताएं',
    cancellationPolicy: 'रद्दीकरण नीति',
    myBookings: 'मेरी बुकिंग्स',
    bookingHistory: 'बुकिंग इतिहास',
    activeBookings: 'सक्रिय और आगामी',
    pastBookings: 'पिछले प्रवास',
    cancelledBookings: 'रद्द और रिफंड',
    bookingConfirmed: 'बुकिंग सफलतापूर्वक संपन्न!',
    bookingRef: 'बुकिंग संदर्भ संख्या',
    guestDetails: 'अतिथि विवरण',
    paymentMethod: 'भुगतान विधि',
    cancellationRequested: 'रद्दीकरण का अनुरोध किया गया',
    refundStatus: 'रिफंड स्थिति',
    eligibleForRefund: 'रिफंड के योग्य',
    nonRefundable: 'गैर-वापसी योग्य',
    submitFeedback: 'अपने प्रवास की समीक्षा करें',
    askAssistant: 'अराइज AI दरबान से पूछें',
    todayArrivals: 'आज के आगमन',
    todayDepartures: 'आज के प्रस्थान',
    inHouseGuests: 'वर्तमान में रुके अतिथि',
    roomStatus: 'कमरे की स्थिति',
    assignRoom: 'कमरा आवंटित करें',
    completeCheckIn: 'चेक-इन पूर्ण करें',
    completeCheckOut: 'चेक-आउट पूर्ण करें',
    walkInBooking: 'नया वॉक-इन आरक्षण',
    adminDashboard: 'एडमिन कंसोल',
    totalRevenue: 'कुल राजस्व',
    occupancyRate: 'ऑक्यूपेंसी दर',
    manageRooms: 'कमरे प्रबंधन',
    managePricing: 'मूल्य निर्धारण',
    manageUsers: 'उपयोगकर्ता और कर्मचारी प्रबंधन',
    analyticsReports: 'विश्लेषण और रिपोर्ट',
    hotelPolicies: 'होटल नीतियां और नियम',
  },
};
