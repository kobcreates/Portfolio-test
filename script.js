// Theme toggle with localStorage
const toggle = document.getElementById('theme-toggle');
toggle?.addEventListener('click', () => {
  const current = document.documentElement.dataset.theme || 'auto';
  const next = current === 'dark' ? 'light' : current === 'light' ? 'auto' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
});
(function initTheme(){
  const saved = localStorage.getItem('theme');
  if(saved){ document.documentElement.dataset.theme = saved; }
})();

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Reveal on scroll
const io = new IntersectionObserver((entries)=>{
  for(const e of entries){
    if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
  }
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// Magnetic hover
document.querySelectorAll('.magnet').forEach(el=>{
  const strength = 22;
  el.addEventListener('pointermove', (e)=>{
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width/2);
    const y = e.clientY - (r.top + r.height/2);
    el.style.transform = `translate(${(x/r.width)*strength}px, ${(y/r.height)*strength}px)`;
  });
  el.addEventListener('pointerleave', ()=>{
    el.style.transform = '';
  });
});

// Animated canvas dots (tasteful, cheap)
(function dots(){
  const c = document.getElementById('bg-canvas');
  if(!c) return;
  const ctx = c.getContext('2d');
  let dpr = Math.max(1, window.devicePixelRatio || 1);
  let w, h, t = 0;
  function resize(){
    w = c.clientWidth; h = c.clientHeight;
    c.width = Math.floor(w*dpr); c.height = Math.floor(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  window.addEventListener('resize', resize, {passive:true});
  resize();
  function render(){
    t += 0.006;
    ctx.clearRect(0,0,w,h);
    const gap = 44;
    for(let y=gap*0.6; y<h; y+=gap){
      for(let x=gap*0.6; x<w; x+=gap){
        const noise = Math.sin(x*0.01 + t*3) * Math.cos(y*0.01 + t*2);
        const r = 2 + noise * 1.8;
        ctx.fillStyle = 'rgba(244,12,63,' + (0.05 + (noise+1)/20) + ')';
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI*2);
        ctx.fill();
      }
    }
    requestAnimationFrame(render);
  }
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  if(mq.matches){ ctx.clearRect(0,0,c.width,c.height); return; }
  render();
})();
