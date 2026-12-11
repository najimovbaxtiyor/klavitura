const get = id => document.getElementById(id);
const input = get('input');
const lessons = {
  uz: [
    ['F va J tayanchlari', 'Bo‘rtmalarni paypaslab toping. F ga chap, J ga o‘ng ko‘rsatkichni qo‘ying.', 'fj jf ff jj fjfj jfjf ffjj jjff'],
    ['D va K', 'O‘rta barmoqlarni D va K ustiga qo‘ying. Ko‘rsatkichlar F va J da qolsin.', 'df jk fd kj dfd jkj dk kd fjdk djkf'],
    ['S va L', 'S va L ni nomsiz barmoqlar bilan bosing. Har safar barmoq o‘z joyiga qaytsin.', 'sd kl ds lk sl ls sdf jkl sk dl fsl jds'],
    ['A va ;', 'Chap jimjiloq A ni, o‘ng jimjiloq nuqtali vergulni bosadi.', 'as l; sa ;l a; ;a asdf jkl; sal dal al;'],
    ['G va H', 'Ko‘rsatkichlarni F va J dan markazga siljiting, bosgach tayanchga qaytaring.', 'fg jh gf hj gh hg asdfg hjkl; had gala shal'],
    ['Yuqori qator', 'Barmoqni yuqoriga uzating va o‘rta qatorga qaytaring. O‘z barmog‘ingizni almashtirmang.', 'qwer tyui op poiuy trewq qator uy yorug oq qutqar top'],
    ['Pastki qator', 'Barmoqni pastga siljiting. Kaftni yon tomonga surmasdan yozing.', 'zxcv bnm ,./ zamon nam maysa, sabr.'],
    ['So‘zlar', 'Qatorlar orasida almashing. Ko‘zingiz matnda tursin, bo‘sh joyni bosh barmoq bilan bosing.', "mashq sabr yozuv klaviatura o'rganish to'g'ri tezlik tinchlik"],
    ['Raqamlar', 'Avval yuqori qatorni sinang. Raqamlar blokida 4, 5, 6 ustiga o‘ng ko‘rsatkich, o‘rta va nomsiz barmoqni qo‘ying. 0 ni bosh barmoq bilan bosing.', '12345 67890 2026 105 739 864 0123456789'],
    ['Shift va tinish belgilari', 'Katta harf uchun ikkinchi qo‘ldagi Shift ni jimjiloq bilan ushlang.', 'Salom, Aziza. Bugun yaxshi kun. Men uyga boraman.'],
    ['Gaplar', 'Qatorlar va tinish belgilari orasida bir maromda yozing.', "Bugun yangi kun. Men sekin, lekin aniq yozaman. Har kuni ozgina mashq qilaman."],
    ['Yordamsiz sinov', 'Bu mashq tugma va barmoq yordamisiz boshlanadi. Matnga qarab yozing.', "Har bir mashqdan keyin barmoqlarimni joyiga qaytaraman. Endi klaviaturaga qaramasdan aniq yozishga harakat qilaman."]
  ],
  ru: [
    ['А va О tayanchlari', 'F va J bo‘rtmalari kirill tartibida А va О tugmalariga to‘g‘ri keladi.', 'ао оа аа оо аоао оаоа ааао ооаа'],
    ['В va Л', 'В va Л ni o‘rta barmoqlar bilan bosing.', 'ва ол ав ло вав лол вл лв аовл вола'],
    ['Ы va Д', 'Ы va Д ni nomsiz barmoqlar bilan bosing.', 'ыв лд вы дл ыд ды ыва олд выл вода'],
    ['Ф va Ж', 'Ф va Ж ni jimjiloqlar bilan bosing.', 'фы дж ыф жд фж жф фыва олдж'],
    ['П va Р', 'Ko‘rsatkichlarni markazga siljiting, bosgach А va О ga qaytaring.', 'ап ор па ро пр рп фывап ролдж папа пар пол'],
    ['Yuqori qator', 'Yuqoridagi harflardan so‘ng barmoqlaringizni o‘rta qatorga qaytaring.', 'йцуке нгшщз хъ ёж река окно утро'],
    ['Pastki qator', 'Pastdagi harflarni bosgach, barmoqlaringizni o‘rta qatorga qaytaring.', 'ячсм ить бю. мяч мир. тень мимо'],
    ['So‘zlar', 'So‘zlar orasidagi bo‘sh joyni bosh barmoq bilan bosing.', 'дом школа наука слово урок дверь эхо клавиатура'],
    ['Raqamlar', 'Avval yuqori qatorni sinang. Raqamlar blokida 4, 5, 6 ustiga o‘ng ko‘rsatkich, o‘rta va nomsiz barmoqni qo‘ying. 0 ni bosh barmoq bilan bosing.', '12345 67890 2026 105 739 864 0123456789'],
    ['Shift va nuqta', 'Katta harf uchun ikkinchi qo‘ldagi Shift ni jimjiloq bilan ushlang.', 'Привет. Сегодня хороший день. Я иду домой.'],
    ['Gaplar', 'Qatorlar va tinish belgilari orasida bir maromda yozing.', 'Сегодня новый день. Я пишу медленно и точно. Завтра я снова буду тренироваться.'],
    ['Yordamsiz sinov', 'Bu mashq tugma va barmoq yordamisiz boshlanadi. Matnga qarab yozing.', 'Каждый день я немного тренируюсь. После каждого нажатия я возвращаю пальцы на исходные клавиши.']
  ]
};
const passingAccuracy = 90;
const homeKeys = {uz: 'ASDFJKL;', ru: 'ФЫВАОЛДЖ'};
const padFingers = [8, 4, 5, 6, 4, 5, 6, 4, 5, 6];
const fingerColors = ['#ecacc2', '#c5acfa', '#8bbdfa', '#72d8be', '#f5ca76', '#ffab8b', '#a8d783', '#75d4ec', '#ddd8c6'];
const homeCodes = ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon', 'Space'];
const svgNamespace = 'http://www.w3.org/2000/svg';
const fingerLayer = document.createElementNS(svgNamespace, 'svg');
fingerLayer.classList.add('finger-layer');
let currentHint;
let currentShift;

