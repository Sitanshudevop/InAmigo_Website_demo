/**
 * InAmigos Foundation — Interactive Experience (Vanilla ES6+)
 *
 * Modules:
 *  1. Shared Utilities (formatting, smooth scroll, focus/scroll lock, validation)
 *  2. Scroll Progress Bar & Sticky Navbar
 *  3. Magnetic Hover Buttons (fine-pointer devices)
 *  4. Mobile Slide-Out Drawer
 *  5. IntersectionObserver Reveals & Animated Counters
 *  6. Initiative Category Filtering
 *  7. Accessible Project Detail Modal
 *  8. Voices from the Ground Carousel
 *  9. Multi-Tab "Get Involved" Action Hub
 * 10. Interactive Live Impact Calculator
 * 11. Footer Utilities
 */

'use strict';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

/* --------------------------------------------------------------------------
   Project Data for Deep-Dive Modal (6 Flagship Initiatives)
   -------------------------------------------------------------------------- */
const PROJECT_DETAILS = {
  bachpanshala: {
    title: 'Project Bachpanshala',
    category: 'Education & Literacy',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Children learning together in a Project Bachpanshala remedial classroom',
    problem:
      'Millions of first-generation learners in urban bastis and rural settlements fall behind grade-level reading and numeracy due to overcrowded classrooms, lack of home study support, and digital exclusion.',
    execution:
      'Under Project Bachpanshala, InAmigos establishes weekend and after-school learning hubs led by trained youth volunteers. Each hub pairs foundational literacy and numeracy with digital resources and annual school kit drives.',
    outcomes: [
      '3,400+ students actively mentored across 14 community learning hubs',
      '1,800+ complete school kits & solar study lamps delivered before each academic term',
      '78% of cohort learners improved reading fluency by 2+ grade levels in 6 months'
    ]
  },
  seva: {
    title: 'Project Seva',
    category: 'Food, Clothing & Dignity',
    image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Volunteers distributing nutritious food and essential clothing under Project Seva',
    problem:
      'Daily-wage families and unhoused individuals face acute food insecurity, seasonal exposure without warm clothing, and barriers to preventive hygiene.',
    execution:
      'Project Seva mobilizes local volunteers every week to prepare and distribute nutritious meals, seasonal clothing, and biodegradable menstrual hygiene packs with dignity and zero stigma.',
    outcomes: [
      '4,800+ nutritious meals and seasonal clothing kits distributed across 18+ cities',
      '48+ community Seva & preventive health outreach drives conducted',
      '3,200+ menstrual hygiene packs distributed alongside awareness sessions'
    ]
  },
  udaan: {
    title: 'Project Udaan',
    category: 'Women Empowerment & Livelihood',
    image: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Women entrepreneurs collaborating in a Project Udaan skill cohort',
    problem:
      'Women in underserved rural and peri-urban households often possess strong craft or service skills but lack formal vocational certification, financial literacy, and market linkages.',
    execution:
      'Through 8-week neighborhood cohorts, Project Udaan mentors deliver hands-on vocational training (tailoring, eco-crafts, digital bookkeeping) alongside micro-enterprise setup support and local fair-market showcases.',
    outcomes: [
      '640+ women and youth graduates equipped with market-ready vocational skills',
      '110+ women-led micro-ventures launched with digital UPI & ledger adoption',
      'Average 45% increase in monthly household supplemental income within 4 months'
    ]
  },
  prakriti: {
    title: 'Project Prakriti',
    category: 'Environment & Climate',
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Youth volunteers planting native saplings in an urban greening drive',
    problem:
      'Rapid urbanization has stripped neighborhoods of shade cover and biodiversity while single-use plastics clog local waterways—often without youth-led civic ownership to reverse the trend.',
    execution:
      'Aligned with Mission LiFE, Project Prakriti organizes native-species plantation drives using QR-coded adopter tags so volunteers track sapling survival for 12+ months, alongside zero-waste market audits.',
    outcomes: [
      '6,200+ native saplings planted with an 82% 12-month verified survival rate',
      '26 neighborhood markets and college campuses transitioned to plastic-free pledges',
      '1,400+ youth trained as neighborhood climate stewards'
    ]
  },
  jeev: {
    title: 'Project Jeev',
    category: 'Animal Welfare & Rescue',
    image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Community dogs cared for under Project Jeev animal welfare initiative',
    problem:
      'Stray and vulnerable animals in urban neighborhoods face hunger, dehydration in extreme summers, road accidents at night, and lack of timely veterinary aid.',
    execution:
      'Project Jeev coordinates neighborhood feeding routes, terracotta water-bowl stations, reflective collar drives to prevent night-time road accidents, and emergency veterinary rescue.',
    outcomes: [
      '1,950+ stray animals fed, vaccinated, or treated through volunteer networks',
      '400+ reflective safety collars fitted on community dogs across 10 cities',
      '95+ emergency rescue & rehabilitation cases coordinated with local vets'
    ]
  },
  vikas: {
    title: 'Project Vikas',
    category: 'Youth & Career Enablement',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Young interns and mentors collaborating during Project Vikas workshop',
    problem:
      'College students want to contribute to social causes and gain real-world leadership, tech, and communication experience, but lack structured, mentored pathways.',
    execution:
      'Project Vikas offers structured social-impact internships in web development, content writing, social media, and field coordination—turning youth energy into measurable community outcomes.',
    outcomes: [
      '850+ active volunteers and interns mentored across 18+ city chapters',
      '100% documented field-hour certification and leadership portfolio support',
      '35+ campus ambassador hubs driving weekly local initiatives'
    ]
  }
};

