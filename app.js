/* طَيْف — demo perfume store: collection, gift helper, product page, demo cart.
   All perfume content lives in PERFUMES; every view reads from it. */

const CHARACTERS = {
  warm: { name: 'دافئ وعودي', hint: 'عود وعنبر وبخور' },
  floral: { name: 'زهري', hint: 'ورد وخزامى وياسمين' },
  fresh: { name: 'منعش', hint: 'حمضيات وعرعر' },
  soft: { name: 'ناعم ومسكي', hint: 'مسك أبيض وفانيلا' },
};

// Budget ceilings offered by the gift helper, in riyals. A budget covers the perfume only;
// wrapping is chosen (and priced) afterwards on the product page.
const BUDGETS = [200, 350, 500, 800];

const WRAPS = [
  { id: 'none', name: 'بدون تغليف', note: 'في علبة العطر', price: 0 },
  { id: 'box', name: 'علبة طَيْف', note: 'ورق عاجي وشريطة برقوقية', price: 25 },
  { id: 'velvet', name: 'صندوق مخمل', note: 'مخمل برقوقي وشريطة ذهبية', price: 45 },
];

const NOTE_LABELS = { top: 'الافتتاحية', heart: 'القلب', base: 'القاعدة' };

// Sizes are listed smallest first. `because` completes the gift helper's sentence
// «اخترنا «…» لأن …». Images are 4:5 WebP photos (1122×1402).
const ALL_PERFUMES = [
  {
    id: 'layl-tuwaiq',
    name: 'ليل طويق',
    character: 'warm',
    description: 'عود ثقيل لسهرات الشتاء، يفتتح بالزعفران ويستقر على عنبر دافئ.',
    notes: { top: 'زعفران، هيل', heart: 'عود كمبودي، ورد', base: 'عنبر، جلد' },
    because: 'عوده الكمبودي يلفّه الزعفران والعنبر ويبقى إلى آخر السهرة',
    sizes: [{ ml: 50, price: 480 }, { ml: 100, price: 760 }],
    image: 'images/layl-tuwaiq.webp',
    alt: 'زجاجة ليل طويق: زجاجة مستطيلة من زجاج برقوقي بجوانب مضلّعة وغطاء من رخام برقوقي فوق حلقة نحاسية',
  },
  {
    id: 'dukhoon-alula',
    name: 'دخون العُلا',
    character: 'warm',
    description: 'لبان ومُر على خشب الصندل، دفء الدخون في مساء هادئ.',
    notes: { top: 'لبان، برتقال مر', heart: 'مُر، بخور', base: 'صندل، فانيلا' },
    because: 'لبانه ومُرّه على الصندل يعطيان دفء الدخون من غير ثقل',
    sizes: [{ ml: 30, price: 260 }, { ml: 50, price: 390 }, { ml: 100, price: 590 }],
    image: 'images/dukhoon-alula.webp',
    alt: 'زجاجة دخون العُلا: زجاجة كهرمانية مستديرة الكتفين بغطاء دائري من النحاس المصقول',
  },
  {
    id: 'ward-taif',
    name: 'ورد الطائف',
    character: 'floral',
    description: 'ورد طائفي مع فلفل وردي، ناعم في أوله وعميق في آخره.',
    notes: { top: 'فلفل وردي، ليتشي', heart: 'ورد طائفي، ياسمين', base: 'مسك أبيض، عود خفيف' },
    because: 'ورده الطائفي يبدأ ناعمًا ثم يعمق على لمسة عود خفيفة',
    sizes: [{ ml: 30, price: 290 }, { ml: 50, price: 440 }, { ml: 100, price: 680 }],
    image: 'images/ward-taif.webp',
    alt: 'زجاجة ورد الطائف: قارورة دائرية بعطر وردي وغطاء على شكل وردة فوق حلقة ذهبية',
  },
  {
    id: 'khuzama',
    name: 'خزامى',
    character: 'floral',
    description: 'خزامى برية مع زهر البرتقال، زهري خفيف يناسب النهار.',
    notes: { top: 'خزامى، برغموت', heart: 'زهر البرتقال، سوسن', base: 'مسك، أرز' },
    because: 'خزاماه البرية مع زهر البرتقال تعطي زهرًا خفيفًا يناسب النهار',
    sizes: [{ ml: 30, price: 170 }, { ml: 50, price: 260 }, { ml: 100, price: 410 }],
    image: 'images/khuzama.webp',
    alt: 'زجاجة خزامى: زجاجة سداسية الأوجه بلون الخزامى الفاتح وغطاء مضلّع كالجوهرة',
  },
  {
    id: 'naseem-abha',
    name: 'نسيم أبها',
    character: 'fresh',
    description: 'عرعر جبلي وليمون أخضر، كأنه صباح بارد في غابات أبها.',
    notes: { top: 'ليمون أخضر، نعناع', heart: 'عرعر، شاي أخضر', base: 'فيتيفر، أرز' },
    because: 'عرعره الجبلي مع الليمون الأخضر صافٍ ومنعش كصباح بارد',
    sizes: [{ ml: 50, price: 230 }, { ml: 100, price: 360 }],
    image: 'images/naseem-abha.webp',
    alt: 'زجاجة نسيم أبها: أسطوانة طويلة مضلّعة من زجاج أخضر فاتح بغطاء أخضر مطفي وحلقة فضية',
  },
  {
    id: 'ghaima',
    name: 'غيمة',
    character: 'soft',
    description: 'مسك أبيض وفانيلا على صندل ناعم، رائحة قريبة من الجلد.',
    notes: { top: 'كمثرى، زهر القطن', heart: 'مسك أبيض، سوسن', base: 'فانيلا، صندل' },
    because: 'مسكه الأبيض مع الفانيلا ناعم وقريب من الجلد ولا يزعج من حوله',
    sizes: [{ ml: 30, price: 150 }, { ml: 50, price: 220 }, { ml: 100, price: 340 }],
    image: 'images/ghaima.webp',
    alt: 'زجاجة غيمة: زجاجة مربعة بعطر عسلي وغطاء مربع من خشب الجوز فوق حلقة نحاسية',
  },
  {
    id: 'anbar-najd',
    name: 'عنبر نجد',
    character: 'warm',
    description: 'عنبر ولبان على قرفة دافئة، عطر هادئ يناسب النهار والمساء.',
    notes: { top: 'قرفة، فلفل أسود', heart: 'عنبر، لبان', base: 'باتشولي، فانيلا' },
    because: 'عنبره مع القرفة والفانيلا دافئ وهادئ ويدوم طول اليوم',
    sizes: [{ ml: 50, price: 495 }, { ml: 100, price: 720 }],
    image: 'images/anbar-najd.webp',
    alt: 'زجاجة عنبر نجد: زجاجة نحاسية بعطر عنبري غامق وأكتاف مشطوفة وغطاء أسطواني من البرونز',
  },
  {
    id: 'yasmin-jeddah',
    name: 'ياسمين جدة',
    character: 'floral',
    description: 'ياسمين وفل على مسك ناعم، زهري مشرق كأمسيات جدة.',
    notes: { top: 'نيرولي، كمثرى', heart: 'ياسمين، فل', base: 'مسك، صندل' },
    because: 'ياسمينه مع الفل زهري مشرق يذكّر بأمسيات جدة',
    sizes: [{ ml: 30, price: 210 }, { ml: 50, price: 320 }, { ml: 100, price: 495 }],
    image: 'images/yasmin-jeddah.webp',
    alt: 'زجاجة ياسمين جدة: زجاجة مضلّعة بعطر ذهبي فاتح وغطاء أبيض على شكل زهرة فوق حلقة ذهبية',
  },
  {
    id: 'bahr-umluj',
    name: 'بحر أملج',
    character: 'fresh',
    description: 'ملح بحري وليمون وريحان، انتعاش نسمة على شاطئ أملج.',
    notes: { top: 'ليمون، ملح بحري', heart: 'نيرولي، ريحان', base: 'أخشاب بحرية، مسك' },
    because: 'ملحه البحري مع الليمون والريحان منعش كنسمة على الشاطئ',
    sizes: [{ ml: 50, price: 320 }, { ml: 100, price: 590 }],
    image: 'images/bahr-umluj.webp',
    alt: 'زجاجة بحر أملج: زجاجة مستديرة من زجاج فيروزي وغطاء بيضاوي فضي مطفي',
  },
  {
    id: 'luluah',
    name: 'لؤلؤة',
    character: 'soft',
    description: 'مسك أبيض وزهر أبيض على كشمير ناعم، نظيف وهادئ.',
    notes: { top: 'برغموت، ألدهيد', heart: 'زهر أبيض، سوسن', base: 'مسك أبيض، كشمير' },
    because: 'مسكه الأبيض مع لمسة الكشمير نظيف وناعم كقماش الحرير',
    sizes: [{ ml: 50, price: 390 }, { ml: 100, price: 620 }],
    image: 'images/luluah.webp',
    alt: 'زجاجة لؤلؤة: زجاجة مستديرة بلمعة لؤلؤية وغطاء بيضاوي من الصدف فوق حلقة فضية',
  },
];

