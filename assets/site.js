const theme = document.querySelector('#theme');
function setLight(light) {
  document.documentElement.classList.toggle('light', light);
  theme.setAttribute('aria-pressed', light);
  document.querySelector('[name="theme-color"]').content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
}
try { setLight(localStorage.getItem('theme') === 'light'); } catch {}
theme.onclick = () => {
  const light = !document.documentElement.classList.contains('light');
  setLight(light);
  try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch {}
};

const menu = document.querySelector('#menu');
const links = document.querySelector('#links');
function showMenu(open) {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
document.addEventListener('click', event => {
  showMenu(menu.contains(event.target) && !links.classList.contains('open'));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    showMenu(false);
    menu.focus();
  }
});

document.querySelectorAll('.copy').forEach(button => {
  const original = button.innerHTML;
  const source = document.querySelector(button.dataset.copy);
  button.onclick = async () => {
    const text = source.textContent.trim().replace(/^\$ /gm, '');
    button.disabled = true;
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = 'Copied!';
    } catch {
      window.prompt('Copy this command:', text);
    }
    setTimeout(() => {
      button.innerHTML = original;
      button.disabled = false;
    }, 1500);
  };
});
