import { analyticsCookieDays, analyticsCookies, cookiePrefix, measurementId, preferenceKey, preferenceMonths } from '../config/analytics.js';

const banner = document.querySelector('[data-cookie-banner]');
const preferences = banner.querySelector('[data-cookie-preferences]');
const mainActions = banner.querySelector('[data-cookie-main-actions]');
const analytics = preferences.elements.analytics;
const isLive = location.origin === banner.dataset.siteOrigin;
const analyticsDisabled = 'ga-disable-' + measurementId;
const advertisingDenied = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };

let gtag;
let returnFocusTo;

function readChoice() {
  try {
    const preference = JSON.parse(localStorage.getItem(preferenceKey));
    if (preference?.version === 1 && typeof preference.analytics === 'boolean' &&
        Number.isFinite(preference.updatedAt) && preference.updatedAt <= Date.now()) {
      const expiration = new Date(preference.updatedAt);
      const day = expiration.getUTCDate();
      expiration.setUTCMonth(expiration.getUTCMonth() + preferenceMonths);
      if (expiration.getUTCDate() !== day) expiration.setUTCDate(0);
      if (Date.now() < expiration.getTime()) return preference.analytics;
    }
    localStorage.removeItem(preferenceKey);
  } catch {
    // When storage is unavailable or invalid, ask again and keep Analytics off.
  }
  return null;
}

function applyChoice(allowed) {
  if (!isLive) return;
  window[analyticsDisabled] = allowed !== true;

  if (allowed !== true) {
    for (const name of analyticsCookies) {
      const expiration = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax';
      document.cookie = expiration;
      document.cookie = expiration + '; Domain=' + location.hostname;
    }
    return;
  }

  if (gtag) {
    gtag('consent', 'update', { ...advertisingDenied, analytics_storage: 'granted' });
    return;
  }

  // Basic consent mode: the Google tag and its queue exist only after acceptance.
  window.dataLayer = window.dataLayer || [];
  gtag = function () { window.dataLayer.push(arguments); };
  window.gtag = gtag;
  // Set cookie scope before the tag initializes and applies its domain defaults.
  gtag('set', {
    cookie_domain: location.hostname,
    cookie_prefix: cookiePrefix,
    cookie_expires: analyticsCookieDays * 86400,
    cookie_update: false,
    cookie_flags: 'SameSite=Lax;Secure',
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname,
  });
  gtag('consent', 'default', { ...advertisingDenied, analytics_storage: 'denied' });
  gtag('consent', 'update', { ...advertisingDenied, analytics_storage: 'granted' });
  gtag('js', new Date());
  gtag('config', measurementId);

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
  document.head.appendChild(script);
}

let choice = readChoice();
banner.hidden = choice !== null;
applyChoice(choice);

function showPreferences() {
  analytics.checked = choice === true;
  banner.hidden = false;
  preferences.hidden = false;
  mainActions.hidden = true;
  analytics.focus();
}

function saveChoice(allowed) {
  choice = allowed;
  try {
    localStorage.setItem(preferenceKey, JSON.stringify({ version: 1, analytics: allowed, updatedAt: Date.now() }));
  } catch {
    // The preference still applies for this page.
  }
  applyChoice(allowed);
  banner.hidden = true;
  preferences.hidden = true;
  mainActions.hidden = false;
  returnFocusTo?.focus({ preventScroll: true });
  returnFocusTo = undefined;
}

banner.querySelector('[data-cookie-action="accept"]').addEventListener('click', () => saveChoice(true));
banner.querySelectorAll('[data-cookie-action="deny"]').forEach((button) => {
  button.addEventListener('click', () => saveChoice(false));
});
const customize = banner.querySelector('[data-cookie-action="customize"]');
customize.addEventListener('click', showPreferences);
banner.querySelector('[data-cookie-action="back"]').addEventListener('click', () => {
  preferences.hidden = true;
  mainActions.hidden = false;
  customize.focus();
});
preferences.addEventListener('submit', (event) => {
  event.preventDefault();
  saveChoice(analytics.checked);
});

document.querySelectorAll('[data-open-cookie-preferences]').forEach((button) => {
  button.addEventListener('click', () => {
    returnFocusTo = button;
    showPreferences();
  });
});

window.addEventListener('storage', (event) => {
  if (event.key !== preferenceKey && event.key !== null) return;
  const updatedChoice = readChoice();
  if (updatedChoice === choice) return;
  choice = updatedChoice;
  analytics.checked = choice === true;
  applyChoice(choice);
  banner.hidden = choice !== null;
});