// Only perfumes with a photo appear on the site (collection, gift helper, product pages, cart).
const PERFUMES = ALL_PERFUMES.filter((perfume) => perfume.image);

const CARD_MAX = 140;

/* ---------- Formatting (one formatter for every number on the page) ---------- */

const numberFormat = new Intl.NumberFormat('ar-SA-u-nu-arab');
const num = (n) => numberFormat.format(n);
const sar = (n) => `${num(n)} ر.س`;

// Arabic count agreement: 1 / 2 / 3–10 / 11+.
function countPhrase(n, [one, two, few, many]) {
  if (n === 1) return one;
  if (n === 2) return two;
  if (n >= 3 && n <= 10) return `${num(n)} ${few}`;
  return `${num(n)} ${many}`;
}
const itemsPhrase = (n) => countPhrase(n, ['عطر واحد', 'عطران', 'عطور', 'عطرًا']);

// Card text is typed by the visitor: escape it wherever it goes through innerHTML.
const escapeHTML = (text) => text.replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

/* ---------- Shared helpers ---------- */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const byId = Object.fromEntries(PERFUMES.map((p) => [p.id, p]));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const checkedValue = (form, name) => form.querySelector(`input[name="${name}"]:checked`)?.value;

const announcer = $('[data-announcer]');
function announce(message) {
  announcer.textContent = '';
  // A fresh text node makes screen readers repeat identical messages.
  requestAnimationFrame(() => { announcer.textContent = message; });
}

