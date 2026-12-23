/* ============================================================
   SONU H N — PORTFOLIO v2.1 — script.js
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const get = (id) => document.getElementById(id);

  /* Hide the preloader even if the load event already fired. */
  const preloader = get("preloader");
  const hidePreloader = () => window.setTimeout(() => preloader?.classList.add("hidden"), 350);
  if (document.readyState === "complete") hidePreloader();
  else window.addEventListener("load", hidePreloader, { once: true });

  /* Theme preference, with a safe fallback if storage is unavailable. */
  const themeBtn = get("theme-toggle");
  const themeIcon = get("theme-icon");
  const setTheme = (theme) => {
    const isLight = theme === "light";
    document.body.classList.toggle("light-mode", isLight);
    if (themeIcon) themeIcon.className = isLight ? "fas fa-sun" : "fas fa-moon";
    themeBtn?.setAttribute("aria-pressed", String(isLight));
    themeBtn?.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  };
  let savedTheme = "dark";
  try { savedTheme = localStorage.getItem("theme") || "dark"; } catch { /* Storage may be disabled. */ }
  setTheme(savedTheme);
  themeBtn?.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("light-mode") ? "dark" : "light";
    setTheme(nextTheme);
    try { localStorage.setItem("theme", nextTheme); } catch { /* Keep the current theme for this visit. */ }
  });

  /* Custom cursor */
  const cursorDot = get("cursorDot");
  const cursorRing = get("cursorRing");
  if (cursorDot && cursorRing && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.addEventListener("pointermove", (event) => {
      cursorDot.style.left = `${event.clientX}px`;
      cursorDot.style.top = `${event.clientY}px`;
      cursorRing.style.left = `${event.clientX}px`;
      cursorRing.style.top = `${event.clientY}px`;
    });
    document.querySelectorAll("a, button, .project-card, .skill-item, .about-card, .contact-item").forEach((element) => {
      element.addEventListener("pointerenter", () => cursorRing.classList.add("hovering"));
      element.addEventListener("pointerleave", () => cursorRing.classList.remove("hovering"));
    });
  }

  /* Navbar state, active section, and back-to-top control. */
  const navbar = get("navbar");
  const scrollTopBtn = get("scroll-top");
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  const onScroll = () => {
    navbar?.classList.toggle("scrolled", window.scrollY > 24);
    let current = "";
    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 140) current = section.id;
    });
    navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${current}`));
    scrollTopBtn?.classList.toggle("visible", window.scrollY > 400);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile navigation */
  const menuToggle = get("menu-toggle");
  const navLinksEl = get("nav-links");
  const closeMenu = () => {
    navLinksEl?.classList.remove("open");
    menuToggle?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open menu");
  };
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinksEl?.classList.toggle("open") ?? false;
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });
  navLinks.forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });

  /* Typing effect */
  const typingEl = get("typing");
  if (typingEl) {
    const words = ["Sonu H N", "a Developer", "a Creator", "a Problem Solver"];
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    const type = () => {
      const word = words[wordIndex];
      charIndex += deleting ? -1 : 1;
      typingEl.textContent = word.slice(0, charIndex);
      let delay = deleting ? 55 : 105;
      if (!deleting && charIndex === word.length) { deleting = true; delay = 1400; }
      else if (deleting && charIndex === 0) { deleting = false; wordIndex = (wordIndex + 1) % words.length; delay = 280; }
      window.setTimeout(type, delay);
    };
    type();
  }

  /* Reveal sections when they enter the viewport. */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("active"));
  }

  /* Skill bars */
  const animateSkillBars = (root) => root.querySelectorAll(".skill-fill").forEach((fill) => {
    const width = Number(fill.dataset.width);
    fill.style.width = `${Math.max(0, Math.min(100, width || 0))}%`;
  });
  const skillsSection = get("skills");
  if (skillsSection && "IntersectionObserver" in window) {
    const skillObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { animateSkillBars(entry.target); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.25 });
    skillObserver.observe(skillsSection);
  } else if (skillsSection) animateSkillBars(skillsSection);

  /* Skills tabs */
  const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      tabButtons.forEach((tabButton) => {
        const active = tabButton === button;
        tabButton.classList.toggle("active", active);
        tabButton.setAttribute("aria-selected", String(active));
        tabButton.setAttribute("tabindex", active ? "0" : "-1");
      });
      document.querySelectorAll(".tab-content").forEach((panel) => {
        panel.classList.remove("active");
        panel.hidden = true;
      });
      const panel = get(`tab-${button.dataset.tab}`);
      if (panel) { panel.hidden = false; panel.classList.add("active"); animateSkillBars(panel); }
    });
  });
  tabButtons.forEach((button, index) => {
    button.setAttribute("tabindex", index === 0 ? "0" : "-1");
    button.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      const currentIndex = tabButtons.indexOf(button);
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const nextIndex = (currentIndex + direction + tabButtons.length) % tabButtons.length;
      tabButtons[nextIndex].focus();
      tabButtons[nextIndex].click();
    });
  });

  scrollTopBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* Validate locally, then open the visitor's email app with a pre-filled draft. */
  const form = get("contact-form");
  const nameInput = get("name");
  const emailInput = get("email");
  const msgInput = get("message");
  const formSuccess = get("formSuccess");
  const setError = (input, errorId, message) => {
    const error = get(errorId);
    if (error) error.textContent = message;
    input?.classList.toggle("invalid", Boolean(message));
    input?.setAttribute("aria-invalid", String(Boolean(message)));
  };
  const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!nameInput || !emailInput || !msgInput) return;
    let valid = true;
    if (nameInput.value.trim().length < 2) { setError(nameInput, "nameErr", "Please enter your name (at least 2 characters)."); valid = false; }
    else setError(nameInput, "nameErr", "");
    if (!validateEmail(emailInput.value.trim())) { setError(emailInput, "emailErr", "Please enter a valid email address."); valid = false; }
    else setError(emailInput, "emailErr", "");
    if (msgInput.value.trim().length < 10) { setError(msgInput, "msgErr", "Message must be at least 10 characters."); valid = false; }
    else setError(msgInput, "msgErr", "");
    if (!valid) return;

    const submitBtn = form.querySelector("button[type='submit']");
    if (submitBtn) submitBtn.disabled = true;
    if (formSuccess) {
      formSuccess.classList.add("show");
      formSuccess.setAttribute("role", "status");
      formSuccess.innerHTML = '<i class="fas fa-envelope"></i> Opening your email app with this message...';
    }
    const subject = encodeURIComponent(`Portfolio inquiry from ${nameInput.value.trim()}`);
    const body = encodeURIComponent(`Name: ${nameInput.value.trim()}\nEmail: ${emailInput.value.trim()}\n\n${msgInput.value.trim()}`);
    window.location.href = `mailto:sonuhn0011@gmail.com?subject=${subject}&body=${body}`;
    form.reset();
    [nameInput, emailInput, msgInput].forEach((input) => input.setAttribute("aria-invalid", "false"));
    if (submitBtn) submitBtn.disabled = false;
    window.setTimeout(() => formSuccess?.classList.remove("show"), 7000);
  });
  [nameInput, emailInput, msgInput].filter(Boolean).forEach((input) => {
    input.addEventListener("input", () => {
      input.classList.remove("invalid");
      input.setAttribute("aria-invalid", "false");
    });
  });

  /* Smooth-scroll internal links while preserving modifier-click behavior. */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.getElementById(decodeURIComponent(href.slice(1)));
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});
