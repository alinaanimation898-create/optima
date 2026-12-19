/*
 * demo-page.js — renders the two-column demo stand (intro + Vera chat) for one demo tenant.
 * Data: GET /api/v1/demo/config (via VeraDemoChat) + legacy extras from brands.json (photo, footer logo,
 * integrations, white background). Tenant id: window.DEMO_TENANT or ?t=<id>. window.DEMO_OVERRIDES (optional, unused now)
 * can override hero_description / accent / name. Requires ../assets/js/vera-demo-chat.js.
 */
(function () {
  'use strict';
  var SCRIPT = document.currentScript && document.currentScript.src;
  var BASE = new URL('./', SCRIPT || location.href).href;
  var BRAND = BASE + 'brand/';
  var esc = VeraDemoChat.escapeHtml;
  var DEFAULT_AVATAR = BRAND + 'vera_avatar_v2.png';
  // Page texts. The language is ?lang=, else /demo/config `language` (the demo's main language): Russian demos get
  // `ru`, every other language `en`. A core without `language` gives `ru`.
  var TEXT = {
    ru: {
      integrations: [
        { title: 'Я на связи везде:', description: 'встречаю клиентов в WhatsApp, Telegram, MAX, на Авито, в VK и на сайте.' },
        { title: 'Я знаю ваш продукт до мелочей:', description: 'интегрируюсь с 1С, МойСклад и базами учета — проверяю наличие, свободные слоты, актуальные цены и считаю стоимость на лету.' },
        { title: 'Я сама веду CRM:', description: 'мгновенно фиксирую контакты, историю общения и готовые сделки в Битрикс24, amoCRM или любой другой системе.' }
      ],
      hero: 'Я уже изучила ваш бизнес и готова стать вашим лучшим сотрудником. Объединяю обаяние чуткого эксперта, острый ум и железную цифровую дисциплину. Держу в памяти историю каждого клиента, общаюсь по стандартам флагманского салона и уверенно довожу диалоги до реальных сделок в CRM.',
      noTenant: 'Укажите демо в адресе: ?t=<id>',
      title: 'Демо ALTAI Optima + ', titleWhite: 'Демо: ',
      placeholder: 'Задайте любой вопрос по продукции, ценам или услугам...',
      sourceOf: function (name) { return 'компании ' + name; },
      noteRole: 'покупателя', role: 'консультант',
      more: 'И это лишь малая часть моих навыков. Напишите мне в чат и давайте пообщаемся поближе. Готова пройти любой стресс-тест.',
      disclaimer: function (source) { return 'Это демо-версия Веры на основе открытых материалов ' + source + '. Для точных ответов во всех сценариях нужна полноценная интеграция от '; },
      disclaimerWhite: 'Это демо-версия Веры. Для точных ответов во всех сценариях нужна полноценная интеграция.',
      hello: 'Добрый день!', myName: 'Меня зовут Вера',
      note: function (role) { return 'Напишите мне от лица ' + role + ' и проверьте мой профессионализм в деле'; },
      vera: 'Вера', chatLabel: 'Чат с Верой',
      roleAt: function (role, name) { return role + ' ' + name; },
      bossSub: 'режим руководителя', online: 'в сети', typing: 'печатает…', typingLabel: 'Вера печатает',
      resetTitle: 'Начать диалог сначала', resetLabel: 'Сбросить диалог', reset: 'Новый диалог',
      today: 'Сегодня', send: 'Отправить',
      voiceMessage: 'Голосовое сообщение', youSaid: function (t) { return 'Вы сказали: «' + t + '»'; },
      error: 'Извините, произошла временная ошибка связи. Пожалуйста, попробуйте еще раз.',
      noAnswer: 'Вера не смогла ответить. Попробуйте ещё раз.',
      emptyReply: 'Спасибо за обращение! Менеджер свяжется с вами.',
      handedOver: '🔔 Вера передала диалог менеджеру',
      handedOverText: 'Клиент не получает автоответ, чат встаёт на паузу, а менеджеру в Telegram приходит карточка:',
      handedOverAfterReplyText: 'Чат встаёт на паузу, дальше отвечает менеджер. В Telegram ему приходит карточка:',
      handedOverHint: '💡 На демо-стенде чат не блокируется: можно продолжать.',
      escalation: '🔔 Симуляция эскалации менеджеру (Human-in-the-Loop)',
      escalationText: 'В боевом мессенджере диалог ставится на паузу, а в Telegram-бот команды отправляется карточка:',
      escalationHint: '💡 На демо-стенде диалог не блокируется — вы можете продолжить общение с Верой.',
      bossIntro: 'Вы — руководитель. Спросите Веру о сегодняшних клиентах, эскалациях или о том, что она знает.',
      bossChips: ['Сколько клиентов сегодня писали?', 'О чём чаще всего спрашивали?', 'Были ли сегодня эскалации?'],
      bossPlaceholder: 'Спросите, сколько клиентов сегодня писали',
      asClient: 'Пообщайтесь с Верой как клиент', asBoss: 'Пообщайтесь с Верой как её руководитель'
    },
    en: {
      integrations: [
        { title: 'I am there on every channel:', description: 'I welcome customers on WhatsApp, Telegram, Instagram and your website.' },
        { title: 'I know your product inside out:', description: 'I connect to your stock and accounting systems to check availability and current prices and work out the cost on the spot.' },
        { title: 'I keep the CRM up to date:', description: 'I record contacts, conversation history and deals in Bitrix24, amoCRM or another system you use.' }
      ],
      hero: 'I have already studied your business and I am ready to become your best employee. I remember every customer, answer with care and precision, and guide conversations to real deals in your CRM.',
      noTenant: 'Add the demo to the address: ?t=<id>',
      title: 'ALTAI Optima demo + ', titleWhite: 'Demo: ',
      placeholder: 'Ask anything about products, prices or services...',
      sourceOf: function (name) { return name; },
      noteRole: 'a customer', role: 'consultant',
      more: 'And that is only a small part of what I can do. Write to me in the chat and let us get to know each other. I am ready for any stress test.',
      disclaimer: function (source) { return 'This is a demo of Vera based on public materials of ' + source + '. Precise answers in every scenario come with a full integration by '; },
      disclaimerWhite: 'This is a demo of Vera. Precise answers in every scenario come with a full integration.',
      hello: 'Hello!', myName: 'My name is Vera',
      note: function (role) { return 'Write to me as ' + role + ' and put my skills to the test'; },
      vera: 'Vera', chatLabel: 'Chat with Vera',
      roleAt: function (role, name) { return role + ' at ' + name; },
      bossSub: 'manager mode', online: 'online', typing: 'typing…', typingLabel: 'Vera is typing',
      resetTitle: 'Start the chat again', resetLabel: 'Reset the chat', reset: 'New chat',
      today: 'Today', send: 'Send',
      voiceMessage: 'Voice message', youSaid: function (t) { return 'You said: “' + t + '”'; },
      error: 'Sorry, there was a temporary connection error. Please try again.',
      noAnswer: 'Vera could not answer. Please try again.',
      emptyReply: 'Thank you for your message! A manager will contact you.',
      handedOver: '🔔 Vera handed the chat over to a manager',
      handedOverText: 'The customer gets no automatic reply, the chat is paused, and the manager receives this card in Telegram:',
      handedOverAfterReplyText: 'The chat is paused and the manager answers from here. They receive this card in Telegram:',
      handedOverHint: '💡 In this demo the chat stays open: you can keep writing.',
      escalation: '🔔 Simulated handover to a manager (Human-in-the-Loop)',
      escalationText: 'In a live messenger the chat is paused and the team’s Telegram bot receives this card:',
      escalationHint: '💡 In this demo the chat stays open: you can keep talking to Vera.',
      bossIntro: 'You are the manager. Ask Vera about today’s customers, handovers or what she knows.',
      bossChips: ['How many customers wrote today?', 'What did they ask about most?', 'Were there any handovers today?'],
      bossPlaceholder: 'Ask how many customers wrote today',
      asClient: 'Talk to Vera as a customer', asBoss: 'Talk to Vera as her manager'
    }
  };
  var T = TEXT.ru, LANG = 'ru';
  function setLang(lang) {
    LANG = !lang || lang === 'ru' ? 'ru' : 'en';
    T = TEXT[LANG];
    document.documentElement.lang = LANG;
  }
  function bossIntro() { return '<div class="dp-day">' + T.today + '</div><div class="dp-boss-note">' + T.bossIntro + '</div>'; }
  var ICON_SEND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>';
  var ICON_RESET = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>';

  var ICON_BOSS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>';
  var ICON_CLIENT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
  var BOSS_BTN_DELAY_MS = 5000;  // the boss-mode button shows this long after Vera's first customer reply

  function asset(v) { return !v ? '' : /^(https?:)?\/\//.test(v) ? v : BRAND + v; }
  function hexToRgb(h) {
    h = String(h || '').replace('#', '');
    if (h.length === 3) h = h.replace(/./g, '$&$&');
    if (!/^[0-9a-f]{6}$/i.test(h)) return null;
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function darken(h, k) {
    var c = hexToRgb(h);
    return c ? '#' + c.map(function (x) { return ('0' + Math.round(x * k).toString(16)).slice(-2); }).join('') : h;
  }
  function time() { return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); }

  // What Vera herself wrote on an escalated turn, '' when she stayed silent. The core sends her text, an empty line and
  // its own note, which starts with ⏸️ (`escalation_display_in`); a question to a manager (`ASK_NOTE`) has no text of hers.
  function handoffReply(text) {
    var t = String(text || ''), i = t.lastIndexOf('⏸️');
    return i > 0 ? t.slice(0, i).trim() : '';
  }

  // The Human-in-the-Loop card the manager gets. The backend sends the real one (escalation.alert_preview, written
  // from the whole dialog); show it with demo-only bits (session id, internal channel name) cleaned up.
  // Only if it is missing, fall back to a rough client-side guess (guessCard).
  function escalationCard(userText, history, reply, e) {
    e = e || {};
    if (LANG === 'en') return englishCard(userText, e);
    var p = String(e.alert_preview || '').trim();
    if (p) {
      return p.replace(/(👤 Клиент:\s*)demo_[a-z0-9]+/i, '$1имя не указано')
        .replace(/\s*\(demo_[a-z0-9]+\)/gi, '')
        .replace(/(📱 Канал:\s*)landing_demo\b/, '$1Виджет на сайте');
    }
    return guessCard(userText, history, reply, e.reason);
  }

  // The English card. The core writes `alert_preview` with Russian labels (#602), so this one is built from the client's
  // name in it and from `reason`, which Vera writes in the demo's language; a Russian reason gives way to the message.
  function englishCard(userText, e) {
    var m = String(e.alert_preview || '').match(/👤 Клиент:\s*([^\n]+)/);
    var name = m ? m[1].replace(/\s*\(?\bdemo_[a-z0-9_.]+\)?/gi, '').trim() : '';
    if (/[А-Яа-яЁё]/.test(name) && !/[А-Яа-яЁё]/.test(userText)) name = '';
    var reason = String(e.reason || '').trim();
    if (!reason || /[А-Яа-яЁё]/.test(reason)) reason = 'Customer’s message: “' + userText.trim() + '”';
    return '🙋 Chat handed over to you\n\n👤 Customer: ' + (name || 'name not given') + '\n📱 Channel: Website widget\n\n' + reason;
  }

  function guessCard(userText, history, reply, reason) {
    var ctx = history.concat([userText]).join(' ');
    var m, name = null;
    // A name is a capitalised word: "Меня зовут Алексей", "Я Алексей", "Алексей здесь", or a short reply to
    // "как к вам обращаться?" ("Алексей", "Алексей, руковожу отделом"). Newest message first; "я руковожу" is not a name.
    var notName = ['Здравствуйте', 'Добрый', 'Доброе', 'Привет', 'Приветствую', 'Спасибо', 'Поняла', 'Понял', 'Конечно',
      'Уже', 'Да', 'Нет', 'Хорошо', 'Ок', 'Скажите', 'Подскажите', 'Расскажите', 'Сколько', 'Какие', 'Какая', 'Как', 'Что', 'Чем',
      'Где', 'Когда', 'Можно', 'Хочу', 'Нужно', 'Нам', 'Мы', 'Мне', 'Руковожу', 'Работаю', 'Интересует', 'Отлично',
      'Понятно', 'Ясно', 'Супер', 'Давайте', 'Интересно', 'Благодарю', 'Здорово', 'Telegram', 'WhatsApp', 'Instagram', 'Email'];
    // Imperatives and verbs ("Подождите", "Перезвоните", "Объясните") are not names.
    function pick(w) { return w && notName.indexOf(w) < 0 && !/(?:те|ть|ться|тесь|ся)$/.test(w) ? w : null; }
    var msgs = history.concat([userText]);
    for (var k = msgs.length - 1; k >= 0 && !name; k--) {
      var t = String(msgs[k] || '').trim();
      if ((m = t.match(/(?:[Мм]еня зовут|[Мм]о[её] имя)\s+([А-ЯЁA-Z][а-яёa-z]+)/)) ||
          (m = t.match(/(?:^|[\s,.!?])[Яя]\s*[-,]?\s+([А-ЯЁA-Z][а-яёa-z]+)/)) ||
          (m = t.match(/([А-ЯЁA-Z][а-яёa-z]+)\s+(?:здесь|тут)\b/)) ||
          (m = t.match(/^([А-ЯЁA-Z][а-яёa-z]{1,20})\s*(?:[,.!]|$)/))) name = pick(m[1]);
    }
    if (!name && (m = reply.match(/^([А-ЯЁA-Z][а-яёa-z]+)[,!]/))) name = pick(m[1]);
    var cities = [], cityRe = /(Москв|Казан|Санкт-Петербург|Питер|Батуми|Тбилиси|Екатеринбург|Новосибирск|Краснодар|Сочи)[а-я]*/gi, cm;
    var norm = { 'москв': 'Москва', 'казан': 'Казань', 'санкт-петербург': 'Санкт-Петербург', 'питер': 'Санкт-Петербург', 'батуми': 'Батуми',
      'тбилиси': 'Тбилиси', 'екатеринбург': 'Екатеринбург', 'новосибирск': 'Новосибирск', 'краснодар': 'Краснодар', 'сочи': 'Сочи' };
    while ((cm = cityRe.exec(ctx))) { var c = norm[cm[1].toLowerCase()] || cm[0]; if (cities.indexOf(c) < 0) cities.push(c); }
    // The backend's reason is a summary of the dialog: never replace it with a keyword guess.
    var problem = reason || 'Срочный вопрос клиента';
    var contact = (ctx.match(/\+?[78][-\s(]?[0-9]{3}[-\s)]?[0-9]{3}[-\s]?[0-9]{2}[-\s]?[0-9]{2}/) ||
      ctx.match(/@[a-zA-Z0-9_]{4,}/) || ctx.match(/[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+/) || [null])[0];
    var l = ['🚨 Срочная эскалация менеджеру (Human-in-the-Loop)\n', '👤 Клиент: ' + (name || 'Имя не указано')];
    if (contact) l.push('📞 Контакт: ' + contact);
    if (cities.length) l.push('📍 География: ' + cities.join(', '));
    l.push('⚠️ Суть проблемы: ' + problem, '💬 Сообщение: «' + userText.trim() + '»', '📱 Канал: Виджет на сайте', '⏰ Норматив реакции: < 60 секунд');
    return l.join('\n');
  }

  async function legacy(tid) {
    try {
      var r = await fetch(BASE + 'brands.json', { cache: 'no-cache' });
      if (!r.ok) return {};
      return ((await r.json()).tenants || {})[tid] || {};
    } catch (e) { return {}; }
  }

  async function init(root) {
    var langParam = new URLSearchParams(location.search).get('lang');
    setLang(langParam);
    var tid = window.DEMO_TENANT || new URLSearchParams(location.search).get('t');
    if (!tid || !/^[a-z0-9_-]{1,64}$/.test(tid)) {
      root.innerHTML = '<div class="dp-err">' + esc(T.noTenant) + '</div>';
      return;
    }
    var chat = new VeraDemoChat({ tenantId: tid, persistSession: false, lang: LANG });
    var boss = null;  // boss-mode chat, created once /demo/config says boss_mode: true
    var cfg, lg;
    try { cfg = await chat.getConfig(); } catch (e) { root.innerHTML = '<div class="dp-err">' + esc(e.message) + '</div>'; return; }
    setLang(langParam || cfg.language);
    chat.setLang(LANG);
    var bossEnabled = cfg.boss_mode === true;
    if (bossEnabled) boss = new VeraDemoChat({ tenantId: tid, env: chat.env, lang: LANG, persistSession: false, endpoint: '/api/v1/demo/boss-chat', storageKey: 'vera_demo_boss_session_' + tid });
    lg = await legacy(tid);
    var ov = window.DEMO_OVERRIDES || {};

    var name = ov.name || cfg.business_name || lg.name || tid;
    var accent = ov.accent || cfg.accent_color || lg.accent || '#f59e0b';
    var hover = (!ov.accent && !cfg.accent_color && lg.hover) || darken(accent, 0.82);
    var rgb = hexToRgb(accent);
    var ring = rgb ? 'rgba(' + rgb.join(',') + ',.35)' : 'rgba(245,158,11,.35)';
    var avatar = asset(cfg.avatar_url) || asset(lg.avatar) || DEFAULT_AVATAR;
    var photo = asset(ov.photo_url) || asset(lg.photo);
    var footerLogo = asset(lg.footer_logo) || asset(cfg.logo_url);
    var hero = ov.hero_description || cfg.hero_description || lg.hero_description || T.hero;
    var placeholder = cfg.placeholder_text || lg.placeholder || T.placeholder;
    // brands.json "hide_questions": true keeps the chat window free of suggestion chips (they hide replies on phones).
    var chips = lg.hide_questions ? [] : (cfg.suggested_questions && cfg.suggested_questions.length ? cfg.suggested_questions : lg.suggested_questions) || [];
    var integrations = lg.integrations && lg.integrations.length ? lg.integrations : T.integrations;
    // Optional brands.json wording: "of_name" (genitive, e.g. "Школы менеджмента «Стратоплан»") and "note_role" ("будущего слушателя").
    var ofName = lg.of_name || name, sourceOf = lg.of_name || T.sourceOf(name);
    var noteRole = lg.note_role || T.noteRole;
    // brands.json "role": Vera's title under her name (default "консультант", e.g. "консьерж").
    var role = lg.role || T.role;

    // White label (/demo/config, #625): a partner shows the demo under their own brand, so nothing on the page names us.
    var whiteLabel = cfg.white_label === true;

    document.title = (whiteLabel ? T.titleWhite : T.title) + name;
    root.className = 'dp' + (lg.white_background ? ' dp-white' : '');
    root.style.setProperty('--accent', accent);
    root.style.setProperty('--accent-hover', hover);
    root.style.setProperty('--accent-ring', ring);

    var info = '<div class="dp-info">' + integrations.map(function (i) {
      return '<p><b>' + esc(i.title) + '</b> <span>' + esc(i.description) + '</span></p>';
    }).join('') + '<p class="dp-small">' + T.more + '</p></div>' +
      '<p class="dp-disc">' + (whiteLabel ? esc(T.disclaimerWhite) : esc(T.disclaimer(sourceOf)) +
      '<a href="https://optima.altaiweb.online" target="_blank" rel="noopener noreferrer">ALTAI Optima</a>') + '</p>';

    root.innerHTML =
      '<main class="dp-main">' +
        '<section class="dp-intro"><div class="dp-top">' +
          '<h1>' + T.hello + ' <span>' + T.myName + '</span></h1>' +
          '<p class="dp-desc">' + esc(hero) + '</p>' +
          '<p class="dp-note">' + esc(T.note(noteRole)) + '</p>' +
          (photo ? '<div class="dp-photo"><img src="' + esc(photo) + '" alt="' + T.vera + ', ' + esc(T.roleAt(role, ofName)) + '"></div>' : '') +
        '</div><div class="dp-info-desktop">' + info + '</div></section>' +
        '<section class="dp-chat" aria-label="' + T.chatLabel + '">' +
          '<div class="dp-head"><div class="dp-who"><div class="dp-ava"><img src="' + esc(avatar) + '" alt="' + T.vera + '"><i></i></div>' +
            '<div class="dp-name"><b>' + T.vera + '</b><small><span class="dp-sub-c">' + esc(T.roleAt(role, ofName)) + ' · </span><span class="dp-sub-b" hidden>' + T.bossSub + ' · </span><span class="dp-status">' + T.online + '</span></small></div></div>' +
            '<button type="button" class="dp-reset" title="' + T.resetTitle + '" aria-label="' + T.resetLabel + '">' + ICON_RESET + '<span>' + T.reset + '</span></button></div>' +
          (bossEnabled ? '<button type="button" class="dp-mode" hidden></button>' : '') +
          '<div class="dp-stream" role="log" aria-live="polite"><div class="dp-day">' + T.today + '</div></div>' +
          (bossEnabled ? '<div class="dp-stream" role="log" aria-live="polite" hidden>' + bossIntro() + '</div>' : '') +
          '<div class="dp-foot">' + (chips.length || bossEnabled ? '<div class="dp-chips"></div>' : '') +
            '<form class="dp-form"><input class="dp-input" type="text" autocomplete="off" maxlength="' + (cfg.max_message_length || 4000) + '" placeholder="' + esc(placeholder) + '">' +
            '<button class="dp-send" type="submit" aria-label="' + T.send + '" disabled>' + ICON_SEND + '</button></form></div>' +
        '</section>' +
        '<div class="dp-info-mobile">' + info + '</div>' +
      '</main>' +
      (whiteLabel && !footerLogo ? '' : '<footer class="dp-bar"><div>' + (footerLogo ? '<img src="' + esc(footerLogo) + '" alt="' + esc(name) + '">' : '') + '</div>' +
        (whiteLabel ? '' : '<a href="https://optima.altaiweb.online" target="_blank" rel="noopener noreferrer"><span>powered by</span><b>ALTAI OPTIMA</b></a>') + '</footer>');

    var streams = root.querySelectorAll('.dp-stream'), stream = streams[0], bstream = streams[1] || null;
    var input = root.querySelector('.dp-input'), sendBtn = root.querySelector('.dp-send');
    var status = root.querySelector('.dp-status'), modeBtn = root.querySelector('.dp-mode'), chipsEl = root.querySelector('.dp-chips');
    var subC = root.querySelector('.dp-sub-c'), subB = root.querySelector('.dp-sub-b');
    var mode = 'customer', voice = null, bossShown = false, bossTimer = null, drafts = { customer: '', boss: '' };

    function bubble(inner, extra) { return '<div class="dp-bubble">' + inner + (extra || '') + '<div class="dp-time">' + time() + '</div></div>'; }

    // One view per chat: its own stream, typing indicator and last rows. Customer replies may carry escalation cards;
    // boss replies are plain Vera bubbles.
    function bindView(c, st, isBoss) {
      var typing = null, lastUser = '', lastUserRow = null, lastAiRow = null, view = { history: [] };
      function scroll() { setTimeout(function () { st.scrollTo({ top: st.scrollHeight, behavior: 'smooth' }); }, 30); }
      function row(kind, html) {
        var d = document.createElement('div');
        d.className = 'dp-row ' + kind;
        d.innerHTML = (kind !== 'user' ? '<img src="' + esc(avatar) + '" alt="">' : '') + html;
        st.appendChild(d);
        scroll();
        return d;
      }
      c.hooks.onUser = function (t) { lastUser = t; lastAiRow = null; lastUserRow = row('user', bubble(VeraDemoChat.formatText(t))); };
      c.hooks.onUserVoice = function (v) {
        lastUser = T.voiceMessage; lastAiRow = null;
        lastUserRow = row('user', bubble(''));
        lastUserRow.querySelector('.dp-bubble').insertBefore(VeraDemoChat.createVoicePlayer(v, 'dp', LANG), lastUserRow.querySelector('.dp-time'));
      };
      // Transcript: small grey text under Vera's reply (or under the visitor's bubble when Vera wrote nothing).
      c.hooks.onTranscript = function (t) {
        var host = lastAiRow || lastUserRow;
        var b = host && host.querySelector('.dp-bubble');
        if (!b) return;
        var d = document.createElement('div');
        d.className = 'dp-transcript';
        d.textContent = T.youSaid(t);
        b.insertBefore(d, b.querySelector('.dp-time'));
        scroll();
      };
      c.hooks.onTyping = function (on) {
        status.textContent = on ? T.typing : T.online;
        if (on && !typing) { typing = row('ai', '<div class="dp-typing" aria-label="' + T.typingLabel + '"><span></span><span></span><span></span></div>'); }
        if (!on && typing) { typing.remove(); typing = null; }
        updateModeBtn();
      };
      c.hooks.onError = function (e) { row('ai err', bubble(esc(e.message || T.error))); };
      if (isBoss) {
        c.hooks.onReply = function (d) {
          var text = String(d.assistant_response || '').trim();
          if (!text || d.technical) { row('ai err', bubble(T.noAnswer)); return; }
          lastAiRow = row('ai', bubble(VeraDemoChat.formatText(text)));
        };
        return view;
      }
      var history = view.history;
      c.hooks.onReply = function (d) {
        // Escalation: Vera writes a short handoff message or nothing, as the tenant's prompt says. The page then explains
        // what happened.
        if (d.technical) {
          var said = handoffReply(d.assistant_response);
          if (said) lastAiRow = row('ai', bubble(VeraDemoChat.formatText(said)));
          var note = document.createElement('div');
          note.className = 'dp-esc';
          note.innerHTML = '<b>' + T.handedOver + '</b>' +
            '<p>' + (said ? T.handedOverAfterReplyText : T.handedOverText) + '</p>' +
            '<pre>' + esc(escalationCard(lastUser, history, said, d.escalation)) + '</pre>' +
            '<em>' + T.handedOverHint + '</em>';
          history.push(lastUser);
          st.appendChild(note);
          scroll();
          return;
        }
        var text = d.assistant_response || T.emptyReply, esca = '';
        if (d.escalation) {
          esca = '<div class="dp-esc"><b>' + T.escalation + '</b>' +
            '<p>' + T.escalationText + '</p>' +
            '<pre>' + esc(escalationCard(lastUser, history, text, d.escalation)) + '</pre>' +
            '<em>' + T.escalationHint + '</em></div>';
        }
        history.push(lastUser);
        lastAiRow = row('ai', bubble(VeraDemoChat.formatText(text), esca));
        // The first real reply (not a note, not an error, not empty) of this page load unlocks the boss-mode button.
        // It appears BOSS_BTN_DELAY_MS after that reply, so the visitor reads Vera's answer first.
        if (bossEnabled && !bossTimer && d.ok !== false && !d.error && String(d.assistant_response || '').trim()) bossTimer = setTimeout(showModeBtn, BOSS_BTN_DELAY_MS);
      };
      return view;
    }
    var cview = bindView(chat, stream, false);
    if (boss) bindView(boss, bstream, true);

    function curChat() { return mode === 'boss' ? boss : chat; }
    function submit(t) {
      t = String(t || '').trim();
      var c = curChat();
      if (!t || c.isSending) return;
      input.value = ''; sendBtn.disabled = true;
      if (voice) voice.sync();
      c.send(t).catch(function () {}).then(function () { input.focus(); if (voice) voice.sync(); });
    }
    // Mic next to Send while the input is empty; only when the browser can record and /demo/config has voice_enabled: true.
    voice = typeof VeraDemoChat.bindVoice === 'function' && VeraDemoChat.bindVoice(chat, { form: root.querySelector('.dp-form'), input: input, sendBtn: sendBtn, prefix: 'dp', onRecordingChange: function () { updateModeBtn(); } });
    root.querySelector('.dp-form').addEventListener('submit', function (e) { e.preventDefault(); submit(input.value); });
    input.addEventListener('input', function () { sendBtn.disabled = !input.value.trim(); });
    function renderChips(list) {
      if (!chipsEl) return;
      chipsEl.innerHTML = '';
      list.forEach(function (q) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'dp-chip'; b.textContent = q;
        b.addEventListener('click', function () { submit(q); });
        chipsEl.appendChild(b);
      });
    }
    renderChips(chips);
    root.querySelector('.dp-reset').addEventListener('click', function () {
      if (mode === 'boss') { boss.reset(); bstream.innerHTML = bossIntro(); return; }
      chat.reset(); cview.history.length = 0;
      stream.innerHTML = '<div class="dp-day">' + T.today + '</div>';
    });

    // ---- boss mode: the mode button and the switch between the two chats
    function updateModeBtn() {
      if (!modeBtn) return;
      modeBtn.disabled = !!(chat.isSending || (boss && boss.isSending) || (voice && voice.isRecording()));
    }
    function paintModeBtn() {
      var b = mode === 'boss';
      modeBtn.classList.toggle('dp-mode-alt', b);
      modeBtn.innerHTML = (b ? ICON_CLIENT : ICON_BOSS) + '<span>' + (b ? T.asClient : T.asBoss) + '</span>';
    }
    function showModeBtn() {
      if (bossShown || !modeBtn) return;
      bossShown = true;
      paintModeBtn();
      updateModeBtn();
      modeBtn.hidden = false;
      modeBtn.classList.add('dp-mode-in');  // CSS animation (none under prefers-reduced-motion)
    }
    function setMode(next) {
      if (next === mode || (modeBtn && modeBtn.disabled)) return;
      drafts[mode] = input.value;
      mode = next;
      var b = mode === 'boss';
      stream.hidden = b; bstream.hidden = !b;
      subC.hidden = b; subB.hidden = !b;
      input.placeholder = b ? T.bossPlaceholder : placeholder;
      renderChips(b ? T.bossChips : chips);
      if (chipsEl) chipsEl.hidden = false;
      input.value = drafts[mode];
      sendBtn.disabled = !input.value.trim();
      if (voice && voice.setEnabled) voice.setEnabled(!b); else if (voice) voice.sync();
      paintModeBtn();
      var sh = b ? bstream : stream;
      sh.scrollTop = sh.scrollHeight;
    }
    if (modeBtn) modeBtn.addEventListener('click', function () { setMode(mode === 'boss' ? 'customer' : 'boss'); });
  }

  var root = document.getElementById('app');
  if (root) init(root);
})();
