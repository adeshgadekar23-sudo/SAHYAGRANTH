/* ==========================================================================
   THE GRAND CINEMATIC 3D LIBRARY — TRILINGUAL ENGINE (PHASE 7)
   Supports English (en), Hindi (hi), and Marathi (mr)
   ========================================================================== */

window.GCLTranslations = {
  en: {
    brand: "Grand 3D Library",
    nav_home: "Home",
    nav_explore: "Explore Books",
    nav_categories: "Categories",
    nav_indian_history: "Indian History",
    nav_my_library: "My Library",
    nav_reading_room: "Reading Room",
    nav_about: "About",
    nav_contact: "Contact",
    side_hub: "Library Hub",
    side_dashboard: "Dashboard",
    side_all_books: "All Books",
    side_categories: "Categories",
    cat_psych: "Psychology",
    cat_money: "Money & Finance",
    cat_edu: "Education",
    cat_life: "Lifestyle",
    cat_shivaji: "Shivaji Maharaj",
    cat_maratha: "Maratha Empire",
    cat_india: "History of India",
    side_reading: "My Reading",
    side_saved: "Saved Books",
    side_borrowed: "Borrowed Books",
    side_history: "Reading History",
    side_system: "Account & System",
    side_login: "Member Login",
    side_admin: "Admin Dashboard",
    side_settings: "Settings",
    creator_credit: "Created & Designed by Adesh Gadekar",
    lang_notice: ""
  },
  hi: {
    brand: "भव्य 3D पुस्तकालय",
    nav_home: "मुख्य पृष्ठ",
    nav_explore: "पुस्तकें खोजें",
    nav_categories: "श्रेणियाँ",
    nav_indian_history: "भारतीय इतिहास",
    nav_my_library: "मेरा पुस्तकालय",
    nav_reading_room: "वाचन कक्ष",
    nav_about: "परिचय",
    nav_contact: "संपर्क",
    side_hub: "पुस्तकालय केंद्र",
    side_dashboard: "डैशबोर्ड",
    side_all_books: "सभी पुस्तकें",
    side_categories: "श्रेणियाँ",
    cat_psych: "मनोविज्ञान",
    cat_money: "धन और वित्त",
    cat_edu: "शिक्षा",
    cat_life: "जीवनशैली",
    cat_shivaji: "छत्रपति शिवाजी महाराज",
    cat_maratha: "मराठा साम्राज्य",
    cat_india: "भारत का इतिहास",
    side_reading: "मेरा पठन",
    side_saved: "सहेजी गई पुस्तकें",
    side_borrowed: "उधार ली गई पुस्तकें",
    side_history: "पठन इतिहास",
    side_system: "खाता और सिस्टम",
    side_login: "सदस्य लॉगिन",
    side_admin: "एडमिन डैशबोर्ड",
    side_settings: "सेटिंग्स",
    creator_credit: "रचना एवं डिज़ाइन: आदेश गाडेकर (Adesh Gadekar)",
    lang_notice: "इंटरफ़ेस हिन्दी में प्रदर्शित है। मूल ऐतिहासिक पुस्तकें अपनी मूल भाषा में सुरक्षित रखी गई हैं।"
  },
  mr: {
    brand: "भव्य 3D ग्रंथालय",
    nav_home: "मुख्यपृष्ठ",
    nav_explore: "पुस्तके शोधा",
    nav_categories: "विभाग",
    nav_indian_history: "भारतीय इतिहास",
    nav_my_library: "माझे ग्रंथालय",
    nav_reading_room: "वाचन कक्ष",
    nav_about: "माहिती",
    nav_contact: "संपर्क",
    side_hub: "ग्रंथालय केंद्र",
    side_dashboard: "डॅशबोर्ड",
    side_all_books: "सर्व पुस्तके",
    side_categories: "विभाग",
    cat_psych: "मानसशास्त्र",
    cat_money: "अर्थ व वित्त",
    cat_edu: "शिक्षण",
    cat_life: "जीवनशैली",
    cat_shivaji: "छत्रपती शिवाजी महाराज",
    cat_maratha: "मराठा साम्राज्य",
    cat_india: "भारताचा इतिहास",
    side_reading: "माझे वाचन",
    side_saved: "जतन केलेली पुस्तके",
    side_borrowed: "घेतलेली पुस्तके",
    side_history: "वाचन इतिहास",
    side_system: "खाते आणि प्रणाली",
    side_login: "सदस्य लॉगिन",
    side_admin: "अ‍ॅडमिन डॅशबोर्ड",
    side_settings: "सेटिंग्ज",
    creator_credit: "निर्मिती व डिझाइन: आदेश गाडेकर (Adesh Gadekar)",
    lang_notice: "इंटरफेस मराठीत प्रदर्शित आहे. मूळ ऐतिहासिक ग्रंथ त्यांच्या मूळ भाषेत जतन केलेले आहेत."
  }
};

window.applyGCLanguage = function applyGCLanguage(langCode) {
  const dict = window.GCLTranslations[langCode] || window.GCLTranslations.en;
  document.documentElement.lang = langCode;

  if (langCode === "hi" || langCode === "mr") {
    document.body.style.fontFamily = "var(--font-devanagari), var(--font-ui)";
  } else {
    document.body.style.fontFamily = "";
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  // Show clean notice when Devanagari UI is active
  let banner = document.getElementById("gcl-lang-notice");
  if (dict.lang_notice) {
    if (!banner) {
      banner = document.createElement("div");
      banner.id = "gcl-lang-notice";
      banner.style.cssText =
        "padding:0.45rem 1.25rem; font-size:0.8rem; text-align:center; background:rgba(217,115,26,0.14); border-bottom:1px solid rgba(201,162,75,0.28); color:var(--color-gold-bright);";
      const mainWrap = document.querySelector(".app-main");
      if (mainWrap) mainWrap.prepend(banner);
    }
    banner.textContent = dict.lang_notice;
  } else if (banner) {
    banner.remove();
  }
};

// Apply saved language immediately on load
(function initSavedLanguage() {
  try {
    const saved = localStorage.getItem("gcl_language") || "en";
    window.applyGCLanguage(saved);
  } catch (e) {}
})();
