
(() => {
 const root=document.documentElement; const themeBtn=document.querySelector('.theme-toggle');
 try {const selected=localStorage.getItem('portfolio-theme');if(selected==='light'||selected==='dark')root.dataset.theme=selected;}catch(_){}
 function setThemeIcon(){if(themeBtn){const target=root.dataset.theme==='light'?'Dark Mode':'Light Mode';themeBtn.textContent=target;themeBtn.setAttribute('aria-label',`Switch to ${target.toLowerCase()}`);themeBtn.title=`Switch to ${target.toLowerCase()}`;}}
 setThemeIcon();
 themeBtn?.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('portfolio-theme',root.dataset.theme)}catch(_){}setThemeIcon();});
 const isHomePage=!!document.getElementById('library');
 function updateHomeNav(){
   if(!isHomePage)return;
   const selected=location.hash==='#library'?'projects':location.hash==='#contact'?'contact':'home';
   document.querySelectorAll('.desktop-nav a[data-nav-key], .mobile-nav a[data-nav-key]').forEach(link=>{
     const active=link.dataset.navKey===selected;
     link.classList.toggle('active',active);
     if(active)link.setAttribute('aria-current',selected==='home'?'page':'location');
     else link.removeAttribute('aria-current');
   });
 }
 updateHomeNav();window.addEventListener('hashchange',updateHomeNav);
 const mobileBtn=document.querySelector('.mobile-menu-toggle'); const mobileNav=document.querySelector('.mobile-nav');
 mobileBtn?.addEventListener('click',()=>{const opened=mobileNav.classList.toggle('open');mobileBtn.setAttribute('aria-expanded',String(opened));});
 mobileNav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mobileNav.classList.remove('open');mobileBtn?.setAttribute('aria-expanded','false')}));
 const cards=Array.from(document.querySelectorAll('.project-grid .project-card'));const filters=document.querySelectorAll('.filter');const search=document.getElementById('project-search');const count=document.getElementById('library-count'); const empty=document.getElementById('empty-state');let filter='All';
 function refresh(){const term=(search?.value||'').trim().toLowerCase();let visible=0;cards.forEach(el=>{const matchCat=filter==='All'||el.dataset.category===filter;const matchText=!term||el.dataset.search.includes(term); const shown=matchCat&&matchText;el.hidden=!shown;if(shown)visible++;});if(count)count.textContent=`Showing ${visible} of ${cards.length} entries`;if(empty)empty.hidden=visible>0;}
 filters.forEach(btn=>btn.addEventListener('click',()=>{filter=btn.dataset.filter;filters.forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn))});refresh();}));search?.addEventListener('input',refresh);refresh();
 const gallery=document.querySelectorAll('.figure img');if(gallery.length){const modal=document.createElement('div');modal.className='lightbox';modal.hidden=true;modal.innerHTML='<button aria-label="Close image" type="button">×</button><img alt="Enlarged notebook output"/>';document.body.append(modal);gallery.forEach(img=>{img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','Enlarge notebook output');const open=()=>{modal.querySelector('img').src=img.src;modal.hidden=false;modal.querySelector('button').focus();};img.addEventListener('click',open);img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}})});function close(){modal.hidden=true;}modal.querySelector('button').addEventListener('click',close);modal.addEventListener('click',e=>{if(e.target===modal)close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)close()});}
 const sections=document.querySelectorAll('.case-section[id]');const anchors=document.querySelectorAll('.side-nav a');if(sections.length&&'IntersectionObserver'in window){const io=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){anchors.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id));}})},{rootMargin:'-110px 0px -62% 0px',threshold:0});sections.forEach(s=>io.observe(s));}
})();
