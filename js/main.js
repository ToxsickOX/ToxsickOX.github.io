const $ = id => document.getElementById(id);
$('year').textContent = new Date().getFullYear();
if($('links')) for(const [name,value] of Object.entries(profile)){if(!value)continue;const a=document.createElement('a');a.className='btn';a.textContent=name==='email'?'Email me':name==='linkedin'?'LinkedIn':name==='resume'?'Download resume':'GitHub';a.href=name==='email'?'mailto:'+value:value;$('links').append(a)}
if($('links') && $('links').children.length)$('contact-note').hidden=true;
const theme=$('theme');function applyTheme(light){document.body.classList.toggle('light',light);theme.textContent=light?'☾':'☀';theme.setAttribute('aria-pressed',String(light))}try{applyTheme(localStorage.getItem('portfolio-theme')==='light')}catch(e){}theme.onclick=()=>{const light=!document.body.classList.contains('light');applyTheme(light);try{localStorage.setItem('portfolio-theme',light?'light':'dark')}catch(e){}};

const menu=$('menu');menu.onclick=()=>{const open=$('navlinks').classList.toggle('open');menu.setAttribute('aria-expanded',open)};
const palette=$('palette');$('quick').onclick=()=>{palette.showModal();$('quick-search').focus()};$('close-palette').onclick=()=>palette.close();document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(palette.open)palette.close();else $('quick').click()}});
$('quick-search').oninput=e=>palette.querySelectorAll('a').forEach(a=>a.hidden=!a.textContent.toLowerCase().includes(e.target.value.toLowerCase()));
function progress(){const max=document.documentElement.scrollHeight-innerHeight;$('progress').style.width=(max>0?scrollY/max*100:100)+'%'}addEventListener('scroll',progress);addEventListener('resize',progress);progress();
if($('skill-search')) $('skill-search').oninput=e=>document.querySelectorAll('#skills .card').forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(e.target.value.toLowerCase()));
if($('contact-form')) $('contact-form').onsubmit=e=>{e.preventDefault();if(!profile.email){$('form-status').textContent='Email is not configured yet.';return}location.href='mailto:'+profile.email+'?subject='+encodeURIComponent($('subject').value)+'&body='+encodeURIComponent($('message').value)};

// Single-page navigation and scroll tracking.
const navLinks = [...document.querySelectorAll('#navlinks a')];
const sections = [...document.querySelectorAll('main section')];
function headerSize(){document.documentElement.style.setProperty('--header-height',document.querySelector('header').offsetHeight+'px')}
function activeSection(){let current=sections[0];const offset=document.querySelector('header').offsetHeight+45;for(const section of sections){if(section.getBoundingClientRect().top<=offset)current=section;}if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)current=sections.at(-1);navLinks.forEach(a=>{if(a.hash==='#'+current.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});const backTop = $('back-top');

if (backTop) {
    backTop.hidden = scrollY < 350;
}}
navLinks.forEach(a=>a.addEventListener('click',()=>{$('navlinks').classList.remove('open');menu.setAttribute('aria-expanded','false');headerSize()}));
palette.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>palette.close()));
$('quick-search').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();palette.querySelector('a:not([hidden])')?.click()}});
new ResizeObserver(()=>{headerSize();activeSection()}).observe(document.querySelector('header'));
addEventListener('scroll',activeSection,{passive:true});headerSize();activeSection();
