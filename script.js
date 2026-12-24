(function () {
  const { createApp, reactive, ref, computed, onMounted, onUnmounted, nextTick } = Vue;
  const data = window.PORTFOLIO_DATA;

  createApp({
    setup() {
      const isMobileViewport = () => window.innerWidth < 768;

      const viewMode = ref(isMobileViewport() ? 'ios' : 'web');
      const showModeGate = ref(true);
      const isDark = ref(localStorage.getItem('site-theme') === 'dark');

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

      const iosTabs = [
        { id: 'home', label: 'Home', icon: 'home-outline', activeIcon: 'home' },
        { id: 'work', label: 'Work', icon: 'grid-outline', activeIcon: 'grid' },
        { id: 'career', label: 'Career', icon: 'briefcase-outline', activeIcon: 'briefcase' },
        { id: 'stack', label: 'Stack', icon: 'layers-outline', activeIcon: 'layers' },
        { id: 'contact', label: 'Contact', icon: 'chatbubble-ellipses-outline', activeIcon: 'chatbubble-ellipses' },
      ];

      const iosTabTitles = {
        home: 'Home',
        work: 'Selected Work',
        career: 'Career',
        stack: 'Tech Stack',
        contact: 'Contact',
      };

      const iosTabTitle = computed(() => iosTabTitles[iosTab.value] || 'Alvan Hanani');

      const filters = [
        { key: 'all', label: 'All' },
        { key: 'banking', label: 'Banking' },
        { key: 'national', label: 'National' },
        { key: 'agency', label: 'Agency' },
        { key: 'insurtech', label: 'Insurtech' },
      ];

      const filteredProjects = computed(() => {
        if (activeFilter.value === 'all') return data.projects;
        return data.projects.filter((p) => p.category === activeFilter.value);
      });

      const carouselIndex = reactive({});
      data.projects.forEach((p) => {
        carouselIndex[p.id] = 0;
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
        const intro = resumeForm.company
          ? `Hi Alvan! I am ${resumeForm.name} (${resumeForm.company}).`
          : `Hi Alvan! I am ${resumeForm.name}.`;

        const lines = [
          intro,
          'I visited your portfolio at alvanhan.github.io and would love to request your latest CV/resume.',
        ];
        if (resumeForm.email) lines.push(`Email: ${resumeForm.email}`);
        if (resumeForm.note) lines.push(`Note: ${resumeForm.note}`);
        lines.push('Looking forward to connecting!');

        const waUrl = `https://wa.me/${data.profile.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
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
          await navigator.clipboard.writeText(data.profile.email);
          emailCopied.value = true;
          window.setTimeout(() => {
            emailCopied.value = false;
          }, 1800);
        } catch (_) {
          window.location.href = 'mailto:' + data.profile.email;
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
        ...data,
        viewMode,
        showModeGate,
        isDark,
        loader,
        iosTab,
        iosTabs,
        iosTabTitle,
        careerTab,
        activeFilter,
        filters,
        filteredProjects,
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
