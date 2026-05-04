const inputElement = document.querySelector('#inputText');
const boldContainer = document.querySelector('#boldResult');
 const italicContainer = document.querySelector('#italicResult');

const bold = s => [...s].map(c => {
  if (c >= 'A' && c <= 'Z') return String.fromCodePoint(0x1D400 + c.charCodeAt(0) - 65);
  if (c >= 'a' && c <= 'z') return String.fromCodePoint(0x1D41A + c.charCodeAt(0) - 97);
  return c;
}).join('');

const italic = s => [...s].map(c => {
  if (c >= 'A' && c <= 'Z') return String.fromCodePoint(0x1D434 + c.charCodeAt(0) - 65);
  if (c >= 'a' && c <= 'z') return c === 'h' ? '\u210E' : String.fromCodePoint(0x1D44E + c.charCodeAt(0) - 97);
  return c;
}).join('');

inputElement.addEventListener('input', (e) => {
  boldContainer.innerHTML = '';
  italicContainer.innerHTML = '';
  if (e.target.value.trim() === '') return;

  boldContainer.innerHTML += `<div class="mb-4 p-4 rounded-xl text-2xl flex items-center gap-1.5" style="background-color:#f5f5f5; color:#333;"><span class="font-bold text-#333">Bold</span>:<span>${bold(e.target.value)}</span></div>`;
  italicContainer.innerHTML += `<div class="mb-4 p-4 rounded-xl text-2xl flex items-center gap-1.5" style="background-color:#e0e0e0; color:#555;"><span class="text-#555">Italic</span>:<span>${italic(e.target.value)}</span></div>`;
});