/* ==========================================================================
   Aathilakshmi P — Personal Portfolio Interactions (Vanilla JavaScript)
   ========================================================================== */

(() => {
  "use strict";

  const PROJECT_DETAILS = {
    "project-1": {
      category: "Category A • Software and AI Projects",
      title: "Adaptive Federated Edge AI for Motor Fault Diagnosis",
      status: "Final Year Project (Ongoing)",
      description:
        "Developing a Python and TensorFlow based fault diagnosis system using sensor data and federated learning for intelligent industrial motor fault detection.",
      context:
        "Ongoing undergraduate final-year engineering project focusing on edge-compatible fault classification from motor sensor streams without centralizing raw local data.",
      tags: ["Python", "TensorFlow", "Artificial Intelligence", "Federated Learning", "Sensor Data"],
      githubUrl: ""
    },
    "project-2": {
      category: "Category A • Software and AI Projects",
      title: "Salon Product Recommendation Engine",
      status: "Web Development Internship Project",
      description:
        "Designed and developed a Salon Product Recommendation Engine to provide personalized product recommendations based on customer preferences and service history.",
      context:
        "Built during the Web Development Internship at Techies Magnifier Technology, Chennai (January 2026 – February 2026).",
      tags: ["Web Development", "Recommendation Engine", "Techies Magnifier Technology"],
      githubUrl: ""
    },
    "project-3": {
      category: "Category B • Hardware and IoT Projects",
      title: "RFID Based Smart Door Lock System",
      status: "Hardware Prototype • 2025",
      description:
        "Developed a Raspberry Pi based access control system using RFID authentication to provide secure and automated door locking.",
      context:
        "Integrates an RC522 RFID reader, 16x2 LCD display, and servo actuator with Raspberry Pi GPIO control to authenticate authorized tags and actuate door locking.",
      tags: ["Raspberry Pi", "RFID", "Embedded Systems", "Access Control"],
      gallery: [
        {
          src: "assets/images/hardware-projects/rfid-smart-door-lock.jpg",
          caption: "Raspberry Pi, RC522 RFID module, 16x2 LCD & servo setup"
        },
        {
          src: "assets/images/hardware-projects/rfid-lcd-title.jpg",
          caption: "16x2 LCD startup: RFID Based Door Lock System"
        },
        {
          src: "assets/images/hardware-projects/rfid-lcd-scan.jpg",
          caption: "16x2 LCD prompt: Scan Your Card"
        },
        {
          src: "assets/images/hardware-projects/rfid-lcd-unauthorized.jpg",
          caption: "Access control response: Unauthorized / Gate Close"
        },
        {
          src: "assets/images/hardware-projects/rfid-python-code.jpg",
          caption: "Python script execution (RFID_Raspberry_Pi.py) & tag ID logs"
        }
      ],
      githubUrl: ""
    },
    "project-4": {
      category: "Category B • Hardware and IoT Projects",
      title: "Eco Track – IoT Based CO2 Monitoring",
      status: "Research Project • Book Chapter Provisionally Accepted (Taylor & Francis)",
      description:
        "An IoT-based CO2 monitoring research project associated with my book chapter provisionally accepted by Taylor & Francis.",
      context:
        "Research-oriented environmental monitoring project also recognized as Regional Finalist in the Global Sustainability Challenge (South Asia, 2025–2026).",
      tags: ["IoT", "CO2 Monitoring", "Research Project", "Taylor & Francis"],
      gallery: [
        {
          src: "assets/images/hardware-projects/eco-track-co2.jpg",
          caption: "Eco Track hardware prototype rig, LCD readout, and live dashboard"
        },
        {
          src: "assets/images/hardware-projects/eco-track-blynk-dashboard.jpg",
          caption: "Blynk.Console live CO2, temperature, and humidity telemetry dashboard"
        }
      ],
      githubUrl: ""
    }
  };

  /* ------------------------------------------------------------------------
     1. Graceful Image Fallback (No fake replacement files)
     ------------------------------------------------------------------------ */
  function initImageFallbacks() {
    const images = document.querySelectorAll("img[data-fallback-target]");
    images.forEach((img) => {
      const targetId = img.getAttribute("data-fallback-target");
      const fallbackEl = targetId ? document.getElementById(targetId) : null;
      if (!fallbackEl) return;

      const showFallback = () => {
        img.hidden = true;
        fallbackEl.hidden = false;
      };

      const showImage = () => {
        img.hidden = false;
        fallbackEl.hidden = true;
      };

      img.addEventListener("error", showFallback);
      img.addEventListener("load", () => {
        if (img.naturalWidth > 0) {
          showImage();
        } else {
          showFallback();
        }
      });

      if (img.complete && img.naturalWidth === 0) {
        showFallback();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const toggleBtn = document.querySelector(".nav-toggle");
    const nav = document.getElementById("primary-navigation");
    if (!toggleBtn || !nav) return;

    const closeNav = () => {
      nav.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    };

    toggleBtn.addEventListener("click", () => {
      const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      toggleBtn.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("is-open", !expanded);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        toggleBtn.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        nav.classList.contains("is-open") &&
        !nav.contains(event.target) &&
        !toggleBtn.contains(event.target)
      ) {
        closeNav();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Active Section Tracking in Header Navigation
     ------------------------------------------------------------------------ */
  function initActiveSectionObserver() {
    const navLinks = Array.from(document.querySelectorAll(".primary-nav .nav-link"));
    const sections = Array.from(document.querySelectorAll("main > section[id]"));
    if (!navLinks.length || !sections.length || !("IntersectionObserver" in window)) return;

    const setActiveLink = (sectionId) => {
      const targetHref = sectionId === "hardware-skills" ? "#skills" : `#${sectionId}`;
      navLinks.forEach((link) => {
        const isMatch = link.getAttribute("href") === targetHref;
        link.classList.toggle("active", isMatch);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ------------------------------------------------------------------------
     4. Project Category Filter
     ------------------------------------------------------------------------ */
  function initProjectFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const categoryBlocks = document.querySelectorAll("[data-category-block]");
    if (!filterButtons.length || !categoryBlocks.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");

        filterButtons.forEach((item) => {
          const active = item === btn;
          item.classList.toggle("active", active);
          item.setAttribute("aria-selected", String(active));
        });

        categoryBlocks.forEach((block) => {
          const category = block.getAttribute("data-category-block");
          block.hidden = filter !== "all" && category !== filter;
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Project Details Modal
     ------------------------------------------------------------------------ */
  function initProjectModal() {
    const modal = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close-btn");
    const categoryEl = document.getElementById("modal-project-category");
    const titleEl = document.getElementById("modal-project-title");
    const statusEl = document.getElementById("modal-project-status");
    const descEl = document.getElementById("modal-project-description");
    const contextEl = document.getElementById("modal-project-context");
    const tagsEl = document.getElementById("modal-project-tags");
    const gallerySectionEl = document.getElementById("modal-gallery-section");
    const galleryEl = document.getElementById("modal-project-gallery");
    const githubTextEl = document.getElementById("modal-github-text");

    if (!modal || !closeBtn) return;

    let lastFocusedTrigger = null;

    const closeModal = () => {
      modal.hidden = true;
      document.body.style.overflow = "";
      if (lastFocusedTrigger) {
        lastFocusedTrigger.focus();
      }
    };

    const openModal = (projectId, trigger) => {
      const data = PROJECT_DETAILS[projectId];
      if (!data) return;

      lastFocusedTrigger = trigger;
      categoryEl.textContent = data.category;
      titleEl.textContent = data.title;
      statusEl.textContent = data.status;
      descEl.textContent = data.description;
      contextEl.textContent = data.context;

      tagsEl.innerHTML = "";
      data.tags.forEach((tag) => {
        const li = document.createElement("li");
        li.textContent = tag;
        tagsEl.appendChild(li);
      });

      if (gallerySectionEl && galleryEl) {
        galleryEl.innerHTML = "";
        if (Array.isArray(data.gallery) && data.gallery.length > 0) {
          data.gallery.forEach((item) => {
            const figure = document.createElement("figure");
            figure.className = "modal-gallery-item";
            const img = document.createElement("img");
            img.src = item.src;
            img.alt = item.caption;
            img.loading = "lazy";
            const caption = document.createElement("figcaption");
            caption.textContent = item.caption;
            figure.appendChild(img);
            figure.appendChild(caption);
            galleryEl.appendChild(figure);
          });
          gallerySectionEl.hidden = false;
        } else {
          gallerySectionEl.hidden = true;
        }
      }

      githubTextEl.innerHTML = "";
      if (data.githubUrl) {
        const link = document.createElement("a");
        link.href = data.githubUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = data.githubUrl;
        githubTextEl.appendChild(link);
      } else {
        githubTextEl.textContent = "Repository link will be added once uploaded.";
      }

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    };

    document.querySelectorAll(".view-details-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        openModal(btn.getAttribute("data-project-id"), btn);
      });
    });

    closeBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Contact Form Validation & Mailto Draft Composer
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const statusBox = document.getElementById("form-status");
    const copyBtn = document.getElementById("copy-email-btn");

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const email = "aathilakshmi568@gmail.com";
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(email);
            copyBtn.textContent = "Copied: aathilakshmi568@gmail.com";
            setTimeout(() => {
              copyBtn.textContent = "Copy Email Address";
            }, 2500);
          }
        } catch {
          copyBtn.textContent = email;
        }
      });
    }

    if (!form || !statusBox) return;

    const fields = [
      {
        input: document.getElementById("contact-name"),
        error: document.getElementById("error-name"),
        validate: (val) => (val.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters).")
      },
      {
        input: document.getElementById("contact-email"),
        error: document.getElementById("error-email"),
        validate: (val) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())
            ? ""
            : "Please enter a valid email address."
      },
      {
        input: document.getElementById("contact-subject"),
        error: document.getElementById("error-subject"),
        validate: (val) => (val.trim().length >= 3 ? "" : "Please enter a subject.")
      },
      {
        input: document.getElementById("contact-message"),
        error: document.getElementById("error-message"),
        validate: (val) =>
          val.trim().length >= 10
            ? ""
            : "Please enter a message (at least 10 characters)."
      }
    ];

    fields.forEach(({ input, error, validate }) => {
      if (!input || !error) return;
      input.addEventListener("input", () => {
        if (input.classList.contains("is-invalid")) {
          const msg = validate(input.value);
          error.textContent = msg;
          input.classList.toggle("is-invalid", Boolean(msg));
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let isValid = true;
      let firstInvalid = null;

      fields.forEach(({ input, error, validate }) => {
        if (!input || !error) return;
        const msg = validate(input.value);
        error.textContent = msg;
        input.classList.toggle("is-invalid", Boolean(msg));
        if (msg && !firstInvalid) {
          firstInvalid = input;
          isValid = false;
        } else if (msg) {
          isValid = false;
        }
      });

      if (!isValid) {
        statusBox.hidden = true;
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const name = fields[0].input.value.trim();
      const email = fields[1].input.value.trim();
      const subject = fields[2].input.value.trim();
      const message = fields[3].input.value.trim();

      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailtoHref = `mailto:aathilakshmi568@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      statusBox.hidden = false;
      statusBox.textContent =
        "Validation passed. Opening your default email client with a pre-filled draft to aathilakshmi568@gmail.com (static site — messages are not stored on a server).";

      window.location.href = mailtoHref;
    });
  }

  /* ------------------------------------------------------------------------
     7. Subtle Scroll Reveal
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* Initialize all modules */
  document.addEventListener("DOMContentLoaded", () => {
    initImageFallbacks();
    initMobileNav();
    initActiveSectionObserver();
    initProjectFilters();
    initProjectModal();
    initContactForm();
    initScrollReveal();
  });
})();