/* --------------------------------------------------------------------------
   1. Shared Utilities
   -------------------------------------------------------------------------- */

/**
 * Format a numeric value as Indian Rupees (e.g. ₹1,500).
 * @param {number|string} amount
 * @returns {string}
 */
function formatINR(amount) {
  return `\u20B9${Number(amount).toLocaleString('en-IN')}`;
}

/**
 * Smoothly scroll to a target section by ID, respecting reduced-motion settings.
 * @param {string} sectionId
 */
function scrollToSection(sectionId) {
  const target = document.getElementById(sectionId);
  target?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
}

/**
 * Lock or unlock background page scrolling when overlays are open.
 * @param {boolean} isLocked
 */
function setBodyScrollLocked(isLocked) {
  document.body.style.overflow = isLocked ? 'hidden' : '';
}

/**
 * Toggle `.is-active` and an optional ARIA state attribute across a control group.
 * @param {NodeListOf<Element>|Element[]} controls
 * @param {Element} activeEl
 * @param {string} [ariaAttr]
 */
function setActiveControl(controls, activeEl, ariaAttr) {
  controls.forEach((control) => {
    const isActive = control === activeEl;
    control.classList.toggle('is-active', isActive);
    if (ariaAttr) {
      control.setAttribute(ariaAttr, String(isActive));
    }
  });
}

/**
 * Return a validation error message for a form control, or empty string if valid.
 * @param {HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement} field
 * @returns {string}
 */
function getFieldValidationError(field) {
  const value = field.value.trim();

  if (field.hasAttribute('required') && !value) {
    return 'This field is required.';
  }
  if (!value) return '';

  if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return 'Please enter a valid email address.';
  }
  if (field.type === 'tel' && value.replace(/\D/g, '').length < 10) {
    return 'Please enter a valid 10-digit phone number.';
  }
  if (field.id === 'donorCustom' && Number(value) < 100) {
    return 'Minimum custom contribution is \u20B9100.';
  }
  return '';
}

/**
 * Validate a single field and sync its `.has-error` state & error message.
 * @param {HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement} field
 * @returns {boolean}
 */
function validateField(field) {
  const group = field.closest('.form-group');
  const errorEl = group?.querySelector('.form-error');
  if (!group || !errorEl) return true;

  const message = getFieldValidationError(field);
  group.classList.toggle('has-error', Boolean(message));
  errorEl.textContent = message;
  return !message;
}

/**
 * Build confirmation title and body copy keyed by form panel ID.
 * @param {string} formId
 * @param {string} formType
 * @param {FormData} formData
 * @returns {{ title: string, text: string }}
 */
