/* Калькулятор тарифов (#constructor): avito/, en.html, en/. Единый источник цифр для этих страниц.
   Лимит считается в сообщениях (ответах Веры). Запуск равен месячной подписке и включает первый месяц. */
(function () {
  'use strict';
  var en = document.documentElement.lang === 'en';
  var PLANS = [
    { key: 'start',    ru: 'Старт',   en: 'Starter',    upTo: 5000,  price: 25000 },
    { key: 'business', ru: 'Бизнес',  en: 'Business',   upTo: 12000, price: 39000 },
    { key: 'stream',   ru: 'Поток',   en: 'Stream',     upTo: 30000, price: 59000 },
    { key: 'empire',   ru: 'Империя', en: 'Enterprise', upTo: 60000, price: 89000 }
  ];
  var ERP_FEE = 30000; // одна доплата за 1С или МойСклад
  var CHANNELS = ['WhatsApp', 'Telegram', 'Instagram', 'VK', 'MAX', en ? 'Avito' : 'Авито', en ? 'Website chat' : 'Чат на сайте'];
  var CRMS = [
    { name: en ? 'Spreadsheet' : 'Таблица' }, { name: 'amoCRM' }, { name: en ? 'Bitrix24' : 'Битрикс24' },
    { name: en ? '1C' : '1С', fee: true }, { name: en ? 'MoySklad' : 'МойСклад', fee: true }
  ];
  var $ = function (id) { return document.getElementById(id); };
  var fmt = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); };

  function init() {
    var slider = $('cfgVolumeSlider');
    if (!slider) return;
    var cards = Array.prototype.slice.call(document.querySelectorAll('#cfgTariffsStrip .cfg-tariff-card'));
    var picked = {};

    function chip(text) {
      var el = document.createElement('span');
      el.textContent = text;
      el.style.cssText = 'display:inline-block;margin:0 6px 6px 0;padding:6px 11px;border-radius:999px;border:1px solid #bae6fd;background:#f0f9ff;color:#0f172a;font-size:12px;font-weight:600;line-height:1.3';
      return el;
    }
    function paint(b, on) {
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.style.background = on ? '#0284c7' : '#f0f9ff';
      b.style.color = on ? '#fff' : '#0f172a';
    }

    if ($('channels')) CHANNELS.forEach(function (c) { $('channels').appendChild(chip(c)); });
    if ($('crms')) CRMS.forEach(function (c) {
      var s = chip(c.name), b = document.createElement('button');
      b.type = 'button'; b.textContent = c.name; b.style.cssText = s.style.cssText; b.style.cursor = 'pointer';
      paint(b, false);
      b.addEventListener('click', function () { picked[c.name] = !picked[c.name]; paint(b, picked[c.name]); render(); });
      $('crms').appendChild(b);
    });

    function render() {
      var v = +slider.value, i = 0;
      while (i < PLANS.length - 1 && v > PLANS[i].upTo) i++;
      var p = PLANS[i];
      var fee = CRMS.some(function (c) { return c.fee && picked[c.name]; }) ? ERP_FEE : 0;
      $('cfgSliderValueDisplay').textContent = fmt(v) + '\u00a0' + (en ? 'messages' : 'сообщений');
      $('cfgCurrentTariffBadge').textContent = en ? 'plan «' + p.en + '»' : 'тариф «' + p.ru + '»';
      $('cfgSetupTotal').textContent = fmt(p.price + fee) + '\u00a0₽';
      $('monthlyTotal').textContent = fmt(p.price);
      slider.setAttribute('aria-valuenow', v);
      cards.forEach(function (c) {
        var on = c.getAttribute('data-tariff') === p.key;
        c.classList.toggle('active', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      var rows = $('cfgDetailsRows');
      if (rows) {
        rows.textContent = '';
        [[en ? 'Launch, first month included' : 'Запуск с первым месяцем', p.price], [en ? '1C or MoySklad' : '1С или МойСклад', fee]].forEach(function (r) {
          var tr = rows.insertRow(); tr.insertCell().textContent = r[0];
          var td = tr.insertCell(); td.textContent = fmt(r[1]) + '\u00a0₽'; td.style.textAlign = 'right';
        });
      }
    }

    slider.addEventListener('input', render);
    cards.forEach(function (c) {
      var pick = function () { slider.value = c.getAttribute('data-slider'); render(); };
      c.addEventListener('click', pick);
      c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
    });
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
