// ===================== DATA =====================
const LOGO = "assets/bsa-logo.jpg";

const PROGRAMMES = [
  { img:'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=500&q=80', color: '#E8394D', tag:'Placement', title:'Study Abroad Placement — UK, Canada & USA', body:'Course and university selection, application filing, admission processing and full placement support.' },
  { img:'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500&q=80', color:'#3B6DF0', tag:'Test Prep', title:'International Test Prep — IELTS, TOEFL, SAT, GRE & GMAT', body:'Intensive coaching with practice tests, score strategy sessions and exam registration guidance.' },
  { img:'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=500&q=80', color:'#8B5CF6', tag:'Foundation', title:'Cambridge & Foundation Programmes', body:'A-Level and foundation programmes qualifying you for direct entry into universities abroad.' },
  { img:'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=500&q=80', color:'#1FA971', tag:'JUPEB', title:'JUPEB-to-Abroad Advanced Entry Pathway', body:'Convert your BIA JUPEB results into international placement and advanced-entry options abroad.' },
  { img:'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=500&q=80', color:'#F2A93B', tag:'Visa & Funding', title:'Visa Guidance & Scholarship Support', body:'Admission letter in hand, we guide your visa application, scholarships and financing options.' },
  { img:'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=500&q=80', color:'#0EA5A5', tag:'Departure', title:'Pre-Departure Briefing & Accommodation Guidance', body:'Pre-departure briefing sessions and accommodation guidance — then you go global.' },
];

const DESTINATIONS = [
  { country:'United Kingdom', note:'Sept & Jan intakes · Undergrad & Masters', img:'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=600&q=80' },
  { country:'Canada', note:'Study + work pathways', img:'https://images.unsplash.com/photo-1519832979-6fa011b87667?w=600&q=80' },
  { country:'United States', note:'SAT / GRE routes', img:'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=600&q=80' },
  { country:'Europe & Beyond', note:'Tuition-smart options', img:'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=600&q=80' },
];

const FAQS = [
  { q:"Do I need IELTS or TOEFL to study abroad?", a:"It depends on your destination and institution. Many universities require an English proficiency test, but some accept alternatives or waivers. During your consultation we confirm exactly what your chosen route needs — and coach you through it." },
  { q:"Can BSA help me find scholarships?", a:"Yes. Scholarship and funding guidance is built into our placement service. We identify awards you are eligible for and support you through their applications alongside your admission." },
  { q:"I'm on the BIA JUPEB programme. Can I still study abroad?", a:"Absolutely — that's one of our strongest pathways. Your JUPEB results can qualify you for advanced entry into partner and international institutions, and BSA handles that conversion for you." },
  { q:"Are classes online or physical?", a:"Both. Test prep and foundation classes run online and physically in Lagos, so you can prepare from anywhere in Nigeria." },
  { q:"How do I enroll with BSA?", a:"Book a free first consultation via WhatsApp or the Register button. An advisor will walk you through your best-fit destination, timeline and next steps." },
  { q:"What does a free consultation cover?", a:"We review your academic background, budget and goals, then recommend the destinations and programmes that genuinely fit — no pressure, no obligation." },
];

const BLOGS = [
  { tag:'Guides', title:'How to Choose Between the UK, Canada and the USA', meta:'by BSA Team · 6 min read' },
  { tag:'Scholarships', title:'5 Scholarship Mistakes Nigerian Students Keep Making', meta:'by BSA Team · 4 min read' },
  { tag:'Visas', title:'What Your Visa Officer Actually Wants to See', meta:'by BSA Team · 5 min read' },
];

const WA_LINK = "https://wa.me/2347012388184?text=Hello%20BSA%2C%20I%27d%20like%20to%20register%20for%20study%20abroad%20consultation.";