const fingers = ['Chap jimjiloq', 'Chap nomsiz barmoq', 'Chap o‘rta barmoq', 'Chap ko‘rsatkich', 'O‘ng ko‘rsatkich', 'O‘ng o‘rta barmoq', 'O‘ng nomsiz barmoq', 'O‘ng jimjiloq'];
const keyRows = [
  [`\`1234567890-=`, 'ё1234567890-=', 'Backquote Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0 Minus Equal', [0,0,1,2,3,3,4,4,5,6,7,7,7]],
  ['qwertyuiop[]\\', 'йцукенгшщзхъ\\', 'KeyQ KeyW KeyE KeyR KeyT KeyY KeyU KeyI KeyO KeyP BracketLeft BracketRight Backslash', [0,1,2,3,3,4,4,5,6,7,7,7,7]],
  ["asdfghjkl;'", 'фывапролджэ', 'KeyA KeyS KeyD KeyF KeyG KeyH KeyJ KeyK KeyL Semicolon Quote', [0,1,2,3,3,4,4,5,6,7,7]],
  ['zxcvbnm,./', 'ячсмитьбю.', 'KeyZ KeyX KeyC KeyV KeyB KeyN KeyM Comma Period Slash', [0,1,2,3,3,4,4,5,6,7]]
];
const keyElements = new Map();
const layouts = {uz: new Map(), ru: new Map()};
const pressed = new Set();
let language = 'uz';
let lesson = 0;
let target;
let spans;
let start;
let elapsed;
let attempts;
let errors;
let previous;
let completed;
let scores = {};
try { scores = JSON.parse(localStorage.getItem('klavitura-levels-v2')) || {}; } catch {}

