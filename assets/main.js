/* ===========================================================
   EVEN NPO — shared behaviour
   =========================================================== */
document.addEventListener('DOMContentLoaded', () => {

  /* Social icon glyphs (inline SVG, currentColor so they inherit context color) */
  const SOCIAL_ICONS = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14.7 3h-2.4C9.9 3 8.7 4.5 8.7 7v2.2H6.3v3.1h2.4V21h3.3v-8.7h2.5l.4-3.1h-2.9V7.3c0-.9.4-1.3 1.3-1.3h1.6V3z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4.5 4.5l15 15M19.5 4.5l-15 15"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14.5 3c.35 2.15 1.95 3.65 4.1 3.85v2.65c-1.5 0-2.9-.5-4.1-1.3v6.15c0 2.95-2.35 5.35-5.3 5.35S3.9 17.3 3.9 14.35 6.25 9 9.2 9c.35 0 .7.03 1.03.1v2.7c-.33-.12-.68-.18-1.03-.18-1.55 0-2.8 1.25-2.8 2.73 0 1.5 1.25 2.75 2.8 2.75s2.8-1.2 2.8-2.75V3h2.5z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.3 9.1v5.8l5.2-2.9-5.2-2.9z" fill="currentColor" stroke="none"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="7.3" cy="8" r="1.25"/><rect x="6.25" y="10.6" width="2.1" height="7"/><path d="M11.1 10.6h2.1v1.05c.6-.8 1.45-1.25 2.55-1.25 2.05 0 3.1 1.35 3.1 3.9v3.35h-2.1v-3.05c0-1.2-.45-2.05-1.55-2.05-.8 0-1.3.5-1.55 1.05-.08.2-.1.45-.1.8v3.25h-2.1v-7z"/></svg>'
  };
  document.querySelectorAll('[data-icon]').forEach(el => {
    const icon = SOCIAL_ICONS[el.dataset.icon];
    if (icon) el.innerHTML = icon;
  });

  /* Year stamp */
  document.querySelectorAll('.js-year').forEach(el => el.textContent = new Date().getFullYear());

  /* Header scroll state */
  const header = document.getElementById('siteHeader');
  if (header){
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, {passive:true});
    onScroll();
  }

  /* Mobile nav */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks){
    navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
  }

  /* Scroll reveal */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length){
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    }, {threshold:0.15});
    revealEls.forEach(el => io.observe(el));
  }

  /* Generic counter animation */
  function animateCount(el, target, suffix, duration){
    const start = performance.now();
    function tick(now){
      const p = Math.min((now-start)/duration, 1);
      const eased = 1 - Math.pow(1-p, 3);
      const val = Math.floor(eased * target);
      el.textContent = val.toLocaleString() + (suffix||'');
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString() + (suffix||'');
    }
    requestAnimationFrame(tick);
  }

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats){
    let counted = false;
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if (e.isIntersecting && !counted){
          counted = true;
          heroStats.querySelectorAll('b[data-count]').forEach(el=>{
            animateCount(el, parseInt(el.dataset.count,10), el.dataset.suffix||'', 1400);
          });
        }
      });
    },{threshold:0.4});
    obs.observe(heroStats);
  }

  document.querySelectorAll('.impact-grid').forEach(grid=>{
    let counted = false;
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if (e.isIntersecting && !counted){
          counted = true;
          grid.querySelectorAll('b[data-count]').forEach(el=>{
            animateCount(el, parseInt(el.dataset.count,10), el.dataset.suffix||'', 1700);
          });
        }
      });
    },{threshold:0.3});
    obs.observe(grid);
  });

  /* Toast helper (global) */
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  window.showToast = function(msg){
    if (!toast) return;
    toastMsg.textContent = msg;
    toast.classList.add('show');
    clearTimeout(window.showToast._t);
    window.showToast._t = setTimeout(()=>toast.classList.remove('show'), 3400);
  };

  /* Newsletter form (footer, present on every page) */
  document.querySelectorAll('.newsletter-form').forEach(form=>{
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const email = form.querySelector('input[type="email"]').value;
      showToast(`You're on the list — confirmation sent to ${email}.`);
      form.reset();
    });
  });

  /* Contact page form */
  const contactForm = document.getElementById('contactForm');
  if (contactForm){
    contactForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      showToast("Message received — we'll get back to you within 2 business days.");
      contactForm.reset();
    });
  }

  /* Donation amount picker (get-involved page) */
  const amountGroup = document.getElementById('amountGroup');
  const giveAmountLabel = document.getElementById('giveAmountLabel');
  if (amountGroup && giveAmountLabel){
    amountGroup.addEventListener('click', (e)=>{
      const btn = e.target.closest('.amt');
      if (!btn) return;
      amountGroup.querySelectorAll('.amt').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      giveAmountLabel.textContent = '$' + btn.dataset.amt;
    });
    const giveBtn = document.getElementById('giveBtn');
    if (giveBtn){
      giveBtn.addEventListener('click', ()=>{
        const amt = amountGroup.querySelector('.amt.active').dataset.amt;
        showToast(`This would start a $${amt}/mo gift — connect a payment provider to go live.`);
      });
    }
  }

  /* FAQ accordion */
  document.querySelectorAll('.faq-item').forEach(item=>{
    const q = item.querySelector('.faq-q');
    if (q) q.addEventListener('click', ()=> item.classList.toggle('open'));
  });

  /* ---------- Program wheel (programs.html) ---------- */
  const svg = document.getElementById('wheelSvg');
  if (svg){
    const programs = [
      {key:'education', label:'Education', hex:'#0F56C8',
        title:'School supplies & education support',
        body:'We equip children with books, uniforms and school supplies, and work with local schools to keep kids enrolled and learning, even when household budgets are stretched thin.',
        stats:[{n:'2,400+',l:'School kits distributed'},{n:'18',l:'Partner schools'}]},
      {key:'nutrition', label:'Nutrition', hex:'#F5921E',
        title:'Food & nutrition care packages',
        body:'Every care package includes staple foods chosen with families, not for them — helping households cover the days when income falls short.',
        stats:[{n:'3,100+',l:'Food packages delivered'},{n:'900+',l:'Families reached'}]},
      {key:'health', label:'Healthcare', hex:'#423D97',
        title:'Healthcare support',
        body:'We connect children and parents to healthcare screenings, basic medical supplies and referrals, recognising the individual health needs of each family we serve.',
        stats:[{n:'1,200+',l:'Health referrals made'},{n:'40+',l:'Community outreach days'}]},
      {key:'hygiene', label:'Hygiene', hex:'#4D9740',
        title:'Hygiene essentials',
        body:'Soap, sanitary products and basic hygiene supplies go into every care package — small items that make a daily, dignified difference.',
        stats:[{n:'2,900+',l:'Hygiene kits given'},{n:'15',l:'Communities covered'}]},
      {key:'clothing', label:'Clothing', hex:'#DF3856',
        title:'Clothing & basic essentials',
        body:'Weather-appropriate clothing for children and parents, sourced and sorted with the same care and dignity behind everything EVEN packages and delivers.',
        stats:[{n:'4,600+',l:'Clothing items given'},{n:'900+',l:'Children clothed'}]},
    ];

    const cx=150, cy=150, rOuter=140, rInner=76;
    function polar(cx,cy,r,angle){
      const rad=(angle-90)*Math.PI/180;
      return [cx+r*Math.cos(rad), cy+r*Math.sin(rad)];
    }
    function arcPath(startAngle, endAngle){
      const [x1,y1]=polar(cx,cy,rOuter,startAngle);
      const [x2,y2]=polar(cx,cy,rOuter,endAngle);
      const [x3,y3]=polar(cx,cy,rInner,endAngle);
      const [x4,y4]=polar(cx,cy,rInner,startAngle);
      const large = (endAngle-startAngle) > 180 ? 1 : 0;
      return `M ${x1} ${y1} A ${rOuter} ${rOuter} 0 ${large} 1 ${x2} ${y2} L ${x3} ${y3} A ${rInner} ${rInner} 0 ${large} 0 ${x4} ${y4} Z`;
    }
    const seg = 360/programs.length;
    let activeIndex = 0;

    programs.forEach((p,i)=>{
      const startA = i*seg + 2;
      const endA = (i+1)*seg - 2;
      const path = document.createElementNS('http://www.w3.org/2000/svg','path');
      path.setAttribute('d', arcPath(startA,endA));
      path.setAttribute('fill', p.hex);
      path.setAttribute('class','seg');
      path.setAttribute('data-index', i);
      path.setAttribute('tabindex','0');
      path.setAttribute('role','button');
      path.setAttribute('aria-label', 'Program: '+p.label);
      path.style.opacity = i===0 ? 1 : 0.55;
      path.addEventListener('click', ()=>selectProgram(i));
      path.addEventListener('keydown', (e)=>{ if(e.key==='Enter'||e.key===' '){e.preventDefault();selectProgram(i);} });
      svg.appendChild(path);

      const midA = (startA+endA)/2;
      const [lx,ly] = polar(cx,cy,(rOuter+rInner)/2, midA);
      const label = document.createElementNS('http://www.w3.org/2000/svg','text');
      label.setAttribute('x', lx); label.setAttribute('y', ly);
      label.setAttribute('text-anchor','middle');
      label.setAttribute('class','seg-label');
      label.textContent = p.label.slice(0,4);
      svg.appendChild(label);
    });

    const hubLabel = document.getElementById('hubLabel');
    const detailEl = document.getElementById('programDetail');

    function renderDetail(p){
      detailEl.innerHTML = `
        <span class="mono" style="color:${p.hex}">${p.label} program</span>
        <h3>${p.title}</h3>
        <p>${p.body}</p>
        <div class="stat-line">
          ${p.stats.map(s=>`<div><b>${s.n}</b><span>${s.l}</span></div>`).join('')}
        </div>
        <div class="program-dots" id="programDots"></div>
      `;
      const dots = document.getElementById('programDots');
      programs.forEach((pp,idx)=>{
        const b = document.createElement('button');
        b.className = idx===activeIndex ? 'active' : '';
        b.style.background = idx===activeIndex ? p.hex : '';
        b.setAttribute('aria-label','Show '+pp.label);
        b.addEventListener('click', ()=>selectProgram(idx));
        dots.appendChild(b);
      });
    }

    function selectProgram(i){
      activeIndex = i;
      const p = programs[i];
      svg.querySelectorAll('.seg').forEach((el,idx)=>{ el.style.opacity = idx===i ? 1 : 0.5; });
      svg.style.transform = `rotate(${-(i*seg)}deg)`;
      svg.querySelectorAll('text.seg-label').forEach(t=>{ t.style.transform = `rotate(${i*seg}deg)`; t.style.transformOrigin='150px 150px'; });
      hubLabel.textContent = p.label;
      renderDetail(p);
    }
    selectProgram(0);
  }
});
