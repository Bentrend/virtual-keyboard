const layouts = {
  eng: 'Английская',
  ru: 'Русская',
};

const keyRows = [
  [
    { code: 'Backquote', en: '`', ru: 'ё', enShift: '~', ruShift: 'Ё' },
    { code: 'Digit1', en: '1', ru: '1', enShift: '!', ruShift: '!' },
    { code: 'Digit2', en: '2', ru: '2', enShift: '@', ruShift: '"' },
    { code: 'Digit3', en: '3', ru: '3', enShift: '#', ruShift: '№' },
    { code: 'Digit4', en: '4', ru: '4', enShift: '$', ruShift: ';' },
    { code: 'Digit5', en: '5', ru: '5', enShift: '%', ruShift: '%' },
    { code: 'Digit6', en: '6', ru: '6', enShift: '^', ruShift: ':' },
    { code: 'Digit7', en: '7', ru: '7', enShift: '&', ruShift: '?' },
    { code: 'Digit8', en: '8', ru: '8', enShift: '*', ruShift: '*' },
    { code: 'Digit9', en: '9', ru: '9', enShift: '(', ruShift: '(' },
    { code: 'Digit0', en: '0', ru: '0', enShift: ')', ruShift: ')' },
    { code: 'Minus', en: '-', ru: '-', enShift: '_', ruShift: '_' },
    { code: 'Equal', en: '=', ru: '=', enShift: '+', ruShift: '+' },
    { code: 'Backspace', label: 'Backspace', action: 'backspace', weight: 2 },
  ],
  [
    { code: 'Tab', label: 'Tab', action: 'tab', weight: 1.5 },
    { code: 'KeyQ', en: 'q', ru: 'й' },
    { code: 'KeyW', en: 'w', ru: 'ц' },
    { code: 'KeyE', en: 'e', ru: 'у' },
    { code: 'KeyR', en: 'r', ru: 'к' },
    { code: 'KeyT', en: 't', ru: 'е' },
    { code: 'KeyY', en: 'y', ru: 'н' },
    { code: 'KeyU', en: 'u', ru: 'г' },
    { code: 'KeyI', en: 'i', ru: 'ш' },
    { code: 'KeyO', en: 'o', ru: 'щ' },
    { code: 'KeyP', en: 'p', ru: 'з' },
    { code: 'BracketLeft', en: '[', ru: 'х', enShift: '{', ruShift: 'Х' },
    { code: 'BracketRight', en: ']', ru: 'ъ', enShift: '}', ruShift: 'Ъ' },
    { code: 'Backslash', en: '\\', ru: '\\', enShift: '|', ruShift: '/' },
    { code: 'Delete', label: 'Del', action: 'delete', weight: 1.5 },
  ],
  [
    { code: 'CapsLock', label: 'Caps Lock', action: 'caps', weight: 2 },
    { code: 'KeyA', en: 'a', ru: 'ф' },
    { code: 'KeyS', en: 's', ru: 'ы' },
    { code: 'KeyD', en: 'd', ru: 'в' },
    { code: 'KeyF', en: 'f', ru: 'а' },
    { code: 'KeyG', en: 'g', ru: 'п' },
    { code: 'KeyH', en: 'h', ru: 'р' },
    { code: 'KeyJ', en: 'j', ru: 'о' },
    { code: 'KeyK', en: 'k', ru: 'л' },
    { code: 'KeyL', en: 'l', ru: 'д' },
    { code: 'Semicolon', en: ';', ru: 'ж', enShift: ':', ruShift: 'Ж' },
    { code: 'Quote', en: '\'', ru: 'э', enShift: '"', ruShift: 'Э' },
    { code: 'Enter', label: 'Enter', action: 'enter', weight: 2 },
  ],
  [
    { code: 'ShiftLeft', label: 'Shift', action: 'shift', weight: 2 },
    { code: 'KeyZ', en: 'z', ru: 'я' },
    { code: 'KeyX', en: 'x', ru: 'ч' },
    { code: 'KeyC', en: 'c', ru: 'с' },
    { code: 'KeyV', en: 'v', ru: 'м' },
    { code: 'KeyB', en: 'b', ru: 'и' },
    { code: 'KeyN', en: 'n', ru: 'т' },
    { code: 'KeyM', en: 'm', ru: 'ь' },
    { code: 'Comma', en: ',', ru: 'б', enShift: '<', ruShift: 'Б' },
    { code: 'Period', en: '.', ru: 'ю', enShift: '>', ruShift: 'Ю' },
    { code: 'Slash', en: '/', ru: '.', enShift: '?', ruShift: ',' },
    { code: 'ArrowUp', label: '↑', action: 'up', weight: 1 },
    { code: 'ShiftRight', label: 'Shift', action: 'shift', weight: 2 },
  ],
  [
    { code: 'ControlLeft', label: 'Ctrl', action: 'ctrl', weight: 1.3 },
    { code: 'MetaLeft', label: 'Win', action: 'noop', weight: 1.1 },
    { code: 'AltLeft', label: 'Alt', action: 'alt', weight: 1.1 },
    { code: 'Space', label: 'Space', action: 'space', weight: 6 },
    { code: 'AltRight', label: 'Alt', action: 'alt', weight: 1.1 },
    { code: 'ArrowLeft', label: '←', action: 'left', weight: 1 },
    { code: 'ArrowDown', label: '↓', action: 'down', weight: 1 },
    { code: 'ArrowRight', label: '→', action: 'right', weight: 1 },
    { code: 'ControlRight', label: 'Ctrl', action: 'ctrl', weight: 1.3 },
  ],
];