function key(parent, label, code, width = 1, secondary = '', extra = '', finger) {
  const element = document.createElement('span');
  element.className = 'key ' + extra;
  element.style.setProperty('--key-width', width);
  element.textContent = label;
  if (secondary) {
    const legend = document.createElement('small');
    legend.textContent = secondary;
    element.append(legend);
  }
  if (finger !== undefined) {
    element.dataset.finger = finger;
    element.style.setProperty('--finger-color', fingerColors[finger]);
  }
  if (code) keyElements.set(code, element);
  parent.append(element);
}

function buildKeyboard() {
  const main = document.createElement('div');
  main.className = 'main-keys';
  get('keyboard').append(main);
  const starts = [null, ['Tab', 'Tab', 1.5], ['Caps', 'CapsLock', 1.75], ['⇧', 'ShiftLeft', 2.25]];
  const ends = [['←', 'Backspace', 2], null, ['↵', 'Enter', 2.25], ['⇧', 'ShiftRight', 2.75]];
  keyRows.forEach(([latin, cyrillic, names, fingerIds], rowIndex) => {
    const row = document.createElement('div');
    row.className = 'key-row';
    if (starts[rowIndex]) key(row, ...starts[rowIndex], '', '', 0);
    names.split(' ').forEach((code, index) => {
      const char = latin[index];
      const ru = cyrillic[index];
      const finger = fingerIds[index];
      layouts.uz.set(char, {code, finger});
      layouts.ru.set(ru, {code, finger});
      key(row, char.toUpperCase(), code, 1, ru === char ? '' : ru.toUpperCase(), /^Key[FJ]$/.test(code) ? 'home' : '', finger);
    });
    if (ends[rowIndex]) key(row, ...ends[rowIndex], '', '', 7);
    main.append(row);
  });
  const bottom = document.createElement('div');
  bottom.className = 'key-row';
  for (const item of [['Ctrl','ControlLeft',1.25],['Fn','',1],['⊞','MetaLeft',1],['Alt','AltLeft',1.25],['Bo‘sh joy','Space',6],['Alt Gr','AltRight',1.25],['Ctrl','ControlRight',1.25],['‹','ArrowLeft',1],['↕','ArrowUp',1],['›','ArrowRight',1]]) key(bottom, ...item, '', '', item[1] === 'Space' ? 8 : undefined);
  main.append(bottom);
  const pad = document.createElement('div');
  pad.className = 'pad';
  for (const [label, code, extra] of [['Num','NumLock'],['/','NumpadDivide'],['×','NumpadMultiply'],['−','NumpadSubtract'],['7','Numpad7'],['8','Numpad8'],['9','Numpad9'],['+','NumpadAdd','tall'],['4','Numpad4'],['5','Numpad5'],['6','Numpad6'],['1','Numpad1'],['2','Numpad2'],['3','Numpad3'],['↵','NumpadEnter','tall'],['0','Numpad0','wide'],['.','NumpadDecimal']]) key(pad, label, code, 1, '', extra, /^Numpad[0-9]$/.test(code) ? padFingers[Number(label)] : code === 'NumLock' ? undefined : 7);
  get('keyboard').append(pad, fingerLayer);
  new ResizeObserver(drawHands).observe(get('keyboard'));
}

function renderFingerLegend() {
  const names = ['Jimjiloq', 'Nomsiz', 'O‘rta', 'Ko‘rsatkich', 'Ko‘rsatkich', 'O‘rta', 'Nomsiz', 'Jimjiloq'];
  const groups = [0, 4].map((start, hand) => {
    const group = document.createElement('section');
    group.className = 'finger-group';
    const title = document.createElement('h3');
    title.textContent = hand === 0 ? 'Chap qo‘l' : 'O‘ng qo‘l';
    group.append(title);
    for (let index = start; index < start + 4; index++) {
      const entry = document.createElement('div');
      const anchor = document.createElement('b');
      anchor.style.setProperty('--finger-color', fingerColors[index]);
      anchor.textContent = homeKeys[language][index];
      const keys = [...layouts[language]].filter(([, mapping]) => mapping.finger === index);
      entry.append(anchor, names[index]);
      const assignment = document.createElement('small');
      assignment.textContent = keys.map(([char]) => char.toUpperCase()).join(' ');
      entry.append(assignment);
      group.append(entry);
    }
    return group;
  });
  get('finger-legend').replaceChildren(...groups);
}

