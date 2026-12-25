
// ==========================================================================
// Header Scroll State, Active Nav Highlight & Mobile Drawer
// ==========================================================================
const siteHeader = document.getElementById('siteHeader');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');
const navLinks = document.querySelectorAll('.nav-link');

function updateHeaderOnScroll() {
  if (siteHeader) {
    if (window.scrollY > 40) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  }

  // Active section spy
  const scrollPos = window.scrollY + 140;
  navLinks.forEach((link) => {
    const targetId = link.getAttribute('href');
    if (!targetId || !targetId.startsWith('#')) return;
    const section = document.querySelector(targetId);
    if (!section) return;
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    if (scrollPos >= top && scrollPos < bottom) {
      navLinks.forEach((item) => item.classList.remove('active'));
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
updateHeaderOnScroll();

if (mobileMenuBtn && mainNav) {
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    mobileMenuBtn.classList.toggle('active', isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      mobileMenuBtn.classList.remove('active');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (e) => {
    if (!mainNav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      mainNav.classList.remove('open');
      mobileMenuBtn.classList.remove('active');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

// ==========================================================================
// Synchronized Hero Slideshow & Showcase Card
// ==========================================================================
const heroSlidesData = [
  {
    img: 'assert/Sonali Chicken/so1.jpg',
    tag: '01 · Sonali',
    title: 'சோனாலி கோழி · Sonali Chicken',
    desc: 'Healthy, active Sonali country chickens raised naturally in open farm surroundings.'
  },
  {
    img: 'assert/Giriraja Chicken/ki1.jpg',
    tag: '02 · Giriraja',
    title: 'கிரிராஜா கோழி · Giriraja Chicken',
    desc: 'High-yield dual-purpose breed with strong immunity and rapid healthy growth.'
  },
  {
    img: 'assert/Country Chicken/na1.jpg',
    tag: '03 · Country',
    title: 'நாட்டு கோழி · Country Chicken',
    desc: 'Traditional free-range native country chickens fed with natural farm grains.'
  },
  {
    img: 'assert/White Duck/d1.jpg',
    tag: '04 · White Duck',
    title: 'வைட் வாத்து · White Duck',
    desc: 'Clean, healthy white ducks raised in hygienic water-accessible farm enclosures.'
  },
  {
    img: 'assert/Country Duck/va1.jpg',
    tag: '05 · Country Duck',
    title: 'நாட்டு வாத்து · Country Duck',
    desc: 'Hardy native country ducks suited for backyard farming and wholesale supply.'
  },
  {
    img: 'assert/Kadaknath Chicken/kk1.webp',
    tag: '06 · Kadaknath',
    title: 'கருங்கோழி · Kadaknath Chicken',
    desc: 'Nutrient-rich black-meat Kadaknath breed prized for high protein and low fat.'
  }
];

const heroBgSlides = document.querySelectorAll('.hero-bg-slide');
const showcaseCard = document.getElementById('heroShowcaseCard');
const showcaseImg = document.getElementById('showcaseImg');
const showcaseTag = document.getElementById('showcaseTag');
const showcaseCounter = document.getElementById('showcaseCounter');
const showcaseTitle = document.getElementById('showcaseTitle');
const showcaseDesc = document.getElementById('showcaseDesc');
const showcaseDots = document.getElementById('showcaseDots');
const heroThumbDock = document.getElementById('heroThumbDock');
const heroActiveBreedPill = document.getElementById('heroActiveBreedPill');
const showcaseProgressBar = document.getElementById('showcaseProgressBar');
const heroPrevBtn = document.getElementById('heroPrevBtn');
const heroNextBtn = document.getElementById('heroNextBtn');

let currentHeroSlide = 0;
let heroSlideTimer = null;
const HERO_SLIDE_DURATION = 5000;

function restartProgressBar() {
  if (!showcaseProgressBar) return;
  showcaseProgressBar.style.transition = 'none';
  showcaseProgressBar.style.width = '0%';
  void showcaseProgressBar.offsetWidth;
  showcaseProgressBar.style.transition = `width ${HERO_SLIDE_DURATION}ms linear`;
  showcaseProgressBar.style.width = '100%';
}

function renderHeroSlide(index) {
  currentHeroSlide = (index + heroSlidesData.length) % heroSlidesData.length;
  const slide = heroSlidesData[currentHeroSlide];

  heroBgSlides.forEach((el, i) => {
    el.classList.toggle('active', i === currentHeroSlide);
  });

  if (showcaseImg) {
    showcaseImg.classList.add('is-switching');
    setTimeout(() => {
      showcaseImg.src = slide.img;
      showcaseImg.alt = slide.title;
      showcaseImg.classList.remove('is-switching');
    }, 180);
  }

  if (showcaseTag) showcaseTag.textContent = slide.tag;
  if (showcaseCounter) showcaseCounter.textContent = `0${currentHeroSlide + 1} / 0${heroSlidesData.length}`;
  if (showcaseTitle) showcaseTitle.textContent = slide.title;
  if (showcaseDesc) showcaseDesc.textContent = slide.desc;

  if (heroActiveBreedPill) {
    heroActiveBreedPill.classList.remove('pill-pop');
    void heroActiveBreedPill.offsetWidth;
    heroActiveBreedPill.textContent = slide.title;
    heroActiveBreedPill.classList.add('pill-pop');
  }

  if (showcaseDots) {
    const dots = showcaseDots.querySelectorAll('.showcase-dot');
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentHeroSlide);
    });
  }

  if (heroThumbDock) {
    const thumbs = heroThumbDock.querySelectorAll('.hero-thumb-btn');
    thumbs.forEach((thumb, i) => {
      thumb.classList.toggle('active', i === currentHeroSlide);
      thumb.setAttribute('aria-selected', String(i === currentHeroSlide));
    });
  }

  restartProgressBar();
}

function startHeroAutoSlide() {
  stopHeroAutoSlide();
  restartProgressBar();
  heroSlideTimer = setInterval(() => {
    renderHeroSlide(currentHeroSlide + 1);
  }, HERO_SLIDE_DURATION);
}

function stopHeroAutoSlide() {
  if (heroSlideTimer) {
    clearInterval(heroSlideTimer);
    heroSlideTimer = null;
  }
}

if (showcaseDots && heroBgSlides.length > 0) {
  heroSlidesData.forEach((slide, idx) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `showcase-dot${idx === 0 ? ' active' : ''}`;
    dot.setAttribute('aria-label', `Show slide ${idx + 1}: ${slide.title}`);
    dot.addEventListener('click', () => {
      renderHeroSlide(idx);
      startHeroAutoSlide();
    });
    showcaseDots.appendChild(dot);

    if (heroThumbDock) {
      const thumbBtn = document.createElement('button');
      thumbBtn.type = 'button';
      thumbBtn.className = `hero-thumb-btn${idx === 0 ? ' active' : ''}`;
      thumbBtn.setAttribute('role', 'tab');
      thumbBtn.setAttribute('aria-label', slide.title);
      thumbBtn.setAttribute('aria-selected', String(idx === 0));
      thumbBtn.title = slide.title;

      const thumbImg = document.createElement('img');
      thumbImg.src = slide.img;
      thumbImg.alt = slide.title;
      thumbBtn.appendChild(thumbImg);

      thumbBtn.addEventListener('click', () => {
        renderHeroSlide(idx);
        startHeroAutoSlide();
      });
      heroThumbDock.appendChild(thumbBtn);
    }
  });

  if (heroPrevBtn) {
    heroPrevBtn.addEventListener('click', () => {
      renderHeroSlide(currentHeroSlide - 1);
      startHeroAutoSlide();
    });
  }

  if (heroNextBtn) {
    heroNextBtn.addEventListener('click', () => {
      renderHeroSlide(currentHeroSlide + 1);
      startHeroAutoSlide();
    });
  }

  if (showcaseCard) {
    showcaseCard.addEventListener('mouseenter', stopHeroAutoSlide);
    showcaseCard.addEventListener('mouseleave', startHeroAutoSlide);

    // Subtle 3D tilt on desktop pointer hover
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!prefersReducedMotion && finePointer) {
      showcaseCard.addEventListener('mousemove', (e) => {
        const rect = showcaseCard.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        showcaseCard.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
      });
      showcaseCard.addEventListener('mouseleave', () => {
        showcaseCard.style.transform = '';
      });
    }
  }

  startHeroAutoSlide();
}

// ==========================================================================
// Hero Stat Counters Count-Up Animation
// ==========================================================================
const statNumbers = document.querySelectorAll('.stat-num[data-target]');
if (statNumbers.length > 0) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  statNumbers.forEach((el) => {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    if (isNaN(target) || prefersReducedMotion) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 1300;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.max(1, Math.round(eased * target));
      el.textContent = `${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    }

    requestAnimationFrame(step);
  });
}

// ==========================================================================
// Scroll Reveal Observer for Page Sections
// ==========================================================================
const revealElements = document.querySelectorAll('.reveal');
if (revealElements.length > 0 && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('visible'));
}

// Simple chat system (local only)
const sendBtn = document.getElementById('sendBtn');
const userMessage = document.getElementById('userMessage');
const chatLog = document.getElementById('chatLog');

if (sendBtn && userMessage && chatLog) {
  sendBtn.addEventListener('click', sendMessage);
  userMessage.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
  });
}

function sendMessage() {
  const text = userMessage.value.trim();
  if (text === '') return;

  appendMessage('You', text);
  userMessage.value = '';

  // Simulated bot reply
  setTimeout(() => {
    const reply = getBotReply(text);
    appendMessage('ATK Farm Bot', reply);
  }, 600);
}

function appendMessage(sender, message) {
  const msgDiv = document.createElement('div');
  msgDiv.innerHTML = `<strong>${sender}:</strong> ${message}`;
  chatLog.appendChild(msgDiv);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function getBotReply(input) {
  input = input.toLowerCase();
  if (input.includes('price')) return "You can contact us for the latest price list of eggs and broilers.";
  if (input.includes('hello') || input.includes('hi')) return "Hello! Welcome to ATK Poultry Farm. How can I help you?";
  if (input.includes('location')) return "We are located in Trichy, Tamil Nadu.";
  if (input.includes('contact')) return "You can reach us at atkfarm@gmail.com or +91 98765 43210.";
  return "Thank you for your message. We'll get back to you soon!";
}
// Lightbox Preview System
const lightbox = document.createElement('div');
lightbox.classList.add('lightbox');
document.body.appendChild(lightbox);

function openLightbox(src, alt) {
  if (!src) return;
  lightbox.textContent = '';
  const previewImg = document.createElement('img');
  previewImg.src = src;
  previewImg.alt = alt || 'Preview image';
  lightbox.appendChild(previewImg);
  lightbox.classList.add('active');
}

// Close lightbox on click
lightbox.addEventListener('click', () => {
  lightbox.classList.remove('active');
});

// ==========================================================================
// 🐓 Product Breeds Showcase (Tamil + English) & Auto Image Discovery
// ==========================================================================
const BREED_CATEGORIES = [
  {
    key: 'Sonali Chicken',
    tamil: 'சோனாலி கோழி',
    english: 'Sonali Chicken',
    folder: 'assert/Sonali Chicken',
    fallbackFiles: ['so1.jpg', 'so2.webp', 'so3.webp', 'so4.webp']
  },
  {
    key: 'Giriraja Chicken',
    tamil: 'கிரிராஜா கோழி',
    english: 'Giriraja Chicken',
    folder: 'assert/Giriraja Chicken',
    fallbackFiles: ['ki1.jpg', 'ki2.webp', 'ki3.webp']
  },
  {
    key: 'Country Chicken',
    tamil: 'நாட்டு கோழி',
    english: 'Country Chicken',
    folder: 'assert/Country Chicken',
    fallbackFiles: ['na1.jpg', 'na2.jpg', 'na3.jpg']
  },
  {
    key: 'White Duck',
    tamil: 'வைட் வாத்து',
    english: 'White Duck',
    folder: 'assert/White Duck',
    fallbackFiles: ['d1.jpg', 'd2.jpg', 'd3.webp']
  },
  {
    key: 'Country Duck',
    tamil: 'நாட்டு வாத்து',
    english: 'Country Duck',
    folder: 'assert/Country Duck',
    fallbackFiles: ['va1.jpg', 'va2.jpg']
  },
  {
    key: 'Kadaknath Chicken',
    tamil: 'கருங்கோழி',
    english: 'Kadaknath Chicken',
    folder: 'assert/Kadaknath Chicken',
    fallbackFiles: ['kk1.webp', 'kk2.jpg']
  }
];

const IMAGE_FILE_REGEX = /\.(jpe?g|png|webp|gif|avif)$/i;
const breedsListEl = document.getElementById('breedsList');
const breedPhotoGridMap = new Map();
const breedCountMap = new Map();
const renderedBreedFilesMap = new Map();

function sortImageFiles(files) {
  return [...new Set(files)].sort((a, b) =>
    a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
  );
}

function getInitialBreedFiles(breed) {
  const manifest = window.ATK_BREEDS_MANIFEST;
  if (manifest && Array.isArray(manifest[breed.key]) && manifest[breed.key].length > 0) {
    return sortImageFiles(manifest[breed.key]);
  }
  return sortImageFiles(breed.fallbackFiles);
}

function buildBreedPhotoSrc(folder, fileName) {
  return encodeURI(`${folder}/${fileName}`);
}

function updateBreedGroupImages(breed, files) {
  const grid = breedPhotoGridMap.get(breed.key);
  const countBadge = breedCountMap.get(breed.key);
  if (!grid) return;

  const sorted = sortImageFiles(files);
  const prevSignature = renderedBreedFilesMap.get(breed.key);
  const nextSignature = sorted.join('|');
  if (prevSignature === nextSignature) return;

  renderedBreedFilesMap.set(breed.key, nextSignature);
  grid.textContent = '';

  sorted.forEach((fileName, idx) => {
    const figure = document.createElement('figure');
    figure.className = 'breed-photo-card';

    const img = document.createElement('img');
    img.src = buildBreedPhotoSrc(breed.folder, fileName);
    img.alt = `${breed.tamil} - ${breed.english} ${idx + 1}`;
    img.loading = 'lazy';

    figure.appendChild(img);
    grid.appendChild(figure);
  });

  if (countBadge) {
    countBadge.textContent = `${sorted.length} ${sorted.length === 1 ? 'Photo' : 'Photos'}`;
  }
}

function renderInitialBreedsShowcase() {
  if (!breedsListEl) return;

  breedsListEl.textContent = '';
  BREED_CATEGORIES.forEach((breed, index) => {
    const group = document.createElement('article');
    group.className = 'breed-group';

    const header = document.createElement('div');
    header.className = 'breed-group-header';

    const titleWrap = document.createElement('div');
    titleWrap.className = 'breed-title-wrap';

    const numBadge = document.createElement('span');
    numBadge.className = 'breed-number';
    numBadge.textContent = String(index + 1).padStart(2, '0');

    const titles = document.createElement('div');
    titles.className = 'breed-titles';

    const tamilHeading = document.createElement('h4');
    tamilHeading.className = 'breed-tamil';
    tamilHeading.textContent = breed.tamil;

    const englishSub = document.createElement('span');
    englishSub.className = 'breed-english';
    englishSub.textContent = breed.english;

    titles.appendChild(tamilHeading);
    titles.appendChild(englishSub);
    titleWrap.appendChild(numBadge);
    titleWrap.appendChild(titles);

    const countBadge = document.createElement('span');
    countBadge.className = 'breed-count';

    header.appendChild(titleWrap);
    header.appendChild(countBadge);

    const photoGrid = document.createElement('div');
    photoGrid.className = 'breed-photo-grid';

    group.appendChild(header);
    group.appendChild(photoGrid);
    breedsListEl.appendChild(group);

    breedPhotoGridMap.set(breed.key, photoGrid);
    breedCountMap.set(breed.key, countBadge);

    updateBreedGroupImages(breed, getInitialBreedFiles(breed));
  });

  breedsListEl.addEventListener('click', (e) => {
    const clickedImg = e.target.closest('.breed-photo-card img');
    if (clickedImg) {
      openLightbox(clickedImg.src, clickedImg.alt);
    }
  });
}

async function fetchJsonManifest() {
  try {
    const res = await fetch(`assert/breeds-manifest.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('json') && !contentType.includes('text/plain')) return null;
    return await res.json();
  } catch {
    return null;
  }
}

async function fetchDirectoryListingImages(folderPath) {
  try {
    const folderUrl = new URL(`${encodeURI(folderPath)}/`, window.location.href);
    const res = await fetch(`${folderUrl.href}?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return null;

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('text/html')) return null;

    const html = await res.text();
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const links = doc.querySelectorAll('a[href]');
    const folderPrefix = folderUrl.pathname.endsWith('/') ? folderUrl.pathname : `${folderUrl.pathname}/`;
    const found = [];

    links.forEach((link) => {
      const rawHref = link.getAttribute('href');
      if (!rawHref || rawHref.startsWith('?') || rawHref.startsWith('#')) return;

      let resolved;
      try {
        resolved = new URL(rawHref, folderUrl);
      } catch {
        return;
      }

      if (resolved.origin !== folderUrl.origin) return;
      if (!resolved.pathname.startsWith(folderPrefix)) return;

      const relative = resolved.pathname.slice(folderPrefix.length);
      if (!relative || relative.includes('/')) return;

      const decodedName = decodeURIComponent(relative);
      if (IMAGE_FILE_REGEX.test(decodedName)) {
        found.push(decodedName);
      }
    });

    return found.length > 0 ? sortImageFiles(found) : null;
  } catch {
    return null;
  }
}

async function fetchGitHubRepoFolderImages(folderPath) {
  if (!window.location.hostname.endsWith('github.io')) return null;

  const cacheKey = `atk_gh_dir_${folderPath}`;
  const cached = sessionStorage.getItem(cacheKey);
  if (cached) {
    try {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch {
      // ignore invalid cache
    }
  }

  try {
    const apiUrl = `https://api.github.com/repos/Ajith8754/ATK-WEB/contents/${encodeURI(folderPath)}`;
    const res = await fetch(apiUrl);
    if (!res.ok) return null;
    const entries = await res.json();
    if (!Array.isArray(entries)) return null;

    const files = sortImageFiles(
      entries
        .filter((entry) => entry.type === 'file' && IMAGE_FILE_REGEX.test(entry.name))
        .map((entry) => entry.name)
    );

    if (files.length > 0) {
      sessionStorage.setItem(cacheKey, JSON.stringify(files));
      return files;
    }
    return null;
  } catch {
    return null;
  }
}

let isSyncingBreedImages = false;
let lastBreedSyncTime = 0;

async function syncBreedImages() {
  if (!breedsListEl || window.location.protocol === 'file:') return;
  if (isSyncingBreedImages) return;

  const now = Date.now();
  if (now - lastBreedSyncTime < 2000) return;

  isSyncingBreedImages = true;
  lastBreedSyncTime = now;

  try {
    const jsonManifest = await fetchJsonManifest();

    await Promise.all(
      BREED_CATEGORIES.map(async (breed) => {
        // 1. Live directory listing (auto-detects any dropped image on Live Server / local HTTP servers)
        const dirFiles = await fetchDirectoryListingImages(breed.folder);
        if (dirFiles && dirFiles.length > 0) {
          updateBreedGroupImages(breed, dirFiles);
          return;
        }

        // 2. GitHub Contents API fallback when hosted on GitHub Pages
        const ghFiles = await fetchGitHubRepoFolderImages(breed.folder);
        if (ghFiles && ghFiles.length > 0) {
          updateBreedGroupImages(breed, ghFiles);
          return;
        }

        // 3. Updated JSON manifest fallback
        if (jsonManifest && Array.isArray(jsonManifest[breed.key]) && jsonManifest[breed.key].length > 0) {
          updateBreedGroupImages(breed, jsonManifest[breed.key]);
        }
      })
    );
  } finally {
    isSyncingBreedImages = false;
  }
}

if (breedsListEl) {
  renderInitialBreedsShowcase();
  syncBreedImages();

  window.addEventListener('focus', () => {
    syncBreedImages();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      syncBreedImages();
    }
  });
}

// FAQ Accordion Toggle System
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(btn => {
  btn.addEventListener('click', () => {
    const parentItem = btn.parentElement;
    const isActive = parentItem.classList.contains('active');
    
    // Close other open FAQ items (standard accordion behavior)
    document.querySelectorAll('.faq-item').forEach(item => {
      item.classList.remove('active');
      const ans = item.querySelector('.faq-answer');
      if (ans) ans.style.maxHeight = null;
    });

    if (!isActive) {
      parentItem.classList.add('active');
      const answerPanel = parentItem.querySelector('.faq-answer');
      if (answerPanel) {
        answerPanel.style.maxHeight = answerPanel.scrollHeight + 'px';
      }
    }
  });
});

// Contact Form Handler & Success Toast System
const contactForm = document.getElementById('contactForm');
const toastContainer = document.getElementById('toastContainer');

if (contactForm && toastContainer) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get input values
    const name = document.getElementById('formName').value.trim();
    const contact = document.getElementById('formEmailPhone').value.trim();
    const subject = document.getElementById('formSubject').value;
    const message = document.getElementById('formMessage').value.trim();

    if (!name || !contact || !message) {
      showToast('Error', 'Please fill in all required fields.', 'error');
      return;
    }

    // Success simulation
    showToast('Success!', `Thank you ${name}. Your message regarding "${subject}" has been sent successfully. We will get back to you shortly!`, 'success');

    // Reset Form
    contactForm.reset();
  });
}

