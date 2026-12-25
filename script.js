(() => {
  const IMAGES = [
    {
      title: "Misty Pine Ridge",
      category: "Nature",
      desc: "Early morning fog rolling across evergreen mountain peaks.",
      url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
      thumb: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=700&q=75",
    },
    {
      title: "Emerald Forest Path",
      category: "Nature",
      desc: "Sunlight filtering gently through a quiet woodland trail.",
      url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
      thumb: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=700&q=75",
    },
    {
      title: "Alpine Lake Mirror",
      category: "Nature",
      desc: "Still mountain water reflecting snow-dusted summits at dusk.",
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      thumb: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=700&q=75",
    },
    {
      title: "Glass Atrium Lines",
      category: "Architecture",
      desc: "Repeating steel and glass geometry framed against the sky.",
      url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      thumb: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=700&q=75",
    },
    {
      title: "Concrete Courtyard",
      category: "Architecture",
      desc: "Clean brutalist planes carved by warm afternoon light.",
      url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80",
      thumb: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=700&q=75",
    },
    {
      title: "Spiral Staircase",
      category: "Architecture",
      desc: "Symmetrical curved steps ascending toward natural daylight.",
      url: "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?auto=format&fit=crop&w=1200&q=80",
      thumb: "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?auto=format&fit=crop&w=700&q=75",
    },
    {
      title: "Golden Coastline",
      category: "Travel",
      desc: "Waves meeting dramatic cliffs under a warm sunset glow.",
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
      thumb: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=700&q=75",
    },
    {
      title: "Lanterns at Twilight",
      category: "Travel",
      desc: "Evening lights illuminating a historic narrow alley.",
      url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
      thumb: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=700&q=75",
    },
    {
      title: "Desert Dunes",
      category: "Travel",
      desc: "Sweeping ridges sculpted by wind across open sand.",
      url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=80",
      thumb: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=700&q=75",
    },
    {
      title: "Pastel Horizon",
      category: "Minimal",
      desc: "Soft gradients where calm sea blends into a pale sky.",
      url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
      thumb: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=75",
    },
    {
      title: "Quiet Shadow Play",
      category: "Minimal",
      desc: "Crisp geometric sunlight falling across a minimalist wall.",
      url: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80",
      thumb: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=700&q=75",
    },
    {
      title: "Ceramic Calm",
      category: "Minimal",
      desc: "Understated still life with muted tones and soft textures.",
      url: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1200&q=80",
      thumb: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=700&q=75",
    },
  ];

  const THEME_KEY = "codealpha_gallery_theme";

  const galleryGrid = document.getElementById("galleryGrid");
  const filterBar = document.getElementById("filterBar");
  const galleryCount = document.getElementById("galleryCount");
  const themeToggleBtn = document.getElementById("themeToggle");

  const lightbox = document.getElementById("lightbox");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxCategory = document.getElementById("lightboxCategory");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  let activeCategory = "All";
  let filteredImages = IMAGES;
  let currentIndex = 0;
  let lastFocusedEl = null;

  initTheme();
  renderGallery();

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const preferred =
      saved ||
      (window.matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark");
    document.documentElement.setAttribute("data-theme", preferred);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
  }

  function createFallbackDataUri(title) {
    const safeTitle = String(title).replaceAll("&", "&amp;").replaceAll("<", "&lt;");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#312e81"/>
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#g)"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#e2e8f0" font-family="sans-serif" font-size="28">${safeTitle}</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function renderGallery() {
    filteredImages =
      activeCategory === "All"
        ? IMAGES
        : IMAGES.filter((item) => item.category === activeCategory);

    galleryGrid.innerHTML = "";
    galleryCount.textContent = `${filteredImages.length} ${
      filteredImages.length === 1 ? "photo" : "photos"
    }`;

    filteredImages.forEach((item, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "gallery-card";
      card.style.animationDelay = `${index * 35}ms`;
      card.setAttribute("aria-label", `View ${item.title} (${item.category})`);

      const img = document.createElement("img");
      img.src = item.thumb;
      img.alt = `${item.title} — ${item.desc}`;
      img.loading = "lazy";
      img.addEventListener("error", () => {
        img.src = createFallbackDataUri(item.title);
      });

      const overlay = document.createElement("div");
      overlay.className = "card-overlay";

      const title = document.createElement("span");
      title.className = "card-title";
      title.textContent = item.title;

      const category = document.createElement("span");
      category.className = "card-category";
      category.textContent = item.category;

      overlay.append(title, category);
      card.append(img, overlay);
      card.addEventListener("click", () => openLightbox(index));
      galleryGrid.appendChild(card);
    });
  }

  function openLightbox(index) {
    lastFocusedEl = document.activeElement;
    currentIndex = index;
    updateLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % filteredImages.length;
    updateLightbox();
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    updateLightbox();
  }

  function updateLightbox() {
    const item = filteredImages[currentIndex];
    if (!item) return;

    lightboxImage.onerror = () => {
      lightboxImage.src = createFallbackDataUri(item.title);
    };
    lightboxImage.src = item.url;
    lightboxImage.alt = `${item.title} — ${item.desc}`;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.desc;
    lightboxCategory.textContent = item.category;
    lightboxCounter.textContent = `${currentIndex + 1} / ${filteredImages.length}`;
  }

  filterBar.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) return;

    activeCategory = btn.dataset.category;
    filterBar.querySelectorAll(".filter-btn").forEach((el) => {
      const isSelected = el === btn;
      el.classList.toggle("active", isSelected);
      el.setAttribute("aria-selected", String(isSelected));
    });

    renderGallery();
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxBackdrop.addEventListener("click", closeLightbox);
  lightboxNext.addEventListener("click", showNext);
  lightboxPrev.addEventListener("click", showPrev);
  themeToggleBtn.addEventListener("click", toggleTheme);

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;

    if (event.key === "Escape") {
      closeLightbox();
    } else if (event.key === "ArrowRight") {
      showNext();
    } else if (event.key === "ArrowLeft") {
      showPrev();
    }
  });
})();