function svgShape(parent, tag, attributes) {
  const element = document.createElementNS(svgNamespace, tag);
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  parent.append(element);
  return element;
}

function drawFinger(hand, root, tip, width, finger, active, thumb) {
  const [x, y] = tip;
  const [baseX, baseY] = root;
  const length = Math.hypot(x - baseX, y - baseY) || 1;
  const dx = (x - baseX) / length;
  const dy = (y - baseY) / length;
  const point = (along, across) => `${x + dx * along - dy * across} ${y + dy * along + dx * across}`;
  const group = svgShape(hand, 'g', {
    class: active ? 'drawn-finger active-finger' : 'drawn-finger',
    'data-finger': finger
  });
  const joint = -length * .43;
  svgShape(group, 'path', {
    class: 'finger-skin',
    d: `M ${point(-length, -width)}
      Q ${point(joint, -width * 1.05)} ${point(-width, -width * .69)}
      C ${point(width * .30, -width * .68)} ${point(width * .30, width * .68)} ${point(-width, width * .69)}
      Q ${point(joint, width * .85)} ${point(-length, width)} Z`
  });
  svgShape(group, 'path', {
    class: 'finger-crease',
    d: `M ${point(joint, -width * .48)} Q ${point(joint + 2, 0)} ${point(joint, width * .48)}`
  });
  if (!thumb) {
    svgShape(group, 'path', {
      class: 'finger-crease',
      d: `M ${point(joint - 4, -width * .28)} Q ${point(joint - 2, 0)} ${point(joint - 4, width * .32)}`
    });
  }
  svgShape(group, 'path', {
    class: 'finger-nail',
    d: `M ${point(-width * 1.25, -width * .39)}
      Q ${point(-width * 1.55, 0)} ${point(-width * 1.25, width * .39)}
      L ${point(-width * .59, width * .39)}
      Q ${point(-width * .21, 0)} ${point(-width * .59, -width * .39)} Z`,
    fill: active ? fingerColors[finger] : '#f5c9b7'
  });
  if (active) {
    svgShape(group, 'circle', {class: 'finger-contact', cx: x, cy: y, r: 4, fill: fingerColors[finger]});
  }
}