// ===================== ICONS =====================
const ICONS = {
  plane: `<path d="M22 10L12 4 2 10l10 6 10-6z"/><path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>`,
  pencil: `<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>`,
  cap: `<path d="M22 10L12 4 2 10l10 6 10-6z"/><path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>`,
  book: `<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>`,
  shield: `<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>`,
  luggage: `<path d="M3 9l9-6 9 6-9 6-9-6z"/><path d="M3 9v6l9 6 9-6V9"/>`,
  headset: `<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>`,
  film: `<rect x="2" y="2" width="20" height="20" rx="2.18"/><path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5"/>`,
  chevron: `<path d="M6 9l6 6 6-6"/>`,
  search: `<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>`,
  x: `<path d="M18 6L6 18M6 6l12 12"/>`,
  sun: `<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>`,
  moon: `<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>`,
  arrowUp: `<path d="M12 19V5M5 12l7-7 7 7"/>`,
  arrowRight: `<path d="M5 12h14M13 6l6 6-6 6"/>`,
  check: `<path d="M20 6L9 17l-5-5"/>`,
  award: `<circle cx="12" cy="8" r="6"/><path d="M15.5 13.5L17 22l-5-3-5 3 1.5-8.5"/>`,
  building: `<rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 22v-4h6v4M9 6h.01M15 6h.01M9 10h.01M15 10h.01M9 14h.01M15 14h.01"/>`,
  user: `<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>`,
  calendar: `<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>`,
  facebook: `<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>`,
  twitter: `<path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>`,
  instagram: `<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/>`,
  linkedin: `<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V8h4v2a4 4 0 0 1 2-2z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>`,
  youtube: `<path d="M22.5 6.2a2.8 2.8 0 0 0-2-2C18.9 3.7 12 3.7 12 3.7s-6.9 0-8.5.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 5.8 2.8 2.8 0 0 0 2 2c1.6.5 8.5.5 8.5.5s6.9 0 8.5-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-5.8z"/><path d="M9.75 15.5v-7l6 3.5-6 3.5z" fill="currentColor" stroke="none"/>`,
  whatsapp: `<path fill="currentColor" stroke="none" d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.4c1.4.8 3.1 1.2 4.8 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18c-1.5 0-3-.4-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3C4.4 15 4 13.5 4 12c0-4.4 3.6-8 8-8s8 3.6 8 8-3.6 8-8 8zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.4.1-.5.1-.1.2-.3.4-.4.1-.1.2-.3.2-.4.1-.2 0-.3 0-.4-.1-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.2 1.6 2.4 3.8 3.4.5.2.9.4 1.3.5.5.2 1 .1 1.4.1.4-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1 0-.1-.2-.2-.4-.3z"/>`,
};
function icon(name, cls='icon'){ return `<svg class="${cls}" viewBox="0 0 24 24">${ICONS[name]||''}</svg>`; }

// ===================== STATE =====================
let currentPage = 'home';

// ===================== NAV =====================
function renderTopbar(){
  return `
  <div class="topbar">
    <div class="wrap">
      <div style="display:flex;gap:20px;flex-wrap:wrap;">
        <a href="tel:+2347012388184">Boma (CEO): +234 701 238 8184</a>
        <a href="tel:+2348164329204">Sir Holly (COO): +234 816 432 9204</a>
      </div>
      <div class="topbar-socials">
        <a href="#" aria-label="Facebook">${icon('facebook')}</a>
        <a href="#" aria-label="Twitter">${icon('twitter')}</a>
        <a href="#" aria-label="Instagram">${icon('instagram')}</a>
        <a href="#" aria-label="LinkedIn">${icon('linkedin')}</a>
      </div>
    </div>
  </div>`;
}

function renderNav(){
  const links = [['home','Home'],['about','About Us'],['blog','Blog'],['faq','FAQ']];
  return `
  <nav class="mainnav">
    <div class="wrap">
      <a href="#" class="brand" onclick="go('home');return false;">
        <img src="${LOGO}" alt="BIA Study Abroad logo">
      </a>
      <div class="navlinks">
        <span class="navlink ${currentPage==='home'?'active':''}" onclick="go('home')">Home</span>
        <div class="mega-wrap">
          <span class="navlink ${currentPage==='programmes'?'active':''}" onclick="go('programmes')">Programmes ${icon('chevron','')}</span>
          <div class="mega">
            ${PROGRAMMES.map(p=>`
              <div class="mega-item" onclick="go('programmes')">
                <div class="mi-icon" style="background:${p.color}">${icon('arrowRight','')}</div>
                <div>
                  <div class="mi-title">${p.title}</div>
                  <span class="mi-tag" style="background:${p.color}22;color:${p.color}">${p.tag}</span>
                </div>
              </div>`).join('')}
          </div>
        </div>
        <span class="navlink ${currentPage==='about'?'active':''}" onclick="go('about')">About Us</span>
        <span class="navlink ${currentPage==='blog'?'active':''}" onclick="go('blog')">Blog</span>
        <span class="navlink ${currentPage==='faq'?'active':''}" onclick="go('faq')">FAQ</span>
      </div>
      <div class="nav-right">
        <a href="${WA_LINK}" target="_blank" rel="noopener" class="btn btn-sm" style="background:#fff;color:var(--red);border:1.5px solid var(--red);">Contact Us</a>
        <a href="${WA_LINK}" target="_blank" rel="noopener" class="btn btn-red btn-sm">Register Now</a>
        <button class="theme-toggle" onclick="toggleTheme()" aria-label="Toggle dark mode">
          <span class="sun">${icon('sun','')}</span>
          <span class="moon">${icon('moon','')}</span>
        </button>
        <button class="menu-btn" id="menuBtn" onclick="toggleMobileMenu()" aria-label="Menu">
          <span class="grid-icon"><span></span><span></span><span></span><span></span></span>
          <span class="x-icon">${icon('x','')}</span>
        </button>
      </div>
    </div>
  </nav>
  <div class="mobile-menu" id="mobileMenu" onclick="if(event.target.id==='mobileMenu')toggleMobileMenu()">
    <div class="mm-panel">
      <div class="mm-top">
        <img src="${LOGO}" alt="BIA Study Abroad logo" style="height:56px;">
        <button class="mm-close" onclick="toggleMobileMenu()" aria-label="Close menu">${icon('x','')}</button>
      </div>
      <div class="mm-search">
        ${icon('search','')}
        <input type="text" placeholder="Search here...">
      </div>
      <div class="mm-links">
        ${links.map(([id,label])=>`<a href="#" class="${currentPage===id?'active':''}" onclick="toggleMobileMenu();go('${id}');return false;">${label}</a>`).join('')}
      </div>
      <div class="mm-ctas">
        <a href="${WA_LINK}" target="_blank" rel="noopener" class="btn btn-sm" style="background:#fff;color:var(--red);border:1.5px solid var(--red);" onclick="toggleMobileMenu()">Contact Us</a>
        <a href="${WA_LINK}" target="_blank" rel="noopener" class="btn btn-red btn-sm" onclick="toggleMobileMenu()">Register Now</a>
      </div>
      <div class="mm-socials">
        <a href="#">${icon('facebook','')}</a>
        <a href="#">${icon('twitter','')}</a>
        <a href="#">${icon('instagram','')}</a>
        <a href="#">${icon('linkedin','')}</a>
        <a href="#">${icon('youtube','')}</a>
      </div>
    </div>
  </div>`;
}

