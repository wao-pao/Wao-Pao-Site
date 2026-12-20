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

const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));}
document.querySelectorAll('.year,#year').forEach(el=>el.textContent=new Date().getFullYear());
