const NOW_ICONS = {
  person: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="8" r="3.4"/><path d="M4.2 19.4c.7-3.4 3.1-5.2 6.3-5.2s5.6 1.8 6.3 5.2"/><path d="M18.5 8.2v5.2M15.9 10.8h5.2"/></svg>',
  prayer: '<svg viewBox="0 0 24 24"><path d="M12 4.5v3M6.8 6.8l2 2M17.2 6.8l-2 2"/><path d="M9.5 20l-2-5.2V11a1.5 1.5 0 0 1 3 0v3.2L12 12l1.5 2.2V11a1.5 1.5 0 0 1 3 0v3.8L14.5 20"/></svg>',
  service: '<svg viewBox="0 0 24 24"><path d="M12 3.5v4M10 5.5h4"/><path d="M5 20V11l7-4.5L19 11v9"/><path d="M9.5 20v-5h5v5"/></svg>',
  christ: '<svg viewBox="0 0 24 24"><path d="M12 3.5v17M7 8.8h10"/></svg>',
  question: '<svg viewBox="0 0 24 24"><path d="M5 6.5h14a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 3v-3H5A1.5 1.5 0 0 1 3.5 16V8A1.5 1.5 0 0 1 5 6.5z"/><path d="M9.8 10.3a2.2 2.2 0 1 1 3.2 1.9c-.7.4-1 .8-1 1.5"/><circle cx="12" cy="15.7" r=".6" fill="currentColor" stroke="none"/></svg>',
  give: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-9.8A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7 3.2C19 15.6 12 20 12 20z"/></svg>',
  meet: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8.5" r="3"/><circle cx="15.8" cy="9.5" r="2.5"/><path d="M3.5 19.2c.6-3.1 2.8-4.7 5.5-4.7s4.9 1.6 5.5 4.7"/><path d="M14.8 15c2.1.2 3.9 1.5 4.5 4.2"/></svg>',
  chevron: '<svg viewBox="0 0 16 16"><path d="M6 3.5L10.5 8 6 12.5"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
};

const KAZAN_DONATION_URL = 'https://qr.nspk.ru/AS1A000R97OGB5H48LFBICOUO4T2S1J8?type=01&bank=100000000111&crc=5547';
const KAZAN_ADDRESS = 'г. Казань, ул. Академика Лаврентьева, 17';
const KAZAN_MAP_URL = 'https://yandex.ru/maps/?rtext=~' + encodeURIComponent(KAZAN_ADDRESS) + '&rtt=auto';

const STEP_ITEMS = [
  { id: 'new', color: 'sky', icon: NOW_ICONS.person, title: 'Ты у нас впервые?', desc: 'Расскажи немного о себе — мы будем рады ответить на твои вопросы.' },
  { id: 'prayer', color: 'amber', icon: NOW_ICONS.prayer, title: 'Нужна молитва', desc: 'Мы хотим поддержать вас в молитве.' },
  { id: 'service', color: 'terracotta', icon: NOW_ICONS.service, title: 'Прийти на богослужение', desc: 'Узнайте, как проходит богослужение, и выберите удобное время.' },
  { id: 'christ', color: 'coral', icon: NOW_ICONS.christ, title: 'Хочу следовать за Христом', desc: 'Расскажите о своём решении следовать за Иисусом — мы хотим поддержать вас на этом пути.' },
  { id: 'question', color: 'sage', icon: NOW_ICONS.question, title: 'Задать вопрос', desc: 'Есть вопросы о церкви или вере? Напишите нам — будем рады помочь.' },
  { id: 'give', color: 'espresso', icon: NOW_ICONS.give, title: 'Пожертвовать', desc: 'Поддержите жизнь и служение церкви.' }
];

