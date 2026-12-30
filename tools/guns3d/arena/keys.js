/* Кнопки клавиатуры и мыши: каждое действие можно назначить на любую. Esc всегда — пауза, F11 — во весь экран. */
export const ACTS = [['f', 'Вперёд', 'KeyW'], ['b', 'Назад', 'KeyS'], ['l', 'Влево', 'KeyA'], ['r', 'Вправо', 'KeyD'], ['jump', 'Прыжок; с направлением — кувырок', 'Space'], ['crouch', 'Присесть', 'ControlLeft'], ['run', 'Бежать', 'ShiftLeft'], ['fire', 'Огонь', 'Mouse0'], ['aim', 'Прицел', 'Mouse2'], ['reload', 'Перезарядка', 'KeyR'], ['nade', 'Граната: дольше держать — дальше бросок', 'KeyF'], ['under', 'Подствольная граната', 'Mouse1'], ['knife', 'Нож', 'KeyQ'], ['mine', 'Растяжка в ближнем дверном проёме', 'KeyG'], ['torch', 'Фонарик', 'Digit1'], ['s2', 'Пистолет', 'Digit2'], ['s3', 'Автомат', 'Digit3'], ['s4', 'Ружьё', 'Digit4'], ['s5', 'Гранатомёт', 'Digit5'], ['rec', 'Записать видео: включить, выключить и сохранить', 'F9'], ['next', 'Следующее оружие', 'WheelDown'], ['prev', 'Предыдущее оружие', 'WheelUp'], ['talk', 'Рация: держать и говорить', 'KeyE'], ['map', 'Карта', 'KeyM'], ['tab', 'Счёт', 'Tab']];
const NAMES = { Mouse0: 'Левая кнопка мыши', Mouse1: 'Нажатие на ролик', Mouse2: 'Правая кнопка мыши', Mouse3: 'Боковая кнопка 1', Mouse4: 'Боковая кнопка 2', WheelUp: 'Ролик вверх', WheelDown: 'Ролик вниз', Space: 'Пробел', ControlLeft: 'Левый Ctrl', ControlRight: 'Правый Ctrl', ShiftLeft: 'Левый Shift', ShiftRight: 'Правый Shift', AltLeft: 'Левый Alt', AltRight: 'Правый Alt', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', Enter: 'Enter', Backspace: 'Backspace', CapsLock: 'Caps Lock', Backquote: 'Ё / `', Minus: '−', Equal: '=', BracketLeft: 'Х / [', BracketRight: 'Ъ / ]', Semicolon: 'Ж / ;', Quote: 'Э / \'', Comma: 'Б / ,', Period: 'Ю / .', Slash: '. / /', Backslash: '\\' };
export const label = (c) => (!c ? 'не назначено' : NAMES[c] || c.replace(/^Key|^Digit/, '').replace(/^Numpad/, 'Num '));
const SAME = { ControlRight: 'ControlLeft', ShiftRight: 'ShiftLeft', ArrowUp: 'f', ArrowDown: 'b', ArrowLeft: 'l', ArrowRight: 'r', KeyC: 'crouch' };
export class Keys {
  constructor(mem, keep) { this.keep = keep; const b = mem('bind', {}); this.m = {}; for (const [a, , d] of ACTS) this.m[a] = typeof b[a] === 'string' ? b[a] : d; }
  of(a) { return this.m[a]; }
  /** Какое действие на этой кнопке. */
  find(c) { for (const a in this.m) if (this.m[a] === c) return a; const s = SAME[c]; if (!s) return ''; return this.m[s] !== undefined ? s : this.find(s); }
  /** Занятая кнопка меняется местами: старое действие получает прежнюю кнопку нового. */
  set(a, c) { const was = this.m[a], o = Object.keys(this.m).find((q) => q !== a && this.m[q] === c); this.m[a] = c; if (o) this.m[o] = was; this.keep('bind', this.m); return o; }
  reset() { for (const [a, , d] of ACTS) this.m[a] = d; this.keep('bind', this.m); }
}