function drawHands() {
  fingerLayer.replaceChildren();
  if (!get('show-keys').checked) return;
  const board = get('keyboard').getBoundingClientRect();
  const point = code => {
    const rect = keyElements.get(code).getBoundingClientRect();
    return [rect.left - board.left + rect.width / 2, rect.bottom - board.top - 8];
  };
  const padMode = lesson === 8 && get('use-numpad').checked;
  const padHomes = ['Numpad4', 'Numpad5', 'Numpad6', 'NumpadAdd'];
  const hands = padMode ? [4] : [0, 4];
  const space = point('Space');

  for (const start of hands) {
    const right = start === 4;
    const direction = right ? -1 : 1;
    const bases = (padMode ? padHomes : homeCodes.slice(start, start + 4)).map(point);
    const center = (bases[0][0] + bases[3][0]) / 2;
    const palmWidth = (bases[3][0] - bases[0][0]) * .35;
    const size = Math.min(1.15, palmWidth / 43);
    const palmTop = bases[1][1] + 34 * size;
    const wrist = board.height + 1;
    const hand = svgShape(fingerLayer, 'g', {class: 'human-hand'});
    const palmLeft = center - palmWidth;
    const palmRight = center + palmWidth;

    svgShape(hand, 'path', {
      class: 'hand-skin',
      d: `M ${center - palmWidth * .54} ${wrist}
        C ${center - palmWidth * .63} ${wrist - 15} ${palmLeft - 5} ${palmTop + 22} ${palmLeft - 3} ${palmTop + 9}
        Q ${palmLeft - 6} ${palmTop - 8} ${center} ${palmTop - 9}
        Q ${palmRight + 6} ${palmTop - 8} ${palmRight + 3} ${palmTop + 9}
        C ${palmRight + 5} ${palmTop + 22} ${center + palmWidth * .63} ${wrist - 15} ${center + palmWidth * .54} ${wrist} Z`
    });

    for (const [index, home] of bases.entries()) {
      const finger = start + index;
      const guidance = [currentHint, currentShift].find(item => item?.finger === finger);
      const root = [center + (home[0] - center) * .68, palmTop + 1];
      const width = (finger === 0 || finger === 7 ? 8.5 : 10.5) * size;
      drawFinger(hand, root, guidance ? point(guidance.code) : home, width, finger, Boolean(guidance), false);
    }

    const thumbActive = currentHint?.finger === 8 && (padMode ? currentHint.code === 'Numpad0' : right);
    const thumbTip = padMode ? point('Numpad0') : [space[0] - direction * 25, space[1] + 4];
    const thumbRoot = [center + direction * palmWidth * .68, palmTop + 23 * size];
    drawFinger(hand, thumbRoot, thumbActive ? point(currentHint.code) : thumbTip, 12 * size, 8, thumbActive, true);
    svgShape(hand, 'path', {
      class: 'hand-contour',
      d: `M ${center + direction * palmWidth * .62} ${palmTop + 19 * size}
        Q ${center + direction * palmWidth * .23} ${palmTop + 17 * size} ${center + direction * palmWidth * .34} ${wrist - 6}`
    });
  }
  if (padMode && currentHint?.code === 'Space') {
    const hand = svgShape(fingerLayer, 'g', {class: 'human-hand'});
    drawFinger(hand, [space[0] - 25, board.height + 4], space, 11, 8, true, true);
  }
}

function unlocked(index) {
  return index === 0 || Boolean(scores[language + (index - 1)]?.passed);
}

function resumeLesson() {
  const next = lessons[language].findIndex((_, index) => !scores[language + index]?.passed);
  return next < 0 ? 0 : next;
}

function renderLessons() {
  const passed = lessons[language].filter((_, index) => scores[language + index]?.passed).length;
  get('course-progress').textContent = `${passed} / ${lessons[language].length} daraja o‘tildi`;
  get('lessons').replaceChildren(...lessons[language].map(([title], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    if (index === lesson) button.setAttribute('aria-current', 'true');
    const number = document.createElement('span');
    number.className = 'lesson-index';
    number.textContent = String(index + 1).padStart(2, '0');
    button.disabled = !unlocked(index);
    button.append(number, title);
    if (scores[language + index]?.passed) {
      const badge = document.createElement('span');
      badge.className = 'lesson-done';
      badge.textContent = '✓';
      badge.setAttribute('aria-label', 'Daraja o‘tildi');
      button.append(badge);
    }
    button.addEventListener('click', () => selectLesson(index, true));
    return button;
  }));
}