function toggleMobileMenu(){
  document.getElementById('mobileMenu').classList.toggle('open');
  document.getElementById('menuBtn').classList.toggle('open');
  document.body.style.overflow = document.getElementById('mobileMenu').classList.contains('open') ? 'hidden' : '';
}

function toggleTheme(){
  const body = document.body;
  const cur = body.getAttribute('data-theme');
  body.setAttribute('data-theme', cur === 'dark' ? 'light' : 'dark');
}

// ===================== TICKER =====================
function renderTicker(){
  const items = ["LOS ✈ LON · United Kingdom · Open","LOS ✈ YYZ · Canada · Open","LOS ✈ JFK · United States · Open","LOS ✈ EUR · Europe · Open","IELTS","TOEFL","SAT","GRE","GMAT","JUPEB Pathway"];
  const html = items.map(t => t.length < 12 ? `<span class="dim">${t}</span>` : `<span>${t}</span>`).join('');
  return `<div class="ticker"><div class="ticker-track">${html}${html}</div></div>`;
}

// ===================== FOOTER =====================
function renderFooter(){
  return `
  <footer>
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <div class="footer-logo"><img src="${LOGO}" alt="BIA Study Abroad logo"></div>
          <p style="max-width:300px;font-size:14px;line-height:1.7;">24/7 guidance anytime, anywhere — from consultation to departure.</p>
          <div class="footer-socials">
            <a href="#">${icon('facebook','')}</a>
            <a href="#">${icon('twitter','')}</a>
            <a href="#">${icon('instagram','')}</a>
            <a href="#">${icon('linkedin','')}</a>
            <a href="#">${icon('youtube','')}</a>
          </div>
        </div>
        <div>
          <div class="footer-col-title">Resources</div>
          <ul class="footer-links">
            <li><a href="#" onclick="go('about');return false;">About</a></li>
            <li><a href="#" onclick="go('faq');return false;">FAQ</a></li>
            <li><a href="#" onclick="go('programmes');return false;">Programmes</a></li>
            <li><a href="#" onclick="go('blog');return false;">Blog</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-col-title">Contact</div>
          <ul class="footer-links">
            <li><a href="tel:+2347012388184">Boma (CEO): +234 701 238 8184</a></li>
            <li><a href="tel:+2348164329204">Sir Holly (COO): +234 816 432 9204</a></li>
            <li style="max-width:220px;">56 Igi Olugbin St., Shomolu Pedro Road, Bariga, Lagos</li>
          </ul>
        </div>
        <div>
          <div class="footer-col-title">Legal</div>
          <ul class="footer-links">
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms & Conditions</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© <span id="year"></span> BIA Study Abroad. All Rights Reserved.</span>
        <span>Registered under CAC, Nigeria</span>
      </div>
    </div>
  </footer>`;
}