function showToast(title, text, type) {
  if (!toastContainer) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  const iconMarkup = type === 'success' 
    ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
       </svg>`
    : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
       </svg>`;

  toast.innerHTML = `
    <div class="toast-icon" style="color: ${type === 'success' ? '#25D366' : '#d32f2f'}">${iconMarkup}</div>
    <div class="toast-content">
      <h4>${title}</h4>
      <p>${text}</p>
    </div>
  `;

  if (type === 'error') {
    toast.style.borderLeftColor = '#d32f2f';
  }

  toastContainer.appendChild(toast);

  // Trigger CSS transition
  setTimeout(() => {
    toast.classList.add('show');
  }, 10);

  // Fade out and remove toast after 4.5 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    // Remove element from DOM after transition completes
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 4500);
}

// ==========================================================================
// Write a Review Modal Toggle, Star Selection, and LocalStorage Reviews Persistence
// ==========================================================================
const openReviewModalBtn = document.getElementById('openReviewModalBtn');
const reviewModal = document.getElementById('reviewModal');
const closeReviewModalBtn = document.getElementById('closeReviewModalBtn');
const cancelReviewBtn = document.getElementById('cancelReviewBtn');
const reviewForm = document.getElementById('reviewForm');
const reviewsGrid = document.getElementById('reviewsGrid');
const starRatingSelect = document.getElementById('starRatingSelect');
const reviewRatingInput = document.getElementById('reviewRatingInput');
const toggleReviewsBtn = document.getElementById('toggleReviewsBtn');
const reviewsMoreContainer = document.getElementById('reviewsMoreContainer');

