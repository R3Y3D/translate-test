import en from './locales/en.json';
import ms from './locales/ms.json';

const dictionary = { en, ms };

function applyLanguage(lang) {
  // 1. Save it to the browser's notepad
  localStorage.setItem('siteLanguage', lang);
  document.documentElement.lang = lang;

  // 2. Safely translate elements IF they exist on the current page
  const updateText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.innerText = text;
  };

  // Home Page Elements
  updateText('policy-title', dictionary[lang].homeTitle);
  updateText('policy-intro', dictionary[lang].homeIntro);

  // About Page Elements
  updateText('about-title', dictionary[lang].aboutTitle);
  updateText('about-desc', dictionary[lang].aboutDesc);
}

// 3. The "On Load" trigger (happens every time ANY page is opened)
const savedLang = localStorage.getItem('siteLanguage') || 'en'; // Defaults to English
applyLanguage(savedLang);

// 4. Attach clicks to all language buttons on the current page
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    applyLanguage(e.target.getAttribute('data-lang'));
  });
});