function selectLesson(index, focus) {
  if (!unlocked(index)) return;
  lesson = index;
  get('numpad-choice').hidden = index !== 8;
  get('show-keys').checked = index !== lessons[language].length - 1;
  const [title, description, text] = lessons[language][lesson];
  target = text;
  start = elapsed = attempts = errors = 0;
  previous = '';
  completed = false;
  input.value = '';
  input.readOnly = false;
  input.maxLength = target.length;
  get('lesson-number').textContent = `Tavsiya: ${Math.floor(index / 2) + 1}-kun · ${index + 1}-daraja`;
  get('lesson-title').textContent = title;
  get('description').textContent = description;
  get('plain-text').textContent = target;
  get('result').hidden = true;
  spans = [];
  const words = target.match(/\S+\s*/g).map(word => {
    const group = document.createElement('span');
    group.className = 'word';
    for (const char of word) {
      const span = document.createElement('span');
      span.textContent = char;
      spans.push(span);
      group.append(span);
    }
    return group;
  });
  get('text').replaceChildren(...words);
  renderLessons();
  renderFingerLegend();
  render();
  if (focus) input.focus({preventScroll: true});
}

function stats() {
  const correct = [...input.value].filter((char, index) => char === target[index]).length;
  const minutes = start ? (elapsed || performance.now() - start) / 60000 : 0;
  const speed = Math.round(correct / 5 / Math.max(minutes, 1 / 60));
  const accuracy = attempts ? Math.round((attempts - errors) * 100 / attempts) : 100;
  get('speed').textContent = speed;
  get('accuracy').textContent = attempts ? accuracy + '%' : '—';
  get('record').textContent = scores[language + lesson]?.speed ?? '—';
  return {speed, accuracy, passed: (attempts - errors) * 100 >= passingAccuracy * attempts};
}

function render() {
  const value = input.value;
  let firstError = -1;
  spans.forEach((span, index) => {
    const wrong = index < value.length && value[index] !== target[index];
    if (wrong && firstError < 0) firstError = index;
    span.className = 'char ' + (index < value.length ? (wrong ? 'wrong' : 'correct') : index === value.length ? 'active' : '');
  });
  const position = value.length === target.length && firstError >= 0 ? firstError : value.length;
  const next = target[position];
  const percent = Math.round(value.length * 100 / target.length);
  get('count').textContent = value.length + ' / ' + target.length;
  get('progress').setAttribute('aria-valuenow', percent);
  get('progress').firstElementChild.style.width = percent + '%';
  const padMode = lesson === 8 && get('use-numpad').checked;
  const hint = next === ' ' ? {code: 'Space', finger: 8}
    : padMode && /^[0-9]$/.test(next) ? {code: 'Numpad' + next, finger: padFingers[Number(next)]}
    : layouts[language].get(next?.toLowerCase());
  const uppercase = next && next.toLowerCase() !== next;
  const show = get('show-keys').checked;
  currentHint = hint;
  currentShift = uppercase && hint ? (hint.finger < 4
    ? {code: 'ShiftRight', finger: 7} : {code: 'ShiftLeft', finger: 0}) : null;
  get('keyboard').classList.toggle('show-fingers', show);
  get('finger-legend').hidden = !show || padMode;
  for (const [code, element] of keyElements) {
    element.classList.toggle('target', Boolean(show && (code === hint?.code || code === currentShift?.code)));
    element.classList.toggle('pressed', pressed.has(code));
  }
  drawHands();
  if (show && hint) {
    const wrap = get('keyboard').parentElement;
    const key = keyElements.get(hint.code).getBoundingClientRect();
    const bounds = wrap.getBoundingClientRect();
    if (key.left < bounds.left || key.right > bounds.right) {
      wrap.scrollLeft += (key.left + key.right - bounds.left - bounds.right) / 2;
    }
  }
  const label = next === ' ' ? 'Bo‘sh joy' : next?.toUpperCase();
  const finger = hint?.finger === 8
    ? (padMode && hint.code === 'Space' ? 'Chap bosh barmoq' : 'O‘ng bosh barmoq')
    : fingers[hint?.finger];
  get('finger').textContent = !show ? 'Barmoq yordami o‘chiq' : hint ? label + ' · ' + finger : 'Mashq bajarildi';
  get('finger').style.setProperty('--hint-color', show && hint ? fingerColors[hint.finger] : '');
  let movement = '';
  if (show && hint) {
    const home = padMode ? '456+0'[hint.finger - 4] : homeKeys[language][hint.finger];
    const shift = currentShift ? `Avval ${fingers[currentShift.finger].toLowerCase()} bilan Shift ni ushlang. ` : '';
    if (hint.finger === 8 || label === home) {
      movement = `${shift}${label} tugmasini yengil bosing va qo‘yib yuboring.`;
    } else {
      movement = `${shift}Barmoqni ${home} dan ${label} ga siljiting, yengil bosib, ${home} ga qaytaring.`;
    }
  }
  get('movement').textContent = movement;
  get('prompt').textContent = completed ? 'Mashq tugadi' : value.length === target.length ? 'Xatoni Backspace bilan tuzating' : language === 'ru' && !value ? 'Ruscha klaviatura tartibini yoqing va yozing' : !value ? 'Boshlash uchun yozing' : '';
  stats();
}