const imageHTML = (perfume) => `
  <img src="${perfume.image}" width="1122" height="1402" loading="lazy" decoding="async" alt="${perfume.alt}">`;

/* ---------- Collection ---------- */

const grid = $('[data-grid]');
const sortSelect = $('[data-sort]');

// Price order uses each perfume's starting price (its smallest size), the «من …» on its card.
const SORTS = {
  default: { label: 'ترتيبنا', order: () => 0 },
  asc: { label: 'من الأرخص للأغلى', order: (a, b) => a.sizes[0].price - b.sizes[0].price },
  desc: { label: 'من الأغلى للأرخص', order: (a, b) => b.sizes[0].price - a.sizes[0].price },
};

const cardHTML = (perfume) => `
  <li class="perfume-card">
    <a href="#/perfume/${perfume.id}">
      <div class="frame">${imageHTML(perfume)}</div>
      <h3 class="card-name">${perfume.name}</h3>
      <p class="card-notes">${perfume.notes.heart}، ${perfume.notes.base}</p>
      <p class="card-meta">
        <span>${CHARACTERS[perfume.character].name}</span>
        <span>من <bdi>${sar(perfume.sizes[0].price)}</bdi></span>
      </p>
    </a>
  </li>`;

function renderGrid() {
  const sort = SORTS[sortSelect.value];
  grid.innerHTML = [...PERFUMES].sort(sort.order).map(cardHTML).join('');
}

sortSelect.addEventListener('change', () => {
  renderGrid();
  announce(`رُتّبت العطور: ${SORTS[sortSelect.value].label}`);
});

renderGrid();

/* ---------- Gift helper ---------- */

// The recommendation: among perfumes of the chosen character, the largest size the budget
// covers; across perfumes, the one whose fitting size uses most of the budget.
// Returns null when nothing of that character fits; nothing over budget is ever suggested.
function recommend(character, budget) {
  let best = null;
  for (const perfume of PERFUMES) {
    if (perfume.character !== character) continue;
    const fitting = perfume.sizes.filter((size) => size.price <= budget);
    if (!fitting.length) continue;
    const size = fitting[fitting.length - 1];
    if (!best || size.price > best.size.price) best = { perfume, size };
  }
  return best;
}

function cheapest(character) {
  return PERFUMES
    .filter((perfume) => perfume.character === character)
    .map((perfume) => ({ perfume, size: perfume.sizes[0] }))
    .reduce((a, b) => (b.size.price < a.size.price ? b : a));
}