function buildConfirmationCopy(formId, formType, formData) {
  const name = String(formData.get('name') || 'Changemaker').trim();

  const templates = {
    'panel-volunteer': () => ({
      title: `Welcome aboard, ${name}!`,
      text: `Your ${formType} for ${formData.get('interest')} has been received. Our chapter coordinator will reach out within 48 hours with your onboarding brief.`
    }),
    'panel-donate': () => {
      const amount = formatINR(formData.get('amount') || 500);
      const impact = formData.get('impact');
      return {
        title: `Thank you for your generosity, ${name}!`,
        text: `Your ${amount} pledge (${impact}) has been logged. A receipt and drive impact update link will be sent to ${formData.get('email')}.`
      };
    },
    'panel-partner': () => ({
      title: `Partnership Request Logged, ${name}`,
      text: `Thank you for reaching out on behalf of ${formData.get('organization')}. Our partnerships desk will connect with you to schedule a discovery call.`
    })
  };

  const builder = templates[formId] || templates['panel-partner'];
  return builder();
}

/* --------------------------------------------------------------------------
   2. Scroll Progress Bar & Sticky Navbar
   -------------------------------------------------------------------------- */
function initScrollNavigation() {
  const progressBar = document.getElementById('scrollProgressBar');
  const progressContainer = progressBar?.parentElement;
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  function updateOnScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;

    if (progressBar && progressContainer) {
      progressBar.style.width = `${progress}%`;
      progressContainer.setAttribute('aria-valuenow', String(progress));
    }

    navbar?.classList.toggle('is-scrolled', scrollTop > 24);

    let currentId = '';
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 130) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href')?.slice(1) === currentId);
    });
  }

  window.addEventListener('scroll', updateOnScroll, { passive: true });
  updateOnScroll();
}

/* --------------------------------------------------------------------------
   3. Magnetic Hover Buttons
   -------------------------------------------------------------------------- */
function initMagneticButtons() {
  if (prefersReducedMotion || isCoarsePointer) return;

  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const offsetX = (e.clientX - rect.left - rect.width / 2) * 0.18;
      const offsetY = (e.clientY - rect.top - rect.height / 2) * 0.18;
      btn.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* --------------------------------------------------------------------------
   4. Mobile Slide-Out Drawer
   -------------------------------------------------------------------------- */
function initMobileDrawer() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const closeBtn = document.getElementById('mobileMenuClose');
  const drawer = document.getElementById('mobileDrawer');
  if (!toggleBtn || !drawer) return;

  let lastFocused = null;

  function setDrawerOpen(isOpen) {
    drawer.classList.toggle('is-open', isOpen);
    drawer.setAttribute('aria-hidden', String(!isOpen));
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    setBodyScrollLocked(isOpen);

    if (isOpen) {
      lastFocused = document.activeElement;
      closeBtn?.focus();
    } else {
      lastFocused?.focus();
    }
  }

  toggleBtn.addEventListener('click', () => setDrawerOpen(true));
  closeBtn?.addEventListener('click', () => setDrawerOpen(false));

  drawer.querySelectorAll('[data-drawer-close], .drawer-link, .drawer-cta').forEach((el) => {
    el.addEventListener('click', () => setDrawerOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });
}

/* --------------------------------------------------------------------------
   5. Scroll-Triggered Reveal Animations & Animated Counters
   -------------------------------------------------------------------------- */
function initObservers() {
  const revealEls = document.querySelectorAll('[data-reveal]');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.dataset.revealDelay || 0);
          setTimeout(() => entry.target.classList.add('is-revealed'), delay);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  const counters = document.querySelectorAll('.counter');
  const countersGrid = document.getElementById('countersGrid');
  let countersAnimated = false;

  function animateCounter(el) {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || '';

    if (prefersReducedMotion) {
      el.textContent = `${target.toLocaleString('en-IN')}${suffix}`;
      return;
    }

    const duration = 1600;
    const startTime = performance.now();

    function step(now) {
      const elapsed = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      el.textContent = `${Math.round(eased * target).toLocaleString('en-IN')}${suffix}`;
      if (elapsed < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  if (countersGrid && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        if (countersAnimated || !entries.some((e) => e.isIntersecting)) return;
        countersAnimated = true;
        counters.forEach(animateCounter);
        counterObserver.disconnect();
      },
      { threshold: 0.25 }
    );
    counterObserver.observe(countersGrid);
  } else {
    counters.forEach(animateCounter);
  }
}

/* --------------------------------------------------------------------------
   6. Initiative Category Filtering
   -------------------------------------------------------------------------- */
function initInitiativeFilters() {
  const filterTabs = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('.project-card');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      setActiveControl(filterTabs, tab, 'aria-selected');

      cards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !matches);
        if (matches) card.classList.add('is-revealed');
      });
    });
  });
}

