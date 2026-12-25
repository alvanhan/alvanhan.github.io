(function () {
  const { createApp, reactive, ref, computed, watch, onMounted, onUnmounted, nextTick } = Vue;
  const shared = window.PORTFOLIO_SHARED;
  const locales = window.PORTFOLIO_LOCALES;

  function detectInitialLang() {
    const saved = localStorage.getItem('site-lang');
    if (saved && locales[saved]) return saved;

    const browserLangs = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || 'en'];

    for (let i = 0; i < browserLangs.length; i++) {
      const code = String(browserLangs[i] || '').toLowerCase();
      if (code.startsWith('ja')) return 'ja';
      if (code.startsWith('id') || code.startsWith('in')) return 'id';
      if (code.startsWith('en')) return 'en';
    }
    return 'en';
  }

  createApp({
    setup() {
      const isMobileViewport = () => window.innerWidth < 768;

      const lang = ref(detectInitialLang());
      const viewMode = ref(isMobileViewport() ? 'ios' : 'web');
      const showModeGate = ref(true);
      const isDark = ref(localStorage.getItem('site-theme') === 'dark');

      const langOptions = [
        { code: 'en', short: 'EN', name: 'English' },
        { code: 'id', short: 'ID', name: 'Indonesia' },
        { code: 'ja', short: '日本語', name: '日本語' },
      ];

      const t = computed(() => locales[lang.value] || locales.en);

      const activeLangShort = computed(() => {
        const found = langOptions.find((o) => o.code === lang.value);
        return found ? found.short : 'EN';
      });

      function syncDocumentLocale() {
        document.documentElement.lang = lang.value;
        document.title = t.value.pageTitle;
      }

      watch(lang, () => {
        syncDocumentLocale();
      });

      function setLang(code) {
        if (!locales[code]) return;
        lang.value = code;
        localStorage.setItem('site-lang', code);
      }

      function cycleLang() {
        const order = ['en', 'id', 'ja'];
        const nextIdx = (order.indexOf(lang.value) + 1) % order.length;
        setLang(order[nextIdx]);
      }

      const loader = reactive({
        active: false,
        target: 'web',
      });

      const iosTab = ref('home');
      const careerTab = ref('exp');
      const activeFilter = ref('all');
      const iosScroll = ref(null);
      const emailCopied = ref(false);
      const clockText = ref('21:40');
      const currentYear = new Date().getFullYear();

      const iosTabs = computed(() => [
        { id: 'home', label: t.value.ui.tabHome, icon: 'home-outline', activeIcon: 'home' },
        { id: 'work', label: t.value.ui.tabWork, icon: 'grid-outline', activeIcon: 'grid' },
        { id: 'career', label: t.value.ui.tabCareer, icon: 'briefcase-outline', activeIcon: 'briefcase' },
        { id: 'stack', label: t.value.ui.tabStack, icon: 'layers-outline', activeIcon: 'layers' },
        { id: 'contact', label: t.value.ui.tabContact, icon: 'chatbubble-ellipses-outline', activeIcon: 'chatbubble-ellipses' },
      ]);

      const iosTabTitle = computed(() => {
        const map = {
          home: t.value.ui.tabTitleHome,
          work: t.value.ui.tabTitleWork,
          career: t.value.ui.tabTitleCareer,
          stack: t.value.ui.tabTitleStack,
          contact: t.value.ui.tabTitleContact,
        };
        return map[iosTab.value] || t.value.profile.name;
      });

      const filterItems = computed(() => [
        { key: 'all', label: t.value.ui.filters.all },
        { key: 'banking', label: t.value.ui.filters.banking },
        { key: 'national', label: t.value.ui.filters.national },
        { key: 'agency', label: t.value.ui.filters.agency },
        { key: 'insurtech', label: t.value.ui.filters.insurtech },
      ]);

      const localizedProjects = computed(() =>
        t.value.projects.map((p) => {
          const media = shared.projectMedia[p.id];
          return {
            ...p,
            category: media.category,
            tags: media.tags,
            images: media.images.map((src, idx) => ({
              src,
              alt: (p.alts && p.alts[idx]) || p.title,
            })),
          };
        })
      );

      const filteredProjects = computed(() => {
        if (activeFilter.value === 'all') return localizedProjects.value;
        return localizedProjects.value.filter((p) => p.category === activeFilter.value);
      });

      const localizedStack = computed(() =>
        t.value.stackCategories.map((c) => ({
          key: c.key,
          category: c.category,
          items: shared.stackItems[c.key] || [],
        }))
      );

      const carouselIndex = reactive({});
      Object.keys(shared.projectMedia).forEach((id) => {
        carouselIndex[id] = 0;
      });

      function stepCarousel(id, delta, total) {
        const cur = carouselIndex[id] || 0;
        carouselIndex[id] = (cur + delta + total) % total;
      }

      const lightbox = reactive({
        open: false,
        title: '',
        items: [],
        index: 0,
      });

      function openLightbox(title, items, idx) {
        lightbox.title = title;
        lightbox.items = items;
        lightbox.index = idx;
        lightbox.open = true;
      }

      function closeLightbox() {
        lightbox.open = false;
      }

      function stepLightbox(delta) {
        const len = lightbox.items.length;
        if (!len) return;
        lightbox.index = (lightbox.index + delta + len) % len;
      }

      const resumeOpen = ref(false);
      const resumeNameInput = ref(null);
      const resumeForm = reactive({
        name: '',
        company: '',
        email: '',
        note: '',
      });

      function openResume() {
        resumeOpen.value = true;
        nextTick(() => {
          if (resumeNameInput.value) resumeNameInput.value.focus();
        });
      }

      function closeResume() {
        resumeOpen.value = false;
      }

      function submitResume() {
        if (!resumeForm.name) return;
        const ui = t.value.ui;
        const intro = resumeForm.company
          ? ui.waIntroWithCompany.replace('{name}', resumeForm.name).replace('{company}', resumeForm.company)
          : ui.waIntroSolo.replace('{name}', resumeForm.name);

        const lines = [intro, ui.waBody];
        if (resumeForm.email) lines.push(ui.waEmailPrefix + resumeForm.email);
        if (resumeForm.note) lines.push(ui.waNotePrefix + resumeForm.note);
        lines.push(ui.waClosing);

        const waUrl = `https://wa.me/${shared.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        closeResume();
        resumeForm.name = '';
        resumeForm.company = '';
        resumeForm.email = '';
        resumeForm.note = '';
      }

      function setTheme(theme) {
        isDark.value = theme === 'dark';
        if (isDark.value) {
          document.documentElement.classList.add('dark');
          document.documentElement.setAttribute('data-theme', 'dark');
          localStorage.setItem('site-theme', 'dark');
        } else {
          document.documentElement.classList.remove('dark');
          document.documentElement.removeAttribute('data-theme');
          localStorage.setItem('site-theme', 'light');
        }
      }

      function toggleTheme() {
        setTheme(isDark.value ? 'light' : 'dark');
      }

      let loaderTimer = null;
      function transitionToMode(mode) {
        const target = mode === 'ios' ? 'ios' : 'web';
        if (loaderTimer) window.clearTimeout(loaderTimer);

        showModeGate.value = false;
        loader.target = target;
        loader.active = true;

        const prefersReduced =
          window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const duration = prefersReduced ? 120 : 620;

        window.setTimeout(() => {
          viewMode.value = target;
          sessionStorage.setItem('view-mode', target);
        }, Math.round(duration * 0.45));

        loaderTimer = window.setTimeout(() => {
          loader.active = false;
        }, duration);
      }

      function chooseMode(mode) {
        transitionToMode(mode);
      }

      function switchModeWithLoader(mode) {
        if (viewMode.value === mode && !showModeGate.value) return;
        transitionToMode(mode);
      }

      function switchIosTab(tabId) {
        iosTab.value = tabId;
        nextTick(() => {
          if (iosScroll.value) {
            iosScroll.value.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      }

      async function copyEmail() {
        try {
          await navigator.clipboard.writeText(shared.email);
          emailCopied.value = true;
          window.setTimeout(() => {
            emailCopied.value = false;
          }, 1800);
        } catch (_) {
          window.location.href = 'mailto:' + shared.email;
        }
      }

      function pad2(n) {
        return String(n).padStart(2, '0');
      }

      function updateClock() {
        const now = new Date();
        clockText.value = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
      }

      function onKeydown(e) {
        if (e.key === 'Escape') {
          if (lightbox.open) closeLightbox();
          else if (resumeOpen.value) closeResume();
          else if (showModeGate.value) chooseMode('web');
        }
        if (lightbox.open) {
          if (e.key === 'ArrowLeft') stepLightbox(-1);
          if (e.key === 'ArrowRight') stepLightbox(1);
        }
      }

      let clockTimer = null;
      onMounted(() => {
        syncDocumentLocale();
        updateClock();
        clockTimer = window.setInterval(updateClock, 30000);
        window.addEventListener('keydown', onKeydown);
      });

      onUnmounted(() => {
        if (clockTimer) window.clearInterval(clockTimer);
        if (loaderTimer) window.clearTimeout(loaderTimer);
        window.removeEventListener('keydown', onKeydown);
      });

      return {
        shared,
        lang,
        langOptions,
        activeLangShort,
        t,
        setLang,
        cycleLang,
        viewMode,
        showModeGate,
        isDark,
        loader,
        iosTab,
        iosTabs,
        iosTabTitle,
        careerTab,
        activeFilter,
        filterItems,
        filteredProjects,
        localizedStack,
        carouselIndex,
        stepCarousel,
        lightbox,
        openLightbox,
        closeLightbox,
        stepLightbox,
        resumeOpen,
        resumeNameInput,
        resumeForm,
        openResume,
        closeResume,
        submitResume,
        setTheme,
        toggleTheme,
        chooseMode,
        switchModeWithLoader,
        switchIosTab,
        iosScroll,
        copyEmail,
        emailCopied,
        clockText,
        currentYear,
        pad2,
      };
    },
  }).mount('#app');
})();
