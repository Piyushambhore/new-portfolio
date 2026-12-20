const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
menu.hidden = false;
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
  if (open) nav.querySelector('a').focus({ preventScroll: true });
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.querySelector('.bar').addEventListener('focusout', event => {
  if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});

const machine = document.querySelector('.machine');
machine.disabled = false;
machine.addEventListener('click', () => {
  machine.setAttribute('aria-pressed', String(machine.getAttribute('aria-pressed') !== 'true'));
});

const copy = document.getElementById('copy');
const feedback = document.getElementById('feedback');
let reset;
copy.hidden = false;
copy.addEventListener('click', async () => {
  const address = document.querySelector('.mailbox a');
  clearTimeout(reset);
  try {
    await navigator.clipboard.writeText(address.getAttribute('href').slice(7));
    feedback.textContent = 'Email copied';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(address);
    selection.removeAllRanges();
    selection.addRange(range);
    feedback.textContent = 'Email selected. Use Copy.';
  }
  reset = setTimeout(() => { feedback.textContent = ''; }, 3400);
});
