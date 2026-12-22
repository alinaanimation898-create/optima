/*
 * altai-consent.js - consent checkboxes in public forms + cookie notice.
 * - Adds a REQUIRED personal-data consent checkbox (unchecked by default) and an OPTIONAL
 *   ad-mailing checkbox (unchecked) to #trialForm, #cfgTrialForm and #form-apply.
 * - Blocks submit while the required box is unchecked (capture phase, runs before inline onsubmit).
 * - Cookie notice: stores the choice in cookie altai_cookie_consent (365 days).
 * API: AltaiConsent.analyticsAllowed(); load analytics (Yandex.Metrika etc.) only when it is true.
 */
(function () {
  'use strict';
  var COOKIE = 'altai_cookie_consent';
  var base = (document.currentScript && document.currentScript.src || '').replace(/assets\/js\/.*$/, '');
  if (!base) base = location.origin + '/';
  /* Texts by <html lang>; the legal documents themselves exist only in Russian. {x}..{/x} are links. */
  var TEXT = {
    ru: {
      consent: 'Согласен(-на) на обработку персональных данных в соответствии с {policy}Политикой{/policy} и {doc}текстом согласия{/doc}',
      mailing: 'Хочу получать новости и предложения (необязательно, {doc}условия{/doc})',
      aria: 'Использование cookie',
      notice: 'Сайт использует cookie для работы чата, учёта партнёрской ссылки и (с вашего согласия) статистики. Подробнее в {doc}Политике cookie{/doc}.',
      necessary: 'Только необходимые', all: 'Принять'
    },
    en: {
      consent: 'I agree to the processing of my personal data under the {policy}Privacy Policy{/policy} and the {doc}consent terms{/doc} (in Russian)',
      mailing: 'Send me news and offers (optional, {doc}terms in Russian{/doc})',
      aria: 'Use of cookies',
      notice: 'This site uses cookies to run the chat, credit partner links and, with your consent, collect statistics. See the {doc}Cookie Policy{/doc} (in Russian).',
      necessary: 'Necessary only', all: 'Accept'
    },
    ar: {
      consent: 'أوافق على معالجة بياناتي الشخصية وفقاً لـ{policy}سياسة الخصوصية{/policy} و{doc}نص الموافقة{/doc} (بالروسية)',
      mailing: 'أرغب في تلقي الأخبار والعروض (اختياري، {doc}الشروط بالروسية{/doc})',
      aria: 'استخدام ملفات تعريف الارتباط',
      notice: 'يستخدم الموقع ملفات تعريف الارتباط (cookie) لتشغيل الدردشة واحتساب روابط الشركاء، وللإحصاءات بعد موافقتك. التفاصيل في {doc}سياسة ملفات تعريف الارتباط{/doc} (بالروسية).',
      necessary: 'الضرورية فقط', all: 'قبول'
    }
  };
  var T = TEXT[(document.documentElement.lang || 'ru').slice(0, 2)] || TEXT.ru;
  function fill(s, links) {
    return s.replace(/\{(\w+)\}(.*?)\{\/\1\}/g, function (_, k, label) { return links[k] + label + '</a>'; });
  }
  var F = {
    policy: base + 'privacy.html',
    policyDocx: base + 'files/3__Политика_обработки_персональных_данных.docx',
    consent: base + 'files/5__Согласие_на_обработку_персональных_данных.docx',
    mailing: base + 'files/6__Согласие_на_рекламную_рассылку.docx',
    cookies: base + 'cookie.html',
    cookiesDocx: base + 'files/4__Политика_обработки_файлов_cookie.docx'
  };

  function getCookie() {
    var m = document.cookie.match(new RegExp('(?:^|; )' + COOKIE + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : '';
  }
  function setCookie(v) {
    document.cookie = COOKIE + '=' + encodeURIComponent(v) + '; Max-Age=' + 365 * 86400 + '; Path=/; SameSite=Lax' +
      (location.hostname.slice(-12) === 'altaiweb.online' ? '; Domain=.altaiweb.online' : '');
  }
  window.AltaiConsent = { analyticsAllowed: function () { return getCookie() === 'all'; } };

  /* ---------- consent checkboxes ---------- */
  var THEME = {
    trialForm:    { text: 'text-xs text-sky-100', link: 'underline hover:text-white' },
    cfgTrialForm: { text: 'text-xs text-slate-600', link: 'underline text-sky-700 hover:text-sky-900' },
    'form-apply': { text: 'text-xs text-slate-600', link: 'underline text-sky-700 hover:text-sky-900' }
  };
  function row(id, name, required, html, t) {
    return '<label class="flex items-start gap-2.5 ' + t.text + ' cursor-pointer select-none text-left">' +
      '<input type="checkbox" id="' + id + '" name="' + name + '"' + (required ? ' required' : '') +
      ' class="mt-0.5 rounded text-sky-600 focus:ring-sky-300 w-4 h-4 shrink-0"><span>' + html + '</span></label>';
  }
  function inject(form) {
    if (!form || form.querySelector('[data-altai-consent]')) return;
    var t = THEME[form.id] || THEME.cfgTrialForm, p = form.id;
    var box = document.createElement('div');
    box.setAttribute('data-altai-consent', '1');
    box.className = 'space-y-2 pt-1 text-left';
    box.innerHTML =
      row(p + '-consent', 'consent', true,
        fill(T.consent, { policy: '<a href="' + F.policy + '" class="' + t.link + '">', doc: '<a href="' + F.consent + '" download class="' + t.link + '">' }), t) +
      row(p + '-mailing', 'mailing_consent', false,
        '<span class="opacity-90">' + fill(T.mailing, { doc: '<a href="' + F.mailing + '" download class="' + t.link + '">' }) + '</span>', t);
    var btn = form.querySelector('button[type="submit"], [id$="SubmitBtn"], #p-submit');
    var anchor = btn ? (btn.closest('div') && btn.closest('div').parentNode === form ? btn.closest('div') : btn) : null;
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor); else form.appendChild(box);
  }
  function initForms() { ['trialForm', 'cfgTrialForm', 'form-apply'].forEach(function (id) { inject(document.getElementById(id)); }); }

  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || !THEME[f.id]) return;
    var c = f.querySelector('input[name="consent"]');
    if (c && !c.checked) {
      e.preventDefault(); e.stopImmediatePropagation();
      c.focus();
      if (c.reportValidity) c.reportValidity();
    }
  }, true);

  /* ---------- cookie notice ---------- */
  function banner() {
    if (getCookie() || document.getElementById('altai-cookie-notice')) return;
    var b = document.createElement('div');
    b.id = 'altai-cookie-notice';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', T.aria);
    b.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;max-width:640px;margin:0 auto;background:#fff;color:#334155;border:1px solid #cbd5e1;border-radius:16px;box-shadow:0 10px 40px rgba(2,132,199,.18);padding:14px 16px;font:13px/1.45 Inter,system-ui,sans-serif;display:flex;flex-wrap:wrap;gap:10px;align-items:center';
    b.innerHTML = '<div style="flex:1 1 280px">' + fill(T.notice, { doc: '<a href="' + F.cookies + '" style="color:#0284c7;text-decoration:underline">' }) + '</div>' +
      '<div style="display:flex;gap:8px;flex:0 0 auto"><button type="button" data-v="necessary" style="padding:8px 14px;border-radius:10px;border:1px solid #cbd5e1;background:#f8fafc;color:#334155;font-weight:600;cursor:pointer">' + T.necessary + '</button>' +
      '<button type="button" data-v="all" style="padding:8px 14px;border-radius:10px;border:0;background:#0284c7;color:#fff;font-weight:700;cursor:pointer">' + T.all + '</button></div>';
    b.addEventListener('click', function (e) {
      var v = e.target && e.target.getAttribute && e.target.getAttribute('data-v');
      if (!v) return;
      setCookie(v); b.remove();
      document.dispatchEvent(new CustomEvent('altai:cookie-consent', { detail: { analytics: v === 'all' } }));
    });
    document.body.appendChild(b);
  }

  function init() { initForms(); banner(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