// ===================== PAGE: HOME =====================
function pageHome(){
  return `
  <header class="hero" id="top">
    <canvas id="globe-canvas"></canvas>
    <div class="wrap">
      <div class="hero-split">
        <div>
          <div class="eyebrow rv"><span class="dot"></span> 100% Free First Consultation</div>
          <h1 class="rv" style="transition-delay:.08s">Study for a degree at a <span class="red">UK, Canada or US</span> university — fully guided, start to finish.</h1>
          <p class="lead rv" style="transition-delay:.16s;margin-left:0;">Why BSA? We offer complete study-abroad placement with test-prep coaching included, free application guidance, support anytime on WhatsApp, a dedicated advisor structure, and flexible payment plans to fit your budget.</p>
          <div class="hero-ctas rv" style="transition-delay:.24s">
            <a href="#" onclick="go('programmes');return false;" class="btn btn-red">Explore Programmes</a>
          </div>
          <div class="hero-phone rv" style="transition-delay:.32s">Have any question? <a href="tel:+2347012388184">+234 701 238 8184</a></div>
        </div>
        <div class="hero-visual rv" style="transition-delay:.2s">
          <div class="hero-visual-img">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&q=80" alt="Student ready to study abroad">
          </div>
          <div class="hero-badge hero-badge-1">
            <div class="hero-badge-icon" style="background:#1FA971;">${icon('user','')}</div>
            <div class="hero-badge-label">Total Students</div>
            <div class="hero-badge-num">2K+</div>
          </div>
          <div class="hero-badge hero-badge-2">
            <div class="hero-badge-icon" style="background:#8B5CF6;">${icon('cap','')}</div>
            <div class="hero-badge-label">Complete Placements</div>
            <div class="hero-badge-num">1K+</div>
          </div>
        </div>
      </div>
    </div>
  </header>

  ${renderTicker()}

  <section id="about-teaser">
    <div class="wrap">
      <div class="leader-split" style="align-items:flex-start;">
        <div class="rv" style="position:relative;">
          <div style="position:absolute;top:6%;left:-2%;background:var(--red);color:#fff;border-radius:16px;padding:20px 22px;box-shadow:0 20px 40px -16px rgba(255,0,0,0.4);text-align:center;z-index:2;">
            <div style="font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;font-size:1.6rem;line-height:1;">12+</div>
            <div style="font-size:12px;font-weight:600;margin-top:6px;">Years of<br>Experience</div>
          </div>
          <div style="position:relative;max-width:440px;margin:0 auto;padding-top:40px;">
            <div style="background:linear-gradient(150deg,var(--bg-soft),var(--border));border-radius:20px;aspect-ratio:4/5;overflow:hidden;border:6px solid var(--card);box-shadow:0 24px 50px -18px rgba(0,0,0,0.25);position:relative;z-index:1;">
              <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=80" alt="BSA advisor" style="width:100%;height:100%;object-fit:cover;">
            </div>
            <div style="position:absolute;bottom:-8%;left:-8%;width:60%;aspect-ratio:4/5;border-radius:16px;overflow:hidden;border:5px solid var(--card);box-shadow:0 20px 40px -16px rgba(0,0,0,0.3);z-index:0;">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" alt="BSA advisor" style="width:100%;height:100%;object-fit:cover;">
            </div>
          </div>
        </div>
        <div class="rv" style="transition-delay:.15s">
          <div class="section-eyebrow">Get To Know About Us</div>
          <h2 class="section-title">Learn From Advisors <span style="color:var(--red)">Who've Been There</span></h2>
          <p style="color:var(--text-soft);line-height:1.75;margin-top:20px;font-size:15px;">BSA believes every Nigerian student deserves a real shot at studying abroad. Our advisors are dedicated to delivering honest, end-to-end guidance through our placement process, bringing first-hand knowledge of UK, Canadian, US and European admissions.</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:32px;">
            ${statBlock('headset','#3B6DF0','4+','Advisor Support Lines')}
            ${statBlock('book','#1FA971','5','Test Prep Tracks')}
            ${statBlock('cap','#8B5CF6','2K+','Students Guided')}
            ${statBlock('film','#E8394D','1K+','Successful Placements')}
          </div>
          <div style="margin-top:34px;"><a href="#" onclick="go('about');return false;" class="btn btn-red">Discover More</a></div>
        </div>
      </div>
    </div>
  </section>

  <section style="background:var(--bg-soft);">
    <div class="wrap">
      <div style="text-align:center;max-width:600px;margin:0 auto 50px;" class="rv">
        <div class="section-eyebrow center">BSA Programmes</div>
        <h2 class="section-title">Our Featured Programmes</h2>
        <p style="color:var(--text-soft);margin-top:14px;font-size:15px;">Six pathways covering every stage of your study-abroad journey.</p>
      </div>
      <div class="prog-grid">
        ${PROGRAMMES.map((p,i)=>progCard(p,i)).join('')}
      </div>

      <div class="rv" style="margin-top:80px;text-align:center;">
        <div class="section-eyebrow center">Understand Your Route</div>
        <h2 class="section-title" style="font-size:clamp(1.6rem,3vw,2.2rem);">From where you are now, to where you're going.</h2>
      </div>
      <div class="levels-grid">
        <div class="level-card rv"><div class="level-title" style="color:#E8394D;">SSCE</div><div class="level-body">Secondary school leavers begin with foundation or A-Level pathway programmes before direct university entry.</div></div>
        <div class="level-card rv"><div class="level-title" style="color:#3B6DF0;">JUPEB</div><div class="level-body">JUPEB results convert into advanced-entry offers at partner universities abroad, skipping foundation year.</div></div>
        <div class="level-card rv"><div class="level-title" style="color:#8B5CF6;">HND / BSc</div><div class="level-body">Graduates apply directly for Masters programmes, or a top-up year where a degree conversion is required.</div></div>
        <div class="level-card rv"><div class="level-title" style="color:#1FA971;">Working Pro</div><div class="level-body">Experienced professionals explore MBA and postgraduate routes, with funding and visa guidance built in.</div></div>
      </div>
    </div>
  </section>

  <section id="destinations">
    <div class="wrap">
      <div style="text-align:center;" class="rv">
        <div class="section-eyebrow center">Unique Study Destinations</div>
        <h2 class="section-title">Browse By Destination</h2>
        <p style="max-width:560px;margin:16px auto 0;color:var(--text-soft);font-size:15px;line-height:1.6;">Each pathway is built by advisors who understand real costs, timelines and requirements.</p>
      </div>
      <div class="dest-grid">
        ${DESTINATIONS.map((d,i)=>`
          <div class="dest-card rv" style="transition-delay:${i*70}ms">
            <img src="${d.img}" alt="${d.country}">
            <div class="dest-overlay"></div>
            <div class="dest-content">
              <div class="dest-country">${d.country}</div>
              <div class="dest-note">${d.note}</div>
            </div>
          </div>`).join('')}
      </div>
    </div>
  </section>

  <section style="background:#0F1A3D;position:relative;overflow:hidden;padding:clamp(70px,9vh,110px) 0;">
    <div style="position:absolute;inset:0;opacity:0.08;background-image:radial-gradient(circle,#fff 1.5px,transparent 1.5px);background-size:28px 28px;pointer-events:none;"></div>
    <div class="wrap" style="position:relative;">
      <div style="display:grid;grid-template-columns:0.85fr 1.15fr;gap:60px;align-items:center;">
        <div class="rv" style="position:relative;">
          <div style="position:relative;max-width:380px;margin:0 auto;">
            <div style="position:absolute;top:-8%;left:-10%;width:70px;height:70px;background:var(--red);clip-path:polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);z-index:2;"></div>
            <svg style="position:absolute;top:-4%;right:2%;width:60px;height:60px;z-index:2;" viewBox="0 0 60 60" fill="none" stroke="#33E6E6" stroke-width="3" stroke-linecap="round"><path d="M38 8l4 10M50 16l-8 6M52 30l-11 -2"/></svg>
            <div style="background:linear-gradient(160deg,#EAF3E8,#DCEFE0);border-radius:50% 50% 46% 46% / 55% 55% 45% 45%;aspect-ratio:0.92;overflow:hidden;position:relative;z-index:1;">
              <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&q=80" alt="Student testimonial" style="width:100%;height:100%;object-fit:cover;">
            </div>
            <svg style="position:absolute;bottom:2%;left:-8%;width:46px;height:46px;z-index:2;" viewBox="0 0 24 24" fill="#F2C94C"><path d="M12 2l2.4 6.6L21 10l-5 4.4L17.4 21 12 17.3 6.6 21 8 14.4 3 10l6.6-1.4z"/></svg>
          </div>
        </div>
        <div class="rv" style="transition-delay:.12s;color:#fff;">
          <h2 class="section-title" style="color:#fff;">What Our Students <span style="color:#FF6B6B;">Say About Us</span></h2>
          <div style="font-family:'Plus Jakarta Sans',sans-serif;font-size:2.6rem;color:#3B6DF0;font-weight:800;line-height:1;margin:24px 0 8px;">"</div>
          <div style="font-size:1.25rem;font-weight:700;line-height:1.5;">No testimonials found.</div>
          <div style="width:70px;height:3px;background:#F2A93B;border-radius:3px;margin:22px 0;"></div>
          <div style="font-weight:700;font-size:1.05rem;">N/A</div>
          <div style="color:rgba(255,255,255,0.5);font-size:13.5px;margin-top:2px;">Student</div>
        </div>
      </div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <div style="text-align:center;max-width:600px;margin:0 auto 50px;" class="rv">
        <div class="section-eyebrow center">Always Smart To Hear News</div>
        <h2 class="section-title">Latest Update From BSA</h2>
        <p style="color:var(--text-soft);margin-top:14px;font-size:15px;">Guides, scholarship tips and visa insight from the BSA team.</p>
      </div>
      <div class="blog-grid">
        ${BLOGS.map((b,i)=>`
          <div class="blog-card rv" style="transition-delay:${i*80}ms">
            <div class="blog-img">${icon('book','')}</div>
            <div class="blog-body">
              <span class="blog-tag">${b.tag}</span>
              <h3>${b.title}</h3>
              <div class="blog-meta">${b.meta}</div>
            </div>
          </div>`).join('')}
      </div>
      <div class="rv" style="text-align:center;margin-top:40px;"><a href="#" onclick="go('blog');return false;" class="btn btn-ghost">See All Posts</a></div>
    </div>
  </section>

  <section>
    <div class="wrap">
      <div class="seminar rv">
        <div class="seminar-visual">${icon('plane','')}</div>
        <div class="seminar-copy">
          <span class="seminar-tag">BSA · Upcoming Seminar</span>
          <h3>BSA Study Abroad Seminar — What You'll Learn Before You Commit</h3>
          <div class="seminar-meta">
            <span>${icon('user','')} by BSA Team</span>
            <span>${icon('calendar','')} Free to Attend</span>
          </div>
          <a href="${WA_LINK}" target="_blank" rel="noopener" class="btn btn-red">Reserve Your Seat</a>
        </div>
      </div>
    </div>
  </section>
  `;
}