const FORMS = {
  new: {
    color: 'sky',
    icon: NOW_ICONS.person,
    title: 'Ты у нас впервые?',
    subtitle: 'Расскажи немного о себе — мы будем рады ответить на твои вопросы.',
    textLabel: 'Вопрос или комментарий',
    textPlaceholder: 'Напишите вопрос или пару слов о себе (необязательно)',
    textRequired: false,
    submitLabel: 'Отправить'
  },
  meet: {
    color: 'terracotta',
    icon: NOW_ICONS.meet,
    title: 'Welcome встреча',
    subtitle: 'Ждём тебя на встрече для новых гостей 10 января (вс) в 14:00 по адресу: ул. Академика Лаврентьева, 17Б, 3 этаж. Оставь контакты — мы напомним о встрече и подскажем, куда подойти.',
    textLabel: 'Комментарий или вопрос',
    textPlaceholder: 'Если хотите что-то уточнить (необязательно)',
    textRequired: false,
    submitLabel: 'Хочу на встречу'
  },
  prayer: {
    color: 'amber',
    icon: NOW_ICONS.prayer,
    title: 'Нужна молитва',
    subtitle: 'Мы хотим поддержать вас в молитве.',
    textLabel: 'Поделитесь вашей молитвенной просьбой',
    textPlaceholder: 'О чём мы можем помолиться вместе с вами?',
    textRequired: true,
    submitLabel: 'Отправить просьбу'
  },
  christ: {
    color: 'coral',
    icon: NOW_ICONS.christ,
    title: 'Хочу следовать за Христом',
    subtitle: 'Расскажите о своём решении следовать за Иисусом — мы хотим поддержать вас на этом пути.',
    textLabel: 'Расскажите о своём решении',
    textPlaceholder: 'Поделитесь тем, что у вас на сердце',
    textRequired: true,
    submitLabel: 'Отправить'
  },
  question: {
    color: 'sage',
    icon: NOW_ICONS.question,
    title: 'Задать вопрос',
    subtitle: 'Есть вопросы о церкви или вере? Напишите нам — будем рады помочь.',
    textLabel: 'Ваш вопрос',
    textPlaceholder: 'Напишите ваш вопрос',
    textRequired: true,
    submitLabel: 'Отправить вопрос'
  }
};

let sheetOrigin = 'hub';
let draftState = { name: '', phone: '', method: 'Telegram', message: {} };

function loadDraft() {
  try {
    const raw = window.sessionStorage.getItem('svchurchNowDraft');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        draftState = Object.assign(draftState, parsed);
        draftState.message = Object.assign({}, parsed.message || {});
      }
    }
  } catch {}
}

function persistDraft() {
  try {
    window.sessionStorage.setItem('svchurchNowDraft', JSON.stringify(draftState));
  } catch {}
}

