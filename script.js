const menuItems = [
  {name:'Masala Wada Pao',price:'₹30',category:'snacks',tag:'Street favourite',emoji:'🥪',desc:'The street-side classic that started the craving.'},
  {name:'Cheese Wada Pao',price:'₹55',category:'snacks',tag:'A little extra',emoji:'🧀',desc:'A cheesy take on a much-loved favourite.'},
  {name:'Couple Wada Pao',price:'₹55',category:'snacks',tag:'Made to share',emoji:'♡',desc:'Better things are always shared.'},
  {name:'Steam Momos',price:'₹60 full · ₹40 half',category:'snacks',tag:'Momo time',emoji:'🥟',desc:'Eight pieces of warm, comforting goodness.'},
  {name:'Kurkure Momos',price:'₹90',category:'snacks',tag:'Crunchy mood',emoji:'🥟',desc:'A crispy favourite. Six pieces.'},
  {name:'Tandoori Momos',price:'₹110',category:'snacks',tag:'Smoky & satisfying',emoji:'🔥',desc:'Eight pieces, full of flavour.'},
  {name:'Kulhad Pizza',price:'₹150',category:'snacks',tag:'Wao Pao pick',emoji:'🍕',desc:'A fun little twist on pizza night.'},
  {name:'Volcanic Fusion Pizza Blast',price:'₹250',category:'snacks',tag:'Big craving energy',emoji:'🍕',desc:'For when a regular pizza just won't do.'},
  {name:'Peri Peri Fries',price:'₹100',category:'snacks',tag:'Sidekick',emoji:'🍟',desc:'A little spice for your snack break.'},
  {name:'Red Sauce Pasta',price:'₹110',category:'snacks',tag:'Comfort food',emoji:'🍝',desc:'A familiar bowl of saucy goodness.'},
  {name:'First Thali',price:'₹180',category:'mains',tag:'A full plate',emoji:'🍛',desc:'Dal makhani, two lacha parathas, paneer fried rice, salad and raita.'},
  {name:'Second Thali',price:'₹140',category:'mains',tag:'Everyday favourite',emoji:'🍚',desc:'Dal tadka, roti, jeera rice, mix veg, salad and boondi raita.'},
  {name:'Third Thali',price:'₹160',category:'mains',tag:'A proper meal',emoji:'🥘',desc:'Dal fry, roti, mix veg, masala raita, salad and plain rice.'},
  {name:'Kadhai Paneer',price:'₹220',category:'mains',tag:'North Indian',emoji:'🍲',desc:'A rich, comforting main-course favourite.'},
  {name:'Shyam Savera Kofta',price:'₹250',category:'mains',tag:'Wao Pao special',emoji:'✨',desc:'The house special, made for a proper sit-down meal.'},
  {name:'Dal Makhani',price:'₹150',category:'mains',tag:'Comfort classic',emoji:'🍛',desc:'Slow, hearty and always welcome.'},
  {name:'Blue Lagoon',price:'₹70',category:'drinks',tag:'Cool & refreshing',emoji:'🧊',desc:'A bright, refreshing mocktail.'},
  {name:'Virgin Mojito',price:'₹60',category:'drinks',tag:'Fresh pick',emoji:'🍋',desc:'A refreshing favourite for any time.'},
  {name:'Popping Boba Drinks',price:'₹140',category:'drinks',tag:'Little pops of fun',emoji:'🧋',desc:'A playful sip with popping boba.'},
  {name:'Cold Coffee',price:'₹90',category:'drinks',tag:'Cafe classic',emoji:'☕',desc:'A chilled coffee break.'},
  {name:'Oreo Shake',price:'₹80',category:'drinks',tag:'Sweet treat',emoji:'🥤',desc:'A creamy, chocolatey pick-me-up.'},
  {name:'Creamy Chocolate Mousse',price:'₹110',category:'drinks',tag:'Something sweet',emoji:'🍫',desc:'A little dessert to finish on a happy note.'}
];
const categoryLabels = {snacks:'Street eats',mains:'Proper meals',drinks:'Sips & sweets'};
const grid = document.querySelector('#menu-grid');
function renderMenu(category='all') {
  const visible = category === 'all' ? menuItems : menuItems.filter(item => item.category === category);
  grid.innerHTML = visible.map(item => `<article class="menu-card"><div class="menu-card-top"><span class="menu-emoji" aria-hidden="true">${item.emoji}</span><span class="menu-tag">${item.tag}</span></div><h3>${item.name}</h3><p>${item.desc}</p><div class="menu-price">${item.price}</div></article>`).join('');
}
document.querySelectorAll('.menu-tab').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('.menu-tab').forEach(button => {button.classList.remove('active');button.setAttribute('aria-selected','false');});
  tab.classList.add('active');tab.setAttribute('aria-selected','true');renderMenu(tab.dataset.category);
}));
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {const open = nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));
document.querySelector('#year').textContent = new Date().getFullYear();
renderMenu();
