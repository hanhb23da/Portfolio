/* =====================================================================
   HANJOY 2026 PORTFOLIO — Interactions, Lightbox, Copy & EN/VI Toggle
   ===================================================================== */

(() => {
  'use strict';

  /* -------------------------------------------------------------------
     1. Translations (EN matches exact Portfolio HanJoy.pdf copy!)
     ------------------------------------------------------------------- */
  const i18n = {
    en: {
      nav_about: 'About',
      nav_work: 'Work',
      nav_contact: 'Contact',
      disc_packaging: 'PACKAGING',
      disc_branding: 'BRANDING',
      disc_social: 'SOCIAL MEDIA',
      about_greeting: 'Hi, I’m Joy!',
      about_p1:
        'My name is <strong>Huỳnh Bảo Hân</strong>. I’m a Digital Arts student with a passion for graphic design and visual creativity. I’m particularly interested in Branding, Packaging, and Social Media Design.',
      about_p2:
        'I love exploring vibrant colors, modern aesthetics, and creative visual expressions. To me, design is more than just communicating a message; it’s a way to express personality, emotions, and unique perspectives through every creation.',
      exp_1_role: 'Content Creator',
      exp_2_role: 'Graphic Designer / Leader Media',
      exp_3_role: 'First Prize – Logo Design',
      edu_major: 'Information Technology | Digital Arts',
      toc_01_cat: 'LOGO',
      toc_01_sub: 'Logo Of Travel Agency – PEAKQUEST',
      toc_02_cat: 'PACKAGING DESIGN',
      toc_02_sub: 'Pet Food – PAWPAL',
      toc_03_cat: 'BRAND IDENTITY',
      toc_03_sub: 'Fallcamp – NÊN MỘT TRONG CHA',
      toc_04_cat: 'BRAND IDENTITY',
      toc_04_sub: 'Pixelz Company – PIXELZ',
      p1_pill: '01 · LOGO DESIGN',
      p1_sub: 'Logo - Travel Agency',
      p1_intro:
        'PEAKQUEST is an adventure travel company specializing in trekking and outdoor experiences, inspiring people to explore nature, embrace challenges, and reach new heights.',
      p1_brief:
        'A bold typographic logo featuring strong letterforms and sharp angular edges to express the brand’s adventurous, energetic, and daring spirit. The orange arrow symbolizes direction, exploration, and the journey towards new peaks.',
      p1_sketch: 'SKETCH',
      p1_grid: 'LOGO ON GRID',
      p1_color: 'COLOR',
      p2_pill: '02 · PACKAGING DESIGN',
      p2_sub: 'Packaging - Pet Food',
      p2_intro:
        'PAWPAL is a pet food brand specializing in cat food, featuring eye-catching pastel colors and playful illustrations to create a cute, friendly, and approachable brand identity.',
      p2_brief:
        'A soft and playful logo incorporating a cat paw into the letter “W” and whisker details to bring out its feline inspiration. Rounded, gentle letterforms create a friendly and lively visual identity.',
      p2_flavors: 'FLAVOR COLORS',
      p2_pack_tag: 'PACKAGING & FLAVOR SYSTEM',
      p3_pill: '03 · BRAND IDENTITY',
      p3_award: '★ First Prize – Logo Design 2024',
      p3_sub: 'Brand Identity - Fallcamp',
      p3_intro:
        'A fall camp for Christian youth, centered around the theme “NÊN MỘT TRONG CHA”, aiming to strengthen connections with one another, the community, and God.',
      p3_brief:
        'The logo combines three key elements: a plus sign (+), a human, and the sun. The sun represents walking in the light, just as Jesus Christ is in the light. The plus sign symbolizes fellowship, while the human figure represents unity — becoming one in the Father.',
      p3_symbols: 'SYMBOLISM',
      sym_plus: '+ Fellowship',
      sym_human: 'Human · Unity',
      sym_sun: 'Sun · Light',
      p3_apps_tag: 'EVENT IDENTITY SYSTEM · TRẠI THU 2024',
      p3_booklet_tag: 'INTERACTIVE CAMP BOOKLET · 72 PAGES',
      p3_booklet_title: 'Sổ Trại Thu 2024 — Nên Một Trong Cha',
      p3_booklet_desc:
        'Click the page corners, swipe, or pick a chapter below to flip through and read the complete 72-page camp handbook.',
      book_zoom: 'Zoom',
      book_rotate: 'Rotate 90°',
      book_fullscreen: 'Fullscreen',
      book_prev: 'Prev',
      book_next: 'Next',
      ch_cover: 'Cover',
      ch_rules: 'Rules',
      ch_toc: 'Contents',
      ch_songs: 'Worship Songs',
      ch_devotion: 'Devotions',
      ch_notes: 'Study Notes',
      ch_covenant: 'Prayer & Covenant',
      ch_quiz: 'Personality Chart',
      ch_hotline: 'Hotline',
      ch_schedule: 'Schedule',
      p4_pill: '04 · BRAND IDENTITY',
      p4_sub: 'Brand Identity - Pixelz Company',
      p4_intro:
        'PIXELZ is a creative company specializing in image and video post-production, as well as AI-powered content solutions for e-commerce businesses. Founded in 2011 in Denmark, the company also has a presence in Vietnam.',
      p4_brief:
        "The letter “P” is customized by combining an arrow, symbolizing growth and progress, with a camera, representing the company's core service. The modern, bold sans-serif typography conveys stability, professionalism, and a forward-thinking vision for sustainable solutions.",
      p4_idea: 'LOGO IDEA',
      p4_wordmark: 'WORDMARK',
      p4_color_sys: 'COLOR SYSTEM',
      p4_kicker: 'DENMARK · VIETNAM · EST. 2011',
      p4_note: 'Image & video post-production · AI-powered content solutions for e-commerce',
      p4_apps_tag: 'BRAND APPLICATIONS · PIXELZ',
      lbl_intro: 'INTRODUCTION',
      lbl_brief: 'BRIEF',
      lbl_role: 'ROLE',
      lbl_palette: 'PALETTE',
      lbl_apps: 'BRAND APPLICATIONS',
      lbl_zoom_hint: 'Click any mockup to inspect full size',
      role_group: 'Group project',
      role_individual: 'Individual project',
      role_student: 'Student project',
      role_church: 'Church project',
      c_email: 'Email Address',
      c_phone: 'Phone Number',
      c_social: 'Social Media',
      btn_copy: 'Copy',
      btn_top: 'Back to top ↑',
      toast_copied: 'Copied to clipboard:',
    },
    vi: {
      nav_about: 'Giới thiệu',
      nav_work: 'Dự án',
      nav_contact: 'Liên hệ',
      disc_packaging: 'BAO BÌ',
      disc_branding: 'THƯƠNG HIỆU',
      disc_social: 'SOCIAL MEDIA',
      about_greeting: 'Chào bạn, mình là Joy!',
      about_p1:
        'Mình là <strong>Huỳnh Bảo Hân</strong>, sinh viên ngành Mỹ thuật Số (Digital Arts) với niềm đam mê thiết kế đồ họa và sáng tạo thị giác. Mình đặc biệt yêu thích mảng Thương hiệu (Branding), Bao bì (Packaging) và Thiết kế Social Media.',
      about_p2:
        'Mình thích khám phá bảng màu rực rỡ, thẩm mỹ hiện đại và những cách thể hiện thị giác sáng tạo. Với mình, thiết kế không chỉ là truyền tải thông điệp mà còn là cách kể câu chuyện cá tính, cảm xúc và góc nhìn riêng qua từng tác phẩm.',
      exp_1_role: 'Content Creator',
      exp_2_role: 'Thiết kế đồ họa / Trưởng ban Media',
      exp_3_role: 'Giải Nhất – Thiết kế Logo',
      edu_major: 'Công nghệ Thông tin | Mỹ thuật Số',
      toc_01_cat: 'LOGO',
      toc_01_sub: 'Logo Công ty Du lịch – PEAKQUEST',
      toc_02_cat: 'THIẾT KẾ BAO BÌ',
      toc_02_sub: 'Thức ăn cho mèo – PAWPAL',
      toc_03_cat: 'NHẬN DIỆN THƯƠNG HIỆU',
      toc_03_sub: 'Trại Thu – NÊN MỘT TRONG CHA',
      toc_04_cat: 'NHẬN DIỆN THƯƠNG HIỆU',
      toc_04_sub: 'Pixelz Company – PIXELZ',
      p1_pill: '01 · THIẾT KẾ LOGO',
      p1_sub: 'Logo – Công ty Du lịch',
      p1_intro:
        'PEAKQUEST là công ty du lịch mạo hiểm chuyên về trekking và trải nghiệm ngoài trời, truyền cảm hứng khám phá thiên nhiên, chinh phục thử thách và vươn tới những đỉnh cao mới.',
      p1_brief:
        'Logo kiểu chữ (typographic) mạnh mẽ với đường nét sắc cạnh, thể hiện tinh thần phiêu lưu, năng động và táo bạo. Mũi tên màu cam tượng trưng cho phương hướng, sự khám phá và hành trình hướng tới những đỉnh cao mới.',
      p1_sketch: 'PHÁC THẢO',
      p1_grid: 'LƯỚI TỈ LỆ',
      p1_color: 'MÀU SẮC',
      p2_pill: '02 · THIẾT KẾ BAO BÌ',
      p2_sub: 'Bao bì – Thức ăn cho mèo',
      p2_intro:
        'PAWPAL là thương hiệu thức ăn dành cho mèo, nổi bật với bảng màu pastel bắt mắt và minh họa ngộ nghĩnh, tạo nên nhận diện dễ thương, thân thiện và gần gũi.',
      p2_brief:
        'Logo mềm mại và vui nhộn khi khéo léo lồng ghép dấu chân mèo vào chữ “W” cùng chi tiết ria mèo. Bộ chữ bo tròn nhẹ nhàng mang đến cảm giác thân thiện và tràn đầy sức sống.',
      p2_flavors: 'MÀU SẮC HƯƠNG VỊ',
      p2_pack_tag: 'HỆ THỐNG BAO BÌ & HƯƠNG VỊ',
      p3_pill: '03 · NHẬN DIỆN THƯƠNG HIỆU',
      p3_award: '★ Giải Nhất – Thiết kế Logo 2024',
      p3_sub: 'Nhận diện Thương hiệu – Trại Thu',
      p3_intro:
        'Kỳ trại thu dành cho thanh niên Cơ Đốc với chủ đề “NÊN MỘT TRONG CHA”, hướng đến gắn kết mối tương giao giữa mỗi cá nhân, cộng đồng và Chúa.',
      p3_brief:
        'Logo kết hợp ba yếu tố cốt lõi: dấu cộng (+), hình người và mặt trời. Mặt trời biểu trưng cho bước đi trong ánh sáng Chúa Jêsus; dấu cộng tượng trưng cho sự thông công; hình người thể hiện sự hiệp một — nên một trong Cha.',
      p3_symbols: 'Ý NGHĨA BIỂU TƯỢNG',
      sym_plus: '+ Thông công',
      sym_human: 'Hình người · Hiệp một',
      sym_sun: 'Mặt trời · Ánh sáng',
      p3_apps_tag: 'HỆ THỐNG NHẬN DIỆN · TRẠI THU 2024',
      p3_booklet_tag: 'SỔ TRẠI TƯƠNG TÁC · 72 TRANG',
      p3_booklet_title: 'Sổ Trại Thu 2024 — Nên Một Trong Cha',
      p3_booklet_desc:
        'Nhấn vào mép trang, vuốt ngang hoặc chọn chương bên dưới để lật giở và đọc trọn vẹn quyển sổ trại 72 trang.',
      book_zoom: 'Phóng to',
      book_rotate: 'Xoay 90°',
      book_fullscreen: 'Toàn màn hình',
      book_prev: 'Trang trước',
      book_next: 'Trang sau',
      ch_cover: 'Bìa sổ',
      ch_rules: 'Nội quy',
      ch_toc: 'Mục lục',
      ch_songs: 'Bài hát',
      ch_devotion: 'Tĩnh nguyện',
      ch_notes: 'Ghi chép',
      ch_covenant: 'Kết ước',
      ch_quiz: 'Trắc nghiệm',
      ch_hotline: 'Hotline',
      ch_schedule: 'Lịch trình',
      p4_pill: '04 · NHẬN DIỆN THƯƠNG HIỆU',
      p4_sub: 'Nhận diện Thương hiệu – Pixelz Company',
      p4_intro:
        'PIXELZ là công ty sáng tạo chuyên về hậu kỳ hình ảnh, video và giải pháp nội dung ứng dụng AI cho doanh nghiệp thương mại điện tử. Thành lập năm 2011 tại Đan Mạch và hiện có văn phòng tại Việt Nam.',
      p4_brief:
        'Chữ “P” được cách điệu từ sự kết hợp giữa mũi tên — biểu tượng của tăng trưởng và tiến bộ — cùng hình ảnh máy ảnh đại diện cho dịch vụ cốt lõi. Bộ chữ sans-serif hiện đại, đậm nét thể hiện sự vững chãi, chuyên nghiệp và tầm nhìn hướng tới các giải pháp bền vững.',
      p4_idea: 'Ý TƯỞNG LOGO',
      p4_wordmark: 'CHỮ LOGO (WORDMARK)',
      p4_color_sys: 'HỆ THỐNG MÀU',
      p4_kicker: 'ĐAN MẠCH · VIỆT NAM · THÀNH LẬP 2011',
      p4_note: 'Hậu kỳ hình ảnh & video · Giải pháp nội dung AI cho thương mại điện tử',
      p4_apps_tag: 'ỨNG DỤNG THƯƠNG HIỆU · PIXELZ',
      lbl_intro: 'GIỚI THIỆU',
      lbl_brief: 'Ý TƯỞNG / BRIEF',
      lbl_role: 'VAI TRÒ',
      lbl_palette: 'BẢNG MÀU',
      lbl_apps: 'ỨNG DỤNG THƯƠNG HIỆU',
      lbl_zoom_hint: 'Nhấn vào từng mockup để xem toàn màn hình',
      role_group: 'Dự án nhóm',
      role_individual: 'Dự án cá nhân',
      role_student: 'Dự án sinh viên',
      role_church: 'Dự án Hội Thánh',
      c_email: 'Địa chỉ Email',
      c_phone: 'Số điện thoại',
      c_social: 'Mạng xã hội',
      btn_copy: 'Sao chép',
      btn_top: 'Lên đầu trang ↑',
      toast_copied: 'Đã sao chép:',
    },
  };

  let currentLang = 'en';
  const langToggle = document.getElementById('langToggle');
  const i18nNodes = document.querySelectorAll('[data-i18n]');

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = i18n[lang];
    i18nNodes.forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        if (dict[key].includes('<strong>')) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });
    langToggle.querySelectorAll('.lang-opt').forEach((span) => {
      span.classList.toggle('is-active', span.getAttribute('data-lang') === lang);
    });
  }

  langToggle.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'vi' : 'en');
  });

  /* -------------------------------------------------------------------
     2. Scroll progress bar & active navigation highlight
     ------------------------------------------------------------------- */
  const scrollProgress = document.getElementById('scrollProgress');
  const navPill = document.querySelector('.nav-pill');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = ['about', 'work', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function onScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollProgress.style.width = `${Math.min(100, (scrollTop / maxScroll) * 100)}%`;
    navPill.classList.toggle('is-scrolled', scrollTop > 40);

    // Highlight active section pill
    const probeY = scrollTop + window.innerHeight * 0.35;
    let activeId = '';
    if (probeY >= document.getElementById('contact').offsetTop) {
      activeId = 'contact';
    } else if (probeY >= document.getElementById('work').offsetTop) {
      activeId = 'work';
    } else if (probeY >= document.getElementById('about').offsetTop) {
      activeId = 'about';
    }
    navLinks.forEach((a) => {
      const target = a.getAttribute('href').slice(1);
      a.classList.toggle('is-active', target === activeId);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* -------------------------------------------------------------------
     3. Reveal on scroll via IntersectionObserver
     ------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* -------------------------------------------------------------------
     4. Copy to clipboard toast (Contact & Color Swatches)
     ------------------------------------------------------------------- */
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(text) {
    toast.textContent = text;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2200);
  }

  async function copyText(value) {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = value;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(`${i18n[currentLang].toast_copied} ${value}`);
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      copyText(btn.getAttribute('data-copy'));
    });
  });

  /* -------------------------------------------------------------------
     5. Full-resolution Lightbox Viewer (per-project groups + keyboard)
     ------------------------------------------------------------------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCount = document.getElementById('lightboxCount');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let galleryItems = [];
  let currentIndex = 0;
  let lastTrigger = null;

  function renderSlide() {
    const item = galleryItems[currentIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightboxCount.textContent = `${currentIndex + 1} / ${galleryItems.length}`;
  }

  function openLightbox(groupName, clickedEl) {
    const triggers = Array.from(document.querySelectorAll(`.lightbox-trigger[data-group="${groupName}"]`));
    galleryItems = triggers.map((btn) => {
      const img = btn.querySelector('img');
      return {
        src: img.currentSrc || img.getAttribute('src'),
        alt: img.getAttribute('alt') || '',
        caption: btn.getAttribute('data-caption') || img.getAttribute('alt') || '',
      };
    });
    currentIndex = Math.max(0, triggers.indexOf(clickedEl));
    lastTrigger = clickedEl;
    renderSlide();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = '';
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
  }

  function stepSlide(delta) {
    if (!galleryItems.length) return;
    currentIndex = (currentIndex + delta + galleryItems.length) % galleryItems.length;
    renderSlide();
  }

  document.querySelectorAll('.lightbox-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      openLightbox(btn.getAttribute('data-group'), btn);
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => stepSlide(-1));
  lightboxNext.addEventListener('click', () => stepSlide(1));
  lightbox.querySelector('[data-close-lightbox]').addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepSlide(-1);
    if (e.key === 'ArrowRight') stepSlide(1);
  });

  /* -------------------------------------------------------------------
     6. Interactive 3D Booklet Flipbook (Sổ Trại 2024 · 72 Pages)
     ------------------------------------------------------------------- */
  const TOTAL_BOOK_PAGES = 72;
  const bookShell = document.getElementById('flipbookShell');
  const bookStage = document.getElementById('flipbookStage');
  const bookLeftImg = document.getElementById('bookLeftImg');
  const bookRightImg = document.getElementById('bookRightImg');
  const bookHitPrev = document.getElementById('bookHitPrev');
  const bookHitNext = document.getElementById('bookHitNext');
  const bookPrevBtn = document.getElementById('bookPrevBtn');
  const bookNextBtn = document.getElementById('bookNextBtn');
  const bookRange = document.getElementById('bookRange');
  const bookPageLabel = document.getElementById('bookPageLabel');
  const bookZoomBtn = document.getElementById('bookZoomBtn');
  const bookRotateBtn = document.getElementById('bookRotateBtn');
  const bookFullscreenBtn = document.getElementById('bookFullscreenBtn');
  const bookFsClose = document.getElementById('bookFsClose');
  const flipSheet = document.getElementById('flipSheet');
  const flipFrontImg = document.getElementById('flipFrontImg');
  const flipBackImg = document.getElementById('flipBackImg');
  const chapterPills = document.querySelectorAll('.chapter-pill[data-book-page]');

  if (bookShell && bookStage) {
    const mobileMQ = window.matchMedia('(max-width: 768px)');
    let currentPage = 1; // 1..72
    let isFlipping = false;
    let isZoomed = false;
    let rotationDeg = 0; // 0, 90, 180, -90
    let isFullscreen = false;
    const preloaded = new Set();

    function applyRotation(deg) {
      rotationDeg = deg;
      const isQuarter = Math.abs(rotationDeg % 180) === 90;
      bookStage.style.setProperty('--book-rot', `${rotationDeg}deg`);
      bookStage.classList.toggle('is-rotated-quarter', isQuarter);
      bookRotateBtn.setAttribute('aria-pressed', String(rotationDeg !== 0));
    }

    const pageSrc = (n) => `assets/booklet/page-${String(n).padStart(2, '0')}.jpg`;

    function preloadRange(centerPage) {
      for (let p = Math.max(1, centerPage - 2); p <= Math.min(TOTAL_BOOK_PAGES, centerPage + 4); p++) {
        if (!preloaded.has(p)) {
          preloaded.add(p);
          const im = new Image();
          im.src = pageSrc(p);
        }
      }
    }

    // Spread indices: 0 => [null, 1], 1 => [2, 3], ..., 35 => [70, 71], 36 => [72, null]
    function getSpreadIndex(page) {
      if (page <= 1) return 0;
      if (page >= TOTAL_BOOK_PAGES) return Math.ceil(TOTAL_BOOK_PAGES / 2);
      return Math.floor(page / 2);
    }

    function getSpreadPages(spreadIdx) {
      if (spreadIdx <= 0) return [null, 1];
      const left = spreadIdx * 2;
      if (left >= TOTAL_BOOK_PAGES) return [TOTAL_BOOK_PAGES, null];
      const right = left + 1 <= TOTAL_BOOK_PAGES ? left + 1 : null;
      return [left, right];
    }

    function updateChapterActive(activePage) {
      let matched = null;
      chapterPills.forEach((pill) => {
        const p = Number(pill.getAttribute('data-book-page'));
        if (p <= activePage) matched = pill;
      });
      chapterPills.forEach((pill) => pill.classList.toggle('is-active', pill === matched));
    }

    function renderBook() {
      const isSingle = mobileMQ.matches;
      bookStage.classList.toggle('is-single-mode', isSingle);

      if (isSingle) {
        bookStage.classList.remove('is-cover-front', 'is-cover-back');
        bookRightImg.src = pageSrc(currentPage);
        bookRightImg.alt = `Sổ Trại 2024 — Trang ${currentPage}`;
        bookHitPrev.disabled = currentPage <= 1;
        bookHitNext.disabled = currentPage >= TOTAL_BOOK_PAGES;
        bookPrevBtn.disabled = currentPage <= 1;
        bookNextBtn.disabled = currentPage >= TOTAL_BOOK_PAGES;
        bookRange.value = String(currentPage);
        bookPageLabel.textContent =
          currentPage === 1
            ? `Cover · 1 / ${TOTAL_BOOK_PAGES}`
            : currentPage === TOTAL_BOOK_PAGES
            ? `Back · ${TOTAL_BOOK_PAGES} / ${TOTAL_BOOK_PAGES}`
            : `${currentPage} / ${TOTAL_BOOK_PAGES}`;
        updateChapterActive(currentPage);
        preloadRange(currentPage);
        return;
      }

      const spreadIdx = getSpreadIndex(currentPage);
      const maxSpread = getSpreadIndex(TOTAL_BOOK_PAGES);
      const [leftPage, rightPage] = getSpreadPages(spreadIdx);

      bookStage.classList.toggle('is-cover-front', spreadIdx === 0);
      bookStage.classList.toggle('is-cover-back', spreadIdx === maxSpread);

      if (leftPage) {
        bookLeftImg.src = pageSrc(leftPage);
        bookLeftImg.alt = `Sổ Trại 2024 — Trang ${leftPage}`;
      } else {
        bookLeftImg.removeAttribute('src');
        bookLeftImg.alt = '';
      }

      if (rightPage) {
        bookRightImg.src = pageSrc(rightPage);
        bookRightImg.alt = `Sổ Trại 2024 — Trang ${rightPage}`;
      } else {
        bookRightImg.removeAttribute('src');
        bookRightImg.alt = '';
      }

      bookHitPrev.disabled = spreadIdx <= 0;
      bookHitNext.disabled = spreadIdx >= maxSpread;
      bookPrevBtn.disabled = spreadIdx <= 0;
      bookNextBtn.disabled = spreadIdx >= maxSpread;

      const repPage = rightPage || leftPage || 1;
      bookRange.value = String(repPage);
      if (spreadIdx === 0) {
        bookPageLabel.textContent = `Cover · 1 / ${TOTAL_BOOK_PAGES}`;
      } else if (spreadIdx === maxSpread) {
        bookPageLabel.textContent = `Back · ${TOTAL_BOOK_PAGES} / ${TOTAL_BOOK_PAGES}`;
      } else {
        bookPageLabel.textContent = `${leftPage}–${rightPage} / ${TOTAL_BOOK_PAGES}`;
      }

      updateChapterActive(repPage);
      preloadRange(repPage);
    }

    function goToPage(targetPage, animate = true) {
      const clamped = Math.max(1, Math.min(TOTAL_BOOK_PAGES, targetPage));
      const isSingle = mobileMQ.matches;

      if (!animate || isFlipping || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        currentPage = clamped;
        renderBook();
        return;
      }

      if (isSingle) {
        if (clamped === currentPage) return;
        const forward = clamped > currentPage;
        isFlipping = true;
        flipFrontImg.src = pageSrc(forward ? currentPage : clamped);
        flipBackImg.src = pageSrc(forward ? clamped : currentPage);
        flipSheet.classList.remove('is-animating');
        flipSheet.style.transform = forward ? 'rotateY(0deg)' : 'rotateY(-180deg)';
        flipSheet.classList.add('is-visible');

        if (forward) {
          bookRightImg.src = pageSrc(clamped);
        }

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            flipSheet.classList.add('is-animating');
            flipSheet.style.transform = forward ? 'rotateY(-180deg)' : 'rotateY(0deg)';
          });
        });

        setTimeout(() => {
          flipSheet.classList.remove('is-visible', 'is-animating');
          currentPage = clamped;
          isFlipping = false;
          renderBook();
        }, 530);
        return;
      }

      const oldSpread = getSpreadIndex(currentPage);
      const newSpread = getSpreadIndex(clamped);
      if (oldSpread === newSpread) {
        currentPage = clamped;
        renderBook();
        return;
      }

      const forward = newSpread > oldSpread;
      const [oldL, oldR] = getSpreadPages(oldSpread);
      const [newL, newR] = getSpreadPages(newSpread);

      // Skip 3D sheet animation when transitioning from/to centered cover slots
      if (!oldL || !oldR || !newL || !newR) {
        currentPage = clamped;
        renderBook();
        return;
      }

      isFlipping = true;
      if (forward) {
        flipFrontImg.src = pageSrc(oldR);
        flipBackImg.src = pageSrc(newL);
        bookRightImg.src = pageSrc(newR);
        flipSheet.classList.remove('is-animating');
        flipSheet.style.transform = 'rotateY(0deg)';
        flipSheet.classList.add('is-visible');
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            flipSheet.classList.add('is-animating');
            flipSheet.style.transform = 'rotateY(-180deg)';
          });
        });
      } else {
        flipFrontImg.src = pageSrc(newR);
        flipBackImg.src = pageSrc(oldL);
        bookLeftImg.src = pageSrc(newL);
        flipSheet.classList.remove('is-animating');
        flipSheet.style.transform = 'rotateY(-180deg)';
        flipSheet.classList.add('is-visible');
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            flipSheet.classList.add('is-animating');
            flipSheet.style.transform = 'rotateY(0deg)';
          });
        });
      }

      setTimeout(() => {
        flipSheet.classList.remove('is-visible', 'is-animating');
        currentPage = clamped;
        isFlipping = false;
        renderBook();
      }, 540);
    }

    function stepBook(delta) {
      if (mobileMQ.matches) {
        goToPage(currentPage + delta, true);
      } else {
        const curSpread = getSpreadIndex(currentPage);
        const maxSpread = getSpreadIndex(TOTAL_BOOK_PAGES);
        const nextSpread = Math.max(0, Math.min(maxSpread, curSpread + delta));
        const [nl, nr] = getSpreadPages(nextSpread);
        goToPage(nr || nl || 1, true);
      }
    }

    bookHitPrev.addEventListener('click', () => stepBook(-1));
    bookHitNext.addEventListener('click', () => stepBook(1));
    bookPrevBtn.addEventListener('click', () => stepBook(-1));
    bookNextBtn.addEventListener('click', () => stepBook(1));

    bookRange.addEventListener('input', () => {
      goToPage(Number(bookRange.value), false);
    });

    chapterPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const p = Number(pill.getAttribute('data-book-page'));
        goToPage(p, true);
      });
    });

    bookZoomBtn.addEventListener('click', () => {
      isZoomed = !isZoomed;
      bookShell.classList.toggle('is-zoomed', isZoomed);
      bookZoomBtn.setAttribute('aria-pressed', String(isZoomed));
    });

    bookRotateBtn.addEventListener('click', () => {
      if (rotationDeg === 0) {
        // Page 72 (Schedule) is oriented -90° relative to Page 69, so first click snaps straight upright!
        applyRotation(currentPage === TOTAL_BOOK_PAGES ? -90 : 90);
      } else if (rotationDeg === 90) {
        applyRotation(180);
      } else if (rotationDeg === 180) {
        applyRotation(-90);
      } else {
        applyRotation(0);
      }
    });

    function toggleFullscreen(forceState) {
      isFullscreen = typeof forceState === 'boolean' ? forceState : !isFullscreen;
      bookShell.classList.toggle('is-fullscreen', isFullscreen);
      bookFsClose.hidden = !isFullscreen;
      bookFullscreenBtn.setAttribute('aria-pressed', String(isFullscreen));
      document.body.style.overflow = isFullscreen ? 'hidden' : '';
      if (isFullscreen) bookShell.focus();
    }

    bookFullscreenBtn.addEventListener('click', () => toggleFullscreen());
    bookFsClose.addEventListener('click', () => toggleFullscreen(false));

    // Keyboard navigation when focused on flipbook or in fullscreen
    document.addEventListener('keydown', (e) => {
      if (!lightbox.hidden) return;
      const activeInBook = isFullscreen || bookShell.contains(document.activeElement);
      if (!activeInBook) return;
      if (e.key === 'Escape' && isFullscreen) toggleFullscreen(false);
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepBook(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); stepBook(1); }
    });

    // Touch swipe support
    let touchStartX = 0;
    let touchStartY = 0;
    bookStage.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );
    bookStage.addEventListener(
      'touchend',
      (e) => {
        if (e.changedTouches.length !== 1 || isZoomed) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          stepBook(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );

    mobileMQ.addEventListener('change', renderBook);
    renderBook();
  }
})();
