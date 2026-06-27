function openLogin() {
  document.getElementById("loginModal").style.display = "flex";
}

function openRegister() {
  closeModal();
  document.getElementById("registerModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("loginModal").style.display = "none";
  document.getElementById("registerModal").style.display = "none";
}

function register() {
  let user = regUser.value;
  let pass = regPass.value;
  localStorage.setItem(user, pass);
  alert("Registration successful");
  closeModal();
}

function login() {
  let user = loginUser.value;
  let pass = loginPass.value;

  if (localStorage.getItem(user) === pass) {
    alert("Login successful");
    closeModal();
  } else {
    alert("Invalid credentials");
  }
}

//emergency 

const emergencyCards = document.querySelectorAll(".emergency-card");

const emergencyObserver = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.animate(
        [
          {opacity:0, transform:"translateY(20px)"},
          {opacity:1, transform:"translateY(0)"}
        ],
        {
          duration:600,
          easing:"cubic-bezier(0.22,1,0.36,1)",
          fill:"forwards"
        }
      );
      emergencyObserver.unobserve(entry.target);
    }
  });
},{threshold:0.15});

emergencyCards.forEach(card=>emergencyObserver.observe(card));

//featuredcards
const featuredCards = document.querySelectorAll(".featured-card");

const featuredObserver = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.animate(
        [
          {opacity:0, transform:"translateY(25px)"},
          {opacity:1, transform:"translateY(0)"}
        ],
        {
          duration:650,
          easing:"cubic-bezier(0.22,1,0.36,1)",
          fill:"forwards"
        }
      );
      featuredObserver.unobserve(entry.target);
    }
  });
},{threshold:0.15});

featuredCards.forEach(card=>featuredObserver.observe(card));



//cards
const cards = document.querySelectorAll(".rights-card");

const cardsObserver = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.animate(
        [
          {opacity:0, transform:"translateY(20px) scale(.96)"},
          {opacity:1, transform:"translateY(0) scale(1)"}
        ],
        {
          duration:650,
          easing:"cubic-bezier(0.22,1,0.36,1)",
          fill:"forwards"
        }
      );
      cardsObserver.unobserve(entry.target);
    }
  });
},{threshold:0.12});

cards.forEach(card=>cardsObserver.observe(card));


//about

const aboutCards = document.querySelectorAll(".about-card");

const aboutObserver = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.animate(
        [
          {opacity:0, transform:"translateY(20px)"},
          {opacity:1, transform:"translateY(0)"}
        ],
        {
          duration:700,
          easing:"cubic-bezier(0.22,1,0.36,1)",
          fill:"forwards"
        }
      );
      aboutObserver.unobserve(entry.target);
    }
  });
},{threshold:0.2});

aboutCards.forEach(card=>aboutObserver.observe(card));
//footer
const footer = document.querySelector(".site-footer");

const footerObserver = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      footer.animate(
        [
          {opacity:0, transform:"translateY(20px)"},
          {opacity:1, transform:"translateY(0)"}
        ],
        {
          duration:700,
          easing:"cubic-bezier(0.22,1,0.36,1)",
          fill:"forwards"
        }
      );
      footerObserver.unobserve(footer);
    }
  });
},{threshold:0.1});

footerObserver.observe(footer);
//searchbar
// Search initialization moved into DOMContentLoaded to avoid TDZ and ensure elements exist

// ==========================
// SEARCH BAR (SMART SEARCH + optional AI)
// Uses local `../data/rights.json` by default, falls back to localhost:3000/rights
// ==========================