function statBlock(iconName,color,num,label){
  return `<div style="display:flex;gap:14px;align-items:flex-start;">
    <div style="width:42px;height:42px;border-radius:12px;background:${color}18;color:${color};display:flex;align-items:center;justify-content:center;flex-shrink:0;">${icon(iconName,'')}</div>
    <div><div style="font-family:'Poppins',sans-serif;font-weight:800;font-size:1.1rem;">${num}</div><div style="font-size:12px;color:var(--text-soft);margin-top:2px;">${label}</div></div>
  </div>`;
}

function progCard(p,i){
  return `
  <div class="prog-card rv" style="transition-delay:${i*60}ms">
    <div class="prog-band" style="padding:0;overflow:hidden;position:relative;">
      <img src="${p.img}" alt="${p.title}" style="width:100%;height:100%;object-fit:cover;">
      <span class="prog-tag" style="background:${p.color};top:14px;left:14px;">${p.tag}</span>
    </div>
    <div class="prog-body">
      <h3>${p.title}</h3>
      <p>${p.body}</p>
      <span class="prog-cta" onclick="go('programmes')">Get Access ${icon('arrowRight','')}</span>
    </div>
  </div>`;
}

// ===================== PAGE: PROGRAMMES =====================
function pageProgrammes(){
  return `
  <header style="padding:70px 0 50px;background:var(--bg-soft);">
    <div class="wrap" style="text-align:center;">
      <div class="section-eyebrow center rv">BSA Programmes</div>
      <h1 class="section-title rv" style="font-size:clamp(2.2rem,4.5vw,3.2rem);">Every Pathway, One Academy.</h1>
      <p class="rv" style="max-width:600px;margin:16px auto 0;color:var(--text-soft);font-size:15px;line-height:1.65;">BSA sits inside the BIA family — so whichever pathway fits your goal, preparation and application support live under one roof.</p>
    </div>
  </header>
  <section>
    <div class="wrap">
      <div class="prog-grid">
        ${PROGRAMMES.map((p,i)=>progCard(p,i)).join('')}
      </div>
    </div>
  </section>
  <section style="background:var(--bg-soft);">
    <div class="wrap">
      <div class="rv" style="text-align:center;margin-bottom:20px;">
        <div class="section-eyebrow center">Understand Your Route</div>
        <h2 class="section-title">From where you are now, to where you're going.</h2>
      </div>
      <div class="levels-grid">
        <div class="level-card rv"><div class="level-title" style="color:#E8394D;">SSCE</div><div class="level-body">Secondary school leavers begin with foundation or A-Level pathway programmes before direct university entry.</div></div>
        <div class="level-card rv"><div class="level-title" style="color:#3B6DF0;">JUPEB</div><div class="level-body">JUPEB results convert into advanced-entry offers at partner universities abroad, skipping foundation year.</div></div>
        <div class="level-card rv"><div class="level-title" style="color:#8B5CF6;">HND / BSc</div><div class="level-body">Graduates apply directly for Masters programmes, or a top-up year where a degree conversion is required.</div></div>
        <div class="level-card rv"><div class="level-title" style="color:#1FA971;">Working Pro</div><div class="level-body">Experienced professionals explore MBA and postgraduate routes, with funding and visa guidance built in.</div></div>
      </div>
    </div>
  </section>
  <section>
    <div class="wrap" style="text-align:center;">
      <h2 class="section-title rv">Ready to start your application?</h2>
      <p class="rv" style="color:var(--text-soft);margin:14px 0 30px;">Book a free consultation with a BSA advisor today.</p>
      <a href="${WA_LINK}" target="_blank" rel="noopener" class="btn btn-red rv">Register Now</a>
    </div>
  </section>
  `;
}