const textArea = document.querySelector('.text-area');
const keyboard = document.querySelector('.keyboard');
const languageStatus = document.querySelector('.language-status');
const keyElements = new Map();
const pressedCodes = new Set();
let language = localStorage.getItem('keyboardLang') === 'ru' ? 'ru' : 'eng';
let capsOn = false;
let stickyShift = false;
let ctrlOn = false;
let altOn = false;
let layoutShortcutUsed = false;

function isShiftActive() {
  return stickyShift || pressedCodes.has('ShiftLeft') || pressedCodes.has('ShiftRight');
}

function keyValue(key) {
  const shift = isShiftActive();
  if (key.en === undefined) {
    return key.label;
  }
  const value = language === 'ru' ? key.ru : key.en;
  const shiftedValue = language === 'ru' ? key.ruShift : key.enShift;
  if (shift && shiftedValue !== undefined) {
    return shiftedValue;
  }
  if (/^[a-zа-яё]$/i.test(value)) {
    return (capsOn !== shift) ? value.toLocaleUpperCase(language === 'ru' ? 'ru' : 'en') :
      value.toLocaleLowerCase(language === 'ru' ? 'ru' : 'en');
  }
  return value;
}

function updateKeyLegend(button, key) {
  const value = keyValue(key);
  const isLetter = key.en !== undefined && /^[a-zа-яё]$/i.test(key.en);
  const shiftedValue = language === 'ru' ? key.ruShift : key.enShift;
  button.replaceChildren();

  if (key.en !== undefined && isLetter) {
    const secondary = document.createElement('span');
    secondary.className = 'key-secondary';
    secondary.textContent = language === 'ru' ? key.en : key.ru;
    button.append(secondary);
  } else if (shiftedValue !== undefined) {
    const shiftLegend = document.createElement('span');
    shiftLegend.className = 'key-shift-legend';
    shiftLegend.textContent = shiftedValue;
    button.append(shiftLegend);
  }

  const label = document.createElement('span');
  label.className = 'key-label';
  label.textContent = value;
  button.append(label);
}

function refreshKeys() {
  keyRows.forEach((row) => row.forEach((key) => {
    const button = keyElements.get(key.code);
    if (!button) return;
    updateKeyLegend(button, key);
    button.classList.toggle('is-active', pressedCodes.has(key.code));
    button.classList.toggle('is-locked',
      (key.action === 'caps' && capsOn) ||
      (key.action === 'shift' && stickyShift) ||
      (key.action === 'ctrl' && ctrlOn) ||
      (key.action === 'alt' && altOn));
    button.setAttribute('aria-pressed', String(
      (key.action === 'caps' && capsOn) ||
      (key.action === 'shift' && stickyShift) ||
      (key.action === 'ctrl' && ctrlOn) ||
      (key.action === 'alt' && altOn)
    ));
  }));
  languageStatus.textContent = layouts[language];
  keyboard.setAttribute('aria-label', `Виртуальная клавиатура: ${layouts[language]} раскладка`);
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  localStorage.setItem('keyboardLang', language);
  refreshKeys();
}

function toggleLanguage() {
  setLanguage(language === 'eng' ? 'ru' : 'eng');
}

function replaceSelection(value) {
  const start = textArea.selectionStart;
  const end = textArea.selectionEnd;
  textArea.setRangeText(value, start, end, 'end');
  textArea.focus();
}

function eraseSelection(backward) {
  let start = textArea.selectionStart;
  let end = textArea.selectionEnd;
  if (start === end) {
    if (backward && start > 0) start -= 1;
    if (!backward && end < textArea.value.length) end += 1;
  }
  textArea.setRangeText('', start, end, 'start');
  textArea.focus();
}

function moveCaret(direction) {
  const start = textArea.selectionStart;
  const end = textArea.selectionEnd;
  const shift = isShiftActive();
  let position = start;

  if (direction === 'left') {
    position = !shift && start !== end ? start : Math.max(0, start - 1);
  } else if (direction === 'right') {
    position = !shift && start !== end ? end : Math.min(textArea.value.length, end + 1);
  } else {
    const lineStart = textArea.value.lastIndexOf('\n', Math.max(0, start - 1)) + 1;
    const column = start - lineStart;
    const lineEnd = textArea.value.indexOf('\n', start);
    const currentEnd = lineEnd === -1 ? textArea.value.length : lineEnd;
    if (direction === 'up') {
      if (lineStart === 0) position = start;
      else {
        const previousEnd = lineStart - 1;
        const previousStart = textArea.value.lastIndexOf('\n', Math.max(0, previousEnd - 1)) + 1;
        position = Math.min(previousStart + column, previousEnd);
      }
    } else {
      if (currentEnd === textArea.value.length) position = start;
      else {
        const nextStart = currentEnd + 1;
        const nextEndIndex = textArea.value.indexOf('\n', nextStart);
        const nextEnd = nextEndIndex === -1 ? textArea.value.length : nextEndIndex;
        position = Math.min(nextStart + column, nextEnd);
      }
    }
  }
  textArea.setSelectionRange(shift ? start : position, position);
  textArea.focus();
}

