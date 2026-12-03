(() => {
  const DETAILS = {
    ultrasonic: {
      title: "Ultrasonic Sensor-Based Distance Measurement System",
      summary: "Arduino UNO · HC-SR04 Ultrasonic Sensor · Embedded C",
      points: [
        "Designed and developed an ultrasonic sensor-based system to measure distances of nearby objects in real time.",
        "Calculated accurate distance values from echo pulse timings and displayed results with high precision.",
        "Built using Arduino UNO, HC-SR04 Ultrasonic Sensor, and Embedded C.",
      ],
    },
    soil: {
      title: "Smart Soil Moisture Monitoring System",
      summary: "ESP32 · Soil Moisture Sensor · Arduino IDE · IoT",
      points: [
        "Developed an IoT-based soil moisture monitoring system using ESP32 and soil moisture sensors.",
        "Monitored moisture levels in real time to support efficient water management for smart agriculture.",
        "Programmed and integrated sensor telemetry workflows using Arduino IDE.",
      ],
    },
    "internships-tech": {
      title: "Web, IoT & Embedded Systems Internships",
      summary: "Tech Vedhu (15 Days) · United SoftTech (10 Days) · Odugaatech Pvt. Ltd. (5 Days)",
      points: [
        "Tech Vedhu (15 Days): Built responsive, interactive web pages using HTML, CSS, JavaScript, and modern front-end workflows.",
        "United SoftTech (10 Days): Worked with Arduino and ESP boards for sensor interfacing, real-time data acquisition, and hardware-software communication.",
        "Odugaatech Pvt. Ltd. (5 Days): Developed Embedded C applications with microcontroller architecture, peripheral interfacing, and debugging.",
      ],
    },
    "internships-hw": {
      title: "VLSI & PCB Assembly Training",
      summary: "SmartED · SASTRA Deemed University & Ministry of Heavy Industries (5 Days)",
      points: [
        "SmartED (VLSI Internship): Hands-on training in VLSI design fundamentals, digital circuit design, CMOS technology, simulation, and IC design flow.",
        "SASTRA Deemed University & Ministry of Heavy Industries (5 Days): Completed Electronics Manufacturing course covering PCB assembly, manufacturing technologies, and industry practices.",
      ],
    },
    hackathons: {
      title: "Robotics Showcase & Hackathons",
      summary: "NIT Tiruchirappalli · Mahendra College · Ramalinga College",
      points: [
        "PROCOMPANION – Voyager (NIT Tiruchirappalli): Participated in robotics showcase focused on voice- and gesture-controlled automation systems.",
        "CODE GEN-Z Hackathon (Mahendra College of Engineering): Collaborated in a team to develop technical solutions and strengthen programming and teamwork.",
        "AIM'25 Hackathon (Ramalinga College of Engineering): Gained hands-on experience in rapid ideation, prototyping, and presenting solutions under competition.",
      ],
    },
    certs: {
      title: "Technical Papers & Certifications",
      summary: "Academic Presentations · Cloud & Internship Credentials",
      points: [
        "Presented technical papers on engineering concepts and research findings at Tagore Institute of Engineering and Technology and Salem College of Technology.",
        "Google Cloud Skills Boost Certifications & Microsoft Learn Certifications.",
        "Internship & training certificates from SmartED, United SoftTech, Odugaatech Pvt. Ltd., Tech Vedhu, and SASTRA Deemed University & Ministry of Heavy Industries.",
      ],
    },
  };

  // Sticky top bar on scroll
  const topBar = document.getElementById("top-bar");
  const hero = document.querySelector(".hero");
  if (topBar && hero) {
    const syncTopBar = () => {
      const show = window.scrollY > hero.offsetHeight * 0.72;
      topBar.classList.toggle("is-visible", show);
      topBar.setAttribute("aria-hidden", String(!show));
    };
    window.addEventListener("scroll", syncTopBar, { passive: true });
    syncTopBar();
  }

  // Mobile nav toggle
  const mobileToggle = document.querySelector(".mobile-toggle");
  const heroNav = document.getElementById("hero-nav");
  if (mobileToggle && heroNav) {
    mobileToggle.addEventListener("click", () => {
      const open = heroNav.classList.toggle("is-open");
      mobileToggle.setAttribute("aria-expanded", String(open));
    });
    heroNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        heroNav.classList.remove("is-open");
        mobileToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Dark banner Read More toggle
  const readMoreBtn = document.getElementById("read-more-btn");
  const introMore = document.getElementById("intro-more");
  if (readMoreBtn && introMore) {
    readMoreBtn.addEventListener("click", () => {
      const expanded = readMoreBtn.getAttribute("aria-expanded") === "true";
      readMoreBtn.setAttribute("aria-expanded", String(!expanded));
      introMore.hidden = expanded;
      readMoreBtn.textContent = expanded ? "Read More" : "Show Less";
    });
  }

  // Portfolio category filter tabs
  const tabs = document.querySelectorAll(".portfolio-tab");
  const tiles = document.querySelectorAll(".work-tile");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-filter");
      if (!filter) return;

      tabs.forEach((t) => t.setAttribute("aria-selected", "false"));
      tab.setAttribute("aria-selected", "true");

      tiles.forEach((tile) => {
        const cat = tile.getAttribute("data-category");
        tile.hidden = filter !== "all" && cat !== filter;
      });
    });
  });

  // Portfolio detail modal
  const modal = document.getElementById("detail-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");

  document.querySelectorAll("[data-detail]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-detail");
      const entry = key ? DETAILS[key] : null;
      if (!entry || !modal || !modalTitle || !modalBody) return;

      modalTitle.textContent = entry.title;
      modalBody.replaceChildren();

      const summaryEl = document.createElement("p");
      summaryEl.textContent = entry.summary;
      summaryEl.style.color = "#c1bfe3";
      summaryEl.style.fontWeight = "600";

      const listEl = document.createElement("ul");
      entry.points.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        listEl.appendChild(li);
      });

      modalBody.append(summaryEl, listEl);
      modal.showModal();
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener("click", () => modal.close());
    modal.addEventListener("click", (event) => {
      if (event.target === modal) modal.close();
    });
  }

  // Contact form -> opens pre-filled mailto
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(contactForm);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const subject = String(data.get("subject") || "").trim() || "Portfolio Inquiry";
      const message = String(data.get("message") || "").trim();

      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailto = `mailto:sabareeshwaran17@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      formStatus.textContent = "Opening your email client to send this message to sabareeshwaran17@gmail.com.";
    });
  }
})();