document.addEventListener("DOMContentLoaded", () => {

  // --- Internationalization (i18n) setup ---
  const translations = {
    en: {
      logo: '🛡 Know Your Rights',
      nav_categories: 'Categories',
      nav_emergency: 'Emergency Help',
      nav_about: 'About',
      nav_login: 'Login',
      hero_badge: 'Empowering Citizens Since 2024',
      hero_h1: 'Know Your Rights,\nProtect Your Future',
      hero_p: 'A comprehensive platform providing citizens with essential information about legal protections, rights, and emergency resources.',
      explore_btn: 'Explore Rights',
      emergency_btn: 'Emergency Help',
      stats_domains: 'Rights Domains',
      stats_covered: 'Rights Covered',
      stats_resources: 'Resources',
      search_placeholder: 'Search for rights, protections, helplines, or legal information...',
      search_btn: 'Search',
      ai_btn: 'AI Assist',
      featured_rights: 'Featured Rights',
      featured_subtitle: 'Most commonly accessed rights and protections',
      all_rights: 'All Rights Categories',
      all_rights_sub: 'Comprehensive coverage across all domains of citizen rights',
      about_title: 'About This Platform',
      about_desc: 'Know Your Rights is a comprehensive digital platform designed to empower citizens with essential knowledge about their legal protections, rights, and available resources.',

      // emergency
      emergency_title: 'Emergency Help',
      emergency_sub: 'Quick access to emergency services and helplines',
      em_card_police: 'Police emergency',
      em_card_women: 'Women helpline',
      em_card_cyber: 'Cybercrime helpline',
      em_card_ambulance: 'Ambulance services',
      em_card_disaster: 'Disaster assistance',
      em_card_available: 'Available 24/7',
      em_card_available2: 'Available 24/7',
      em_card_available3: 'Available 24/7',
      em_card_available4: 'Available 24/7',
      em_card_available5: 'Available 24/7',

      // featured cards
      featured_1_title: 'Women Rights',
      featured_1_desc: 'Safety, equality, and dignity protections',
      featured_1_link: 'Learn more →',
      featured_2_title: 'Cyber & Digital Rights',
      featured_2_desc: 'Online safety and digital protection',
      featured_2_link: 'Learn more →',
      featured_3_title: 'Consumer Rights',
      featured_3_desc: 'Marketplace fairness and protection',
      featured_3_link: 'Learn more →',
      featured_4_title: 'Employment & Labor Rights',
      featured_4_desc: 'Worker protection and fair treatment',
      featured_4_link: 'Learn more →',

      // rights cards (titles, descriptions, list items)
      rights_1_title: 'Women Rights',
      rights_1_desc: 'Safety, equality, and dignity protections',
      rights_1_li1: 'Workplace protection',
      rights_1_li2: 'Domestic violence',
      rights_1_li3: 'Sexual harassment',
      rights_1_li4: 'Marriage/divorce rights',

      rights_2_title: 'Cyber & Digital Rights',
      rights_2_desc: 'Online safety and digital protection',
      rights_2_li1: 'Online fraud/scams',
      rights_2_li2: 'Privacy protection',
      rights_2_li3: 'Cyberbullying',
      rights_2_li4: 'Identity theft',

      rights_3_title: 'Constitutional & Legal Rights',
      rights_3_desc: 'Fundamental citizen protections',
      rights_3_li1: 'Arrest & detention',
      rights_3_li2: 'Legal representation',
      rights_3_li3: 'Freedom of speech',
      rights_3_li4: 'RTI rights',

      rights_4_title: 'Consumer Rights',
      rights_4_desc: 'Marketplace fairness and protection',
      rights_4_li1: 'Refund / replacement',
      rights_4_li2: 'Warranty claims',
      rights_4_li3: 'Misleading ads',
      rights_4_li4: 'Product safety',

      rights_5_title: 'Employment & Labor Rights',
      rights_5_desc: 'Worker protection and fair treatment',
      rights_5_li1: 'Minimum wages',
      rights_5_li2: 'Working hours',
      rights_5_li3: 'Workplace safety',
      rights_5_li4: 'Leave rights',

      rights_6_title: 'Education & Student Rights',
      rights_6_desc: 'Academic fairness and access',
      rights_6_li1: 'Anti-ragging',
      rights_6_li2: 'Scholarships',
      rights_6_li3: 'Fair evaluation',
      rights_6_li4: 'Grievance redressal',

      rights_7_title: 'Child Protection Rights',
      rights_7_desc: 'Child welfare and safety',
      rights_7_li1: 'Protection from abuse',
      rights_7_li2: 'Child labor prohibition',
      rights_7_li3: 'Education rights',
      rights_7_li4: 'Juvenile justice',

      rights_8_title: 'Senior Citizen Rights',
      rights_8_desc: 'Elder protection and care',
      rights_8_li1: 'Maintenance support',
      rights_8_li2: 'Healthcare access',
      rights_8_li3: 'Property protection',

      rights_9_title: 'Digital Governance & Civic Rights',
      rights_9_desc: 'Citizen–government interaction',
      rights_9_li1: 'RTI filing',
      rights_9_li2: 'Public grievance',
      rights_9_li3: 'Online services',
      rights_9_li4: 'Voting rights',

      rights_10_title: 'Environmental Rights',
      rights_10_desc: 'Clean and safe surroundings',
      rights_10_li1: 'Pollution complaints',
      rights_10_li2: 'Public health hazards',
      rights_10_li3: 'Environmental protection',

      rights_11_title: 'Housing & Property Rights',
      rights_11_desc: 'Shelter and ownership protection',
      rights_11_li1: 'Tenant rights',
      rights_11_li2: 'Eviction protection',
      rights_11_li3: 'Land disputes',

      rights_12_title: 'Healthcare Rights',
      rights_12_desc: 'Medical access and patient rights',
      rights_12_li1: 'Emergency treatment',
      rights_12_li2: 'Patient consent',
      rights_12_li3: 'Medical negligence',

      rights_13_title: 'Financial & Banking Rights',
      rights_13_desc: 'Money protection and transparency',
      rights_13_li1: 'Fraud protection',
      rights_13_li2: 'Bank transparency',
      rights_13_li3: 'Loan fairness',

      rights_14_title: 'Transportation & Travel Rights',
      rights_14_desc: 'Safe travel and passenger protection',
      rights_14_li1: 'Passenger safety',
      rights_14_li2: 'Ticket refunds',
      rights_14_li3: 'Service complaints',

      rights_15_title: 'Human Rights',
      rights_15_desc: 'Fundamental dignity and equality',
      rights_15_li1: 'Equality before law',
      rights_15_li2: 'Freedom protections',
      rights_15_li3: 'Anti-discrimination',

      // about features
      about_feat_1_title: 'Comprehensive Coverage',
      about_feat_1_desc: 'Information across 16 different domains covering all aspects of citizen rights',
      about_feat_2_title: 'Legal Protection',
      about_feat_2_desc: 'Clear guidance on constitutional and legal protections available to every citizen',
      about_feat_3_title: 'Easy Access',
      about_feat_3_desc: 'Simple, searchable interface to quickly find the information you need',

      // footer
      footer_quick: 'Quick Links',
      footer_link_all: 'All Categories',
      footer_link_emergency: 'Emergency Help',
      footer_link_about: 'About Us',
      footer_important: 'Important',
      footer_privacy: 'Privacy Policy',
      footer_terms: 'Terms of Service',
      footer_disclaimer: 'Disclaimer'
    },
    hi: {
      logo: '🛡 अपने अधिकार जानें',
      nav_categories: 'श्रेणियाँ',
      nav_emergency: 'आपातकालीन सहायता',
      nav_about: 'हमारे बारे में',
      nav_login: 'लॉगिन',
      hero_badge: '2024 से नागरिकों को सशक्त बनाना',
      hero_h1: 'अपने अधिकार जानें,\nअपने भविष्य की रक्षा करें',
      hero_p: 'कानूनी संरक्षण, अधिकार और आपातकालीन संसाधनों के बारे में महत्वपूर्ण जानकारी प्रदान करने वाला एक व्यापक प्लेटफ़ॉर्म।',
      explore_btn: 'अधिकार देखें',
      emergency_btn: 'आपातकालीन सहायता',
      stats_domains: 'अधिकार डोमेन',
      stats_covered: 'कवर्न किए गए अधिकार',
      stats_resources: 'संसाधन',
      search_placeholder: 'अधिकार, संरक्षण, हेल्पलाइन या कानूनी जानकारी खोजें...',
      search_btn: 'खोजें',
      ai_btn: 'एआई सहायक',
      featured_rights: 'प्रमुख अधिकार',
      featured_subtitle: 'सबसे अधिक उपयोग किए जाने वाले अधिकार और सुरक्षा',
      all_rights: 'सभी अधिकार श्रेणियाँ',
      all_rights_sub: 'नागरिक अधिकारों के सभी डोमेन में व्यापक कवरेज',
      about_title: 'इस प्लेटफ़ॉर्म के बारे में',
      about_desc: 'Know Your Rights नागरिकों को उनके कानूनी अधिकारों और उपलब्ध संसाधनों के बारे में महत्वपूर्ण जानकारी प्रदान करने के लिए बनाया गया एक व्यापक डिजिटल प्लेटफ़ॉर्म।',

      // emergency
      emergency_title: 'आपातकालीन सहायता',
      emergency_sub: 'आपातकालीन सेवाओं और हेल्पलाइन तक त्वरित पहुँच',
      em_card_police: 'पुलिस आपातकालीन',
      em_card_women: 'महिला हेल्पलाइन',
      em_card_cyber: 'साइबर क्राइम हेल्पलाइन',
      em_card_ambulance: 'एम्बुलेंस सेवाएँ',
      em_card_disaster: 'आपदा सहायता',
      em_card_available: '24/7 उपलब्ध',
      em_card_available2: '24/7 उपलब्ध',
      em_card_available3: '24/7 उपलब्ध',
      em_card_available4: '24/7 उपलब्ध',
      em_card_available5: '24/7 उपलब्ध',

      // featured
      featured_1_title: 'महिला अधिकार',
      featured_1_desc: 'सुरक्षा, समानता और गरिमा की सुरक्षा',
      featured_1_link: 'और पढ़ें →',
      featured_2_title: 'साइबर और डिजिटल अधिकार',
      featured_2_desc: 'ऑनलाइन सुरक्षा और डिजिटल संरक्षण',
      featured_2_link: 'और पढ़ें →',
      featured_3_title: 'उपभोक्ता अधिकार',
      featured_3_desc: 'बाज़ार में निष्पक्षता और संरक्षण',
      featured_3_link: 'और पढ़ें →',
      featured_4_title: 'रोज़गार और श्रम अधिकार',
      featured_4_desc: 'कर्मचारी सुरक्षा और निष्पक्ष व्यवहार',
      featured_4_link: 'और पढ़ें →',

      // rights cards (Hindi simplified)
      rights_1_title: 'महिला अधिकार',
      rights_1_desc: 'सुरक्षा, समानता और गरिमा की सुरक्षा',
      rights_1_li1: 'कार्यस्थल सुरक्षा',
      rights_1_li2: 'घरेलू हिंसा',
      rights_1_li3: 'यौन उत्पीड़न',
      rights_1_li4: 'विवाह/तलाक अधिकार',

      rights_2_title: 'साइबर और डिजिटल अधिकार',
      rights_2_desc: 'ऑनलाइन सुरक्षा और डिजिटल संरक्षण',
      rights_2_li1: 'ऑनलाइन धोखाधड़ी/स्कैम',
      rights_2_li2: 'गोपनीयता सुरक्षा',
      rights_2_li3: 'साइबरबुलिंग',
      rights_2_li4: 'पहचान चुराना',

      rights_3_title: 'संवैधानिक और कानूनी अधिकार',
      rights_3_desc: 'मौलिक नागरिक संरक्षण',
      rights_3_li1: 'गिरफ्तारी और हिरासत',
      rights_3_li2: 'कानूनी प्रतिनिधित्व',
      rights_3_li3: 'भाषण की स्वतंत्रता',
      rights_3_li4: 'RTI अधिकार',

      rights_4_title: 'उपभोक्ता अधिकार',
      rights_4_desc: 'बाज़ार में निष्पक्षता और संरक्षण',
      rights_4_li1: 'रिफंड / प्रतिस्थापन',
      rights_4_li2: 'वारंटी दावे',
      rights_4_li3: 'भ्रामक विज्ञापन',
      rights_4_li4: 'उत्पाद सुरक्षा',

      rights_5_title: 'रोज़गार और श्रम अधिकार',
      rights_5_desc: 'कर्मचारी सुरक्षा और निष्पक्ष व्यवहार',
      rights_5_li1: 'न्यूनतम वेतन',
      rights_5_li2: 'कार्य के घंटे',
      rights_5_li3: 'कार्यस्थल सुरक्षा',
      rights_5_li4: 'छुट्टियाँ',

      rights_6_title: 'शिक्षा और छात्र अधिकार',
      rights_6_desc: 'शैक्षणिक निष्पक्षता और पहुँच',
      rights_6_li1: 'रैगिंग-विरोधी',
      rights_6_li2: 'छात्रवृत्ति',
      rights_6_li3: 'निष्पक्ष मूल्यांकन',
      rights_6_li4: 'शिकायत निवारण',

      rights_7_title: 'बाल संरक्षण अधिकार',
      rights_7_desc: 'बच्चों की सुरक्षा और कल्याण',
      rights_7_li1: 'दुरुपयोग से सुरक्षा',
      rights_7_li2: 'बाल श्रम निषेध',
      rights_7_li3: 'शिक्षा अधिकार',
      rights_7_li4: 'किशोर न्याय',

      rights_8_title: 'वरिष्ठ नागरिक अधिकार',
      rights_8_desc: 'वृद्धों की रक्षा और देखभाल',
      rights_8_li1: 'रखरखाव समर्थन',
      rights_8_li2: 'स्वास्थ्य देखभाल तक पहुँच',
      rights_8_li3: 'सम्पत्ति सुरक्षा',

      rights_9_title: 'डिजिटल गवर्नेंस और नागरिक अधिकार',
      rights_9_desc: 'नागरिक–सरकार अंतःक्रिया',
      rights_9_li1: 'RTI दाख़िल',
      rights_9_li2: 'सार्वजनिक शिकायत',
      rights_9_li3: 'ऑनलाइन सेवाएँ',
      rights_9_li4: 'मतदाता अधिकार',

      rights_10_title: 'पर्यावरणीय अधिकार',
      rights_10_desc: 'स्वच्छ और सुरक्षित परिवेश',
      rights_10_li1: 'प्रदूषण शिकायतें',
      rights_10_li2: 'सार्वजनिक स्वास्थ्य जोखिम',
      rights_10_li3: 'पर्यावरण संरक्षण',

      rights_11_title: 'आवास और संपत्ति अधिकार',
      rights_11_desc: 'आश्रय और मालिकाना सुरक्षा',
      rights_11_li1: 'किरायेदार अधिकार',
      rights_11_li2: 'बहर ने निकासी सुरक्षा',
      rights_11_li3: 'भू-विवाद',

      rights_12_title: 'स्वास्थ्य अधिकार',
      rights_12_desc: 'चिकित्सा पहुँच और रोगी अधिकार',
      rights_12_li1: 'तत्काल उपचार',
      rights_12_li2: 'रोगी की सहमति',
      rights_12_li3: 'चिकित्सा लापरवाही',

      rights_13_title: 'वित्तीय और बैंकिंग अधिकार',
      rights_13_desc: 'धन सुरक्षा और पारदर्शिता',
      rights_13_li1: 'धोखाधड़ी सुरक्षा',
      rights_13_li2: 'बैंक पारदर्शिता',
      rights_13_li3: 'ऋण निष्पक्षता',

      rights_14_title: 'परिवहन और यात्रा अधिकार',
      rights_14_desc: 'सुरक्षित यात्रा और यात्री सुरक्षा',
      rights_14_li1: 'यात्री सुरक्षा',
      rights_14_li2: 'टिकट वापसी',
      rights_14_li3: 'सेवा शिकायतें',

      rights_15_title: 'मानव अधिकार',
      rights_15_desc: 'मौलिक गरिमा और समानता',
      rights_15_li1: 'कानून के सामने समानता',
      rights_15_li2: 'स्वतंत्रता संरक्षण',
      rights_15_li3: 'भेदभाव विरोधी',

      // about features
      about_feat_1_title: 'Comprehensive Coverage',
      about_feat_1_desc: 'Information across 16 different domains covering all aspects of citizen rights',
      about_feat_2_title: 'Legal Protection',
      about_feat_2_desc: 'Clear guidance on constitutional and legal protections available to every citizen',
      about_feat_3_title: 'Easy Access',
      about_feat_3_desc: 'Simple, searchable interface to quickly find the information you need',

      // footer
      footer_quick: 'Quick Links',
      footer_link_all: 'All Categories',
      footer_link_emergency: 'Emergency Help',
      footer_link_about: 'About Us',
      footer_important: 'Important',
      footer_privacy: 'Privacy Policy',
      footer_terms: 'Terms of Service',
      footer_disclaimer: 'Disclaimer'
    },
    te: {
      logo: '🛡 మీ హక్కులను తెలుసుకోండి',
      nav_categories: 'వర్గాలు',
      nav_emergency: 'అత్యవసర సహాయం',
      nav_about: 'మన గురించి',
      nav_login: 'లాగిన్',
      hero_badge: '2024 నుండి పౌరులను శక్తివంతం చేయడం',
      hero_h1: 'మీ హక్కులను తెలుసుకోండి,\nమీ భవిష్యత్తును రక్షించుకోండి',
      hero_p: 'కానూను పరిరక్షణలు, హక్కులు మరియు అత్యవసర వనరుల గురించి పౌరులకు అవసరమైన సమాచారాన్ని అందించే సమగ్ర ప్లాట్‌ఫారమ్.',
      explore_btn: 'హక్కులను చూడండి',
      emergency_btn: 'అత్యవసర సహాయం',
      stats_domains: 'హక్కుల డొమైన్‌లు',
      stats_covered: 'కవర్ చేసిన హక్కులు',
      stats_resources: 'వనరులు',
      search_placeholder: 'హక్కులు, రక్షణలు, హెల్ప్‌లైన్లు లేదా చట్టసంబంధ సమాచారాన్ని వెతకండి...',
      search_btn: 'శోధించండి',
      ai_btn: 'ఏఐ సహాయకుడు',
      featured_rights: 'ప్రశంసించదగ్గ హక్కులు',
      featured_subtitle: 'అత్యధికంగా యాక్సెస్ చేయబడే హక్కులు మరియు పరిరక్షణలు',
      all_rights: 'అన్ని హక్కుల వర్గాలు',
      all_rights_sub: 'పౌరుల హక్కుల అన్ని డొమైన్‌లలో సమగ్ర కవరేజ్',
      about_title: 'ఈ ప్లాట్‌ఫారం గురించి',
      about_desc: 'Know Your Rights పౌరులకు వారి చట్టసంబంధ పరిరక్షణలు, హక్కులు మరియు అందుబాటులో ఉన్న వనరుల గురించి ముఖ్యమైన సమాచారం ఇవ్వడానికి రూపొందించబడిన సమగ్ర డిజిటల్ ప్లాట్‌ఫారం.',

      // emergency
      emergency_title: 'అత్యవసర సహాయం',
      emergency_sub: 'అత్యవసర సేవలుకు మరియు హెల్ప్‌లైన్లకు త్వరితమైన యాక్సెస్',
      em_card_police: 'పోలీస్ అత్యవసర పరిస్థితి',
      em_card_women: 'మహిళల హెల్ప్‌లైన్',
      em_card_cyber: 'సైబర్ క్రైమ్ హెల్ప్‌లైన్',
      em_card_ambulance: 'అంబులెన్స్ సేవలు',
      em_card_disaster: 'దుర్గటన సహాయం',
      em_card_available: '24/7 అందుబాటులో ఉంది',
      em_card_available2: '24/7 అందుబాటులో ఉంది',
      em_card_available3: '24/7 అందుబాటులో ఉంది',
      em_card_available4: '24/7 అందుబాటులో ఉంది',
      em_card_available5: '24/7 అందుబాటులో ఉంది',

      // featured
      featured_1_title: 'మహిళా హక్కులు',
      featured_1_desc: 'భద్రత, సమానత్వం మరియు గౌరవ పరిరక్షణలు',
      featured_1_link: 'మరిన్ని తెలుసుకోండి →',
      featured_2_title: 'సైబర్ & డిజిటల్ హక్కులు',
      featured_2_desc: 'ఆన్లైన్ భద్రత మరియు డిజిటల్ పరిరక్షణ',
      featured_2_link: 'మరిన్ని తెలుసుకోండి →',
      featured_3_title: 'గ్రాహక హక్కులు',
      featured_3_desc: 'మార్కెట్ న్యాయం మరియు పరిరక్షణ',
      featured_3_link: 'మరిన్ని తెలుసుకోండి →',
      featured_4_title: 'ఉద్యోగ & శ్రమ హక్కులు',
      featured_4_desc: 'ఉద్యోగి పరిరక్షణ మరియు న్యాయమైన వ్యవహారం',
      featured_4_link: 'మరిన్ని తెలుసుకోండి →',

      // rights cards (Telugu simplified)
      rights_1_title: 'స్త్రీ హక్కులు',
      rights_1_desc: 'భద్రత, సమానత్వం మరియు గౌరవ పరిరక్షణలు',
      rights_1_li1: 'పనించే ప్రదేశం పరిరక్షణ',
      rights_1_li2: 'గృహ హింస',
      rights_1_li3: 'యौन హింస',
      rights_1_li4: 'వివాహ/డైవోర్స్ హక్కులు',

      rights_2_title: 'సైబర్ & డిజిటల్ హక్కులు',
      rights_2_desc: 'ఆన్లైన్ భద్రత మరియు డిజిటల్ పరిరక్షణ',
      rights_2_li1: 'ఆన్లైన్ మోసాలు',
      rights_2_li2: 'గోప్యతా పరిరక్షణ',
      rights_2_li3: 'సైబర్ బుల్లీయింగ్',
      rights_2_li4: 'ఐడెంటిటీ చోరేచి',

      rights_3_title: 'సాంఘిక & చట్టపరమైన హక్కులు',
      rights_3_desc: 'మౌలిక పౌర పరిరక్షణలు',
      rights_3_li1: 'అరెస్ట్ & డిటెన్షన్',
      rights_3_li2: 'చట్టపరమైన ప్రాతినిధ్యం',
      rights_3_li3: 'భాషణ స్వాతంత్యం',
      rights_3_li4: 'RTI హక్కులు',

      rights_4_title: 'గ్రాహక హక్కులు',
      rights_4_desc: 'మార్కెట్ న్యాయం మరియు పరిరక్షణ',
      rights_4_li1: 'రీఫండ్ / మార్పిడి',
      rights_4_li2: 'వారంటీ క్లెయిమ్స్',
      rights_4_li3: 'దోషపూర్ణ ప్రకటనలు',
      rights_4_li4: 'ఉత్పత్తి భద్రత',

      rights_5_title: 'ఉద్యోగ & శ్రమ హక్కులు',
      rights_5_desc: 'ఉద్యోగి పరిరక్షణ మరియు న్యాయమైన వ్యహారం',
      rights_5_li1: 'కనీస జీతం',
      rights_5_li2: 'పని గంటలు',
      rights_5_li3: 'పనిఅంత భద్రత',
      rights_5_li4: 'సెలవులు',

      rights_6_title: 'విద్య & విద్యార్థి హక్కులు',
      rights_6_desc: 'శిక్షణాత్మక న్యాయం మరియు ప్రవేశం',
      rights_6_li1: 'రాగింగ్ వ్యతిరేకం',
      rights_6_li2: 'శిష్యవృత్తులు',
      rights_6_li3: 'న్యాయ పరీక్ష',
      rights_6_li4: 'ఫిర్యాదు పరిష్కారం',

      rights_7_title: 'శిశు రక్షణ హక్కులు',
      rights_7_desc: 'పిల్లల సంక్షేమం మరియు భద్రత',
      rights_7_li1: 'దుర్వినియోగం నుండి రక్షణ',
      rights_7_li2: 'బాల శ్రమ నిరోధన',
      rights_7_li3: 'విద్య హక్కులు',
      rights_7_li4: 'కిషోర న్యాయ వ్యవస్థ',

      rights_8_title: 'సీనియర్ شہری హక్కులు',
      rights_8_desc: 'వృద్ధుల పరిరక్షణ మరియు సంరక్షణ',
      rights_8_li1: 'నిర్వాహక సహాయం',
      rights_8_li2: 'ఆరోగ్య సేవలు',
      rights_8_li3: 'సంపत्ति పరిరక్షణ',

      rights_9_title: 'డిజిటల్ పాలన & పౌర హక్కులు',
      rights_9_desc: 'పౌరులు-సర్కార్ పరస్పర చర్యలు',
      rights_9_li1: 'RTI దాఖలు',
      rights_9_li2: 'పబ్లిక్ ఫిర్యాదు',
      rights_9_li3: 'ఆన్లైన్ సేవలు',
      rights_9_li4: 'ఓటింగ్ హక్కులు',

      rights_10_title: 'పర్యావరణ హక్కులు',
      rights_10_desc: 'శుభ్రమైన మరియు సురక్షిత పర్యావరణం',
      rights_10_li1: 'పాల్యూషన్ ఫిర్యాదులు',
      rights_10_li2: 'పబ్లిక్ హెల్త్ సమస్యలు',
      rights_10_li3: 'పర్యావరణ పరిరక్షణ',

      rights_11_title: 'ఆవాస & ఆస్తి హక్కులు',
      rights_11_desc: 'కొక్కిలి మరియు యజమాని పరిరక్షణ',
      rights_11_li1: 'టెనెంట్ హక్కులు',
      rights_11_li2: 'ఎవిక్షన్ రక్షణ',
      rights_11_li3: 'భూమి వివాదాలు',

      rights_12_title: 'ఆరోగ్య హక్కులు',
      rights_12_desc: 'వైద్య సేవలు & రోగి హక్కులు',
      rights_12_li1: 'తక్షణ చికిత్స',
      rights_12_li2: 'రోగి అంగీకారం',
      rights_12_li3: 'వైద్య NEGLIGENCE',

      rights_13_title: 'విత్త & బ్యాంకింగ్ హక్కులు',
      rights_13_desc: 'డబ్బు పరిరక్షణ మరియు పారదర్శకత',
      rights_13_li1: 'ఫ్రాడ్ పరిరక్షణ',
      rights_13_li2: 'బ్యాంక్ పారదర్శకత',
      rights_13_li3: 'లోన్ న్యాయత్వం',

      rights_14_title: 'రవాణ & ప్రయాణ హక్కులు',
      rights_14_desc: 'సురక్షిత ప్రయాణం మరియు ప్రయాణికుల పరిరక్షణ',
      rights_14_li1: 'ప్రయాణికుల భద్రత',
      rights_14_li2: 'టికెట్ రిఫండ్',
      rights_14_li3: 'సేవ ఫిర్యాదులు',

      rights_15_title: 'మానవ హక్కులు',
      rights_15_desc: 'ప్రాథమిక గౌరవం మరియు సమానత్వం',
      rights_15_li1: 'చట్టం ఎదురుగా సమానత్వం',
      rights_15_li2: 'స్వేచ్ఛ పరిరక్షణలు',
      rights_15_li3: 'విభేదన వ్యతిరేక',

      // about features
      about_feat_1_title: 'సమగ్ర కవరేజ్',
      about_feat_1_desc: '16 విభాగాలలో సమాచారాన్ని అందించడం',
      about_feat_2_title: 'చట్టపరమైన పరిరక్షణ',
      about_feat_2_desc: 'ప్రతి పౌరుడికి చట్టపరమైన మార్గదర్శకాలు',
      about_feat_3_title: 'సులభ ప్రవేశం',
      about_feat_3_desc: 'త్వరగా సమాచారం కనుగొనడానికి సరళమైన, శోధన అనుకూల ఇంటర్ఫేస్',

      // footer
      footer_quick: 'త్వరిత లింకులు',
      footer_link_all: 'అన్ని వర్గాలు',
      footer_link_emergency: 'అత్యవసర సహాయం',
      footer_link_about: 'మా గురించి',
      footer_important: ' ముఖ్యమైన',
      footer_privacy: 'గోప్యతా విధానం',
      footer_terms: 'సేవా నిబంధనలు',
      footer_disclaimer: 'డిస్క్లైమర్'
    }
  };

  function applyTranslation(lang) {
    // Handle data-i18n-key for elements
    document.querySelectorAll('[data-i18n-key]').forEach(el => {
      const key = el.getAttribute('data-i18n-key');
      const val = (translations[lang] && translations[lang][key]) || translations['en'][key] || '';
      if (!val) return;
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = val;
      } else if (el.tagName === 'BUTTON') {
        el.textContent = val;
      } else {
        if (typeof val === 'string' && val.indexOf('\n') !== -1) el.innerHTML = val.split('\n').join('<br/>');
        else el.innerText = val;
      }
    });
    // Handle data-i18n-placeholder for input placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = (translations[lang] && translations[lang][key]) || translations['en'][key] || '';
      if (val) el.placeholder = val;
    });
  }

  const langSelect = document.getElementById('languageSelect');
  if (langSelect) {
    const saved = localStorage.getItem('lang') || 'en';
    langSelect.value = saved;
    applyTranslation(saved);
    langSelect.addEventListener('change', (e) => {
      const v = e.target.value;
      localStorage.setItem('lang', v);
      applyTranslation(v);
    });
  } else {
    applyTranslation(localStorage.getItem('lang') || 'en');
  }

  const input = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");
  const aiBtn = document.getElementById("aiBtn");
  const resultsBox = document.getElementById("searchResults");

  if (!input || !searchBtn || !resultsBox) return;

  async function loadData() {
    // Try json-server API first (articles endpoint)
    try {
      const r = await fetch("http://localhost:3000/articles");
      if (r.ok) return r.json();
    } catch (e) {
      // ignore and fall back
    }
    // Then try local relative JSON
    const localPath = "../data/rights.json";
    try {
      const r = await fetch(localPath);
      if (r.ok) return r.json();
    } catch (e) {
      // ignore and fall back
    }
    // fallback to oldAPI if present
    try {
      const r2 = await fetch("http://localhost:3000/rights");
      if (r2.ok) return r2.json();
    } catch (e) {
      console.warn("No articles data available");
    }
    return [];
  }

  function scoreMatch(item, q) {
    let score = 0;
    const t = item.title.toLowerCase();
    const d = item.description.toLowerCase();
    if (t === q) score += 50;
    if (t.includes(q)) score += 30;
    if (d.includes(q)) score += 10;
    for (const k of item.keywords || []) {
      const kk = k.toLowerCase();
      if (kk === q) score += 20;
      else if (kk.includes(q)) score += 8;
    }
    return score;
  }

  function highlight(text, q) {
    if (!q) return text;
    const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig");
    return text.replace(re, match => `<mark>${match}</mark>`);
  }

  async function performSearch() {
    const query = input.value.toLowerCase().trim();
    resultsBox.innerHTML = "";

    if (query.length < 2) {
      resultsBox.style.display = "none";
      return;
    }

    try {
      const data = await loadData();

      const matches = data
        .map(item => ({ item, score: scoreMatch(item, query) }))
        .filter(x => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 10);

      if (matches.length === 0) {
        resultsBox.innerHTML = `
          <div class="search-item no-result">
            No results found for "<b>${query}</b>"
          </div>`;
      } else {
        matches.forEach(({ item }) => {
          const div = document.createElement("div");
          div.className = "search-item";
          div.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: start;">
              <div>
                <h4>${highlight(item.title, query)}</h4>
                <p>${highlight(item.description, query)}</p>
              </div>
              ${item.article ? `<span style="background: #f0f0f0; padding: 4px 12px; border-radius: 4px; font-size: 12px; white-space: nowrap; margin-left: 12px; color: #666; font-weight: 500;">${item.article}</span>` : ''}
            </div>
          `;
          div.addEventListener("click", () => {
            if (item.page) window.location.href = item.page;
          });
          resultsBox.appendChild(div);
        });
      }

      resultsBox.style.display = "block";
    } catch (err) {
      console.error("Search error:", err);
    }
  }

  // AI helper: sends query to /ai (backend) with context from local data
  async function askAI() {
    const q = input.value.trim();
    if (!q) return alert("Please enter a question for AI Assist.");
    
    // Show loading state
    resultsBox.innerHTML = '<div class="search-item ai-loading">Finding the best answer...</div>';
    resultsBox.style.display = "block";
    
    // First: find relevant context from local database
    const data = await loadData();
    const matches = data
      .map(item => ({ item, score: scoreMatch(item, q) }))
      .filter(x => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
    
    // Build context from local knowledge
    let context = "";
    if (matches.length > 0) {
      context = "Based on our legal rights database:\n\n";
      matches.forEach(({ item }) => {
        context += `- ${item.article || 'Right'}: ${item.title}: ${item.description}\n`;
      });
      context += "\n";
    }
    
    // Create a smarter prompt with context
    const smartPrompt = `I'm asking about legal and citizen rights. ${context}Question: ${q}\n\nPlease provide a clear, practical answer about this legal right. Be specific and mention relevant protections or steps if applicable.`;
    
    try {
      // Try Express AI proxy on 3001 first
      let res = await fetch("http://localhost:3001/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: smartPrompt })
      });
      
      if (!res.ok) {
        // try json-server
        res = await fetch("http://localhost:3000/ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt: smartPrompt })
        });
      }

      if (res.ok) {
        const json = await res.json();
        const ans = json.answer || json.choices?.[0]?.message?.content || JSON.stringify(json);
        
        resultsBox.innerHTML = '';
        
        // Show relevant search results first
        if (matches.length > 0) {
          const resultsTitle = document.createElement('div');
          resultsTitle.className = 'search-results-title';
          resultsTitle.innerHTML = '<p style="padding: 8px 20px; font-size: 12px; color: #999; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px;">Relevant Topics</p>';
          resultsBox.appendChild(resultsTitle);
          
          matches.forEach(({ item }) => {
            const div = document.createElement("div");
            div.className = "search-item";
            div.innerHTML = `
              <div style="display: flex; justify-content: space-between; align-items: start;">
                <div>
                  <h4>${item.title}</h4>
                  <p>${item.description}</p>
                </div>
                ${item.article ? `<span style="background: #f0f0f0; padding: 4px 12px; border-radius: 4px; font-size: 12px; white-space: nowrap; margin-left: 12px; color: #666; font-weight: 500;">${item.article}</span>` : ''}
              </div>
            `;
            resultsBox.appendChild(div);
          });
        }
        
        // Clean up AI answer: remove "(Mocked)", "Question:", and "applicable" text
        let cleanAns = ans
          .replace(/^\(Mocked\)\s*/i, '')
          .replace(/Question:\s*[^\n]*/i, '')
          .replace(/\.\s*For real AI responses.*$/s, '.')
          .replace(/[^]*?applicable\.?\s*/gi, '')
          .trim();
        
        // Format AI answer with styled sections
        const sections = cleanAns.split(/\n\n+/);
        let formattedHTML = '<h4>📚 AI Expert Answer</h4>';
        
        sections.forEach(section => {
          if (section.includes('**Brief Explanation**')) {
            const content = section.replace(/\*\*Brief Explanation\*\*[\s:]*/, '').trim();
            formattedHTML += `<div style="background: #f0f9ff; padding: 12px 16px; border-left: 4px solid #2563eb; margin: 12px 0; border-radius: 4px;"><strong style="color: #1e40af;">💡 Brief Explanation</strong><p style="margin: 8px 0 0 0; color: #1e3a8a;">${content}</p></div>`;
          } else if (section.includes('**Real-Life Examples**')) {
            const content = section.replace(/\*\*Real-Life Examples\*\*[\s:]*/, '').trim();
            const examples = content.split('\n').filter(l => l.trim()).map(ex => ex.replace(/^[•\-]\s*/, ''));
            const examplesHTML = examples.map(ex => `<li style="margin: 8px 0; color: #064e3b;">${ex}</li>`).join('');
            formattedHTML += `<div style="background: #f0fdf4; padding: 12px 16px; border-left: 4px solid #10b981; margin: 12px 0; border-radius: 4px;"><strong style="color: #047857;">✓ Real-Life Examples</strong><ul style="margin: 8px 0 0 0; padding-left: 20px;">${examplesHTML}</ul></div>`;
          } else if (section.includes('**What You Can Do**')) {
            const content = section.replace(/\*\*What You Can Do\*\*[\s:]*/, '').trim();
            const steps = content.split('\n').filter(l => l.trim()).map(step => step.replace(/^[•\-]\s*/, ''));
            const stepsHTML = steps.map(step => `<li style="margin: 8px 0; color: #7c2d12;">${step}</li>`).join('');
            formattedHTML += `<div style="background: #fffbeb; padding: 12px 16px; border-left: 4px solid #f59e0b; margin: 12px 0; border-radius: 4px;"><strong style="color: #92400e;">👉 What You Can Do</strong><ul style="margin: 8px 0 0 0; padding-left: 20px;">${stepsHTML}</ul></div>`;
          }
        });
        
        // Show AI answer
        const aiDiv = document.createElement('div');
        aiDiv.className = 'search-item ai-result';
        aiDiv.innerHTML = `
          ${formattedHTML}
          <div class="ai-footer">
            <button class="ai-copy-btn" data-text="${cleanAns.replace(/"/g, '&quot;').replace(/\n/g, ' ')}">📋 Copy</button>
            <span style="font-size: 11px; opacity: 0.7;">Powered by ChatGPT</span>
          </div>
        `;
        
        // Add copy functionality
        const copyBtn = aiDiv.querySelector('.ai-copy-btn');
        copyBtn.addEventListener('click', async (e) => {
          e.stopPropagation();
          try {
            await navigator.clipboard.writeText(cleanAns);
            copyBtn.textContent = '✅ Copied!';
            copyBtn.classList.add('copied');
            setTimeout(() => {
              copyBtn.textContent = '📋 Copy';
              copyBtn.classList.remove('copied');
            }, 2000);
          } catch (err) {
            console.error('Copy failed:', err);
          }
        });
        
        resultsBox.appendChild(aiDiv);
        resultsBox.style.display = "block";
        return;
      }
    } catch (e) {
      console.warn("AI backend not available:", e);
    }

    // Fallback: show top local matches and set up hint
    resultsBox.innerHTML = '';
    
    // Show relevant results from database
    if (matches.length > 0) {
      const resultsTitle = document.createElement('div');
      resultsTitle.className = 'search-results-title';
      resultsTitle.innerHTML = '<p style="padding: 8px 20px; font-size: 12px; color: #999; font-weight: 500; text-transform: uppercase; letter-spacing: 0.5px;">Related Topics from Database</p>';
      resultsBox.appendChild(resultsTitle);
      
      matches.forEach(({ item }) => {
        const div = document.createElement("div");
        div.className = "search-item";
        div.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: start;">
            <div>
              <h4>${item.title}</h4>
              <p>${item.description}</p>
            </div>
            ${item.article ? `<span style="background: #f0f0f0; padding: 4px 12px; border-radius: 4px; font-size: 12px; white-space: nowrap; margin-left: 12px; color: #666; font-weight: 500;">${item.article}</span>` : ''}
          </div>
        `;
        resultsBox.appendChild(div);
      });
    }
    
    const hint = document.createElement("div");
    hint.className = "search-item ai-hint";
    hint.innerHTML = `<p><strong>⚡ Enhanced mode available:</strong> Start Express server (<code>npm start</code>) with <code>OPENAI_API_KEY</code> to get AI-powered legal guidance on top of these results.</p>`;
    resultsBox.appendChild(hint);
    resultsBox.style.display = "block";
  }

  // 🔘 BUTTON CLICK
  searchBtn.addEventListener("click", e => {
    e.preventDefault();
    performSearch();
  });

  // AI button
  if (aiBtn) aiBtn.addEventListener("click", e => { e.preventDefault(); askAI(); });

  // ⌨️ ENTER KEY
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      performSearch();
    }
  });

  // ❌ CLOSE WHEN CLICK OUTSIDE
  document.addEventListener("click", e => {
    if (!e.target.closest(".search-section")) {
      resultsBox.style.display = "none";
    }
  });

});
