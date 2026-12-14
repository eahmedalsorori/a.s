/**
 * Site Operating Script — Ahmed Abdullah Al-Sorori
 * Portfolio: https://eahmedalsorori.vercel.app/
 * LinkedIn: https://www.linkedin.com/in/eahmed-alsorori
 * GitHub: https://github.com/eahmedalsorori
 * Email: ahmedalsarori881@gmail.com
 */

const PORTFOLIO_URL = 'https://eahmedalsorori.vercel.app/';
const LINKEDIN_PROFILE_URL = 'https://www.linkedin.com/in/eahmed-alsorori';

// Retrieve saved language or default to English ('en')
let currentLang = localStorage.getItem('site_lang') || 'en';

document.addEventListener("DOMContentLoaded", () => {
    const html = document.getElementById('html-root') || document.documentElement;
    const langBtnText = document.getElementById('lang-btn-text');

    // 1. Apply default or saved language (English default)
    if (html) {
        html.setAttribute('lang', currentLang);
        html.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
        if (langBtnText) {
            langBtnText.innerText = currentLang === 'en' ? 'AR' : 'EN';
        }
        updatePageLanguage();
    }

    // 2. Apply saved theme (Dark Mode)
    const savedTheme = localStorage.getItem('site_theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        html.classList.add('dark');
    } else {
        html.classList.remove('dark');
    }
});

function toggleLanguage() {
    const html = document.getElementById('html-root') || document.documentElement;
    const langBtnText = document.getElementById('lang-btn-text');

    currentLang = currentLang === 'en' ? 'ar' : 'en';

    // Save selected language in localStorage
    localStorage.setItem('site_lang', currentLang);

    if (currentLang === 'en') {
        html.setAttribute('lang', 'en');
        html.setAttribute('dir', 'ltr');
        if (langBtnText) langBtnText.innerText = 'AR';
    } else {
        html.setAttribute('lang', 'ar');
        html.setAttribute('dir', 'rtl');
        if (langBtnText) langBtnText.innerText = 'EN';
    }

    updatePageLanguage();
}

function updatePageLanguage() {
    // Update all elements with data-lang-en / data-lang-ar attributes
    document.querySelectorAll('[data-lang-en], [data-lang-ar]').forEach(el => {
        const text = el.getAttribute(`data-lang-${currentLang}`);
        if (text) {
            if (el.tagName === 'TITLE') {
                document.title = text;
            } else {
                el.innerText = text;
            }
        }
    });

    // Keep canonical and Open Graph URLs synchronized with the new site URL
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && canonical.href.includes('eahmedalsorori.github.io')) {
        canonical.href = PORTFOLIO_URL;
    }

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl && (!ogUrl.content || ogUrl.content === 'eahmedalsorori.vercel.app')) {
        ogUrl.content = PORTFOLIO_URL;
    }

    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) {
        ogLocale.content = currentLang === 'ar' ? 'ar_YE' : 'en_US';
    }
}

function toggleDarkMode() {
    const html = document.getElementById('html-root') || document.documentElement;
    html.classList.toggle('dark');

    if (html.classList.contains('dark')) {
        localStorage.setItem('site_theme', 'dark');
    } else {
        localStorage.setItem('site_theme', 'light');
    }
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
    }
}

/** =========================================== Start -> Services Modal =========================================== */

function openServiceModal(enTitle, arTitle, enOrArDesc, arDescOptional) {
    const modal = document.getElementById('serviceModal');
    const modalContent = document.getElementById('modalContent');
    const titleEl = document.getElementById('modalTitle');
    const descEl = document.getElementById('modalDescription');

    const isAr = currentLang === 'ar' || document.documentElement.getAttribute('dir') === 'rtl';
    const resolvedArDesc = arDescOptional || enOrArDesc;
    const resolvedEnDesc = arDescOptional ? enOrArDesc : enOrArDesc;

    if (titleEl) {
        titleEl.innerText = isAr ? (arTitle || enTitle) : (enTitle || arTitle);
    }

    if (descEl) {
        descEl.innerText = isAr ? resolvedArDesc : resolvedEnDesc;
    }

    if (modal && modalContent) {
        modal.classList.remove('hidden');
        setTimeout(() => {
            modal.classList.remove('opacity-0');
            modalContent.classList.remove('scale-95');
            modalContent.classList.add('scale-100');
        }, 10);
    }
}

function closeServiceModal() {
    const modal = document.getElementById('serviceModal');
    const modalContent = document.getElementById('modalContent');

    if (modal && modalContent) {
        modal.classList.add('opacity-0');
        modalContent.classList.remove('scale-100');
        modalContent.classList.add('scale-95');
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
    }
}

// Close modal when clicking outside the box
window.addEventListener('click', function (event) {
    const modal = document.getElementById('serviceModal');
    if (modal && event.target === modal) {
        closeServiceModal();
    }
});

/** =========================================== End -> Services Modal =========================================== */