// ===================== PAGE: ABOUT =====================
function pageAbout(){
  return `
  <header style="padding:70px 0 50px;background:var(--bg-soft);">
    <div class="wrap" style="text-align:center;">
      <div class="section-eyebrow center rv">Who We Are</div>
      <h1 class="section-title rv" style="font-size:clamp(2.2rem,4.5vw,3.2rem);">Your Gateway To Guided Study Abroad Placement.</h1>
      <p class="rv" style="max-width:640px;margin:16px auto 0;color:var(--text-soft);font-size:15px;line-height:1.7;">BSA offers complete, honest, end-to-end study-abroad guidance — from your first consultation to the day you board your flight.</p>
    </div>
  </header>

  <section>
    <div class="wrap">
      <div class="rv" style="text-align:center;margin-bottom:10px;">
        <div class="section-eyebrow center">Get To Know About Us</div>
        <h2 class="section-title">Meet The Advisors <span style="color:var(--red)">Behind BSA</span></h2>
      </div>
      <p class="rv" style="max-width:680px;margin:20px auto 60px;text-align:center;color:var(--text-soft);font-size:15px;line-height:1.75;">
        BSA is led by <strong style="color:var(--text)">Hon. (Nigerian Army) Busari Muideen (Boma)</strong>, Founder &amp; CEO, BIA, and <strong style="color:var(--text)">Mr Olukoga Sunday (Sir Holly)</strong>, Co-Founder &amp; COO, BIA — both drawn from the BIA leadership team that has guided thousands of Nigerian students through JUPEB, Cambridge and Foundation programmes.
      </p>
      <div class="leader-split">
        <div class="leader-block rv">
          <div class="leader-photo"><img src="assets/boma.jpg" alt="Boma — Busari Muideen, Founder & CEO, BIA" onerror="this.parentElement.innerHTML='<span class=leader-initials>BM</span>'"></div>
          <div>
            <div class="leader-name">Boma</div>
            <div class="leader-alias">Busari Muideen</div>
            <div class="leader-role">Founder & CEO, BIA</div>
          </div>
        </div>
        <div class="leader-block reverse rv" style="transition-delay:.12s">
          <div class="leader-photo"><img src="assets/sirholly.jpg" alt="Sir Holly — Sunday Olukoga, Co-Founder & COO, BIA" onerror="this.parentElement.innerHTML='<span class=leader-initials>SO</span>'"></div>
          <div>
            <div class="leader-name">Sir Holly</div>
            <div class="leader-alias">Sunday Olukoga</div>
            <div class="leader-role">Co-Founder & COO, BIA</div>
          </div>
        </div>
      </div>
      <p class="rv" style="text-align:center;font-size:11px;color:var(--text-soft);opacity:0.6;margin-top:36px;">— —</p>
    </div>
  </section>

  <section style="background:var(--bg-soft);">
    <div class="wrap">
      <div class="rv" style="text-align:center;margin-bottom:10px;">
        <div class="section-eyebrow center">Our Credentials</div>
        <h2 class="section-title">Recognised & Registered</h2>
      </div>
      <div class="cred-grid">
        <div class="cred-card rv">
          <div class="cred-icon" style="background:#3B6DF0;">${icon('award','')}</div>
          <h3>Recognised Advisory Body</h3>
          <p>BSA operates as a recognised study-abroad advisory service under the BIA family, guided by advisors with first-hand admissions experience across the UK, Canada, US and Europe.</p>
        </div>
        <div class="cred-card rv" style="transition-delay:.1s">
          <div class="cred-icon" style="background:#1FA971;">${icon('building','')}</div>
          <h3>Registered Under CAC, Nigeria</h3>
          <p>BSA is registered with the Corporate Affairs Commission (CAC) of Nigeria, giving students and families a verifiable, accountable organisation to work with.</p>
        </div>
      </div>
    </div>
  </section>
  `;
}

