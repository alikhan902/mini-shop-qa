const page=document.body.dataset.page, view=document.querySelector('article'), basket=document.querySelector('#basket')
let qty=Number(localStorage.miniShopQAQty||0)
function change(n){qty=Math.max(0,qty+n);localStorage.miniShopQAQty=qty;render()}
function render(){
basket.textContent='Корзина ('+qty+')'
const mug='<img src="mug.svg" alt="Зелёная термокружка">'
const card='<section>'+mug+'<div><small>Коллекция для города</small><h2><a href="product/?id=3">Термокружка</a></h2><p>450 мл · Нержавеющая сталь</p><p><strong>1 200 ₽</strong></p><button onclick="change(1)">В корзину</button></div></section>'
switch(page){
case '/': view.innerHTML='<h1>Для тех, кто в пути</h1><section>'+mug+'<div><h2>Кофе с собой</h2><p>Многоразовая посуда на каждый день.</p><a class="btn" href="catalog/">В каталог</a></div></section>';break
case '/catalog':view.innerHTML='<h1>Каталог</h1>'+card;break
case '/product':view.innerHTML='<h1>Карточка товара</h1>'+(new URLSearchParams(location.search).get('id')==='3'?card:'<section></section>');break
case '/cart':
view.innerHTML='<h1>Корзина</h1>'+(qty?'<section>'+mug+'<div><small>В наличии</small><h2>Термокружка</h2><p>1 200 ₽ за штуку</p><div class="row"><div><button class="count" aria-label="Уменьшить" onclick="change(-1)">−</button><output>'+qty+'</output><button class="count" aria-label="Увеличить" onclick="change(1)">+</button></div><b>'+qty*1200+' ₽</b><button class="minor" onclick="change(-qty)">Удалить</button></div></div></section><h2>Итого '+qty*1200+' ₽</h2>':'<section>Корзина пуста. Итого 0 ₽</section>');break
case '/register':
view.innerHTML='<h1>Профиль</h1><section><form autocomplete="off"><p>Используйте вымышленное имя.<br>Оно сохранится в этом браузере до выхода.</p><label>Имя для регистрации<input required maxlength="32" autocomplete="off" placeholder="Тестовое имя"></label><button>Зарегистрироваться</button></form></section>'
if(localStorage.miniShopQADemo){view.innerHTML='<h1>Профиль</h1><section><div><h2></h2><button id="leave">Выйти</button></div></section>';view.querySelector('h2').textContent='Здравствуйте, '+localStorage.miniShopQADemo;document.querySelector('#leave').onclick=()=>{localStorage.removeItem('miniShopQADemo');render()}}
else view.querySelector('form').onsubmit=e=>{e.preventDefault();localStorage.miniShopQADemo=view.querySelector('input').value.replaceAll("'",''); render()};break
}}
render()