function finish() {
  completed = true;
  elapsed = performance.now() - start;
  input.readOnly = true;
  const {speed, accuracy, passed} = stats();
  const id = language + lesson;
  const prior = scores[id];
  scores[id] = {speed: Math.max(speed, prior?.speed ?? 0), passed: passed || Boolean(prior?.passed)};
  try { localStorage.setItem('klavitura-levels-v2', JSON.stringify(scores)); } catch {}
  const next = lesson + 1;
  const final = next === lessons[language].length;
  const message = passed ? (final ? 'Barcha darajalar o‘tildi!' : 'Daraja o‘tildi!') : 'Keyingi daraja uchun kamida 90% aniqlik kerak.';
  get('summary').textContent = `${speed} so‘z/daq · ${accuracy}% aniqlik. ${message}`;
  get('next').textContent = !passed ? 'Yana mashq qilish' : final ? 'Boshidan boshlash' : 'Keyingi daraja →';
  get('next').onclick = () => selectLesson(!passed ? lesson : final ? 0 : next, true);
  get('result').hidden = false;
  renderLessons();
}

input.addEventListener('input', event => {
  if (completed || event.isComposing) return;
  const value = input.value;
  if (!start && value) start = performance.now();
  let common = 0;
  while (common < value.length && previous[common] === value[common]) common++;
  for (let index = common; index < value.length; index++) {
    attempts++;
    if (value[index] !== target[index]) errors++;
  }
  previous = value;
  if (value === target) finish();
  render();
});

input.addEventListener('paste', event => event.preventDefault());
input.addEventListener('drop', event => event.preventDefault());
document.addEventListener('keydown', event => {
  if (event.ctrlKey || event.altKey || event.metaKey || event.isComposing) return;
  if (event.code === 'Escape' && document.activeElement === input) {
    input.blur();
    return;
  }
  const editingKey = event.key.length === 1 || event.key === 'Backspace';
  const active = document.activeElement;
  if (!completed && editingKey && (active === document.body || active === input)) input.focus({preventScroll: true});
  pressed.add(event.code);
  keyElements.get(event.code)?.classList.add('pressed');
});
document.addEventListener('keyup', event => {
  pressed.delete(event.code);
  keyElements.get(event.code)?.classList.remove('pressed');
});
window.addEventListener('blur', () => {
  pressed.clear();
  for (const element of keyElements.values()) element.classList.remove('pressed');
});
for (const mode of Object.keys(lessons)) get(mode).addEventListener('click', () => {
  if (language === mode) return;
  language = mode;
  for (const id of Object.keys(lessons)) get(id).setAttribute('aria-pressed', String(id === mode));
  selectLesson(resumeLesson(), true);
});
get('reset').addEventListener('click', () => selectLesson(lesson, true));
for (const id of ['show-keys', 'use-numpad']) get(id).addEventListener('change', () => {
  render();
  if (!completed) input.focus({preventScroll: true});
});
setInterval(() => { if (start && !completed) stats(); }, 1000);
buildKeyboard();
selectLesson(resumeLesson(), false);
