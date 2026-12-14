(() => {
  'use strict';

  const FALLBACK_PROJECTS = [
    {
      id: 'feastora-marketplace',
      title: 'Feastora — Event Catering Marketplace',
      category: 'fullstack',
      categoryLabel: 'Full Stack',
      badge: 'Featured',
      accent: 'emerald',
      summary: 'Two-sided marketplace connecting event organizers with catering service providers, featuring listings, bookings, and packages.',
      description: 'Full-stack web marketplace built to streamline event catering discovery and booking. Connects event organizers directly with verified catering providers through structured packages, availability workflows, and direct communication.',
      architecture: [
        'Responsive React.js and Tailwind CSS frontend delivering fast filtering across caterer listings and custom meal packages.',
        'Node.js and Express.js REST API managing user workflows, booking requests, and service provider endpoints.',
        'Relational MySQL database storing caterer profiles, package tiers, event bookings, and organizer inquiries.'
      ],
      techStack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MySQL', 'REST API'],
      metrics: 'Two-Sided Marketplace • MySQL Schema',
      repoUrl: 'https://github.com/kalaiiii564'
    },
    {
      id: 'sentrix-malware-ml',
      title: 'Sentrix — Malware Detection Using Machine Learning',
      category: 'ai-ml',
      categoryLabel: 'AI / ML',
      badge: 'Published Paper',
      accent: 'violet',
      summary: 'Final-year diploma project classifying malicious software using machine learning models, backed by a published research paper.',
      description: 'Designed and implemented a machine learning-based malware classification pipeline as a final-year Diploma capstone project at Vidyalankar Polytechnic. Evaluated feature extraction and classification accuracy, culminating in a published research paper and certification.',
      architecture: [
        'Preprocessed executable feature datasets and normalized behavioral indicators for model training.',
        'Trained and evaluated supervised Machine Learning models for accurate malware vs. benign classification.',
        'Documented methodology, experimental metrics, and findings in a published research paper.'
      ],
      techStack: ['Machine Learning', 'Python', 'Classification Models', 'Data Analysis'],
      metrics: 'Published Research Paper • Diploma Capstone',
      repoUrl: 'https://github.com/kalaiiii564'
    },
    {
      id: 'sign-language-translator',
      title: 'AI-Powered Sign Language Translator',
      category: 'ai-ml',
      categoryLabel: 'AI / ML',
      badge: 'Hackathon 2025',
      accent: 'cyan',
      summary: 'Built at the March 2025 Industry Hackathon to help bridge the communication gap between sign language users and others.',
      description: 'Rapidly prototyped an AI-assisted sign language translation solution during the March 2025 Industry Hackathon, focusing on accessible human-computer interaction and real-time usability.',
      architecture: [
        'Designed an intuitive web interface for capturing and displaying translated sign gestures clearly.',
        'Integrated ML-driven gesture recognition logic with low-latency feedback for live communication.',
        'Collaborated under hackathon time constraints using Git and GitHub for rapid iteration.'
      ],
      techStack: ['Machine Learning', 'Web Development', 'JavaScript', 'UI/UX Design', 'Git'],
      metrics: 'Industry Hackathon • March 2025',
      repoUrl: 'https://github.com/kalaiiii564'
    },
    {
      id: 'a2tech-consultants-web',
      title: 'A2Tech Consultants Official Website',
      category: 'fullstack',
      categoryLabel: 'Full Stack',
      badge: 'Internship Build',
      accent: 'amber',
      summary: 'Production responsive website developed during a 3-month Web Development Internship at A2Tech Consultants, Kalyan.',
      description: 'Engineered the official A2Tech Consultants website during a 3-month internship in 2025, combining responsive UI/UX design with REST API integration and collaborative Git/GitHub workflows.',
      architecture: [
        'Crafted responsive layouts using HTML, CSS, JavaScript, and Bootstrap for cross-device compatibility.',
        'Integrated REST APIs to connect frontend service forms and dynamic sections cleanly.',
        'Maintained clean commit history and team collaboration via Git and GitHub.'
      ],
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'REST API', 'Git & GitHub'],
      metrics: '3-Month Internship • Production Site',
      repoUrl: 'https://github.com/kalaiiii564'
    },
    {
      id: 'vidyalankar-replica',
      title: 'Vidyalankar Polytechnic Replica Website',
      category: 'frontend',
      categoryLabel: 'Frontend',
      badge: 'UI Engineering',
      accent: 'cyan',
      summary: 'Responsive college website replica built from scratch using semantic HTML, CSS, and interactive JavaScript.',
      description: 'Recreated the multi-page layout and information architecture of the Vidyalankar Polytechnic website to practice structured navigation, responsive grids, and clean UI typography.',
      architecture: [
        'Built multi-section academic, department, and notice layouts using semantic HTML5 and CSS Grid/Flexbox.',
        'Implemented responsive navigation and interactive page components with vanilla JavaScript.',
        'Optimized layout consistency across desktop and mobile viewports.'
      ],
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
      metrics: 'Multi-Section UI • Mobile Responsive',
      repoUrl: 'https://github.com/kalaiiii564'
    },
    {
      id: 'personal-portfolio-fullstack',
      title: 'Full-Stack Personal Portfolio Website',
      category: 'fullstack',
      categoryLabel: 'Full Stack',
      badge: 'Current Build',
      accent: 'emerald',
      summary: 'Interactive personal portfolio built with HTML, CSS, JavaScript, and a Node.js REST API for projects and contact persistence.',
      description: 'Engineered a responsive full-stack portfolio featuring Home, About Me, Education, Technical Skills, Projects, and Contact sections, paired with a Node.js backend that serves project JSON and validates/stores contact inquiries.',
      architecture: [
        'Semantic HTML5, custom CSS theme tokens (Dark/Light), and modular ES6+ JavaScript interactivity.',
        'Zero-dependency Node.js HTTP server exposing /api/health, /api/projects, and /api/contact.',
        'Graceful static fallback ensures full functionality both via Node server and direct browser preview.'
      ],
      techStack: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'REST API', 'JSON'],
      metrics: 'Full-Stack Architecture • Accessible UI',
      repoUrl: 'https://github.com/kalaiiii564'
    }
  ];

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const isHttpServed = window.location.protocol === 'http:' || window.location.protocol === 'https:';

  let projectsData = [...FALLBACK_PROJECTS];
  let activeProjectFilter = 'all';
  let backendOnline = false;

  const dom = {
    html: document.documentElement,
    scrollProgress: document.getElementById('scrollProgress'),
    themeToggle: document.getElementById('themeToggle'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    closeDrawerBtn: document.getElementById('closeDrawerBtn'),
    mobileDrawer: document.getElementById('mobileDrawer'),
    drawerBackdrop: document.getElementById('drawerBackdrop'),
    navLinks: document.querySelectorAll('.nav-link'),
    mobileNavLinks: document.querySelectorAll('.mobile-nav-link'),
    typedRole: document.getElementById('typedRole'),
    apiStatusBadge: document.getElementById('apiStatusBadge'),
    backendModeNote: document.getElementById('backendModeNote'),
    skillFilterBtns: document.querySelectorAll('[data-skill-filter]'),
    skillCards: document.querySelectorAll('.skill-card'),
    projectFilterBtns: document.querySelectorAll('[data-project-filter]'),
    projectsGrid: document.getElementById('projectsGrid'),
    backToTopBtn: document.getElementById('backToTopBtn'),
    toastRegion: document.getElementById('toastRegion'),
    currentYear: document.getElementById('currentYear'),
    // Modals
    projectModalBackdrop: document.getElementById('projectModalBackdrop'),
    modalProjectCategory: document.getElementById('modalProjectCategory'),
    modalProjectTitle: document.getElementById('modalProjectTitle'),
    modalProjectBody: document.getElementById('modalProjectBody'),
    closeProjectModal: document.getElementById('closeProjectModal'),
    resumeModalBackdrop: document.getElementById('resumeModalBackdrop'),
    closeResumeModal: document.getElementById('closeResumeModal'),
    printResumeBtn: document.getElementById('printResumeBtn'),
    openResumeTriggers: [
      document.getElementById('openResumeBtn'),
      document.getElementById('heroResumeBtn'),
      document.getElementById('mobileResumeBtn')
    ].filter(Boolean),
    // Contact Form
    contactForm: document.getElementById('contactForm'),
    contactName: document.getElementById('contactName'),
    contactEmail: document.getElementById('contactEmail'),
    contactSubject: document.getElementById('contactSubject'),
    contactMessage: document.getElementById('contactMessage'),
    charCounter: document.getElementById('charCounter'),
    submitContactBtn: document.getElementById('submitContactBtn'),
    formFeedback: document.getElementById('formFeedback'),
    errorName: document.getElementById('errorName'),
    errorEmail: document.getElementById('errorEmail'),
    errorSubject: document.getElementById('errorSubject'),
    errorMessage: document.getElementById('errorMessage')
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    dom.toastRegion.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2800);
  }

  function createEl(tag, className, textContent) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (textContent !== undefined) el.textContent = textContent;
    return el;
  }

  /* ------------------------------------------------------------------------
     Theme Switcher
     ------------------------------------------------------------------------ */
  function initTheme() {
    const saved = localStorage.getItem('portfolio_theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    const initialTheme = saved || (prefersLight ? 'light' : 'dark');
    dom.html.setAttribute('data-theme', initialTheme);

    dom.themeToggle.addEventListener('click', () => {
      const current = dom.html.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      dom.html.setAttribute('data-theme', next);
      localStorage.setItem('portfolio_theme', next);
      showToast(`Switched to ${next} mode`);
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function setDrawerOpen(isOpen) {
    dom.mobileDrawer.classList.toggle('open', isOpen);
    dom.mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    dom.mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    dom.drawerBackdrop.hidden = !isOpen;
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function initMobileDrawer() {
    dom.mobileMenuBtn.addEventListener('click', () => setDrawerOpen(true));
    dom.closeDrawerBtn.addEventListener('click', () => setDrawerOpen(false));
    dom.drawerBackdrop.addEventListener('click', () => setDrawerOpen(false));

    dom.mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Progress, Back to Top, & Scroll-Spy
     ------------------------------------------------------------------------ */
  function initScrollFeatures() {
    const sections = Array.from(document.querySelectorAll('main > section[id]'));

    const updateScrollUI = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      dom.scrollProgress.style.width = `${progress}%`;
      dom.backToTopBtn.hidden = scrollTop < 420;
    };

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();

    dom.backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          dom.navLinks.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === id);
          });
          dom.mobileNavLinks.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === id);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     Reveal on Scroll
     ------------------------------------------------------------------------ */
  function observeReveals(elements) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     Hero Role Typewriter
     ------------------------------------------------------------------------ */
  function initRoleRotator() {
    if (!dom.typedRole || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const roles = [
      'B.Tech AI & DS Student | Web Developer',
      'Full Stack Web Developer',
      'React.js & Node.js Builder',
      'UI/UX & REST API Developer'
    ];

    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    const tick = () => {
      const currentRole = roles[roleIdx];

      if (deleting) {
        charIdx -= 1;
        dom.typedRole.textContent = currentRole.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tick, 360);
          return;
        }
        setTimeout(tick, 34);
      } else {
        charIdx += 1;
        dom.typedRole.textContent = currentRole.slice(0, charIdx);
        if (charIdx === currentRole.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 58);
      }
    };

    setTimeout(tick, 1800);
  }

  /* ------------------------------------------------------------------------
     Skills Filter
     ------------------------------------------------------------------------ */
  function initSkillsFilter() {
    dom.skillFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.skillFilter;
        dom.skillFilterBtns.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-selected', String(isActive));
        });

        dom.skillCards.forEach((card) => {
          const matches = filter === 'all' || card.dataset.skillCategory === filter;
          card.classList.toggle('is-hidden', !matches);
          if (matches) card.classList.add('is-visible');
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Projects Rendering & Architecture Modal
     ------------------------------------------------------------------------ */
  function openProjectModal(project) {
    dom.modalProjectCategory.textContent = project.categoryLabel;
    dom.modalProjectTitle.textContent = project.title;

    dom.modalProjectBody.replaceChildren();

    const desc = createEl('p', '', project.description);
    dom.modalProjectBody.appendChild(desc);

    const archHeading = createEl('h4', '', 'System Architecture & Engineering Highlights');
    dom.modalProjectBody.appendChild(archHeading);

    const archList = document.createElement('ul');
    (project.architecture || []).forEach((point) => {
      archList.appendChild(createEl('li', '', point));
    });
    dom.modalProjectBody.appendChild(archList);

    const stackHeading = createEl('h4', '', 'Technology Stack');
    dom.modalProjectBody.appendChild(stackHeading);

    const stackRow = createEl('div', 'tag-row');
    (project.techStack || []).forEach((tech) => {
      stackRow.appendChild(createEl('span', 'chip', tech));
    });
    dom.modalProjectBody.appendChild(stackRow);

    const actionsRow = createEl('div', 'modal-actions-row');

    if (project.liveUrl) {
      const liveLink = createEl('a', 'btn btn-primary btn-sm', 'Live Preview');
      liveLink.href = project.liveUrl;
      liveLink.target = '_blank';
      liveLink.rel = 'noopener noreferrer';
      actionsRow.appendChild(liveLink);
    }

    if (project.repoUrl) {
      const repoLink = createEl('a', 'btn btn-outline btn-sm', 'View on GitHub');
      repoLink.href = project.repoUrl;
      repoLink.target = '_blank';
      repoLink.rel = 'noopener noreferrer';
      actionsRow.appendChild(repoLink);
    }

    dom.modalProjectBody.appendChild(actionsRow);

    dom.projectModalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    dom.closeProjectModal.focus();
  }

  function closeProjectModal() {
    dom.projectModalBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  function renderProjects(filter = 'all') {
    const filtered = filter === 'all'
      ? projectsData
      : projectsData.filter((p) => p.category === filter);

    dom.projectsGrid.replaceChildren();

    filtered.forEach((project) => {
      const card = createEl('article', 'project-card reveal is-visible');

      const banner = createEl('div', 'project-banner');
      banner.dataset.accent = project.accent || 'emerald';

      const bannerTop = createEl('div', 'project-banner-top');
      bannerTop.appendChild(createEl('span', 'project-cat-tag', project.categoryLabel));
      bannerTop.appendChild(createEl('span', 'project-badge', project.badge));

      const metricPill = createEl('span', 'project-metric-pill', project.metrics);
      banner.append(bannerTop, metricPill);

      const body = createEl('div', 'project-body');
      body.appendChild(createEl('h3', 'project-title', project.title));
      body.appendChild(createEl('p', 'project-summary', project.summary));

      const stack = createEl('div', 'project-stack');
      project.techStack.slice(0, 4).forEach((tech) => {
        stack.appendChild(createEl('span', 'chip', tech));
      });
      body.appendChild(stack);

      const actions = createEl('div', 'project-actions');
      const detailsBtn = createEl('button', 'btn btn-sm btn-outline', 'Details');
      detailsBtn.type = 'button';
      detailsBtn.addEventListener('click', () => openProjectModal(project));

      const links = createEl('div', 'project-links');
      if (project.repoUrl) {
        const codeA = createEl('a', '', 'GitHub');
        codeA.href = project.repoUrl;
        codeA.target = '_blank';
        codeA.rel = 'noopener noreferrer';
        links.appendChild(codeA);
      }

      if (project.liveUrl) {
        const demoA = createEl('a', '', 'Demo');
        demoA.href = project.liveUrl;
        demoA.target = '_blank';
        demoA.rel = 'noopener noreferrer';
        links.appendChild(demoA);
      }

      actions.append(detailsBtn, links);
      body.appendChild(actions);

      card.append(banner, body);
      dom.projectsGrid.appendChild(card);
    });
  }

  function initProjectFilters() {
    dom.projectFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeProjectFilter = btn.dataset.projectFilter;
        dom.projectFilterBtns.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-selected', String(isActive));
        });
        renderProjects(activeProjectFilter);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Modals & Clipboard
     ------------------------------------------------------------------------ */
  function initModalsAndClipboard() {
    dom.closeProjectModal.addEventListener('click', closeProjectModal);
    dom.projectModalBackdrop.addEventListener('click', (e) => {
      if (e.target === dom.projectModalBackdrop) closeProjectModal();
    });

    const openResumeModal = () => {
      setDrawerOpen(false);
      dom.resumeModalBackdrop.hidden = false;
      document.body.style.overflow = 'hidden';
      dom.closeResumeModal.focus();
    };

    const closeResumeModal = () => {
      dom.resumeModalBackdrop.hidden = true;
      document.body.style.overflow = '';
    };

    dom.openResumeTriggers.forEach((btn) => btn.addEventListener('click', openResumeModal));
    dom.closeResumeModal.addEventListener('click', closeResumeModal);
    dom.resumeModalBackdrop.addEventListener('click', (e) => {
      if (e.target === dom.resumeModalBackdrop) closeResumeModal();
    });

    dom.printResumeBtn.addEventListener('click', () => window.print());

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        closeProjectModal();
        closeResumeModal();
      }
    });

    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const text = btn.dataset.copy;
        try {
          await navigator.clipboard.writeText(text);
          showToast(`Copied ${text} to clipboard`);
        } catch {
          showToast(`Email: ${text}`);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Full-Stack Backend Sync (/api/health & /api/projects)
     ------------------------------------------------------------------------ */
  async function syncWithBackend() {
    if (!isHttpServed) {
      dom.apiStatusBadge.textContent = 'Static';
      dom.backendModeNote.textContent = 'Running in standalone static preview mode. Start the Node.js server (`npm start`) to enable live REST API persistence.';
      return;
    }

    try {
      const [healthRes, projectsRes] = await Promise.all([
        fetch('/api/health'),
        fetch('/api/projects')
      ]);

      if (healthRes.ok) {
        backendOnline = true;
        dom.apiStatusBadge.textContent = 'Node API';
        dom.backendModeNote.textContent = 'Full-Stack API Connected: Contact submissions are validated and persisted to the Node.js server.';
      } else {
        throw new Error('Health check unavailable');
      }

      if (projectsRes.ok) {
        const payload = await projectsRes.json();
        if (Array.isArray(payload.projects) && payload.projects.length > 0) {
          projectsData = payload.projects;
          renderProjects(activeProjectFilter);
        }
      }
    } catch {
      backendOnline = false;
      dom.apiStatusBadge.textContent = 'Static';
      dom.backendModeNote.textContent = 'Static mode active (backend server offline). Contact messages will be saved locally in your browser.';
    }
  }

  /* ------------------------------------------------------------------------
     Contact Form Validation & Submission
     ------------------------------------------------------------------------ */
  function validateContactForm() {
    const name = dom.contactName.value.trim();
    const email = dom.contactEmail.value.trim();
    const subject = dom.contactSubject.value.trim();
    const message = dom.contactMessage.value.trim();

    let valid = true;

    const setFieldError = (input, errorEl, msg) => {
      errorEl.textContent = msg;
      input.classList.toggle('invalid', Boolean(msg));
      if (msg) valid = false;
    };

    setFieldError(
      dom.contactName,
      dom.errorName,
      name.length < 2 ? 'Please enter your name (at least 2 characters).' : ''
    );
    setFieldError(
      dom.contactEmail,
      dom.errorEmail,
      !EMAIL_REGEX.test(email) ? 'Please enter a valid email address.' : ''
    );
    setFieldError(
      dom.contactSubject,
      dom.errorSubject,
      subject.length < 3 ? 'Please enter a subject (at least 3 characters).' : ''
    );
    setFieldError(
      dom.contactMessage,
      dom.errorMessage,
      message.length < 10 ? 'Please write a message of at least 10 characters.' : ''
    );

    return { valid, payload: { name, email, subject, message } };
  }

  function showFormFeedback(type, text) {
    dom.formFeedback.hidden = false;
    dom.formFeedback.className = `form-feedback ${type}`;
    dom.formFeedback.textContent = text;
  }

  function initContactForm() {
    dom.contactMessage.addEventListener('input', () => {
      dom.charCounter.textContent = `${dom.contactMessage.value.length} / 2000`;
    });

    [dom.contactName, dom.contactEmail, dom.contactSubject, dom.contactMessage].forEach((input) => {
      input.addEventListener('input', () => {
        if (input.classList.contains('invalid')) {
          validateContactForm();
        }
      });
    });

    dom.contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      dom.formFeedback.hidden = true;

      const { valid, payload } = validateContactForm();
      if (!valid) {
        showFormFeedback('error', 'Please fix the highlighted fields before sending.');
        return;
      }

      const btnLabel = dom.submitContactBtn.querySelector('.btn-label');
      dom.submitContactBtn.disabled = true;
      btnLabel.textContent = 'Sending...';

      try {
        if (backendOnline) {
          const res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          const data = await res.json();

          if (!res.ok) {
            throw new Error(data.error || 'Failed to submit inquiry.');
          }

          dom.contactForm.reset();
          dom.charCounter.textContent = '0 / 2000';
          showFormFeedback(
            'success',
            `Thank you, ${payload.name}! Message saved on server (Ref: ${data.inquiry.id.slice(0, 8)}).`
          );
          showToast('Message delivered to backend API');
        } else {
          // Graceful static mode persistence
          const stored = JSON.parse(localStorage.getItem('portfolio_inquiries') || '[]');
          stored.push({ ...payload, savedAt: new Date().toISOString() });
          localStorage.setItem('portfolio_inquiries', JSON.stringify(stored));

          dom.contactForm.reset();
          dom.charCounter.textContent = '0 / 2000';
          showFormFeedback(
            'success',
            `Thank you, ${payload.name}! Inquiry saved locally in static preview mode.`
          );
          showToast('Inquiry saved locally');
        }
      } catch (err) {
        showFormFeedback('error', err.message || 'Unable to send message right now.');
      } finally {
        dom.submitContactBtn.disabled = false;
        btnLabel.textContent = 'Send Message';
      }
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  function init() {
    if (dom.currentYear) {
      dom.currentYear.textContent = String(new Date().getFullYear());
    }

    initTheme();
    initMobileDrawer();
    initScrollFeatures();
    observeReveals(document.querySelectorAll('.reveal'));
    initRoleRotator();
    initSkillsFilter();
    renderProjects('all');
    initProjectFilters();
    initModalsAndClipboard();
    initContactForm();
    syncWithBackend();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
