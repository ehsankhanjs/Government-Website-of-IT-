/**
 * ==========================================================================
 * SCIENCE & INFORMATION TECHNOLOGY DEPARTMENT – GOVERNMENT OF BALOCHISTAN
 * Vanilla JavaScript Interactions, Animations, Filtering & Modals
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. TOAST HELPER
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("portal-toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     2. STICKY NAVIGATION, MOBILE MENU & DROPDOWNS
     ------------------------------------------------------------------------ */
  const stickyNav = document.getElementById("sticky-nav");
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const navList = document.getElementById("primary-nav-list");
  const dropdownItems = Array.from(document.querySelectorAll(".nav-item.has-dropdown"));

  function closeAllDropdowns() {
    dropdownItems.forEach((item) => {
      item.classList.remove("is-dropdown-open");
      const btn = item.querySelector(".nav-dropdown-trigger");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  if (mobileToggle && navList) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = navList.classList.toggle("is-open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
      if (!isOpen) closeAllDropdowns();
    });
  }

  dropdownItems.forEach((item) => {
    const trigger = item.querySelector(".nav-dropdown-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", (event) => {
      event.stopPropagation();
      const willOpen = !item.classList.contains("is-dropdown-open");
      closeAllDropdowns();
      if (willOpen) {
        item.classList.add("is-dropdown-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Close mobile menu and dropdowns when selecting a navigation link
  document.querySelectorAll(".nav-list a").forEach((link) => {
    link.addEventListener("click", () => {
      if (navList && navList.classList.contains("is-open")) {
        navList.classList.remove("is-open");
        mobileToggle?.setAttribute("aria-expanded", "false");
      }
      closeAllDropdowns();
      const toastMsg = link.getAttribute("data-toast");
      if (toastMsg) showToast(toastMsg);
    });
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".main-nav")) {
      closeAllDropdowns();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeAllDropdowns();
      closeAllModals();
    }
  });

  /* ------------------------------------------------------------------------
     3. HERO CTA TOGGLE BRIEF
     ------------------------------------------------------------------------ */
  const heroToggleBtn = document.getElementById("hero-toggle-btn");
  const heroBrief = document.getElementById("hero-program-brief");

  if (heroToggleBtn && heroBrief) {
    heroToggleBtn.addEventListener("click", () => {
      const expanded = heroToggleBtn.getAttribute("aria-expanded") === "true";
      heroToggleBtn.setAttribute("aria-expanded", String(!expanded));
      heroBrief.hidden = expanded;
    });
  }

  /* ------------------------------------------------------------------------
     4. HIGHLIGHTS: FOLLOW PAGE INTERACTION
     ------------------------------------------------------------------------ */
  const followBtn = document.getElementById("follow-toggle-btn");
  const followerCountEl = document.getElementById("follower-count");
  let followers = 48250;

  if (followBtn && followerCountEl) {
    followBtn.addEventListener("click", () => {
      if (!followBtn.classList.contains("is-following")) {
        followBtn.classList.add("is-following");
        followers += 1;
        followerCountEl.textContent = followers.toLocaleString("en-US");
        showToast("Opening Science & IT Department Facebook page.");
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. OUR SERVICES: TYPING / ANIMATED TEXT EFFECT
     ------------------------------------------------------------------------ */
  const typingTarget = document.getElementById("typing-services");
  const phrases = [
    "Innovative",
    "Services",
    "Solutions"
  ];

  const servicesPillBtn = document.getElementById("services-pill-btn");
  const servicesGrid = document.querySelector(".services-grid");
  if (servicesPillBtn && servicesGrid) {
    servicesPillBtn.addEventListener("click", () => {
      servicesGrid.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
      servicesGrid.querySelectorAll(".service-card").forEach((card, idx) => {
        card.animate(
          [
            { transform: "translateY(0)" },
            { transform: "translateY(-8px)" },
            { transform: "translateY(0)" }
          ],
          {
            duration: 420,
            delay: idx * 70,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)"
          }
        );
      });
    });
  }

  const schemesPillBtn = document.getElementById("schemes-pill-btn");
  const schemesGrid = document.querySelector(".schemes-grid");
  if (schemesPillBtn && schemesGrid) {
    schemesPillBtn.addEventListener("click", () => {
      schemesGrid.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
      schemesGrid.querySelectorAll(".scheme-circle").forEach((circle, idx) => {
        circle.animate(
          [
            { transform: "translateY(0) scale(1)" },
            { transform: "translateY(-8px) scale(1.06)" },
            { transform: "translateY(0) scale(1)" }
          ],
          {
            duration: 440,
            delay: idx * 60,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)"
          }
        );
      });
    });
  }

  const timelinePillBtn = document.getElementById("timeline-pill-btn");
  const timelineWrap = document.querySelector(".timeline");
  if (timelinePillBtn && timelineWrap) {
    timelinePillBtn.addEventListener("click", () => {
      timelineWrap.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
      timelineWrap.querySelectorAll(".timeline-marker").forEach((marker, idx) => {
        marker.animate(
          [
            { transform: "scale(1)" },
            { transform: "scale(1.22)" },
            { transform: "scale(1)" }
          ],
          {
            duration: 400,
            delay: idx * 65,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)"
          }
        );
      });
    });
  }

  const contactPillBtn = document.getElementById("contact-pill-btn");
  const contactGrid = document.querySelector(".contact-grid");
  if (contactPillBtn && contactGrid) {
    contactPillBtn.addEventListener("click", () => {
      contactGrid.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
      if (!prefersReducedMotion) {
        contactGrid.querySelectorAll(".contact-card__icon").forEach((icon, idx) => {
          icon.animate(
            [
              { transform: "translateY(0) scale(1)" },
              { transform: "translateY(-8px) scale(1.16)" },
              { transform: "translateY(0) scale(1)" }
            ],
            {
              duration: 460,
              delay: idx * 80,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)"
            }
          );
        });
      }
    });
  }

  if (typingTarget && !prefersReducedMotion) {
    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let isDeleting = true;

    const tickTyping = () => {
      const currentPhrase = phrases[phraseIndex];
      if (isDeleting) {
        charIndex -= 1;
        typingTarget.textContent = currentPhrase.slice(0, charIndex);
        if (charIndex <= 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          setTimeout(tickTyping, 320);
          return;
        }
        setTimeout(tickTyping, 42);
      } else {
        charIndex += 1;
        typingTarget.textContent = currentPhrase.slice(0, charIndex);
        if (charIndex >= currentPhrase.length) {
          isDeleting = true;
          setTimeout(tickTyping, 2000);
          return;
        }
        setTimeout(tickTyping, 75);
      }
    };

    setTimeout(tickTyping, 2200);
  }

  /* ------------------------------------------------------------------------
     6. SECTIONS: INTERACTIVE FILTER TABS
     ------------------------------------------------------------------------ */
  const filterTabs = Array.from(document.querySelectorAll(".filter-tab"));
  const wingCards = Array.from(document.querySelectorAll(".wing-card"));

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const selected = tab.getAttribute("data-filter") || "all";

      filterTabs.forEach((btn) => {
        const isCurrent = btn === tab;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-selected", String(isCurrent));
      });

      let visibleIndex = 0;
      wingCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const matches = selected === "all" || category === selected;
        card.classList.remove("is-entering");
        card.classList.toggle("is-hidden", !matches);

        if (matches && !prefersReducedMotion) {
          void card.offsetWidth;
          card.style.animationDelay = `${visibleIndex * 65}ms`;
          card.classList.add("is-entering");
          card.classList.add("is-revealed");
          visibleIndex += 1;
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. SCROLL-REVEAL & ANIMATED STATS COUNTERS (INTERSECTION OBSERVER)
     ------------------------------------------------------------------------ */
  const revealElements = Array.from(document.querySelectorAll(".reveal"));

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-revealed"));
  }

  // Animated Counters
  const statValues = Array.from(document.querySelectorAll(".stat-value"));
  let statsAnimated = false;

  function animateCounters() {
    if (statsAnimated) return;
    statsAnimated = true;

    statValues.forEach((el) => {
      const target = Number(el.getAttribute("data-target") || 0);
      const prefix = el.getAttribute("data-prefix") || "";
      const suffix = el.getAttribute("data-suffix") || "";

      if (prefersReducedMotion) {
        el.textContent = `${prefix}${target.toLocaleString("en-US")}${suffix}`;
        return;
      }

      const duration = 1500;
      const startTime = performance.now();

      function updateCounter(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.round(target * eased);
        el.textContent = `${prefix}${currentValue.toLocaleString("en-US")}${suffix}`;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      }

      requestAnimationFrame(updateCounter);
    });
  }

  const statsBar = document.querySelector(".stats-bar");
  if (statsBar && "IntersectionObserver" in window) {
    const statsObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounters();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    statsObserver.observe(statsBar);
  } else {
    animateCounters();
  }

  /* ------------------------------------------------------------------------
     8. MODALS (VIDEO SHOWCASE, SEARCH PORTAL, EMAIL LOGIN, JOB APPLY)
     ------------------------------------------------------------------------ */
  const videoModal = document.getElementById("video-modal");
  const searchModal = document.getElementById("search-modal");
  const actionModal = document.getElementById("action-modal");
  const actionModalTitle = document.getElementById("action-modal-title");
  const actionModalBody = document.getElementById("action-modal-body");

  let lastFocusedElement = null;

  function openModal(modal) {
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const focusTarget = modal.querySelector("input, button.player-btn, .modal-close");
    if (focusTarget) focusTarget.focus();
  }

  function closeModal(modal) {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (modal === videoModal) {
      stopReelPlayback();
    }
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function closeAllModals() {
    [videoModal, searchModal, actionModal].forEach(closeModal);
  }

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeModal(btn.closest(".modal-backdrop"));
    });
  });

  [videoModal, searchModal, actionModal].forEach((backdrop) => {
    if (!backdrop) return;
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) closeModal(backdrop);
    });
  });

  // Video Modal Interactive Reel
  const playerPlayPause = document.getElementById("player-play-pause");
  const playerFill = document.getElementById("player-progress-fill");
  const playerTime = document.getElementById("player-time");
  const chapterTitleEl = document.getElementById("player-chapter-title");
  const chapterDescEl = document.getElementById("player-chapter-desc");

  const reelChapters = [
    {
      title: "01. Youth Digital Skills & Freelancing Hubs",
      desc: "Regional computer labs and mentor-led cohorts bridging graduates into remote software and design careers."
    },
    {
      title: "02. Citizen E-Service & E-Filing Modernization",
      desc: "Paperless secretariat tracking and single-window digital facilitation counters across Balochistan."
    },
    {
      title: "03. Provincial Safe City & Data Centre Infrastructure",
      desc: "Resilient Tier-III sovereign hosting and urban monitoring networks strengthening civic operations."
    }
  ];

  let reelInterval = null;
  let reelSeconds = 0;
  const reelTotal = 18;
  let reelPlaying = false;

  function renderReelFrame() {
    const percent = Math.min((reelSeconds / reelTotal) * 100, 100);
    if (playerFill) playerFill.style.width = `${percent}%`;
    if (playerTime) {
      const formatted = String(Math.floor(reelSeconds)).padStart(2, "0");
      playerTime.textContent = `00:${formatted} / 00:${reelTotal}`;
    }
    const chapterIdx = Math.min(Math.floor((reelSeconds / reelTotal) * reelChapters.length), reelChapters.length - 1);
    if (chapterTitleEl) chapterTitleEl.textContent = reelChapters[chapterIdx].title;
    if (chapterDescEl) chapterDescEl.textContent = reelChapters[chapterIdx].desc;
  }

  function startReelPlayback() {
    stopReelPlayback();
    reelPlaying = true;
    if (playerPlayPause) playerPlayPause.textContent = "Pause Reel";
    reelInterval = setInterval(() => {
      reelSeconds = (reelSeconds + 0.5) % (reelTotal + 0.5);
      if (reelSeconds >= reelTotal) reelSeconds = 0;
      renderReelFrame();
    }, 500);
  }

  function stopReelPlayback() {
    reelPlaying = false;
    clearInterval(reelInterval);
    reelInterval = null;
    if (playerPlayPause) playerPlayPause.textContent = "Play Reel";
  }

  if (playerPlayPause) {
    playerPlayPause.addEventListener("click", () => {
      if (reelPlaying) {
        stopReelPlayback();
      } else {
        startReelPlayback();
      }
    });
  }

  document.querySelectorAll("[data-open-video]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      reelSeconds = 0;
      renderReelFrame();
      openModal(videoModal);
      if (!prefersReducedMotion) startReelPlayback();
    });
  });

  // Search Modal
  const searchOpenBtn = document.getElementById("search-open-btn");
  const searchInput = document.getElementById("portal-search-input");
  const searchResultsList = document.getElementById("search-results-list");

  const portalIndex = [
    { title: "Mega Employment Program", category: "Hero Program", href: "#home" },
    { title: "Provincial Leadership", category: "Leadership", href: "#leadership" },
    { title: "Highlights & Services", category: "Updates", href: "#highlights" },
    { title: "The Science and IT Department", category: "About", href: "#about" },
    { title: "Capacity Building & Digital Literacy", category: "Services", href: "#services" },
    { title: "Smart Cities & Digital Transformation", category: "Services", href: "#services" },
    { title: "E-Governance Solutions", category: "Services", href: "#services" },
    { title: "Biometric, PMDU, System Analyst & Web Sections", category: "Sections", href: "#sections" },
    { title: "Quetta Safe City Project", category: "Ongoing Scheme 01", href: "#schemes" },
    { title: "Gwadar Safe City Project", category: "Ongoing Scheme 02", href: "#schemes" },
    { title: "DigiBizz Free Lancing & Entrepreneurship", category: "Ongoing Scheme 03", href: "#schemes" },
    { title: "E-Service Centers & Data Centre", category: "Ongoing Schemes 04–05", href: "#schemes" },
    { title: "E-Filing & Virtual Education System", category: "Ongoing Schemes 06–07", href: "#schemes" },
    { title: "Department Journey Timeline", category: "Milestones", href: "#timeline" },
    { title: "Program Outcomes & Earnings Stats", category: "Impact", href: "#program-stats" },
    { title: "Open Positions — Safe City Project", category: "Job Portal", href: "#open-positions" }
  ];

  function renderSearchResults(query) {
    if (!searchResultsList) return;
    const clean = query.trim().toLowerCase();
    const matches = clean
      ? portalIndex.filter(
          (item) =>
            item.title.toLowerCase().includes(clean) ||
            item.category.toLowerCase().includes(clean)
        )
      : portalIndex.slice(0, 6);

    searchResultsList.innerHTML = "";

    if (matches.length === 0) {
      const li = document.createElement("li");
      li.textContent = "No matching portal sections found. Try searching for 'Safe City', 'DigiBizz', or 'Services'.";
      searchResultsList.appendChild(li);
      return;
    }

    matches.forEach((item) => {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.href = item.href;
      link.innerHTML = `<strong>${item.title}</strong><span>${item.category}</span>`;
      link.addEventListener("click", () => closeModal(searchModal));
      li.appendChild(link);
      searchResultsList.appendChild(li);
    });
  }

  if (searchOpenBtn && searchModal) {
    searchOpenBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      renderSearchResults("");
      openModal(searchModal);
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      renderSearchResults(event.target.value);
    });
  }

  // Official Email Login Modal
  const emailLoginBtn = document.getElementById("email-login-trigger");
  if (emailLoginBtn && actionModal && actionModalTitle && actionModalBody) {
    emailLoginBtn.addEventListener("click", () => {
      actionModalTitle.textContent = "Official Email Login (Template Demo)";
      actionModalBody.innerHTML = `
        <form class="modal-form" id="demo-email-form">
          <div>
            <label for="official-email-field">Department Email Address</label>
            <input type="email" id="official-email-field" required placeholder="Info@balochistan.gov.pk.com" />
          </div>
          <div>
            <label for="official-pass-field">Portal Passkey</label>
            <input type="password" id="official-pass-field" required minlength="6" placeholder="Enter demo password" />
          </div>
          <button type="submit" class="modal-form__submit">Sign In to Webmail</button>
        </form>
      `;

      const form = document.getElementById("demo-email-form");
      form?.addEventListener("submit", (e) => {
        e.preventDefault();
        actionModalBody.innerHTML = `
          <div class="modal-feedback">
            Demo sign-in validated. In a live deployment, this redirects to the department's authenticated webmail server.
          </div>
        `;
      });

      openModal(actionModal);
    });
  }

  // Job Application Modal
  document.querySelectorAll(".job-apply-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!actionModal || !actionModalTitle || !actionModalBody) return;
      const jobTitle = btn.getAttribute("data-job-title") || "Department Position";
      actionModalTitle.textContent = `Apply: ${jobTitle}`;
      actionModalBody.innerHTML = `
        <form class="modal-form" id="job-apply-form">
          <div>
            <label for="applicant-name">Full Name</label>
            <input type="text" id="applicant-name" required placeholder="Enter your full name" />
          </div>
          <div>
            <label for="applicant-email">Email Address</label>
            <input type="email" id="applicant-email" required placeholder="applicant@example.com" />
          </div>
          <div>
            <label for="applicant-summary">Relevant Experience</label>
            <textarea id="applicant-summary" rows="3" required placeholder="Briefly outline your qualifications..."></textarea>
          </div>
          <button type="submit" class="modal-form__submit">Submit Application</button>
        </form>
      `;

      const form = document.getElementById("job-apply-form");
      form?.addEventListener("submit", (e) => {
        e.preventDefault();
        actionModalBody.innerHTML = `
          <div class="modal-feedback">
            Thank you. Your template application for <strong>${jobTitle}</strong> has been recorded for demonstration purposes.
          </div>
        `;
      });

      openModal(actionModal);
    });
  });

  // Copy Email Button
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const address = "Info@balochistan.gov.pk.com";
      try {
        await navigator.clipboard.writeText(address);
        showToast("Official email copied to clipboard.");
      } catch {
        showToast(`Email: ${address}`);
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. SCROLL-PROGRESS RING & BACK-TO-TOP BUTTON
     ------------------------------------------------------------------------ */
  const backToTopBtn = document.getElementById("back-to-top");
  const progressCircle = document.getElementById("scroll-progress-circle");
  const circumference = 2 * Math.PI * 20; // r = 20

  if (progressCircle) {
    progressCircle.style.strokeDasharray = `${circumference}`;
    progressCircle.style.strokeDashoffset = `${circumference}`;
  }

  function handleScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

    if (stickyNav) {
      stickyNav.classList.toggle("is-stuck", scrollTop > 120);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("is-visible", scrollTop > 320);
    }

    if (progressCircle) {
      progressCircle.style.strokeDashoffset = `${circumference * (1 - ratio)}`;
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     10. RESILIENT IMAGE FALLBACK HANDLER & CURRENT YEAR
     ------------------------------------------------------------------------ */
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => {
      img.style.opacity = "0";
      img.alt = `${img.alt} (visual placeholder)`;
    });
  });

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
