(function () {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('themeToggle');
  const toggleLabel = toggleBtn ? toggleBtn.querySelector('.theme-label') : null;

  function syncThemeButton() {
    if (!toggleLabel) return;
    const isDark = root.getAttribute('data-theme') === 'dark';
    toggleLabel.textContent = isDark ? 'Light' : 'Dark';
  }

  syncThemeButton();

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      const isDark = root.getAttribute('data-theme') === 'dark';
      if (isDark) {
        root.classList.remove('dark');
        root.removeAttribute('data-theme');
        localStorage.setItem('site-theme', 'light');
      } else {
        root.classList.add('dark');
        root.setAttribute('data-theme', 'dark');
        localStorage.setItem('site-theme', 'dark');
      }
      syncThemeButton();
    });
  }

  // Copy email button
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async function () {
      const value = copyBtn.getAttribute('data-copy');
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        copyBtn.textContent = 'Copied';
        copyBtn.style.borderColor = 'var(--accent)';
        copyBtn.style.color = 'var(--accent)';
        window.setTimeout(function () {
          copyBtn.textContent = 'Copy';
          copyBtn.style.borderColor = '';
          copyBtn.style.color = '';
        }, 1800);
      } catch (_) {
        window.location.href = 'mailto:' + value;
      }
    });
  }

  // Pop-up Lightbox Controller
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let lightboxState = {
    title: '',
    items: [],
    index: 0,
  };

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function renderLightbox() {
    if (!lightbox || !lightboxState.items.length) return;
    const item = lightboxState.items[lightboxState.index];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxTitle.textContent = lightboxState.title;
    lightboxCounter.textContent = pad2(lightboxState.index + 1) + ' / ' + pad2(lightboxState.items.length);
    lightboxCaption.textContent = item.alt;

    const multi = lightboxState.items.length > 1;
    lightboxPrev.style.display = multi ? 'inline-flex' : 'none';
    lightboxNext.style.display = multi ? 'inline-flex' : 'none';
  }

  function openLightbox(title, items, startIndex) {
    if (!lightbox || !items.length) return;
    lightboxState = { title: title, items: items, index: startIndex };
    renderLightbox();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function stepLightbox(delta) {
    if (!lightboxState.items.length) return;
    const len = lightboxState.items.length;
    lightboxState.index = (lightboxState.index + delta + len) % len;
    renderLightbox();
  }

  if (lightbox) {
    lightbox.querySelectorAll('[data-lightbox-close]').forEach(function (el) {
      el.addEventListener('click', closeLightbox);
    });
    if (lightboxPrev) lightboxPrev.addEventListener('click', function () { stepLightbox(-1); });
    if (lightboxNext) lightboxNext.addEventListener('click', function () { stepLightbox(1); });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });
  }

  // Project Carousels
  document.querySelectorAll('[data-carousel]').forEach(function (carousel) {
    const track = carousel.querySelector('.carousel-track');
    const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
    const prevBtn = carousel.querySelector('.carousel-prev');
    const nextBtn = carousel.querySelector('.carousel-next');
    const dotsWrap = carousel.querySelector('.carousel-dots');
    const counter = carousel.querySelector('.carousel-counter');
    const title = carousel.getAttribute('data-title') || 'Project Preview';

    if (!track || slides.length === 0) return;

    let current = 0;
    const items = slides.map(function (slide) {
      const img = slide.querySelector('img');
      return {
        src: img ? img.getAttribute('src') : '',
        alt: img ? img.getAttribute('alt') || title : title,
      };
    });

    // Build pagination dots
    const dots = [];
    if (dotsWrap) {
      slides.forEach(function (_, idx) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot' + (idx === 0 ? ' is-active' : '');
        dot.setAttribute('aria-label', 'Go to slide ' + (idx + 1));
        dot.addEventListener('click', function () {
          goTo(idx);
        });
        dotsWrap.appendChild(dot);
        dots.push(dot);
      });
    }

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = 'translateX(-' + current * 100 + '%)';
      if (counter) {
        counter.textContent = pad2(current + 1) + ' / ' + pad2(slides.length);
      }
      dots.forEach(function (dot, idx) {
        dot.classList.toggle('is-active', idx === current);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        goTo(current - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        goTo(current + 1);
      });
    }

    // Open lightbox when clicking a slide image
    slides.forEach(function (slide, idx) {
      slide.addEventListener('click', function () {
        openLightbox(title, items, idx);
      });
    });

    // Touch swipe support on mobile
    let touchStartX = 0;
    track.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchend', function (e) {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 40) {
        goTo(diff < 0 ? current + 1 : current - 1);
      }
    }, { passive: true });

    goTo(0);
  });

  // Subtle editorial reveal animation
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && revealEls.length > 0) {
    const revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  // Active navigation tracking
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks
    .map(function (link) {
      const id = link.getAttribute('href');
      return id ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = '#' + entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: 0 }
    );

    sections.forEach(function (sec) {
      navObserver.observe(sec);
    });
  }

  // Request Resume via WhatsApp Modal
  const resumeModal = document.getElementById('resumeModal');
  const resumeForm = document.getElementById('resumeForm');
  const recruiterNameInput = document.getElementById('recruiterName');
  const WHATSAPP_NUMBER = '6285155151576';

  function openResumeModal() {
    if (!resumeModal) return;
    resumeModal.classList.add('is-open');
    resumeModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (recruiterNameInput) {
      window.setTimeout(function () {
        recruiterNameInput.focus();
      }, 60);
    }
  }

  function closeResumeModal() {
    if (!resumeModal) return;
    resumeModal.classList.remove('is-open');
    resumeModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-resume]').forEach(function (btn) {
    btn.addEventListener('click', openResumeModal);
  });

  if (resumeModal) {
    resumeModal.querySelectorAll('[data-resume-close]').forEach(function (el) {
      el.addEventListener('click', closeResumeModal);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && resumeModal.classList.contains('is-open')) {
        closeResumeModal();
      }
    });
  }

  if (resumeForm) {
    resumeForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = (document.getElementById('recruiterName')?.value || '').trim();
      const company = (document.getElementById('recruiterCompany')?.value || '').trim();
      const email = (document.getElementById('recruiterEmail')?.value || '').trim();
      const note = (document.getElementById('recruiterNote')?.value || '').trim();

      if (!name) return;

      const intro = company
        ? 'Hi Alvan! I am ' + name + ' (' + company + ').'
        : 'Hi Alvan! I am ' + name + '.';

      const lines = [
        intro,
        'I visited your portfolio at alvanhan.github.io and would love to request your latest CV/resume.',
      ];

      if (email) {
        lines.push('Email: ' + email);
      }
      if (note) {
        lines.push('Note: ' + note);
      }
      lines.push('Looking forward to connecting!');

      const waUrl = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      closeResumeModal();
      resumeForm.reset();
    });
  }

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
