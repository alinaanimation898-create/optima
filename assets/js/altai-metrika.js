/*
 * altai-metrika.js - Yandex.Metrika for pages without an inline loader (en, ar, avito, partner).
 * - Loads the counter only after analytics consent (altai-consent.js must be on the page).
 * - Goals: click_telegram, click_whatsapp, click_email, click_phone, cta_<data-cta>,
 *   lead_trial (form with data-ao-goal), or AltaiMetrika.goal(name).
 * - Form fields get ym-disable-keys: Webvisor never records what visitors type (partner form has a password).
 */
(function () {
  'use strict';
  var ID = 115249583, on = false;

  function maskFields() {
    document.querySelectorAll('input,textarea').forEach(function (f) { f.classList.add('ym-disable-keys'); });
  }
  function load() {
    if (on) return; on = true;
    maskFields();
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); }; m[i].l = 1 * new Date();
      for (var j = 0; j < document.scripts.length; j++) { if (document.scripts[j].src === r) return; }
      k = e.createElement(t); a = e.getElementsByTagName(t)[0]; k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
    })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js?id=' + ID, 'ym');
    window.ym(ID, 'init', { ssr: true, webvisor: true, clickmap: true, referrer: document.referrer, url: location.href, accurateTrackBounce: true, trackLinks: true });
  }
  function goal(name, params) {
    try { if (on && window.ym) window.ym(ID, 'reachGoal', name, params || {}); } catch (e) {}
  }
  /* Resolves when the goal is sent, or after 600 ms, or at once without consent: use before a redirect. */
  function goalWait(name, params) {
    return new Promise(function (done) {
      if (!on || !window.ym) return done();
      setTimeout(done, 600);
      try { window.ym(ID, 'reachGoal', name, params || {}, done); } catch (e) { done(); }
    });
  }
  window.AltaiMetrika = { goal: goal, goalWait: goalWait };

  document.addEventListener('altai:cookie-consent', function (e) { if (e.detail && e.detail.analytics) load(); });
  function init() { if (window.AltaiConsent && window.AltaiConsent.analyticsAllowed()) load(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  document.addEventListener('focusin', function (e) {
    if (e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) e.target.classList.add('ym-disable-keys');
  }, true);
  document.addEventListener('click', function (e) {
    if (!e.target || !e.target.closest) return;
    var c = e.target.closest('[data-cta]'); if (c) goal('cta_' + c.getAttribute('data-cta').replace(/^cta_/, ''));
    var l = e.target.closest('a[href]'); if (!l) return;
    var h = l.getAttribute('href');
    if (/t\.me\//.test(h)) goal('click_telegram');
    else if (/wa\.me\//.test(h)) goal('click_whatsapp');
    else if (/^mailto:/.test(h)) goal('click_email');
    else if (/^tel:/.test(h)) goal('click_phone');
  });
  document.addEventListener('submit', function (e) {
    var g = e.target && e.target.getAttribute && e.target.getAttribute('data-ao-goal');
    if (g) goal(g, { page: location.pathname });
  });
})();