function escapeAttr(val) {
  return String(val || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderStepsView() {
  return `
    <div class="now-sheet-header">
      <h2 id="sheet-title">Найти свой следующий шаг</h2>
      <p>Молитва, знакомство с верой, богослужения, события и пожертвования.</p>
    </div>
    <div class="step-card-list">
      ${STEP_ITEMS.map(item => `
        <button class="step-card" type="button" onclick="openSheet('${item.id}','steps')">
          <span class="now-circle-icon ${item.color}" aria-hidden="true">${item.icon}</span>
          <span class="step-card-text">
            <strong>${item.title}</strong>
            <span>${item.desc}</span>
          </span>
          <span class="now-chevron" aria-hidden="true">${NOW_ICONS.chevron}</span>
        </button>
      `).join('')}
    </div>
  `;
}

function renderFormView(key) {
  const cfg = FORMS[key];
  const savedMsg = (draftState.message && draftState.message[key]) || '';
  const methods = ['Telegram', 'WhatsApp', 'MAX'];
  const currentMethod = methods.includes(draftState.method) ? draftState.method : 'Telegram';
  return `
    <div class="now-sheet-header">
      <div class="now-circle-icon ${cfg.color}" aria-hidden="true">${cfg.icon}</div>
      <h2 id="sheet-title">${cfg.title}</h2>
      <p>${cfg.subtitle}</p>
    </div>
    <form class="now-form" data-form-key="${key}" onsubmit="submitNowForm(event,'${key}')">
      <label class="now-field">
        <span class="now-field-label"><b>*</b>ФИО</span>
        <input name="name" type="text" required autocomplete="name" placeholder="Ваше имя и фамилия" value="${escapeAttr(draftState.name)}">
      </label>
      <label class="now-field">
        <span class="now-field-label"><b>*</b>Номер телефона</span>
        <input name="phone" type="tel" inputmode="tel" required autocomplete="tel" placeholder="+7 (___) ___-__-__" value="${escapeAttr(draftState.phone)}">
      </label>
      <div class="now-field">
        <span class="now-field-label"><b>*</b>Способ связи</span>
        <div class="contact-methods" role="radiogroup" aria-label="Способ связи">
          ${methods.map(m => `
            <label class="method-option">
              <input type="radio" name="method" value="${m}" ${currentMethod === m ? 'checked' : ''} required>
              <span>${m}</span>
            </label>
          `).join('')}
        </div>
      </div>
      <label class="now-field">
        <span class="now-field-label">${cfg.textRequired ? '<b>*</b>' : ''}${cfg.textLabel}</span>
        <textarea name="message" ${cfg.textRequired ? 'required' : ''} placeholder="${cfg.textPlaceholder}">${escapeAttr(savedMsg)}</textarea>
      </label>
      <label class="now-consent">
        <input type="checkbox" name="consent" required oninvalid="this.setCustomValidity('Пожалуйста, подтвердите согласие на обработку персональных данных')" oninput="this.setCustomValidity('')">
        <span><b>*</b>Даю согласие на обработку моих персональных данных. <a href="/Politika-svchurch-Kazan.pdf" target="_blank" rel="noopener noreferrer">Политика обработки персональных данных</a></span>
      </label>
      <button class="now-pill-btn accent" type="submit">${cfg.submitLabel}</button>
      <p class="now-demo-note">Демонстрационная форма. Автоматическая отправка заработает сразу после подключения сервиса приёма заявок.</p>
    </form>
  `;
}

function renderServiceView() {
  return `
    <div class="now-sheet-header">
      <div class="now-circle-icon terracotta" aria-hidden="true">${NOW_ICONS.service}</div>
      <h2 id="sheet-title">Прийти на богослужение</h2>
      <p>Узнайте, как проходит богослужение, и выберите удобное время.</p>
    </div>
    <div class="service-card">
      <div class="service-section">
        <h3>Добро пожаловать в церковь «Сила Воскресения»!</h3>
        <p>Церковь — это место, где можно узнать Бога, найти поддержку и расти в вере. Мы изучаем Библию, учимся применять её в повседневной жизни и заботиться друг о друге.</p>
      </div>

      <hr class="service-divider">

      <div class="service-section">
        <h3>Ждём тебя на богослужении</h3>
        <p>Богослужение длится около <strong>1,5 часа</strong>. Мы вместе поём песни прославления, молимся и слушаем проповедь на основе Библии — о вере, отношениях и жизни с Богом.</p>
        <p>Тебе не нужно заранее знать, как всё устроено. Приходи, знакомься и задавай вопросы. Мы хотим, чтобы ты чувствовал себя желанным гостем.</p>
        <div class="service-meta-box">
          <div class="service-meta-row">
            <small>АДРЕС</small>
            <strong>${KAZAN_ADDRESS}</strong>
          </div>
          <div class="service-meta-row">
            <small>НАЧАЛО БОГОСЛУЖЕНИЙ</small>
            <div class="service-times">
              <span>10:00</span>
              <span>12:00</span>
              <span>18:00</span>
            </div>
          </div>
          <a class="now-pill-btn accent" href="${KAZAN_MAP_URL}" target="_blank" rel="noopener noreferrer">Построить маршрут</a>
        </div>
      </div>

      <hr class="service-divider">

      <div class="service-section">
        <h3>Приходи всей семьёй</h3>
        <p>На богослужении <strong>в 12:00</strong> для детей и подростков проходят отдельные занятия по возрастным группам:</p>
        <div class="kids-ages">
          <span>3–6 лет</span>
          <span>7–13 лет</span>
          <span>14–16 лет — подростковая группа</span>
        </div>
        <p class="moms-room-note">На богослужениях <strong>в 10:00 и 18:00</strong> доступна комната для мам и малышей с прямой трансляцией богослужения.</p>
      </div>
    </div>
  `;
}

function renderGiveView() {
  return `
    <div class="now-sheet-header">
      <div class="now-circle-icon espresso" aria-hidden="true">${NOW_ICONS.give}</div>
      <h2 id="sheet-title">Пожертвовать</h2>
      <p>Поддержите жизнь и служение церкви.</p>
    </div>
    <div class="give-box">
      <p>Спасибо за ваше открытое сердце и участие в жизни церкви «Сила Воскресения». Нажмите кнопку ниже, чтобы перейти к пожертвованию через СБП.</p>
      <a class="now-pill-btn accent" href="${KAZAN_DONATION_URL}" target="_blank" rel="noopener noreferrer">Перейти к пожертвованию</a>
      <p class="now-demo-note">Перед подтверждением платежа проверьте получателя и сумму в банковском приложении.</p>
    </div>
  `;
}

function openSheet(view, origin) {
  if (origin) sheetOrigin = origin;
  const modal = document.getElementById('now-modal');
  const body = document.getElementById('sheet-body');
  const backBtn = document.getElementById('sheet-back');
  if (!modal || !body) return;

  let html = '';
  if (view === 'steps') {
    html = renderStepsView();
  } else if (view === 'service') {
    html = renderServiceView();
  } else if (view === 'give') {
    html = renderGiveView();
  } else if (FORMS[view]) {
    html = renderFormView(view);
  } else {
    closeSheet();
    return;
  }

  body.innerHTML = html;
  body.scrollTop = 0;

  if (backBtn && backBtn.classList) {
    backBtn.classList.toggle('hidden', view === 'steps' || sheetOrigin !== 'steps');
  }

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  if (document.body) document.body.style.overflow = 'hidden';

  const targetHash = '#' + view;
  if (location.hash !== targetHash) {
    try {
      history.pushState(null, '', targetHash);
    } catch {
      location.hash = targetHash;
    }
  }
}

function backToSteps() {
  openSheet('steps', 'hub');
}

function closeSheet(skipHistory) {
  const modal = document.getElementById('now-modal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  if (document.body) document.body.style.overflow = '';
  if (!skipHistory && location.hash) {
    try {
      history.pushState(null, '', location.pathname + location.search);
    } catch {
      location.hash = '';
    }
  }
}

function submitNowForm(e, key) {
  e.preventDefault();
  const form = e.target;
  const consent = form && form.querySelector ? form.querySelector('input[name="consent"]') : null;
  if (!consent || !consent.checked) {
    if (consent && consent.reportValidity) consent.reportValidity();
    return;
  }
  const data = new FormData(form);
  const method = data.get('method') || 'Telegram';
  if (draftState.message) draftState.message[key] = '';
  persistDraft();

  const body = document.getElementById('sheet-body');
  if (!body) return;
  body.innerHTML = `
    <div class="success-state">
      <div class="success-check" aria-hidden="true">${NOW_ICONS.check}</div>
      <h3 id="sheet-title">Форма заполнена</h3>
      <p>Выбранный способ связи: <strong>${escapeAttr(method)}</strong>. Как только к странице будет подключён сервис приёма анкет, такие заявки будут сразу поступать команде церкви.</p>
      <button class="now-pill-btn accent" type="button" onclick="closeSheet()">Вернуться на страницу</button>
    </div>
  `;
  body.scrollTop = 0;
}

document.addEventListener('input', e => {
  const form = e.target && e.target.closest ? e.target.closest('.now-form') : null;
  if (!form) return;
  const key = form.getAttribute('data-form-key');
  const fd = new FormData(form);
  draftState.name = fd.get('name') || '';
  draftState.phone = fd.get('phone') || '';
  draftState.method = fd.get('method') || draftState.method;
  if (key) {
    draftState.message[key] = fd.get('message') || '';
  }
  persistDraft();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeSheet();
});

function syncFromHash() {
  const hash = (location.hash || '').replace(/^#\/?/, '');
  if (!hash) {
    closeSheet(true);
    return;
  }
  if (hash === 'steps' || hash === 'service' || hash === 'give' || FORMS[hash]) {
    openSheet(hash, hash === 'steps' ? 'hub' : (sheetOrigin || 'steps'));
  }
}

loadDraft();
window.addEventListener('popstate', syncFromHash);
window.addEventListener('hashchange', syncFromHash);
syncFromHash();