const giftForm = $('[data-gift-form]');
const giftResult = $('[data-gift-result]');
const giftError = $('[data-gift-error]');

$('[data-character-options]').innerHTML = Object.entries(CHARACTERS).map(([id, character]) => `
  <label class="option">
    <input type="radio" name="character" value="${id}">
    <span class="option-face">
      <span class="swatch swatch-${id}" aria-hidden="true"></span>
      <strong>${character.name}</strong>
      <span class="option-note">${character.hint}</span>
    </span>
  </label>`).join('');

$('[data-budget-options]').innerHTML = BUDGETS.map((budget) => `
  <label class="option">
    <input type="radio" name="budget" value="${budget}">
    <span class="option-face">حتى <bdi>${sar(budget)}</bdi></span>
  </label>`).join('');

function matchHTML({ perfume, size }) {
  return `
    <div class="result">
      <div class="frame result-media">${imageHTML(perfume)}</div>
      <div class="result-copy">
        <p class="result-kicker">ترشيحنا لك</p>
        <h2 class="result-name" tabindex="-1">${perfume.name}</h2>
        <p class="result-reason">اخترنا «${perfume.name}» لأن ${perfume.because}، وحجم ${num(size.ml)} مل منه بـ<bdi>${sar(size.price)}</bdi> ضمن ميزانيتك.</p>
        <a class="button button-primary" href="#/perfume/${perfume.id}/${size.ml}">اختر الحجم والتغليف</a>
      </div>
    </div>`;
}

function noMatchHTML(character, budget) {
  const lowest = cheapest(character);
  const enough = BUDGETS.find((b) => b >= lowest.size.price);
  return `
    <div class="result result-none">
      <h2 class="result-name" tabindex="-1">لا يوجد عطر ${CHARACTERS[character].name} ضمن <bdi>${sar(budget)}</bdi></h2>
      <p class="result-reason">أقل سعر عندنا لهذا الطابع <bdi>${sar(lowest.size.price)}</bdi>، وهو «${lowest.perfume.name}» بحجم ${num(lowest.size.ml)} مل.</p>
      ${enough ? `<button class="button button-primary" type="button" data-raise-budget="${enough}">ارفع الميزانية إلى <bdi>${sar(enough)}</bdi></button>` : ''}
      <p class="result-aside">أو غيّر الطابع أو الميزانية من السؤالين أعلاه، ويتحدّث الترشيح مباشرة.</p>
    </div>`;
}

function showRecommendation({ moveFocus }) {
  const character = checkedValue(giftForm, 'character');
  const budget = Number(checkedValue(giftForm, 'budget'));
  const match = recommend(character, budget);
  giftResult.innerHTML = match ? matchHTML(match) : noMatchHTML(character, budget);
  giftResult.hidden = false;

  const heading = $('.result-name', giftResult);
  if (moveFocus) {
    heading.focus({ preventScroll: true });
    giftResult.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
  } else {
    announce(match ? `ترشيحنا لك: ${match.perfume.name}` : heading.textContent);
  }
}

giftForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const missing = ['character', 'budget'].find((name) => !checkedValue(giftForm, name));
  if (missing) {
    giftError.textContent = missing === 'character' ? 'اختر الطابع أولًا.' : 'اختر الميزانية.';
    giftError.hidden = false;
    giftForm.querySelector(`input[name="${missing}"]`).focus();
    return;
  }
  giftError.hidden = true;
  showRecommendation({ moveFocus: true });
});

// Once a recommendation is showing, changing either answer updates it in place.
giftForm.addEventListener('change', () => {
  giftError.hidden = true;
  const answered = checkedValue(giftForm, 'character') && checkedValue(giftForm, 'budget');
  if (!giftResult.hidden && answered) showRecommendation({ moveFocus: false });
});

giftResult.addEventListener('click', (event) => {
  const raise = event.target.closest('[data-raise-budget]');
  if (!raise) return;
  giftForm.querySelector(`input[name="budget"][value="${raise.dataset.raiseBudget}"]`).checked = true;
  showRecommendation({ moveFocus: true });
});

/* ---------- Product page ---------- */