// ===================== PAGE: BLOG =====================
function pageBlog(){
  return `
  <header style="padding:70px 0 50px;background:var(--bg-soft);">
    <div class="wrap" style="text-align:center;">
      <div class="section-eyebrow center rv">Always Smart To Hear News</div>
      <h1 class="section-title rv" style="font-size:clamp(2.2rem,4.5vw,3.2rem);">Latest Updates From BSA</h1>
      <p class="rv" style="max-width:560px;margin:16px auto 0;color:var(--text-soft);font-size:15px;line-height:1.65;">Guides, scholarship tips and visa insight from the BSA team.</p>
    </div>
  </header>
  <section>
    <div class="wrap">
      <div class="blog-grid">
        ${BLOGS.map((b,i)=>`
          <div class="blog-card rv" style="transition-delay:${i*80}ms">
            <div class="blog-img">${icon('book','')}</div>
            <div class="blog-body">
              <span class="blog-tag">${b.tag}</span>
              <h3>${b.title}</h3>
              <div class="blog-meta">${b.meta}</div>
            </div>
          </div>`).join('')}
      </div>
    </div>
  </section>
  `;
}

// ===================== PAGE: FAQ =====================
function pageFaq(){
  return `
  <header style="padding:70px 0 50px;background:var(--bg-soft);">
    <div class="wrap" style="text-align:center;">
      <div class="section-eyebrow center rv">FAQ</div>
      <h1 class="section-title rv" style="font-size:clamp(2.2rem,4.5vw,3.2rem);">Frequently Asked Questions</h1>
      <p class="rv" style="max-width:560px;margin:16px auto 0;color:var(--text-soft);font-size:15px;line-height:1.65;">Everything you need to know before you register with BSA.</p>
    </div>
  </header>
  <section>
    <div class="wrap" style="max-width:760px;">
      ${FAQS.map((f,i)=>`
        <details class="faq-item rv" style="transition-delay:${i*50}ms">
          <summary>${f.q} <span class="faq-plus">${icon('chevron','')}</span></summary>
          <p>${f.a}</p>
        </details>`).join('')}
    </div>
  </section>
  <section style="background:var(--bg-soft);">
    <div class="wrap" style="text-align:center;max-width:560px;">
      <h2 class="section-title rv">Still have questions?</h2>
      <p class="rv" style="color:var(--text-soft);margin:14px 0 28px;">Chat directly with a BSA advisor on WhatsApp.</p>
      <a href="${WA_LINK}" target="_blank" rel="noopener" class="btn btn-dark rv">${icon('whatsapp','')} Register on WhatsApp</a>
    </div>
  </section>
  `;
}

// ===================== ROUTER =====================
const PAGES = { home: pageHome, programmes: pageProgrammes, about: pageAbout, blog: pageBlog, faq: pageFaq };

