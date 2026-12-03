/* ===== Колония Роанок — логика таймлайна (ванильный JS) ===== */

(function () {
  "use strict";

  const timelineEl = document.getElementById("timeline");
  const filtersEl  = document.getElementById("filters");
  const modal      = document.getElementById("modal");
  const modalDate    = document.getElementById("modalDate");
  const modalTitle   = document.getElementById("modalTitle");
  const modalBadge   = document.getElementById("modalBadge");
  const modalDetails = document.getElementById("modalDetails");
  const modalFact    = document.getElementById("modalFact");
  const btnPrev    = document.getElementById("modalPrev");
  const btnNext    = document.getElementById("modalNext");

  let activeCategory = "all";
  let currentId = null;

  /* --- Рендер фильтров --- */
  function renderFilters() {
    const catDefs = Object.entries(CATEGORIES);
    const makeBtn = (key, label, color, icon) => {
      const b = document.createElement("button");
      b.className = "filter-btn";
      b.dataset.cat = key;
      b.textContent = (icon ? icon + " " : "") + label;
      if (key === "all") {
        b.classList.add("active");
        b.style.background = "var(--accent)";
      }
      b.addEventListener("click", () => setCategory(key, color));
      return b;
    };
    filtersEl.appendChild(makeBtn("all", "Все события", "var(--accent)", "🕯"));
    catDefs.forEach(([key, def]) => filtersEl.appendChild(makeBtn(key, def.label, def.color, def.icon)));
  }

  function setCategory(key, color) {
    activeCategory = key;
    filtersEl.querySelectorAll(".filter-btn").forEach(b => {
      const isActive = b.dataset.cat === key;
      b.classList.toggle("active", isActive);
      b.style.background = isActive ? (key === "all" ? "var(--accent)" : CATEGORIES[key].color) : "var(--bg-card)";
      b.style.color = isActive ? "#0b0f14" : "";
    });
    document.querySelectorAll(".event").forEach(card => {
      card.classList.toggle("hidden", key !== "all" && card.dataset.cat !== key);
    });
  }

  /* --- Рендер карточек таймлайна --- */
  function renderTimeline() {
    TIMELINE_EVENTS.forEach((ev, i) => {
      const cat = CATEGORIES[ev.category];
      const card = document.createElement("article");
      card.className = "event";
      card.dataset.cat = ev.category;
      card.dataset.id = ev.id;
      card.style.borderLeftColor = cat.color;
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-haspopup", "dialog");
      card.setAttribute("aria-label", ev.date + ": " + ev.title + ". Открыть подробности.");

      card.innerHTML =
        '<span class="event__marker" style="border-color:' + cat.color + '">' + cat.icon + "</span>" +
        '<p class="event__year" style="color:' + cat.color + '">' + ev.year + "</p>" +
        '<h3 class="event__title">' + ev.title + "</h3>" +
        '<p class="event__text">' + ev.short + "</p>" +
        '<span class="event__hint">Подробнее</span>';

      card.addEventListener("click", () => openModal(ev.id));
      card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(ev.id); }
      });
      timelineEl.appendChild(card);

      // stagger-задержка входа
      card.dataset.delay = String((i % 4) * 60);
    });
    observeCards();
  }

  /* --- Появление карточек при прокрутке --- */
  function observeCards() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".event").forEach(c => c.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const card = entry.target;
          setTimeout(() => card.classList.add("visible"), Number(card.dataset.delay || 0));
          io.unobserve(card);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".event").forEach(c => io.observe(c));
  }

  /* --- Модальное окно --- */
  function openModal(id) {
    const ev = TIMELINE_EVENTS.find(e => e.id === id);
    if (!ev) return;
    currentId = id;
    const cat = CATEGORIES[ev.category];

    modalDate.textContent  = ev.date;
    modalTitle.textContent = ev.title;
    modalBadge.textContent = cat.icon + " " + cat.label;
    modalBadge.style.background = cat.color;

    modalDetails.innerHTML = "";
    ev.details.forEach(text => {
      const li = document.createElement("li");
      li.textContent = text;
      modalDetails.appendChild(li);
    });

    modalFact.textContent = "★ " + ev.facts;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".modal__card").scrollTop = 0;
    modal.querySelector(".modal__close").focus();

    const visible = visibleEvents();
    btnPrev.disabled = visible.indexOf(id) === 0;
    btnNext.disabled = visible.indexOf(id) === visible.length - 1;
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    const card = document.querySelector('.event[data-id="' + currentId + '"]');
    if (card) card.focus();
  }

  function visibleEvents() {
    const list = activeCategory === "all"
      ? TIMELINE_EVENTS
      : TIMELINE_EVENTS.filter(e => e.category === activeCategory);
    return list.map(e => e.id);
  }

  function step(dir) {
    const visible = visibleEvents();
    const idx = visible.indexOf(currentId);
    const nextId = visible[idx + dir];
    if (nextId) openModal(nextId);
  }

  /* --- Обработчики --- */
  modal.addEventListener("click", e => { if (e.target.hasAttribute("data-close")) closeModal(); });
  btnPrev.addEventListener("click", () => step(-1));
  btnNext.addEventListener("click", () => step(1));

  document.addEventListener("keydown", e => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft")  step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  /* --- Фоновые «звёзды» (атмосфера) --- */
  function drawStars() {
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "position:fixed;inset:0;z-index:-1;pointer-events:none;";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    let stars = [];
    function resize() {
      canvas.width  = innerWidth;
      canvas.height = innerHeight;
      stars = Array.from({ length: 130 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.7,
        r: Math.random() * 1.2 + 0.3,
        p: Math.random() * Math.PI * 2,
        s: Math.random() * 0.02 + 0.005
      }));
    }
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      stars.forEach(st => {
        if (!reduced) st.p += st.s;
        const a = 0.25 + Math.abs(Math.sin(st.p)) * 0.55;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(216,226,236," + a.toFixed(2) + ")";
        ctx.fill();
      });
      requestAnimationFrame(tick);
    }
    resize();
    addEventListener("resize", resize);
    tick();
  }

  /* --- Старт --- */
  renderFilters();
  renderTimeline();
  drawStars();
})();