const buyForm = $('[data-buy-form]');
const pd = {
  img: $('[data-p-img]'),
  character: $('[data-p-character]'),
  name: $('[data-p-name]'),
  desc: $('[data-p-desc]'),
  notes: $('[data-p-notes]'),
  sizes: $('[data-p-sizes]'),
  wraps: $('[data-p-wraps]'),
  cardToggle: $('[data-card-toggle]'),
  cardEditor: $('[data-card-editor]'),
  to: $('#card-to'),
  message: $('#card-message'),
  from: $('#card-from'),
  count: $('[data-card-count]'),
  previewTo: $('[data-preview-to]'),
  previewMessage: $('[data-preview-message]'),
  previewFrom: $('[data-preview-from]'),
  sumSize: $('[data-sum-size]'),
  sumSizePrice: $('[data-sum-size-price]'),
  sumWrap: $('[data-sum-wrap]'),
  sumCard: $('[data-sum-card]'),
  sumTotal: $('[data-sum-total]'),
  error: $('[data-buy-error]'),
  added: $('[data-added]'),
  addedText: $('[data-added-text]'),
};

let currentPerfume = null;

pd.wraps.innerHTML = WRAPS.map((wrap, i) => `
  <label class="option">
    <input type="radio" name="wrap" value="${wrap.id}" ${i === 0 ? 'checked' : ''}>
    <span class="option-face">
      <span class="wrap-swatch wrap-swatch-${wrap.id}" aria-hidden="true"></span>
      <strong>${wrap.name}</strong>
      <span class="option-note">${wrap.note}</span>
      <span class="option-price">${wrap.price ? `+<bdi>${sar(wrap.price)}</bdi>` : 'مجانًا'}</span>
    </span>
  </label>`).join('');

// Opens a perfume with `ml` preselected (the gift helper passes the size it quoted),
// or its smallest size. Every visit starts from a fresh form.
function renderProduct(perfume, ml) {
  currentPerfume = perfume;
  pd.img.src = perfume.image;
  pd.img.alt = perfume.alt;
  pd.character.textContent = CHARACTERS[perfume.character].name;
  pd.name.textContent = perfume.name;
  pd.desc.textContent = perfume.description;
  pd.notes.innerHTML = Object.entries(NOTE_LABELS).map(([key, label]) => `
    <div><dt>${label}</dt><dd>${perfume.notes[key]}</dd></div>`).join('');

  const chosen = perfume.sizes.find((size) => size.ml === ml) || perfume.sizes[0];
  pd.sizes.innerHTML = perfume.sizes.map((size) => `
    <label class="option">
      <input type="radio" name="size" value="${size.ml}" ${size === chosen ? 'checked' : ''}>
      <span class="option-face">
        <strong>${num(size.ml)} مل</strong>
        <span class="option-note"><bdi>${sar(size.price)}</bdi></span>
      </span>
    </label>`).join('');

  buyForm.reset(); // wrap back to «بدون تغليف», card off and empty
  $(`input[name="size"][value="${chosen.ml}"]`, pd.sizes).checked = true;
  pd.cardEditor.hidden = true;
  pd.error.hidden = true;
  pd.added.hidden = true;
  updateBuy();
}

function readCard() {
  if (!pd.cardToggle.checked) return null;
  return { to: pd.to.value.trim(), message: pd.message.value.trim(), from: pd.from.value.trim() };
}

function selection() {
  const size = currentPerfume.sizes.find((s) => s.ml === Number(checkedValue(buyForm, 'size')));
  const wrap = WRAPS.find((w) => w.id === checkedValue(buyForm, 'wrap'));
  return { perfume: currentPerfume, size, wrap, card: readCard() };
}

const unitPrice = ({ size, wrap }) => size.price + wrap.price;

function updatePreview() {
  const to = pd.to.value.trim();
  const message = pd.message.value.trim();
  const from = pd.from.value.trim();
  // Placeholders (muted) show only until the visitor types; the printed card has their words.
  pd.previewTo.textContent = to ? `إلى ${to}` : 'إلى من تحب';
  pd.previewTo.classList.toggle('is-placeholder', !to);
  pd.previewMessage.textContent = message || 'اكتب ما تشعر به.';
  pd.previewMessage.classList.toggle('is-placeholder', !message);
  pd.previewFrom.textContent = from ? `من ${from}` : '';
  pd.count.textContent = `الأحرف: ${num(pd.message.value.length)} من ${num(CARD_MAX)}`;
}

