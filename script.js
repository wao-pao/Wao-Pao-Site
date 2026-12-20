function initMenuFilter(containerSelector, itemSelector) {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  const tabs = Array.from(container.querySelectorAll('.menu-tab'));
  const items = Array.from(container.querySelectorAll(itemSelector));
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const category = tab.dataset.category;
      tabs.forEach(button => {
        const active = button === tab;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      items.forEach(item => {
        item.hidden = category !== 'all' && item.dataset.category !== category;
      });
    });
  });
}

initMenuFilter('.menu-section', '#menu-grid .menu-card');
initMenuFilter('.menu-page', '#full-menu .menu-group');

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  const setOpen = open => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  };
  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', event => {
    if (nav.classList.contains('open') && !nav.contains(event.target) && !toggle.contains(event.target)) {
      setOpen(false);
    }
  });
  const mobile = window.matchMedia('(max-width: 680px)');
  const handleBreakpointChange = event => {
    if (!event.matches) setOpen(false);
  };
  if (mobile.addEventListener) mobile.addEventListener('change', handleBreakpointChange);
  else if (mobile.addListener) mobile.addListener(handleBreakpointChange);
}

document.querySelectorAll('.year,#year').forEach(el => {
  el.textContent = new Date().getFullYear();
});
