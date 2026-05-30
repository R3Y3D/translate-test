import enTranslations from './locales/en.json';
import msTranslations from './locales/ms.json';

// Group translations into a single dictionary object
const languages = {
  en: enTranslations,
  ms: msTranslations
};

// Function to update DOM elements based on selected language
function setLanguage(lang) {
  document.getElementById('policy-title').innerText = languages[lang].title;
  document.getElementById('policy-intro').innerText = languages[lang].intro;
  document.getElementById('policy-contact').innerText = languages[lang].contact;
  
  // Save preference to localStorage so it persists when page reloads
  localStorage.setItem('preferredLang', lang);
  document.documentElement.lang = lang;
}

// Event Listeners for buttons
document.getElementById('btn-en').addEventListener('click', () => setLanguage('en'));
document.getElementById('btn-ms').addEventListener('click', () => setLanguage('ms'));

// Initialization: Load saved language or default to English
const savedLang = localStorage.getItem('preferredLang') || 'en';
setLanguage(savedLang);