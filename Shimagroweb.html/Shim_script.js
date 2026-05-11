/* =============================================
   ШИМ АГРО — shim_script.js
   Бүх интерактив зан үйл энд удирдагдана
   ============================================= */

// =============================================
// 1. CUSTOM CURSOR — 🥛 pointer дагуулна
// =============================================

const cursor      = document.getElementById('cursor');       // emoji cursor
const cursorTrail = document.getElementById('cursorTrail');  // хойно гүйдэг тойрог

// Mouse хөдлөх бүрт cursor шилжинэ
document.addEventListener('mousemove', (e) => {
  // Emoji cursor: хулганы яг байрлалд байрлана
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';

  // Trail (хойш гүйдэг): арай удаан дагана — CSS transition шийднэ
  if (cursorTrail) {
    cursorTrail.style.left = e.clientX + 'px';
    cursorTrail.style.top  = e.clientY + 'px';
  }
});

// Хулгана дарахад cursor томрон агшина (click feedback)
document.addEventListener('mousedown', () => {
  cursor.style.transform = 'translate(-50%,-50%) scale(1.5) rotate(-25deg)';
});
document.addEventListener('mouseup', () => {
  cursor.style.transform = 'translate(-50%,-50%) rotate(-15deg)'; // буцана
});

// Дэлгэцнээс гарахад cursor нуугдана
document.addEventListener('mouseleave', () => {
  cursor.style.opacity      = '0';
  if (cursorTrail) cursorTrail.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
  cursor.style.opacity      = '1';
  if (cursorTrail) cursorTrail.style.opacity = '1';
});

// Холбоос, товч дээр cursor хэлбэр өөрчлөгдөнө
const clickables = document.querySelectorAll('a, button, .product-card');
clickables.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.fontSize   = '2.2rem';  // томордог
    cursor.style.transform  = 'translate(-50%,-50%) rotate(10deg) scale(1.2)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.fontSize   = '1.7rem';  // буцна
    cursor.style.transform  = 'translate(-50%,-50%) rotate(-15deg)';
  });
});


// =============================================
// 2. HEADER SCROLL — гүйлгэхэд сүүдэр нэмнэ
// =============================================

const header = document.getElementById('header');

// Гүйлгэх үед 'scrolled' class нэмнэ — CSS сүүдэр идэвхжинэ
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  // Active nav link-ийг шинэчилнэ
  updateActiveNav();
}, { passive: true }); // scroll performance сайжруулна


// =============================================
// 3. ACTIVE NAV LINK — одоо харагдаж байгаа
//    хэсгийн цэс тодрох
// =============================================

const sections  = document.querySelectorAll('section[id]'); // id-тэй бүх section
const navLinks  = document.querySelectorAll('.nav-link');    // цэсний холбоосууд

function updateActiveNav() {
  let current = '';
  const scrollPos = window.scrollY + 120; // header өндрийг тооцно

  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    if (scrollPos >= top && scrollPos < top + height) {
      current = section.id; // одоо дэлгэцэнд байгаа section-ийн id
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active'); // бүгдийг арилгана
    if (link.dataset.section === current) {
      link.classList.add('active');  // зөвхөн одоогийнхыг идэвхжүүлнэ
    }
  });
}


// =============================================
// 4. MOBILE NAV TOGGLE — hamburger цэс
// =============================================

const navToggle = document.getElementById('navToggle');
const nav       = document.getElementById('nav');

navToggle.addEventListener('click', () => {
  nav.classList.toggle('open');       // цэс нээх/хаах
  navToggle.classList.toggle('open'); // X хэлбэрт шилжих
  // Цэс нээлттэй үед scroll хориглоно
  document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
});

// Цэсний холбоосыг дарахад хааж гарна
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    navToggle.classList.remove('open');
    document.body.style.overflow = '';
  });
});


// =============================================
// 5. SCROLL REVEAL — дэлгэцэнд орсон элементүүд
//    жигд гарч ирэх (Intersection Observer API)
// =============================================

// Reveal болох элементүүдэд класс нэмнэ
const revealElements = document.querySelectorAll(
  '.product-card, .section-head, .section-title, .section-desc'
);
revealElements.forEach(el => el.classList.add('reveal')); // анх нуусан

// Intersection Observer: дэлгэцэнд орсон үед 'visible' нэмнэ
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible'); // харагдана
        // Ажлаа хийсний дараа observe хийхгүй болно (performance)
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,    // 12%-ийг харахад идэвхжинэ
    rootMargin: '0px 0px -40px 0px' // доороос 40px оруулж ирэхэд
  }
);

revealElements.forEach(el => revealObserver.observe(el));


// =============================================
// 6. STAGGERED CARD ANIMATION
//    Карт бүр дараалан гарч ирнэ
// =============================================

// Grid-ийн карт бүрт delay нэмнэ
document.querySelectorAll('.product-grid').forEach(grid => {
  const cards = grid.querySelectorAll('.product-card');
  cards.forEach((card, i) => {
    // i * 0.1 = 0с, 0.1с, 0.2с ... гэж дараалан гарна
    card.style.transitionDelay = `${i * 0.1}s`;
  });
});


// =============================================
// 7. SMOOTH NAV SCROLL — anchor холбоос дарахад
//    жигд гүйлгэнэ, header-ийн өндрийг тооцно
// =============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault(); // браузерийн default scroll хориглоно
    const targetId = anchor.getAttribute('href').slice(1); // # арилгана
    const target   = document.getElementById(targetId);
    if (!target) return;

    const headerHeight = header.offsetHeight; // header-ийн яг өндөр
    const targetTop    = target.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top:      targetTop - headerHeight - 12, // header-ийн доор байрлана
      behavior: 'smooth'
    });
  });
});


// =============================================
// 8. КАРТ CLICK — сонгосон карт тодрох
// =============================================

document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('click', function () {
    // Ижил grid-ийн бусад картнаас тодролтыг арилгана
    const siblings = this.closest('.product-grid').querySelectorAll('.product-card');
    siblings.forEach(c => c.style.outline = '');

    // Дарсан карт тодрох
    this.style.outline = `3px solid var(--gold-dark)`;
    this.style.outlineOffset = '3px';

    // 1.5 секундийн дараа буцна
    setTimeout(() => { this.style.outline = ''; }, 1500);
  });
});


// =============================================
// 9. PARALLAX — арын дусал хэлбэрүүд гүйлгэхэд
//    аажмаар хөдлөнө (subtle effect)
// =============================================

const bgDrops = document.querySelectorAll('.bg-drop');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  bgDrops.forEach((drop, i) => {
    // Тэгш болон сондгой хэлбэр эсрэг чиглэлд хөдлөнө
    const speed = i % 2 === 0 ? 0.08 : -0.05;
    drop.style.transform = `translateY(${scrollY * speed}px)`;
  });
}, { passive: true }); // scroll performance


// =============================================
// 10. TOUCH DEVICE — гар утаснаас cursor нуусан
// =============================================

// Touch боломжтой төхөөрөмжид cursor-г нуусан
if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
  cursor.style.display      = 'none';
  if (cursorTrail) cursorTrail.style.display = 'none';
  document.body.style.cursor = 'auto'; // default cursor буцана
}


// =============================================
// 11. INIT — хуудас ачааллагдсаны дараа
// =============================================

window.addEventListener('DOMContentLoaded', () => {
  updateActiveNav(); // анхны active nav шинэчлэх
  console.log('🥛 Шим Агро вэбсайт бэлэн боллоо!');
});