/* --------------------------------------------------------------------------
   7. Accessible Project Detail Modal (Focus Trap + Esc)
   -------------------------------------------------------------------------- */

/**
 * Initialize the project detail modal and wire its "Volunteer" CTA to the Action Hub.
 * @param {(tabName: string) => void} switchActionTab
 */
function initProjectModal(switchActionTab) {
  const modal = document.getElementById('projectModal');
  if (!modal) return;

  const dialog = modal.querySelector('.modal__dialog');
  const closeBtn = document.getElementById('modalCloseBtn');
  const volunteerBtn = document.getElementById('modalVolunteerBtn');
  const modalImage = document.getElementById('modalImage');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalProblem = document.getElementById('modalProblem');
  const modalExecution = document.getElementById('modalExecution');
  const modalOutcomes = document.getElementById('modalOutcomes');

  let lastTrigger = null;

  function openModal(projectId, triggerEl) {
    const data = PROJECT_DETAILS[projectId];
    if (!data) return;

    lastTrigger = triggerEl || document.activeElement;
    modalImage.src = data.image;
    modalImage.alt = data.imageAlt;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalProblem.textContent = data.problem;
    modalExecution.textContent = data.execution;

    modalOutcomes.innerHTML = '';
    data.outcomes.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalOutcomes.appendChild(li);
    });

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    setBodyScrollLocked(true);
    closeBtn?.focus();
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    setBodyScrollLocked(false);
    lastTrigger?.focus();
  }

  document.querySelectorAll('[data-project-id]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.projectId, btn));
  });

  modal.querySelectorAll('[data-modal-close]').forEach((el) => el.addEventListener('click', closeModal));
  closeBtn?.addEventListener('click', closeModal);

  volunteerBtn?.addEventListener('click', () => {
    closeModal();
    switchActionTab('volunteer');
    scrollToSection('get-involved');
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') {
      closeModal();
      return;
    }
    if (e.key !== 'Tab') return;

    const focusables = dialog.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (!focusables.length) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   8. Voices from the Ground Carousel
   -------------------------------------------------------------------------- */
function initStoriesCarousel() {
  const track = document.getElementById('carouselTrack');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const dotsWrap = document.getElementById('carouselDots');
  if (!track || !prevBtn || !nextBtn || !dotsWrap) return;

  const cards = Array.from(track.children);
  let index = 0;

  const getVisibleCount = () => (window.innerWidth <= 768 ? 1 : 2);
  const getMaxIndex = () => Math.max(0, cards.length - getVisibleCount());

  function renderDots() {
    const totalStops = getMaxIndex() + 1;
    dotsWrap.innerHTML = '';
    for (let i = 0; i < totalStops; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `carousel-dot${i === index ? ' is-active' : ''}`;
      dot.setAttribute('aria-label', `Go to story slide ${i + 1}`);
      dot.addEventListener('click', () => {
        index = i;
        updateCarousel();
      });
      dotsWrap.appendChild(dot);
    }
  }

  function updateCarousel() {
    const maxIndex = getMaxIndex();
    index = Math.max(0, Math.min(index, maxIndex));

    const gap = 24;
    const cardWidth = cards[0].getBoundingClientRect().width;
    track.style.transform = `translateX(-${index * (cardWidth + gap)}px)`;

    prevBtn.disabled = index === 0;
    nextBtn.disabled = index >= maxIndex;

    dotsWrap.querySelectorAll('.carousel-dot').forEach((dot, i) => {
      dot.classList.toggle('is-active', i === index);
    });
  }

  prevBtn.addEventListener('click', () => {
    index -= 1;
    updateCarousel();
  });

  nextBtn.addEventListener('click', () => {
    index += 1;
    updateCarousel();
  });

  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 45) {
      index += diff > 0 ? 1 : -1;
      updateCarousel();
    }
  }, { passive: true });

  const handleResize = () => {
    renderDots();
    updateCarousel();
  };

  window.addEventListener('resize', handleResize);
  window.addEventListener('orientationchange', () => setTimeout(handleResize, 120));

  if ('ResizeObserver' in window && track.parentElement) {
    new ResizeObserver(handleResize).observe(track.parentElement);
  }

  renderDots();
  updateCarousel();
}

