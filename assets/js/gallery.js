function getTemplateTags(template){
  if(Array.isArray(template.tags)) return template.tags;
  if(template.tags && typeof template.tags==='object') return Object.values(template.tags).flat().filter(Boolean);
  return [];
}

const FALLBACK_TEMPLATES=[
  {id:'template-001',slug:'luxury-bar',name:'Luxury Bar',industryCategory:'餐飲甜點',backgroundMode:'dark',layoutType:'大圖沉浸式 Hero',colorTheme:'黑金低光源',previewImage:'assets/img/previews/template-001.jpg',demoUrl:'templates/template-001-luxury-bar/index.html',promptUrl:'templates/template-001-luxury-bar/prompt.md',hasZip:false,pageCount:12,imageRich:true,tags:['深色底','酒吧','訂位 CTA']},
  {id:'template-006',slug:'ai-saas',name:'AI SaaS',industryCategory:'科技商務',backgroundMode:'dark',layoutType:'Bento Grid 現代資訊版',colorTheme:'深色科技漸層',previewImage:'assets/img/previews/template-006.jpg',demoUrl:'templates/template-006-ai-saas/index.html',promptUrl:'templates/template-006-ai-saas/prompt.md',hasZip:false,pageCount:12,imageRich:true,tags:['Bento Grid','科技商務','產品 Demo']},
  {id:'template-013',slug:'beauty-studio',name:'Beauty Studio',industryCategory:'美妝美業',backgroundMode:'light',layoutType:'左右分割 Split Layout',colorTheme:'奶茶柔和',previewImage:'assets/img/previews/template-013.jpg',demoUrl:'templates/template-013-beauty-studio/index.html',promptUrl:'templates/template-013-beauty-studio/prompt.md',hasZip:false,pageCount:12,imageRich:true,tags:['淺色底','美業','預約 CTA']}
];

let templates=[];
function loadTemplates(){
  if(typeof TEMPLATES_DATA!=='undefined'&&Array.isArray(TEMPLATES_DATA)&&TEMPLATES_DATA.length){templates=TEMPLATES_DATA;}
  else{templates=FALLBACK_TEMPLATES;}
}

const grid=document.querySelector('#templateGrid');
let activeIndustry='全部',activeBackground='全部',activeLayout='全部',searchTerm='',activeView='grid',quickTag='';

function cardTemplate(t){
  const tags=getTemplateTags(t);
  const mode=t.backgroundMode==='dark'?'深色底':'淺色底';
  const preview=t.previewImage||'';
  return `<article class="template-card" data-id="${t.id}">
    <div class="card-preview">
      <div class="preview-fallback"></div>
      ${preview?`<img src="${preview}" alt="${t.name} 樣板首頁縮圖" loading="eager" decoding="async" fetchpriority="high" onerror="this.style.display='none'">`:''}
      <span class="card-mode">${mode}</span>
      <span class="card-number">${String(t.id||'').replace(/\D/g,'').padStart(3,'0')}</span>
    </div>
    <div class="card-body">
      <div class="card-head"><h3>${t.name}<small>${t.industry||t.industryCategory}</small></h3><span class="card-status">${t.pageCount||12} Pages</span></div>
      <div class="card-meta"><span>${t.industryCategory||'未分類'}</span><span>${t.colorTheme||'獨立色系'}</span></div>
      <div class="card-layout">${t.layoutType||'獨立版型'}</div>
      <div class="card-tags">${tags.slice(0,3).map(tag=>`<span>${tag}</span>`).join('')}</div>
      <div class="card-actions">
        <a class="preview-btn" href="${t.demoUrl||'#'}" target="_blank" rel="noopener">預覽網站</a>
        <a href="template-detail.html?id=${t.id}">查看詳情</a>
        <a href="${t.promptUrl||'#'}" target="_blank" rel="noopener">查看 Prompt</a>
        <button type="button" disabled aria-label="ZIP 待打包">ZIP 待打包</button>
      </div>
    </div>
  </article>`;
}

function filteredTemplates(){
  return templates.filter(t=>{
    const tags=getTemplateTags(t);
    const industryMatch=activeIndustry==='全部'||t.industryCategory===activeIndustry;
    const backgroundMatch=activeBackground==='全部'||t.backgroundMode===activeBackground;
    const layoutMatch=activeLayout==='全部'||t.layoutType===activeLayout;
    const hay=[t.name,t.industry,t.industryCategory,t.colorTheme,t.layoutType,...tags].filter(Boolean).join(' ').toLowerCase();
    const searchMatch=!searchTerm||hay.includes(searchTerm.toLowerCase());
    const tagMatch=!quickTag||tags.includes(quickTag)||quickTag==='獨特版型'||quickTag==='圖片豐富'&&t.imageRich;
    return industryMatch&&backgroundMatch&&layoutMatch&&searchMatch&&tagMatch;
  });
}

function render(){
  const filtered=filteredTemplates();
  grid.className=`template-grid ${activeView==='list'?'list-view':''}`;
  document.querySelector('#resultCount').textContent=filtered.length;
  grid.innerHTML=filtered.length?filtered.map(cardTemplate).join(''):`<div class="no-results">沒有符合條件的樣板<br><small>請清除篩選或改換關鍵字</small></div>`;
}

loadTemplates();render();

document.querySelectorAll('.filter-options input').forEach(input=>input.addEventListener('change',()=>{
  if(input.name==='industry') activeIndustry=input.value;
  if(input.name==='background') activeBackground=input.value;
  if(input.name==='layout') activeLayout=input.value;
  render();
}));

document.querySelectorAll('.filter-title').forEach(button=>button.addEventListener('click',()=>{
  const options=button.nextElementSibling;
  const open=options.style.display!=='none';
  options.style.display=open?'none':'block';
  button.setAttribute('aria-expanded',String(!open));
  button.querySelector('span').textContent=open?'＋':'−';
}));

document.querySelector('#clearFilters').addEventListener('click',()=>{
  activeIndustry='全部';activeBackground='全部';activeLayout='全部';searchTerm='';quickTag='';
  document.querySelectorAll('.filter-options input').forEach(input=>{input.checked=input.value==='全部';});
  document.querySelector('#templateSearch').value='';
  render();
});

document.querySelector('#templateSearch').addEventListener('input',event=>{searchTerm=event.target.value.trim();render();});
document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>{
  activeView=button.dataset.view;
  document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b===button));
  render();
}));
document.querySelectorAll('[data-quick-tag]').forEach(button=>button.addEventListener('click',()=>{
  quickTag=button.dataset.quickTag;
  document.querySelector('#templates').scrollIntoView({behavior:'smooth'});
  render();
}));
const menuToggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.gallery-nav');
if(menuToggle){menuToggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});}
