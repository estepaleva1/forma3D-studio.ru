const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(menuButton&&nav){
  menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'×':'☰';});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰';}));
}

const productInfo={
  clips:{title:'Зажимы для пакетов',price:'120 руб. · набор 5 шт.',image:'assets/clips-for-packages.jpeg',description:'Практичные зажимы, которые помогают плотно закрывать открытые упаковки и сохранять продукты свежими. Яркие цвета легко найти на кухне.'},
  hooks:{title:'Настенные крючки',price:'200 руб. · набор 4 шт.',image:'assets/wall-hooks.jpeg',description:'Компактные крючки для организации пространства. Подойдут для лёгких бытовых мелочей и аксессуаров. Перед установкой проверьте тип поверхности и крепления.'},
  organizer:{title:'Органайзер для косметики',price:'500 руб.',image:'assets/cosmetic-organizer.jpeg',description:'Удобный настольный органайзер для косметики, средств ухода и небольших принадлежностей. Помогает поддерживать порядок на туалетном столике или рабочем месте.'},
  phone:{title:'Подставка для телефона',price:'250 руб.',image:'assets/phone-stand-generated.png',description:'Компактная подставка для телефона — удобно смотреть видео, читать рецепты или держать экран на виду во время работы.'}
};
const modal=document.getElementById('productModal');
function openProduct(key){
  const item=productInfo[key];
  if(!item||!modal)return;
  document.getElementById('modalTitle').textContent=item.title;
  document.getElementById('modalDescription').textContent=item.description;
  document.getElementById('modalPrice').textContent=item.price;
  const image=document.getElementById('modalImage');
  image.src=item.image;image.alt=item.title;image.style.display='block';
  modal.classList.add('visible');modal.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');
}
function closeProduct(){
  if(!modal)return;
  modal.classList.remove('visible');modal.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');
}
document.addEventListener('click',event=>{
  const button=event.target.closest('.details-button');
  if(button){openProduct(button.dataset.product);return;}
  if(event.target.closest('[data-close]'))closeProduct();
  if(event.target.closest('.modal-order'))closeProduct();
});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeProduct();});

const form=document.getElementById('contactForm');
if(form){
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const data=new FormData(form);
    const subject=encodeURIComponent('Заявка на 3D-печать — Форма 3Д');
    const body=encodeURIComponent(`Имя: ${data.get('name')}\nКонтакт для ответа: ${data.get('contact')}\nЗаказ: ${data.get('message')||'Нужна консультация'}`);
    window.location.href=`mailto:estepaleva1@gmail.com?subject=${subject}&body=${body}`;
    const status=document.querySelector('.form-status');
    if(status)status.textContent='Откройте почтовое приложение и нажмите «Отправить», чтобы заявка пришла нам.';
  });
}
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target);}
  }),{threshold:.12});
  document.querySelectorAll('.product-tile,.price-card,.step-grid>div').forEach(el=>{el.classList.add('reveal');observer.observe(el);});
}