/* --------------------------------------------------------------------------
   9. Multi-Tab "Get Involved" Action Hub
   -------------------------------------------------------------------------- */

/**
 * Initialize the 3-tab Action Hub (Volunteer, Donate, Partner) with validation.
 * @returns {(tabName: string) => void} Function to programmatically switch tabs.
 */
function initActionHub() {
  const tabs = document.querySelectorAll('.action-tab');
  const panels = document.querySelectorAll('.action-panel');
  const confirmation = document.getElementById('formConfirmation');
  const confTitle = document.getElementById('confirmationTitle');
  const confText = document.getElementById('confirmationText');
  const confRefId = document.getElementById('confirmationRefId');
  const resetBtn = document.getElementById('resetActionForm');

  let activeTabName = 'volunteer';

  function switchTab(tabName) {
    activeTabName = tabName;
    if (confirmation) confirmation.hidden = true;

    const matchingTab = Array.from(tabs).find((t) => t.dataset.tab === tabName);
    if (matchingTab) setActiveControl(tabs, matchingTab, 'aria-selected');

    panels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.id === `panel-${tabName}`);
    });
  }

  tabs.forEach((tab) => tab.addEventListener('click', () => switchTab(tab.dataset.tab)));
  document.querySelectorAll('[data-select-tab]').forEach((trigger) => {
    trigger.addEventListener('click', () => switchTab(trigger.dataset.selectTab));
  });

  // Donation impact tier selection & custom amount sync
  const tierCards = document.querySelectorAll('.tier-card');
  const donateAmountInput = document.getElementById('donateAmount');
  const donateImpactInput = document.getElementById('donateImpact');
  const customAmountInput = document.getElementById('donorCustom');
  const donateSubmitBtn = document.getElementById('donateSubmitBtn');

  function syncDonateState(amount, impactText, clearCustom = false) {
    if (donateAmountInput) donateAmountInput.value = String(amount);
    if (donateImpactInput) donateImpactInput.value = impactText || 'Custom Grassroots Drive Support';
    if (clearCustom && customAmountInput) customAmountInput.value = '';
    if (donateSubmitBtn) {
      const label = impactText || 'Custom Drive Support';
      donateSubmitBtn.textContent = `Pledge ${formatINR(amount)} \u2022 ${label}`;
    }
  }

  tierCards.forEach((card) => {
    card.addEventListener('click', () => {
      tierCards.forEach((c) => c.classList.remove('is-selected'));
      card.classList.add('is-selected');
      syncDonateState(card.dataset.amount, card.dataset.impact, true);
    });
  });

  customAmountInput?.addEventListener('input', () => {
    const val = Number(customAmountInput.value);
    if (val < 100) return;
    tierCards.forEach((c) => c.classList.remove('is-selected'));
    syncDonateState(val, '');
  });

  panels.forEach((form) => {
    const fields = form.querySelectorAll('input:not([type="hidden"]), select, textarea');

    fields.forEach((field) => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.closest('.form-group')?.classList.contains('has-error')) {
          validateField(field);
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const allValid = Array.from(fields).map(validateField).every(Boolean);
      if (!allValid) {
        form.querySelector('.has-error input, .has-error select, .has-error textarea')?.focus();
        return;
      }

      const { title, text } = buildConfirmationCopy(
        form.id,
        form.dataset.formType || 'Submission',
        new FormData(form)
      );

      if (confTitle) confTitle.textContent = title;
      if (confText) confText.textContent = text;
      if (confRefId) confRefId.textContent = `IAF-2026-${Math.floor(1000 + Math.random() * 9000)}`;

      panels.forEach((p) => p.classList.remove('is-active'));
      if (confirmation) confirmation.hidden = false;
      form.reset();
    });
  });

  resetBtn?.addEventListener('click', () => switchTab(activeTabName));
  return switchTab;
}

/* --------------------------------------------------------------------------
   10. Interactive Live Impact Calculator
   -------------------------------------------------------------------------- */