async function useClipboard(action) {
  try {
    if (action === 'copy') {
      await navigator.clipboard.writeText(textArea.value.slice(
        textArea.selectionStart, textArea.selectionEnd
      ));
    } else if (action === 'cut') {
      await navigator.clipboard.writeText(textArea.value.slice(
        textArea.selectionStart, textArea.selectionEnd
      ));
      eraseSelection(false);
    } else {
      replaceSelection(await navigator.clipboard.readText());
    }
  } catch (error) {
    languageStatus.textContent = `Буфер обмена недоступен: ${error.message}`;
  }
}

function runControlShortcut(key) {
  const shortcut = key.en.toLowerCase();
  if (shortcut === 'a') {
    textArea.select();
  } else if (shortcut === 'c' || shortcut === 'x' || shortcut === 'v') {
    void useClipboard(shortcut === 'c' ? 'copy' : shortcut === 'x' ? 'cut' : 'paste');
  }
  ctrlOn = false;
  altOn = false;
  textArea.focus();
  refreshKeys();
}

function handleKeyAction(key) {
  const action = key.action;
  if (action === 'caps') {
    capsOn = !capsOn;
  } else if (action === 'shift') {
    stickyShift = !stickyShift;
  } else if (action === 'ctrl') {
    ctrlOn = !ctrlOn;
    if (ctrlOn && altOn) {
      toggleLanguage();
      altOn = false;
      ctrlOn = false;
    }
  } else if (action === 'alt') {
    altOn = !altOn;
    if (altOn && ctrlOn) {
      toggleLanguage();
      altOn = false;
      ctrlOn = false;
    }
  } else if (action === 'backspace') {
    eraseSelection(true);
  } else if (action === 'tab') {
    replaceSelection('    ');
  } else if (action === 'enter') {
    replaceSelection('\n');
  } else if (action === 'space') {
    replaceSelection(' ');
  } else if (['left', 'right', 'up', 'down'].includes(action)) {
    moveCaret(action);
  } else if (action === 'lang') {
    toggleLanguage();
  } else if (action === 'delete') {
    eraseSelection(false);
  } else if (action === 'noop') {
    return;
  } else if (ctrlOn && key.en) {
    runControlShortcut(key);
    return;
  } else if (key.en !== undefined) {
    replaceSelection(keyValue(key));
    if (stickyShift) stickyShift = false;
    ctrlOn = false;
    altOn = false;
  }
  refreshKeys();
}

keyRows.forEach((row) => {
  const rowElement = document.createElement('div');
  rowElement.className = 'keyboard-row';
  row.forEach((key) => {
    const button = document.createElement('button');
    const action = key.action || 'character';
    button.type = 'button';
    button.className = `key key--${action}`;
    button.style.flexGrow = String(key.weight || 1);
    button.dataset.code = key.code;
    updateKeyLegend(button, key);
    button.setAttribute('aria-label', key.label || `${key.en}, ${key.ru}`);
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('pointerdown', (event) => event.preventDefault());
    button.addEventListener('click', () => {
      handleKeyAction(key);
      textArea.focus();
    });
    rowElement.append(button);
    keyElements.set(key.code, button);
  });
  keyboard.append(rowElement);
});

const languageButton = document.createElement('button');
languageButton.type = 'button';
languageButton.className = 'language-button';
languageButton.textContent = 'EN ↔ RU';
languageButton.style.flexGrow = '2';
languageButton.setAttribute('aria-label', 'Переключить раскладку EN/RU');
languageButton.title = 'Переключить раскладку EN/RU';
languageButton.addEventListener('pointerdown', (event) => event.preventDefault());
languageButton.addEventListener('click', () => {
  toggleLanguage();
  textArea.focus();
});
keyboard.append(languageButton);
keyElements.get('Space').insertAdjacentElement('afterend', languageButton);

document.addEventListener('keydown', (event) => {
  if (event.code) pressedCodes.add(event.code);
  if (event.code === 'CapsLock') capsOn = event.getModifierState('CapsLock');
  if (event.ctrlKey && event.altKey && !layoutShortcutUsed) {
    event.preventDefault();
    layoutShortcutUsed = true;
    toggleLanguage();
  }
  if (event.code === 'Tab' && event.target === textArea) {
    event.preventDefault();
    replaceSelection('    ');
  }
  refreshKeys();
});

document.addEventListener('keyup', (event) => {
  pressedCodes.delete(event.code);
  if (!event.ctrlKey || !event.altKey) layoutShortcutUsed = false;
  refreshKeys();
});

window.addEventListener('blur', () => {
  pressedCodes.clear();
  layoutShortcutUsed = false;
  refreshKeys();
});

setLanguage(language);