function updateBuy() {
  const chosen = selection();
  pd.sumSize.textContent = `${chosen.perfume.name}، ${num(chosen.size.ml)} مل`;
  pd.sumSizePrice.textContent = sar(chosen.size.price);
  pd.sumWrap.innerHTML = chosen.wrap.price
    ? `${chosen.wrap.name}، <bdi>${sar(chosen.wrap.price)}</bdi>`
    : chosen.wrap.name;
  pd.sumCard.hidden = !chosen.card;
  pd.sumTotal.textContent = sar(unitPrice(chosen));
  pd.cardEditor.hidden = !pd.cardToggle.checked;
  updatePreview();
}

buyForm.addEventListener('input', () => {
  pd.added.hidden = true;
  pd.error.hidden = true;
  updateBuy();
});

buyForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const chosen = selection();
  if (chosen.card && !chosen.card.message) {
    pd.error.textContent = 'اكتب رسالة البطاقة، أو ألغِ البطاقة.';
    pd.error.hidden = false;
    pd.message.focus();
    return;
  }
  addToCart(chosen);
  const text = `أُضيف «${chosen.perfume.name}» (${num(chosen.size.ml)} مل) للسلة.`;
  pd.addedText.textContent = text;
  pd.added.hidden = false;
  announce(text);
});

/* ---------- Dialog focus handling ---------- */

// Native <dialog>.showModal() traps focus, makes the page inert and closes on Escape.
// We add: focus a sensible element on open, and return focus to the trigger on close.
const returnFocus = new Map();

function openDialog(dialog, trigger, focusTarget) {
  returnFocus.set(dialog, trigger);
  dialog.showModal();
  focusTarget.focus();
}

$$('dialog').forEach((dialog) => {
  dialog.addEventListener('close', () => {
    const trigger = returnFocus.get(dialog);
    returnFocus.delete(dialog);
    if (trigger && trigger.isConnected) trigger.focus();
  });
  // Clicking the dimmed backdrop (the dialog element itself) closes it.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  $$('[data-close]', dialog).forEach((control) => {
    control.addEventListener('click', () => dialog.close());
  });
});

/* ---------- Demo cart ---------- */

// One line per distinct gift: same perfume, size, wrapping and card text add up; anything
// different gets its own line.
const cart = [];
let nextLineId = 1;

const sameCard = (a, b) => (!a && !b) || (a && b && a.to === b.to && a.message === b.message && a.from === b.from);

function addToCart({ perfume, size, wrap, card }) {
  const line = cart.find((l) => l.perfume === perfume && l.size === size && l.wrap === wrap && sameCard(l.card, card));
  if (line) line.qty += 1;
  else cart.push({ id: nextLineId++, perfume, size, wrap, card, qty: 1 });
  cartUI.done.hidden = true;
  renderCart();
}

const cartDialog = $('[data-cart-dialog]');
const cartUI = {
  title: $('#cart-title'),
  lines: $('[data-cart-lines]'),
  empty: $('[data-cart-empty]'),
  done: $('[data-cart-done]'),
  doneText: $('[data-cart-done-text]'),
  foot: $('[data-cart-foot]'),
  total: $('[data-cart-total]'),
  count: $('[data-cart-count]'),
  headerButton: $('.cart-button'),
};

function cartTotals() {
  return cart.reduce((sum, line) => ({
    items: sum.items + line.qty,
    total: sum.total + line.qty * unitPrice(line),
  }), { items: 0, total: 0 });
}

function lineHTML(line) {
  const { id, perfume, size, wrap, card, qty } = line;
  const label = `${perfume.name} ${num(size.ml)} مل، ${wrap.name}`;
  const cardText = card && `بطاقة${card.to ? ` إلى ${escapeHTML(card.to)}` : ''}: «${escapeHTML(card.message)}»`;
  return `
    <li class="cart-line" data-line="${id}">
      <img src="${perfume.image}" alt="" width="64" height="80">
      <div class="cart-line-info">
        <p class="cart-line-name">${perfume.name}</p>
        <p class="cart-line-meta">${num(size.ml)} مل، ${wrap.name}</p>
        ${cardText ? `<p class="cart-line-card">${cardText}</p>` : ''}
        <p class="cart-line-meta"><bdi>${sar(unitPrice(line))}</bdi> للواحد</p>
      </div>
      <bdi class="cart-line-total">${sar(qty * unitPrice(line))}</bdi>
      <div class="cart-line-controls">
        <div class="stepper">
          <button type="button" data-action="inc" aria-label="زيادة كمية ${label}">+</button>
          <output aria-label="الكمية">${num(qty)}</output>
          <button type="button" data-action="dec" aria-label="إنقاص كمية ${label}" ${qty <= 1 ? 'disabled' : ''}>−</button>
        </div>
        <button class="text-button" type="button" data-action="remove" aria-label="إزالة ${label} من السلة">إزالة</button>
      </div>
    </li>`;
}