// Initialize reviews list from local storage or empty array
let customReviews = JSON.parse(localStorage.getItem('atk_farm_reviews') || '[]');

// Static default reviews
const defaultReviews = [
  {
    name: "Karthikeyan R.",
    location: "Salem, TN (Restaurant Owner)",
    rating: 5,
    feedback: "The quality of the country chicken and fresh eggs is top-notch. I regularly purchase in wholesale for my restaurant, and the delivery is always on time!"
  },
  {
    name: "Muthu Kumar",
    location: "Dharmapuri, TN (Farmer)",
    rating: 5,
    feedback: "Healthy day-old chicks and excellent consultation. Mr. Thangarasu guided me personally on building my small poultry setup. Highly recommended!"
  },
  {
    name: "Priya Dharshini",
    location: "Erode, TN (Retail Customer)",
    rating: 5,
    feedback: "Clean packaging and prompt home delivery. The broiler chicken meat is very tender and fresh. Excellent service in Erode."
  }
];

// Initialize on page load
initReviews();

function initReviews() {
  renderAllReviews();

  // Setup toggle button event listener
  if (toggleReviewsBtn) {
    toggleReviewsBtn.addEventListener('click', () => {
      if (!reviewsGrid) return;
      
      const isExpanded = reviewsGrid.classList.toggle('expanded');
      if (isExpanded) {
        toggleReviewsBtn.textContent = 'Show Less Reviews';
      } else {
        toggleReviewsBtn.textContent = 'Show More Reviews';
        // Scroll back to the reviews section when collapsing
        const reviewsSection = document.getElementById('reviews');
        if (reviewsSection) {
          reviewsSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }
}

// Render all reviews (custom + defaults) dynamically
function renderAllReviews() {
  if (!reviewsGrid) return;

  const allReviews = [...customReviews, ...defaultReviews];
  reviewsGrid.innerHTML = '';

  allReviews.forEach((review, index) => {
    const card = document.createElement('div');
    card.className = 'review-card';
    
    // Hide reviews after the first 3
    if (index >= 3) {
      card.classList.add('hidden-review');
    }

    let stars = '';
    for (let i = 0; i < 5; i++) {
      if (i < review.rating) {
        stars += '⭐';
      }
    }

    const firstLetter = review.name ? review.name.charAt(0).toUpperCase() : 'C';

    card.innerHTML = `
      <div class="rating">${stars}</div>
      <p class="feedback">"${review.feedback}"</p>
      <div class="customer-info">
        <div class="avatar">${firstLetter}</div>
        <div>
          <h4>${review.name}</h4>
          <span>${review.location}</span>
        </div>
      </div>
    `;
    reviewsGrid.appendChild(card);
  });

  // Display "Show More" container if total reviews > 3
  if (reviewsMoreContainer) {
    if (allReviews.length > 3) {
      reviewsMoreContainer.style.display = 'block';
    } else {
      reviewsMoreContainer.style.display = 'none';
    }
  }
}

if (openReviewModalBtn && reviewModal) {
  // Open modal
  openReviewModalBtn.addEventListener('click', () => {
    reviewModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    resetReviewForm();
  });

  // Close modal functions
  const closeModal = () => {
    reviewModal.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
  };

  if (closeReviewModalBtn) closeReviewModalBtn.addEventListener('click', closeModal);
  if (cancelReviewBtn) cancelReviewBtn.addEventListener('click', closeModal);

  // Close when clicking outside content
  reviewModal.addEventListener('click', (e) => {
    if (e.target === reviewModal) {
      closeModal();
    }
  });

  // Star Rating Interaction
  if (starRatingSelect) {
    const stars = starRatingSelect.querySelectorAll('.modal-star');
    
    // Set initial active state (5 stars by default)
    updateStars(5);

    stars.forEach(star => {
      // Click event
      star.addEventListener('click', () => {
        const rating = parseInt(star.getAttribute('data-rating'));
        reviewRatingInput.value = rating;
        updateStars(rating);
      });

      // Mouse enter (hover preview)
      star.addEventListener('mouseenter', () => {
        const rating = parseInt(star.getAttribute('data-rating'));
        highlightStarsOnHover(rating);
      });
    });

    // Mouse leave (clear hover preview)
    starRatingSelect.addEventListener('mouseleave', () => {
      stars.forEach(s => s.classList.remove('hovered'));
    });

    function updateStars(rating) {
      stars.forEach(s => {
        const val = parseInt(s.getAttribute('data-rating'));
        if (val <= rating) {
          s.classList.add('active');
        } else {
          s.classList.remove('active');
        }
      });
    }

    function highlightStarsOnHover(rating) {
      stars.forEach(s => {
        const val = parseInt(s.getAttribute('data-rating'));
        if (val <= rating) {
          s.classList.add('hovered');
        } else {
          s.classList.remove('hovered');
        }
      });
    }
  }

  // Reset review form to default
  function resetReviewForm() {
    if (reviewForm) reviewForm.reset();
    reviewRatingInput.value = '5';
    if (starRatingSelect) {
      const stars = starRatingSelect.querySelectorAll('.modal-star');
      stars.forEach(s => {
        s.classList.add('active');
        s.classList.remove('hovered');
      });
    }
  }

  // Handle Review Form Submission
  if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('reviewName').value.trim();
      const location = document.getElementById('reviewLocation').value.trim();
      const ratingVal = parseInt(reviewRatingInput.value);
      const feedback = document.getElementById('reviewFeedback').value.trim();

      if (!name || !location || !feedback) {
        showToast('Error', 'Please fill in all fields.', 'error');
        return;
      }

      // Add to custom reviews list
      const newReview = {
        name: name,
        location: location,
        rating: ratingVal,
        feedback: feedback
      };

      customReviews.unshift(newReview); // Put at the beginning
      localStorage.setItem('atk_farm_reviews', JSON.stringify(customReviews));

      // Re-render all reviews
      renderAllReviews();

      // Expand the grid if it was collapsed to show the new review immediately
      if (reviewsGrid && !reviewsGrid.classList.contains('expanded')) {
        reviewsGrid.classList.add('expanded');
        if (toggleReviewsBtn) toggleReviewsBtn.textContent = 'Show Less Reviews';
      }

      // Close modal
      closeModal();

      // Show Success Toast
      showToast('Thank you!', `Hi ${name}, your review has been successfully posted.`, 'success');
    });
  }
}




