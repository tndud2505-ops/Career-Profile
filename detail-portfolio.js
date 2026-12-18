const reader = document.querySelector('.reader');
const panels = [...reader.querySelectorAll('article')];
const links = [...document.querySelectorAll('.work-list a')];
const bar = document.querySelector('.work-bar');
const controls = bar.querySelector('.controls');
const choose = bar.querySelector('.choose');
const employment = document.querySelector('.employment');
const descriptions = [...reader.querySelectorAll('.description')];
function expand(button, open) {
  button.setAttribute('aria-expanded', String(open));
  document.getElementById(button.getAttribute('aria-controls')).hidden = !open;
}
function toggle(event) {
  const button = event.currentTarget;
  expand(button, button.getAttribute('aria-expanded') !== 'true');
}
choose.onclick = employment.onclick = toggle;
const [prev, next] = controls.querySelectorAll('button');
const mobile = matchMedia('(max-width:950px)');
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const zoom = document.createElement('dialog');
zoom.className = 'zoom';
zoom.innerHTML = '<img alt=""><button aria-label="확대 화면 닫기">×</button>';
document.body.append(zoom);
zoom.addEventListener('click', () => zoom.close());
for (const img of reader.querySelectorAll('.illustration img')) {
  const btn = document.createElement('button');
  btn.setAttribute('aria-label', img.alt + ' 확대');
  img.replaceWith(btn);
  btn.append(img);
  btn.onclick = () => {
    const large = zoom.querySelector('img');
    large.src = img.src;
    large.alt = img.alt;
    zoom.showModal();
  };
}
function layout() {
  for (const button of [choose, employment]) {
    button.disabled = !mobile.matches;
    expand(button, !mobile.matches);
  }
  for (const item of descriptions) item.open = !mobile.matches;
}
layout();
mobile.addEventListener('change', layout);
bar.hidden = false;
let active = 0;
function show(index, update = true, scroll = false) {
  const direction = index < active ? -1 : 1;
  active = (index + panels.length) % panels.length;
  panels.forEach((panel, i) => {
    panel.hidden = i !== active;
    if (i === active) links[i].setAttribute('aria-current', 'true');
    else links[i].removeAttribute('aria-current');
  });
  const current = panels[active];
  choose.textContent = current.querySelector('h2').textContent;
  if (mobile.matches) expand(choose,false);
  controls.querySelector('span').textContent = (active + 1) + ' / ' + panels.length;
  if (update) history.replaceState(null, '', '#' + current.id);
  if (scroll || (update && bar.getBoundingClientRect().top < 72)) {
    window.scrollTo({top:0,behavior:'instant'});
  }
  if (update && !reduced.matches) current.animate([
    {opacity:.4,transform:'translateX('+direction*10+'px)'},{opacity:1,transform:'none'}
  ],{duration:190,easing:'ease-out'});
}
function openHash() {
  const key = location.hash === '#scm2' ? 'scm1' : location.hash.slice(1);
  const index = panels.findIndex(p => p.id === key);
  show(Math.max(0,index),false,index >= 0 && mobile.matches);
}
// Native fragment scrolling otherwise hides the compact navigation above the slide.
window.addEventListener('load', () => {
  if (location.hash) window.scrollTo({top:0,behavior:'instant'});
});
links.forEach((link,i) => link.onclick = event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (mobile.matches) choose.focus({preventScroll:true});
  show(i,true,mobile.matches);
});
prev.onclick = () => show(active-1);
next.onclick = () => show(active+1);
document.addEventListener('keydown', event => {
  if (zoom.open || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'Escape' && mobile.matches && choose.getAttribute('aria-expanded') === 'true') {
    expand(choose,false);
    choose.focus();
  }
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    show(active + (event.key === 'ArrowLeft' ? -1 : 1),true,mobile.matches);
  }
});
let start;
reader.addEventListener('touchstart', e => {start = e.touches.length === 1 ? e.touches[0] : null;}, {passive:true});
reader.addEventListener('touchcancel', () => {start = null;});
reader.addEventListener('touchend', e => {
  if (!start) return;
  const dx = e.changedTouches[0].clientX - start.clientX;
  const dy = e.changedTouches[0].clientY - start.clientY;
  start = null;
  if (Math.abs(dx) > Math.max(42,Math.abs(dy)*1.4)) {
    if (e.cancelable) e.preventDefault();
    show(active + (dx < 0 ? 1 : -1));
  }
}, {passive:false});
openHash();
window.addEventListener('hashchange',openHash);