/**
 * Initialize the live impact translator slider and frequency toggle.
 * @param {(tabName: string) => void} switchActionTab
 */
function initImpactCalculator(switchActionTab) {
  const slider = document.getElementById('impactSlider');
  const amountDisplay = document.getElementById('calcAmountDisplay');
  const periodLabel = document.getElementById('calcPeriodLabel');
  const kitsEl = document.getElementById('calcKits');
  const mealsEl = document.getElementById('calcMeals');
  const treesEl = document.getElementById('calcTrees');
  const summaryEl = document.getElementById('calcSummaryText');
  const freqBtns = document.querySelectorAll('.freq-btn');
  const fundBtn = document.getElementById('calcFundBtn');

  if (!slider || !amountDisplay) return;

  let frequency = 'once';

  function updateCalculator() {
    const amount = Number(slider.value);
    const totalValue = amount * (frequency === 'monthly' ? 12 : 1);

    // Equivalence ratios: ₹500 = 1 kit, ₹100 = 1 meal, ₹200 = 1 sapling
    const kits = Math.max(1, Math.round(totalValue / 500));
    const meals = Math.max(5, Math.round(totalValue / 100));
    const trees = Math.max(2, Math.round(totalValue / 200));

    const formatted = formatINR(amount);
    amountDisplay.textContent = formatted;
    slider.setAttribute('aria-valuenow', String(amount));

    const pct = ((amount - Number(slider.min)) / (Number(slider.max) - Number(slider.min))) * 100;
    slider.style.background = `linear-gradient(90deg, #FCD34D ${pct}%, rgba(255, 255, 255, 0.2) ${pct}%)`;

    if (periodLabel) {
      periodLabel.textContent = frequency === 'monthly' ? 'per month \u2022 12-month impact' : 'one-time drive gift';
    }
    if (kitsEl) kitsEl.textContent = kits.toLocaleString('en-IN');
    if (mealsEl) mealsEl.textContent = meals.toLocaleString('en-IN');
    if (treesEl) treesEl.textContent = trees.toLocaleString('en-IN');

    if (summaryEl) {
      const freqWord = frequency === 'monthly' ? `monthly pledge (${formatted}/mo)` : `${formatted} gift`;
      summaryEl.textContent = `Your ${freqWord} unlocks ${kits} learning kits, ${meals} Seva meals, and ${trees} native saplings.`;
    }
  }

  freqBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      frequency = btn.dataset.freq || 'once';
      setActiveControl(freqBtns, btn, 'aria-pressed');
      updateCalculator();
    });
  });

  slider.addEventListener('input', updateCalculator);
  slider.addEventListener('change', updateCalculator);

  fundBtn?.addEventListener('click', () => {
    const amount = Number(slider.value);
    const customInput = document.getElementById('donorCustom');
    const donateAmountInput = document.getElementById('donateAmount');
    const donateImpactInput = document.getElementById('donateImpact');
    const donateSubmitBtn = document.getElementById('donateSubmitBtn');

    switchActionTab('donate');
    document.querySelectorAll('.tier-card').forEach((c) => c.classList.remove('is-selected'));

    if (customInput) customInput.value = String(amount);
    if (donateAmountInput) donateAmountInput.value = String(amount);
    if (donateImpactInput) {
      donateImpactInput.value = frequency === 'monthly' ? 'Monthly Grassroots Impact' : 'Custom Grassroots Drive Support';
    }
    if (donateSubmitBtn) {
      donateSubmitBtn.textContent = `Pledge ${formatINR(amount)} \u2022 Fund This Impact`;
    }

    scrollToSection('get-involved');
  });

  updateCalculator();
}

/* --------------------------------------------------------------------------
   11. Footer Utilities
   -------------------------------------------------------------------------- */
function initFooter() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  document.getElementById('backToTop')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}

/* --------------------------------------------------------------------------
   Bootstrap
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initScrollNavigation();
  initMagneticButtons();
  initMobileDrawer();
  initObservers();
  initInitiativeFilters();
  const switchActionTab = initActionHub();
  initImpactCalculator(switchActionTab);
  initProjectModal(switchActionTab);
  initStoriesCarousel();
  initFooter();
});
