const menuToggle=document.querySelector('.menu-toggle');
const jazzNav=document.querySelector('.jazz-nav');
if(menuToggle&&jazzNav){
  menuToggle.addEventListener('click',()=>{
    const open=jazzNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded',String(open));
    document.body.style.overflow=open?'hidden':'';
  });
  jazzNav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    jazzNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded','false');
    document.body.style.overflow='';
  }));
}
document.querySelectorAll('.jazz-faq details').forEach(detail=>{
  detail.addEventListener('toggle',()=>{
    if(detail.open){document.querySelectorAll('.jazz-faq details').forEach(other=>{if(other!==detail)other.open=false;});}
  });
});
document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',event=>{
  const target=document.querySelector(link.getAttribute('href'));
  if(target){event.preventDefault();target.scrollIntoView({behavior:'smooth'});}
}));
function showJazzToast(message){
  const toast=document.createElement('div');
  toast.className='jazz-toast';
  toast.setAttribute('role','status');
  toast.textContent=message;
  document.body.appendChild(toast);
  window.setTimeout(()=>toast.remove(),4200);
}
document.querySelectorAll('form[data-demo]').forEach(form=>form.addEventListener('submit',event=>{
  event.preventDefault();
  if(!form.checkValidity()){form.reportValidity();return;}
  const button=form.querySelector('button[type="submit"]');
  if(button){button.textContent='已收到需求，將盡快聯繫您';button.disabled=true;}
  showJazzToast('表單已完成示意送出：資料不會離開此靜態頁面。');
  window.setTimeout(()=>{if(button){button.disabled=false;button.textContent=button.closest('.jazz-booking')?'送出訂位需求':'送出訊息';}},4200);
}));