function renderCart() {
  cartUI.lines.innerHTML = cart.map(lineHTML).join('');
  const { items, total } = cartTotals();
  cartUI.total.textContent = sar(total);
  cartUI.empty.hidden = cart.length > 0 || !cartUI.done.hidden;
  cartUI.foot.hidden = cart.length === 0;
  cartUI.count.textContent = num(items);
  cartUI.headerButton.setAttribute('aria-label', items ? `السلة: ${itemsPhrase(items)}` : 'السلة: فارغة');
}

cartUI.lines.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const id = Number(button.closest('[data-line]').dataset.line);
  const index = cart.findIndex((l) => l.id === id);
  const line = cart[index];
  const { action } = button.dataset;

  if (action === 'inc') line.qty += 1;
  if (action === 'dec' && line.qty > 1) line.qty -= 1;
  if (action === 'remove') cart.splice(index, 1);
  renderCart();

  // Keep keyboard focus where the person was working.
  if (action !== 'remove') {
    const row = $(`[data-line="${id}"]`, cartUI.lines);
    const same = $(`[data-action="${action}"]`, row);
    (same.disabled ? $('[data-action="inc"]', row) : same).focus();
    announce(`الكمية ${num(line.qty)}، والمجموع ${cartUI.total.textContent}`);
  } else {
    const next = cart[Math.min(index, cart.length - 1)];
    (next ? $(`[data-line="${next.id}"] [data-action="remove"]`, cartUI.lines) : cartUI.title).focus();
    announce(`أُزيل ${line.perfume.name} من السلة.`);
  }
});

$('[data-checkout]').addEventListener('click', () => {
  const { items, total } = cartTotals();
  cart.length = 0;
  cartUI.doneText.textContent = `${itemsPhrase(items)} بمجموع ${sar(total)}. هذا طلب تجريبي: لم يُدفع شيء ولن يُشحن شيء.`;
  cartUI.done.hidden = false;
  renderCart();
  $('.cart-done-title', cartUI.done).focus();
});

$$('[data-open-cart]').forEach((button) => {
  button.addEventListener('click', () => openDialog(cartDialog, button, cartUI.title));
});

cartDialog.addEventListener('close', () => {
  // A finished demo order shows once; the next visit to the cart starts from the empty state.
  if (!cartUI.done.hidden) {
    cartUI.done.hidden = true;
    renderCart();
  }
});

renderCart();

/* ---------- Views ---------- */

// One page, three views. The address decides which one shows: #/gift, #/perfume/<id>[/<ml>],
// or the home page for anything else. Plain anchors (#collection, #main) still scroll as usual.
const views = $$('[data-view]');
const HOME_TITLE = document.title;
let firstRoute = true;

function showView(name, title, { focus }) {
  views.forEach((view) => { view.hidden = view.dataset.view !== name; });
  document.title = title;
  if (!focus) return;
  window.scrollTo(0, 0);
  $(`[data-view="${name}"] h1`).focus({ preventScroll: true });
}

function route() {
  const focus = !firstRoute; // on first load, leave focus where the browser puts it
  firstRoute = false;
  const hash = decodeURIComponent(location.hash);
  const [, , id, ml] = hash.split('/');

  if (hash.startsWith('#/perfume/') && byId[id]) {
    renderProduct(byId[id], Number(ml));
    showView('product', `${byId[id].name} | طَيْف`, { focus });
  } else if (hash === '#/gift') {
    showView('gift', 'ساعدني أختار هدية | طَيْف', { focus });
  } else if (hash === '' || hash.startsWith('#/')) {
    showView('home', HOME_TITLE, { focus });
  } else {
    // A plain anchor: if its target sits in a hidden view, show that view first.
    const target = document.getElementById(hash.slice(1));
    const view = target && target.closest('[data-view]');
    if (view && view.hidden) {
      showView(view.dataset.view, HOME_TITLE, { focus: false });
      target.scrollIntoView();
    }
  }
}

window.addEventListener('hashchange', route);
route();

// The logo always returns to the top, even when the address is already #/.
$('[data-logo]').addEventListener('click', () => {
  if (location.hash === '#/') window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
});

/* ---------- Page chrome ---------- */

const header = $('.site-header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