function go(pageId){
  currentPage = pageId;
  render();
  window.scrollTo({top:0, behavior:'instant'});
}
window.go = go;
window.toggleMobileMenu = toggleMobileMenu;
window.toggleTheme = toggleTheme;

function render(){
  const app = document.getElementById('app');
  try{
    app.innerHTML = `
      ${renderTopbar()}
      ${renderNav()}
      <div class="page">${PAGES[currentPage]()}</div>
      ${renderFooter()}
      <button id="backtotop" onclick="window.scrollTo({top:0,behavior:'smooth'})" aria-label="Back to top">${icon('arrowUp','')}</button>
      <a id="wa-float" href="${WA_LINK}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${icon('whatsapp','')}</a>
    `;
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
    initReveal();
    initGlobe();
    initScrollButton();
  }catch(e){
    console.error('Render failed:', e);
    app.innerHTML = `<div style="padding:60px 24px;max-width:700px;margin:0 auto;font-family:sans-serif;">
      <h2 style="color:#C8102E;">Something went wrong rendering this page</h2>
      <p style="margin-top:12px;color:#555;">Open your browser's console (F12 or right-click → Inspect → Console) and send Claude a screenshot of the red error text — that will show exactly what to fix.</p>
      <pre style="margin-top:16px;background:#f4f4f4;padding:16px;border-radius:8px;overflow:auto;font-size:12px;color:#c00;">${(e && e.stack) ? e.stack : e}</pre>
    </div>`;
  }
}

// ===================== SCROLL REVEAL =====================
function initReveal(){
  const els = document.querySelectorAll('.rv');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.1 });
  els.forEach(el => io.observe(el));
}

function initScrollButton(){
  const btn = document.getElementById('backtotop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) btn.classList.add('show'); else btn.classList.remove('show');
  });
}

// ===================== GLOBE + PLANE (Canvas 2D, no deps) =====================
function initGlobe(){
  try{
    const canvas = document.getElementById('globe-canvas');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    let w, h, dpr = Math.min(window.devicePixelRatio||1, 2);

    function resize(){
      w = parent.clientWidth || 800;
      h = parent.clientHeight || 500;
      canvas.width = w*dpr; canvas.height = h*dpr;
      canvas.style.width = w+'px'; canvas.style.height = h+'px';
      ctx.setTransform(dpr,0,0,dpr,0,0);
    }
    resize();
    window.addEventListener('resize', resize);

  const cx = () => w*0.5, cy = () => h*0.5, R = () => Math.min(w,h)*0.55;

    let t = 0;
    const isDark = () => document.body.getAttribute('data-theme') === 'dark';

    function drawGlobe(){
      const gcx = cx(), gcy = cy(), r = R();
      ctx.save();
      ctx.globalAlpha = isDark() ? 0.35 : 0.16;
      ctx.strokeStyle = '#E8394D';
      ctx.lineWidth = 1;
      for (let i=-2;i<=2;i++){
        ctx.beginPath();
        ctx.ellipse(gcx, gcy, r, Math.abs(r*0.42*(1-Math.abs(i)*0.15))+r*0.05, 0, 0, Math.PI*2);
        ctx.save();
        ctx.translate(gcx,gcy); ctx.rotate(i*0.35); ctx.translate(-gcx,-gcy);
        ctx.stroke();
        ctx.restore();
      }
      ctx.beginPath(); ctx.arc(gcx,gcy,r,0,Math.PI*2); ctx.stroke();
      for (let i=0;i<60;i++){
        const a = (i/60)*Math.PI*2 + t*0.3;
        const x = gcx + Math.cos(a)*r;
        const y = gcy + Math.sin(a)*r*0.94;
        ctx.globalAlpha = 0.15 + 0.1*Math.sin(a+t);
        ctx.fillStyle = '#E8394D';
        ctx.beginPath(); ctx.arc(x,y,1.6,0,Math.PI*2); ctx.fill();
      }
      ctx.restore();
    }

    function drawPlane(offset, speed, radiusMul, dir){
      const gcx = cx(), gcy = cy(), r = R()*radiusMul;
      const a = (t*speed + offset) * dir;
      const x = gcx + Math.cos(a)*r;
      const y = gcy + Math.sin(a)*r*0.5;
      const angle = a + (dir>0? Math.PI/2 : -Math.PI/2);
      ctx.save();
      ctx.translate(x,y);
      ctx.rotate(angle);
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = '#E8394D';
      ctx.beginPath();
      ctx.moveTo(8,0); ctx.lineTo(-6,-4); ctx.lineTo(-3,0); ctx.lineTo(-6,4);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }

    let rafId;
    function frame(){
      try{
        ctx.clearRect(0,0,w,h);
        drawGlobe();
        drawPlane(0, 0.55, 1.15, 1);
        drawPlane(Math.PI, 0.4, 1.32, -1);
        t += 0.012;
        rafId = requestAnimationFrame(frame);
      }catch(e){
        console.error('Globe animation stopped:', e);
        if (rafId) cancelAnimationFrame(rafId);
      }
    }
    frame();
  }catch(e){
    console.error('initGlobe failed, hero will render without animation:', e);
  }
}

// ===================== INIT =====================
render();
