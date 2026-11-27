document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;

  // Theme Toggle (thin SVG sun/moon + localStorage)
  const SUN_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  const MOON_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  const savedTheme = localStorage.getItem("theme") || "dark";
  body.setAttribute("data-theme", savedTheme);

  const toggleBtn = document.querySelector(".theme-toggle");
  function syncToggleIcon(theme) {
    if (!toggleBtn) return;
    toggleBtn.innerHTML = theme === "dark" ? SUN_SVG : MOON_SVG;
    toggleBtn.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
    );
  }
  syncToggleIcon(savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const next = body.getAttribute("data-theme") === "dark" ? "light" : "dark";
      body.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      syncToggleIcon(next);
    });
  }

  // Active nav highlight
  const page = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".header .h1").forEach((link) => {
    const href = (link.getAttribute("href") || "").toLowerCase();
    if (href === page || (page === "" && href === "index.html")) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  // Projects category filter tabs
  const filterPills = document.querySelectorAll(".filter-pill");
  const projectCards = document.querySelectorAll(".project-card");

  if (filterPills.length && projectCards.length) {
    filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const cat = pill.dataset.filter || "all";
        filterPills.forEach((p) => p.classList.toggle("active", p === pill));
        projectCards.forEach((card) => {
          const cats = (card.dataset.category || "").split(",").map((s) => s.trim());
          card.classList.toggle("is-hidden", cat !== "all" && !cats.includes(cat));
        });
      });
    });
  }

  // Things I Love archive filter tabs
  const archiveTabs = document.querySelectorAll(".archive-tab");
  const archiveSections = document.querySelectorAll(".archive-section");

  if (archiveTabs.length && archiveSections.length) {
    archiveTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.group || "all";
        archiveTabs.forEach((t) => t.classList.toggle("active", t === tab));
        archiveSections.forEach((sec) => {
          const groups = (sec.dataset.group || "").split(",").map((s) => s.trim());
          sec.classList.toggle("is-hidden", target !== "all" && !groups.includes(target));
        });
      });
    });
  }

  // Project / Hackathon details modal
  const modal = document.getElementById("projectModal");
  if (!modal) return;

  const modalClose = document.getElementById("modalClose");
  const modalImage = document.getElementById("modalImage");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalTech = document.getElementById("modalTech");
  const modalPrimaryBtn = document.getElementById("modalButton");
  const modalGithubBtn = document.getElementById("modalGithubButton");

  function openModal(card) {
    const { title, description, image, tech, github, link } = card.dataset;

    modalTitle.textContent = title || "";
    modalDescription.textContent = description || "";

    if (image) {
      modalImage.src = image;
      modalImage.alt = title || "";
      modalImage.parentElement.style.display = "block";
    } else {
      modalImage.parentElement.style.display = "none";
    }

    if (tech) {
      modalTech.textContent = tech
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .join(" · ");
      modalTech.style.display = "block";
    } else {
      modalTech.style.display = "none";
    }

    if (link && github) {
      modalPrimaryBtn.href = link;
      modalPrimaryBtn.textContent = "Visit site ↗";
      modalPrimaryBtn.classList.remove("hidden");
      if (modalGithubBtn) {
        modalGithubBtn.href = github;
        modalGithubBtn.textContent = "Source on GitHub ↗";
        modalGithubBtn.classList.remove("hidden");
      }
    } else if (link) {
      modalPrimaryBtn.href = link;
      modalPrimaryBtn.textContent = "Visit site ↗";
      modalPrimaryBtn.classList.remove("hidden");
      if (modalGithubBtn) modalGithubBtn.classList.add("hidden");
    } else if (github) {
      modalPrimaryBtn.href = github;
      modalPrimaryBtn.textContent = "View on GitHub ↗";
      modalPrimaryBtn.classList.remove("hidden");
      if (modalGithubBtn) modalGithubBtn.classList.add("hidden");
    } else {
      modalPrimaryBtn.classList.add("hidden");
      if (modalGithubBtn) modalGithubBtn.classList.add("hidden");
    }

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }

  projectCards.forEach((card) => {
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.addEventListener("click", (e) => {
      e.preventDefault();
      openModal(card);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(card);
      }
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) closeModal();
  });
});
