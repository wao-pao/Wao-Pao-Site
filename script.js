const menuCatalog = [
 {section:'Breakfast & chai',category:'breakfast',items:[['Special Kadak Masala Chai','₹20'],['Kulhad Chai','₹30'],['Coffee','₹30'],['Bun Maska','₹30'],['Poha','₹40'],['Burger','₹60'],['Cheese Burger','₹80'],['Sandwich (2 Pieces)','₹45'],['Plain Maggie','₹30'],['Vegetable Masala Maggie','₹50']]},
 {section:'Pizza',category:'street',items:[['Kulhad Pizza','₹150'],['Cheese Burst Pizza','₹210'],['Tandoori Pizza','₹220'],['Volcanic Fusion Pizza Blast','₹250']]},
 {section:'Wada Pao',category:'street',items:[['Masala Wada Pao','₹30'],['Butter Wada Pao','₹50'],['Cheese Wada Pao','₹55'],['Couple Wada Pao','₹55']]},
 {section:'Momos',category:'momos',items:[['Steam Momos (8 pieces)','₹60','Half ₹40'],['Veg Fried Momos','₹90','Half ₹50'],['Chicken Momos','₹100','Half ₹50'],['Egg Momos','₹100','Half ₹50'],['Jhol Momos (8 pieces)','₹90'],['Afghani Momos (8 pieces)','₹100'],['Tandoori Momos (8 pieces)','₹110'],['Achari Momos (8 pieces)','₹90'],['Kurkure Momos (6 pieces)','₹90']]},
 {section:'Street snacks',category:'street',items:[['Veg Kebab','₹60'],['Veg Spring Rolls','₹60'],['Chowmin','₹70'],['Achari Chowmin','₹80'],['Spiral Potatoes','₹70'],['Peri Peri Fries','₹100'],['Macroni','₹80']]},
 {section:'Pasta',category:'street',items:[['Red Sauce Pasta','₹110'],['White Sauce Pasta','₹120'],['Pink Sauce Pasta','₹130']]},
 {section:'Dal & roti',category:'mains',items:[['Dal Tadka','₹120'],['Dal Fry','₹110'],['Dal Makhani','₹150'],['Roti','₹10'],['Lacha Paratha','₹30'],['Partha','₹25']]},
 {section:'Rice',category:'mains',items:[['Masala Fried Rice','₹130'],['Schezwan Fried Rice','₹140'],['Paneer Fried Rice','₹150'],['Jeera Rice','₹110']]},
 {section:'Paneer & sabji',category:'mains',items:[['Lahori Paneer Korma','₹230'],['Kadhai Paneer','₹220'],['Butter Paneer Massala','₹220'],['Paneer Labadar','₹230'],['Shyam Savera Kofta','₹250','Wao Pao special'],['Mix Veg Sabji','₹120'],['Mushroom Ki Sabji','₹180']]},
 {section:'Thalis',category:'thali',items:[['Thali 1','₹180','Dal Makhani · 2 Lacha Paratha · Paneer Fried Rice · Salad · Raita'],['Thali 2','₹140','Dal Tadka · Roti · Jeera Rice · Mix Veg Sabji · Salad · Boondi Raita'],['Thali 3','₹160','Dal Fry · Roti · Mix Veg Sabji · Masala Raita · Salad · Plain Rice']]},
 {section:'Snack platters',category:'thali',items:[['1st Platter','₹180','Couple Wada Pao · Kurkure Momos · Red Sauce Pasta · Mojito'],['2nd Platter','₹170','Kulhad Chai · Butter Wada Pao · Tandoori Momos · Peri Peri Fries'],['3rd Platter','₹150','Burger · Cheese Wada Pao · Blue Lagoon · Maggie'],['4th Platter','₹175','Coffee · Sandwiches · Masala Wada Pao · Chowmin']]},
 {section:'Drinks & desserts',category:'drinks',items:[['Blue Lagoon','₹70'],['Virgin Mojito','₹60'],['Lemontae(s)','₹50'],['Jimmy Mocktails','₹150'],['Hot Chocolate','₹85'],['Popping Boba Drinks','₹140'],['Fruit Bear','₹170','Customizable according to customer'],['Cold Coffee','₹90'],['Oreo Shake','₹80'],['Pancakes','₹120'],['Creamy Chocolate Mousse','₹110']]}
];
function renderFullMenu(category='all'){
 const root=document.querySelector('#full-menu'); if(!root)return;
 const groups=category==='all'?menuCatalog:menuCatalog.filter(g=>g.category===category);
 root.innerHTML=groups.map(g=>'<section class="menu-group"><div class="menu-group-head"><h3>'+g.section+'</h3><span>'+g.items.length+' items</span></div>'+g.items.map(item=>'<div class="menu-row"><div><strong>'+item[0]+'</strong>'+(item[2]?'<small>'+item[2]+'</small>':'')+'</div><div class="price">'+item[1]+'</div></div>').join('')+'</section>').join('');
}
document.querySelectorAll('.menu-tab').forEach(tab=>tab.addEventListener('click',()=>{
 document.querySelectorAll('.menu-tab').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-selected','false')});
 tab.classList.add('active');tab.setAttribute('aria-selected','true');
 if(document.querySelector('#full-menu'))renderFullMenu(tab.dataset.category);
 else renderMenu(tab.dataset.category);
}));
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));}
document.querySelectorAll('.year,#year').forEach(el=>el.textContent=new Date().getFullYear());
if(document.querySelector('#menu-grid'))renderMenu();
if(document.querySelector('#full-menu'))renderFullMenu();