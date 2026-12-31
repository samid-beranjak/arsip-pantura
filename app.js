/* Arsip Pantura — Logika Interaktif (Vanilla JS, ringan, tanpa framework) */
// === KONEKSI GOOGLE SHEETS ARSIP PANTURA ===
const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSvfkqeUzyL2tSz81YLjzczOV8ZK_ANOR4N61-U0_BaK6-jaHg_40w19eDQo4e7gvBpT2xR2veFxTYy/pub?gid=0&single=true&output=csv";

async function loadArsipFromSheet() {
  try {
    const res = await fetch(SHEET_CSV_URL);
    if (!res.ok) throw new Error("Gagal mengambil CSV");
    const csvText = await res.text();
    const rows = parseCSV(csvText);

    // Hanya ambil baris yang punya nama & status 'aktif' (atau dikosongkan)
    return rows.filter(item => item.nama && (!item.status || item.status.toLowerCase() === "aktif"));
  } catch (err) {
    console.warn("Gagal memuat Google Sheets, menggunakan data lokal:", err);
    return null;
  }
}

function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 2) return [];
  const headers = splitCSVLine(lines[0]).map(h => h.trim().toLowerCase());
  return lines.slice(1).map(line => {
    const values = splitCSVLine(line);
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = values[i] ? values[i].trim() : "";
    });
    return obj;
  });
}

function splitCSVLine(line) {
  const result = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === "," && !inQuotes) {
      result.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current);
  return result;
}


(function () {
  "use strict";

  const STORAGE_KEY = "arsip_pantura_custom_items_v1";
  const cities = window.ARSIP_CITIES || [];
  const types = window.ARSIP_TYPES || [];
  const spotlights = window.ARSIP_SPOTLIGHTS || [];

  function loadCustomItems() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCustomItems(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // Abaikan jika penyimpanan penuh atau diblokir
    }
  }

  let customItems = loadCustomItems();
  let allItems = [...customItems, ...window.ARSIP_ITEMS];

  // State UI
  const state = {
    view: "arsip",
    city: "all",
    type: "all",
    genre: "all",
    query: "",
    mode: "grid",
    spotlightIdx: 0,
    spotlightPaused: false,
    toolTab: "daftar",
    dialogItemId: null,
    dialogTlCat: "all",
    dialogTlOrder: "desc"
  };

  // Helper aman dari XSS
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getItemById(id) {
    return allItems.find((item) => item.id === id) || null;
  }

  function getGenres() {
    const set = new Set();
    allItems.forEach((item) => {
      String(item.genre || "")
        .split("/")
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((g) => set.add(g));
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b, "id"));
  }

  // Fallback progressive enhancement untuk View Transitions
  function withViewTransition(fn) {
    const prefersReduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !prefersReduce) {
      document.startViewTransition(() => fn());
    } else {
      fn();
    }
  }

  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2800);
  }

  // ==================== POPULATE SELECTS ====================
  function populateSelectOptions() {
    const typeSelect = document.getElementById("filter-type");
    const genreSelect = document.getElementById("filter-genre");
    const citySelect = document.getElementById("filter-city");
    const tlCitySelect = document.getElementById("tl-city-filter");
    const formTypeSelect = document.getElementById("d-type");
    const formCitySelects = [
      document.getElementById("d-city"),
      document.getElementById("epk-city"),
      document.getElementById("pr-city")
    ];

    if (typeSelect) {
      typeSelect.innerHTML = `<option value="all">Semua Kategori</option>` +
        types.map((t) => `<option value="${esc(t.id)}">${esc(t.id)}</option>`).join("");
    }

    if (genreSelect) {
      const current = state.genre;
      genreSelect.innerHTML = `<option value="all">Semua Genre / Medium</option>` +
        getGenres().map((g) => `<option value="${esc(g)}">${esc(g)}</option>`).join("");
      genreSelect.value = getGenres().includes(current) ? current : "all";
    }

    if (citySelect) {
      citySelect.innerHTML = `<option value="all">Semua Wilayah</option>` +
        cities.map((c) => `<option value="${esc(c.id)}">${esc(c.label)}</option>`).join("");
    }

    if (tlCitySelect) {
      tlCitySelect.innerHTML = `<option value="all">Semua Wilayah</option>` +
        cities.map((c) => `<option value="${esc(c.id)}">${esc(c.label)}</option>`).join("");
    }

    if (formTypeSelect) {
      formTypeSelect.innerHTML = types.map((t) => `<option value="${esc(t.id)}">${esc(t.id)}</option>`).join("");
    }

    formCitySelects.forEach((sel) => {
      if (!sel) return;
      sel.innerHTML = cities.map((c) => `<option value="${esc(c.id)}">${esc(c.label)}</option>`).join("");
    });
  }

  // ==================== HERO STATS & CORRIDOR ====================
  function renderHeroStats() {
    const el = document.getElementById("hero-total-stats");
    if (!el) return;
    el.textContent = `${allItems.length} Entri · ${cities.length} Kota · ${types.length} Kategori`;
  }

  function renderCorridorNodes() {
    const container = document.getElementById("corridor-nodes");
    if (!container) return;

    const nodes = [
      { id: "all", code: "ALL", km: "JALUR", label: "Semua Kota", count: allItems.length },
      ...cities.map((c) => ({
        id: c.id,
        code: c.code,
        km: c.km,
        label: c.label,
        count: allItems.filter((item) => item.city === c.id).length
      }))
    ];

    container.innerHTML = nodes.map((n) => `
      <button type="button" class="corridor-node" data-city="${esc(n.id)}" aria-pressed="${state.city === n.id}">
        <span class="corridor-node-top">
          <span class="corridor-dot" aria-hidden="true"></span>
          <span>${esc(n.code)} · ${esc(n.km)}</span>
        </span>
        <span class="corridor-node-name">${esc(n.label)}</span>
        <span class="corridor-node-count">${n.count} entri</span>
      </button>
    `).join("");

    container.querySelectorAll(".corridor-node").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.city = btn.dataset.city;
        const citySelect = document.getElementById("filter-city");
        if (citySelect) citySelect.value = state.city;
        renderCorridorNodes();
        withViewTransition(renderDirectory);
      });
    });
  }

  // ==================== TYPE QUICK CHIPS ====================
  function renderTypeStrip() {
    const strip = document.getElementById("type-strip");
    if (!strip) return;

    const pills = [
      { id: "all", label: "Semua", count: allItems.length },
      ...types.map((t) => ({
        id: t.id,
        label: t.short,
        count: allItems.filter((i) => i.type === t.id).length
      }))
    ];

    strip.innerHTML = pills.map((p) => `
      <button type="button" class="chip-btn" data-type="${esc(p.id)}" aria-pressed="${state.type === p.id}">
        ${esc(p.label)}<span class="chip-count">${p.count}</span>
      </button>
    `).join("");

    strip.querySelectorAll(".chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.type = btn.dataset.type;
        const typeSelect = document.getElementById("filter-type");
        if (typeSelect) typeSelect.value = state.type;
        renderTypeStrip();
        withViewTransition(renderDirectory);
      });
    });
  }

  // ==================== SPOTLIGHT CAROUSEL ====================
  let spotlightTimer = null;

  function renderSpotlight() {
    if (!spotlights.length) return;
    const s = spotlights[state.spotlightIdx % spotlights.length];
    const mediaEl = document.getElementById("spotlight-media");
    const kindEl = document.getElementById("spotlight-kind");
    const dateEl = document.getElementById("spotlight-date");
    const titleEl = document.getElementById("spotlight-title");
    const descEl = document.getElementById("spotlight-desc");
    const counterEl = document.getElementById("spotlight-counter");
    const openBtn = document.getElementById("spotlight-open-btn");
    const creditBtn = document.getElementById("spotlight-credit-btn");

    if (mediaEl) {
      mediaEl.innerHTML = `<img src="${esc(s.image)}" alt="${esc(s.title)}" loading="eager">`;
    }
    if (kindEl) kindEl.textContent = s.kind;
    if (dateEl) dateEl.textContent = s.date;
    if (titleEl) titleEl.textContent = s.title;
    if (descEl) descEl.textContent = s.desc;
    if (counterEl) {
      counterEl.textContent = `${String(state.spotlightIdx + 1).padStart(2, "0")} / ${String(spotlights.length).padStart(2, "0")}`;
    }
    if (openBtn) {
      openBtn.onclick = () => openProfileDialog(s.id);
    }
    if (creditBtn) {
      creditBtn.textContent = s.creditLabel || "";
      creditBtn.hidden = !s.creditLabel;
      creditBtn.onclick = () => {
        if (s.creditId) openProfileDialog(s.creditId);
      };
    }
  }

  function stepSpotlight(delta) {
    state.spotlightIdx = (state.spotlightIdx + delta + spotlights.length) % spotlights.length;
    renderSpotlight();
  }

  function restartSpotlightTimer() {
    clearInterval(spotlightTimer);
    if (state.spotlightPaused) return;
    const prefersReduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduce) return;
    spotlightTimer = setInterval(() => {
      if (state.view === "arsip" && !document.hidden) {
        stepSpotlight(1);
      }
    }, 6500);
  }

  // ==================== FILTERING & DIRECTORY ====================
  function getFilteredItems() {
    const q = state.query.trim().toLowerCase();
    return allItems.filter((item) => {
      if (state.city !== "all" && item.city !== state.city) return false;
      if (state.type !== "all" && item.type !== state.type) return false;
      if (state.genre !== "all") {
        const gText = String(item.genre || "").toLowerCase();
        if (!gText.includes(state.genre.toLowerCase())) return false;
      }
      if (q) {
        const hay = [
          item.code,
          item.name,
          item.type,
          item.city,
          item.genre,
          item.summary,
          item.photographerName || ""
        ].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function buildPosterHTML(item) {
    const initials = item.name
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0] || "")
      .join("")
      .toUpperCase();
    const tone = item.posterTone || "sand";
    const sub = item.posterLabel || `${item.type} · ${item.since || "Arsip"}`;
    return `
      <div class="poster-cover" data-tone="${esc(tone)}" aria-hidden="true">
        <div class="poster-top">
          <span>${esc(item.city)}</span>
          <span>${esc(item.since || "—")}</span>
        </div>
        <div class="poster-monogram">${esc(initials)}</div>
        <div class="poster-sub">
          <span>${esc(sub)}</span>
          <span>↗</span>
        </div>
      </div>
    `;
  }

  function renderDirectory() {
    const container = document.getElementById("directory-container");
    const countEl = document.getElementById("results-count");
    const emptyEl = document.getElementById("empty-state");
    const resetBtn = document.getElementById("reset-filters-btn");
    if (!container) return;

    const filtered = getFilteredItems();
    const hasActiveFilter = state.city !== "all" || state.type !== "all" || state.genre !== "all" || state.query.trim() !== "";

    if (resetBtn) resetBtn.hidden = !hasActiveFilter;
    if (countEl) {
      countEl.textContent = `Menampilkan ${filtered.length} dari ${allItems.length} entri${state.city !== "all" ? ` · ${state.city}` : ""}`;
    }

    if (filtered.length === 0) {
      container.innerHTML = "";
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;

    if (state.mode === "grid") {
      container.className = "archive-grid";
      container.innerHTML = filtered.map((item) => {
        const media = item.image
          ? `<img src="${esc(item.image)}" alt="${esc(item.imageAlt || item.name)}" loading="lazy">`
          : buildPosterHTML(item);
        const draftBadge = item.isDraft ? `<span class="card-draft-tag">Draf Lokal</span>` : `<span>${esc(item.since || "—")}</span>`;
        return `
          <button type="button" class="archive-card" style="view-transition-name: item-${esc(item.id)}" data-id="${esc(item.id)}" aria-label="Buka profil ${esc(item.name)} (${esc(item.type)}, ${esc(item.city)})">
            <div class="card-media">
              ${media}
              <span class="card-code">${esc(item.code)}</span>
            </div>
            <div class="card-body">
              <div class="card-meta-top">
                <span class="card-type">${esc(item.type)}</span>
                ${draftBadge}
              </div>
              <h3 class="card-title">${esc(item.name)}</h3>
              <p class="card-genre">${esc(item.genre)}</p>
              <div class="card-footer">
                <span class="card-city">${esc(item.city)}</span>
                <span>${item.photographerName ? `Foto: ${esc(item.photographerName)}` : "Lihat arsip →"}</span>
              </div>
            </div>
          </button>
        `;
      }).join("");
    } else {
      container.className = "archive-index";
      const header = `
        <div class="index-header" aria-hidden="true">
          <span>Indeks</span>
          <span>Nama Entitas</span>
          <span>Kategori</span>
          <span>Genre / Medium</span>
          <span>Wilayah</span>
          <span style="text-align:end">Aktif</span>
        </div>
      `;
      const rows = filtered.map((item) => `
        <button type="button" class="index-row" style="view-transition-name: item-${esc(item.id)}" data-id="${esc(item.id)}">
          <span class="mono" style="font-size:0.74rem;color:var(--ink-muted)">${esc(item.code)}</span>
          <span class="index-title">${esc(item.name)}${item.isDraft ? ' <span class="card-draft-tag" style="font-size:0.7rem">(Draf)</span>' : ""}</span>
          <span class="index-sub">${esc(item.type)}</span>
          <span class="index-sub">${esc(item.genre)}</span>
          <span class="index-sub" style="font-weight:600;color:var(--ink)">${esc(item.city)}</span>
          <span class="index-year">${esc(item.since || "—")}</span>
        </button>
      `).join("");
      container.innerHTML = header + rows;
    }

    container.querySelectorAll("[data-id]").forEach((el) => {
      el.addEventListener("click", () => openProfileDialog(el.dataset.id));
    });
  }

  function resetAllFilters() {
    state.city = "all";
    state.type = "all";
    state.genre = "all";
    state.query = "";
    const searchInput = document.getElementById("search-input");
    const typeSelect = document.getElementById("filter-type");
    const genreSelect = document.getElementById("filter-genre");
    const citySelect = document.getElementById("filter-city");
    if (searchInput) searchInput.value = "";
    if (typeSelect) typeSelect.value = "all";
    if (genreSelect) genreSelect.value = "all";
    if (citySelect) citySelect.value = "all";
    renderCorridorNodes();
    renderTypeStrip();
    withViewTransition(renderDirectory);
  }

  // ==================== PROFILE DETAIL DIALOG ====================
  const dialog = document.getElementById("profile-dialog");

  function openProfileDialog(id) {
    const item = getItemById(id);
    if (!item || !dialog) return;
    state.dialogItemId = item.id;
    state.dialogTlCat = "all";
    state.dialogTlOrder = "desc";
    renderDialogContent(item);
    if (!dialog.open) {
      dialog.showModal();
    }
    const content = document.getElementById("dialog-content");
    if (content) content.scrollTop = 0;
  }

  function renderDialogTimeline(item) {
    const list = Array.isArray(item.timeline) ? [...item.timeline] : [];
    const filtered = list.filter((ev) => state.dialogTlCat === "all" || ev.category === state.dialogTlCat);
    filtered.sort((a, b) => {
      const ya = parseInt(a.date, 10) || 0;
      const yb = parseInt(b.date, 10) || 0;
      return state.dialogTlOrder === "desc" ? yb - ya : ya - yb;
    });

    if (filtered.length === 0) {
      return `<p class="field-hint">Belum ada peristiwa di kategori ini.</p>`;
    }

    return filtered.map((ev) => `
      <div class="detail-tl-item">
        <div class="detail-tl-meta">
          <span>${esc(ev.date)}</span>
          <span class="detail-tl-cat">${esc(ev.category)}</span>
        </div>
        <p class="detail-tl-title">${esc(ev.title)}</p>
        <p class="detail-tl-desc">${esc(ev.desc)}</p>
        ${ev.source ? `<details class="detail-tl-source"><summary>Sumber catatan</summary><p>${esc(ev.source)}</p></details>` : ""}
      </div>
    `).join("");
  }

  function renderDialogContent(item) {
    const crumbs = document.getElementById("dialog-crumbs");
    const content = document.getElementById("dialog-content");
    if (!content) return;

    if (crumbs) {
      crumbs.textContent = `${item.code} · ${item.type} · ${item.city}`;
    }

    const mediaHTML = item.image
      ? `<img src="${esc(item.image)}" alt="${esc(item.imageAlt || item.name)}">`
      : buildPosterHTML(item);

    const creditHTML = item.photographerName
      ? (item.photographerId
          ? `<p class="detail-credit">Kredit foto: <button type="button" class="link-inline" data-open-id="${esc(item.photographerId)}">${esc(item.photographerName)}</button></p>`
          : `<p class="detail-credit">Kredit foto: ${esc(item.photographerName)}</p>`)
      : "";

    const bioHTML = (item.bio || [item.summary]).map((p) => `<p>${esc(p)}</p>`).join("");

    const rosterList = item.members || item.specs || [];
    const rosterTitle = item.members ? "Anggota / Personel" : "Spesifikasi & Program";
    const rosterSection = rosterList.length
      ? `
        <div class="detail-section">
          <h2>${esc(rosterTitle)}</h2>
          <ul class="clean-list">
            ${rosterList.map((m) => `<li><span class="list-primary">${esc(m.name)}</span><span class="list-secondary">${esc(m.role)}</span></li>`).join("")}
          </ul>
        </div>
      `
      : "";

    const worksSection = (item.works && item.works.length)
      ? `
        <div class="sidebar-card">
          <h2>Diskografi / Karya &amp; Edisi</h2>
          <ul class="clean-list">
            ${item.works.map((w) => `<li><span class="list-primary">${esc(w.title)}<br><small style="font-weight:400;color:var(--ink-muted)">${esc(w.note || "")}</small></span><span class="list-secondary mono">${esc(w.format)}<br>${esc(w.year)}</span></li>`).join("")}
          </ul>
        </div>
      `
      : "";

    const tlCats = Array.from(new Set((item.timeline || []).map((t) => t.category)));
    const tlSection = (item.timeline && item.timeline.length)
      ? `
        <div class="detail-section">
          <h2>Linimasa Arsip (${item.timeline.length} peristiwa)</h2>
          <div class="detail-tl-toolbar">
            <div class="select-wrap">
              <select id="dlg-tl-cat" aria-label="Saring kategori linimasa">
                <option value="all">Semua peristiwa</option>
                ${tlCats.map((c) => `<option value="${esc(c)}" ${state.dialogTlCat === c ? "selected" : ""}>${esc(c)}</option>`).join("")}
              </select>
            </div>
            <div class="select-wrap">
              <select id="dlg-tl-order" aria-label="Urutan linimasa">
                <option value="desc" ${state.dialogTlOrder === "desc" ? "selected" : ""}>Terbaru dulu</option>
                <option value="asc" ${state.dialogTlOrder === "asc" ? "selected" : ""}>Terlama dulu</option>
              </select>
            </div>
          </div>
          <div id="dlg-tl-list">${renderDialogTimeline(item)}</div>
        </div>
      `
      : "";

    const connectedItems = (item.relatedIds || []).map(getItemById).filter(Boolean);
    const connectedSection = connectedItems.length
      ? `
        <div class="sidebar-card">
          <h2>Terhubung Dalam Ekosistem</h2>
          <div class="connected-links">
            ${connectedItems.map((rel) => `<button type="button" class="connect-chip" data-open-id="${esc(rel.id)}">${esc(rel.name)} <span style="opacity:0.6">· ${esc(rel.city)}</span></button>`).join("")}
          </div>
        </div>
      `
      : "";

    const contactSection = (item.contacts && item.contacts.length)
      ? `
        <div class="sidebar-card">
          <h2>Tautan &amp; Kontak</h2>
          <ul class="clean-list">
            ${item.contacts.map((c) => `<li><span class="list-primary">${esc(c.label)}</span><span class="list-secondary">${esc(c.value)}</span></li>`).join("")}
          </ul>
          ${item.promoterNote ? `<p class="field-hint" style="margin-block-start:0.75rem">${esc(item.promoterNote)}</p>` : ""}
        </div>
      `
      : "";

    content.innerHTML = `
      <div class="detail-hero">
        <div>
          <div class="detail-media">${mediaHTML}</div>
          ${creditHTML}
        </div>
        <div>
          <div class="detail-kicker">
            <span>${esc(item.code)}</span>
            <span>·</span>
            <span>${esc(item.type)}</span>
            <span>·</span>
            <span>Sejak ${esc(item.since || "—")}</span>
          </div>
          <h1 class="detail-title" id="dialog-title">${esc(item.name)}</h1>
          <div class="detail-tags">
            <span class="tag tag-accent">${esc(item.city)}</span>
            <span class="tag">${esc(item.genre)}</span>
            ${item.roster ? `<span class="tag">Terverifikasi Kurator</span>` : ""}
            ${item.isDraft ? `<span class="tag" style="color:var(--signal)">Draf Lokal</span>` : ""}
          </div>
          <p class="detail-summary">${esc(item.summary)}</p>
          <div class="detail-quick-actions">
            <button type="button" class="btn-primary btn-compact" id="dlg-copy-ref">Salin Rujukan</button>
            <button type="button" class="btn-subtle btn-compact" id="dlg-suggest-update">Perbarui Halaman Ini →</button>
          </div>
        </div>
      </div>

      <div class="detail-grid">
        <div>
          <div class="detail-section detail-bio">
            <h2>Biografi / Tentang</h2>
            ${bioHTML}
          </div>
          ${rosterSection}
          ${tlSection}
        </div>
        <aside>
          ${worksSection}
          ${connectedSection}
          ${contactSection}
          <p class="field-hint mono" style="font-size:0.7rem">Terakhir diperiksa: ${esc(item.updated || "2026")}</p>
        </aside>
      </div>
    `;

    // Bind cross-profile links
    content.querySelectorAll("[data-open-id]").forEach((btn) => {
      btn.addEventListener("click", () => openProfileDialog(btn.dataset.openId));
    });

    // Timeline filters inside dialog
    const catSel = content.querySelector("#dlg-tl-cat");
    const ordSel = content.querySelector("#dlg-tl-order");
    const tlList = content.querySelector("#dlg-tl-list");
    if (catSel && tlList) {
      catSel.addEventListener("change", () => {
        state.dialogTlCat = catSel.value;
        tlList.innerHTML = renderDialogTimeline(item);
      });
    }
    if (ordSel && tlList) {
      ordSel.addEventListener("change", () => {
        state.dialogTlOrder = ordSel.value;
        tlList.innerHTML = renderDialogTimeline(item);
      });
    }

    // Copy reference citation
    const copyBtn = content.querySelector("#dlg-copy-ref");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const refText = `${item.name} (${item.code}) — ${item.type}, ${item.city}. Arsip Pantura.`;
        copyText(refText, "Rujukan arsip berhasil disalin.");
      });
    }

    // Jump to correction form pre-filled
    const updBtn = content.querySelector("#dlg-suggest-update");
    if (updBtn) {
      updBtn.addEventListener("click", () => {
        dialog.close();
        switchView("alat");
        switchToolTab("rilis");
        const targetInput = document.getElementById("r-target");
        const kindSelect = document.getElementById("r-kind");
        if (kindSelect) kindSelect.value = "Koreksi / Pembaruan Profil";
        if (targetInput) {
          targetInput.value = `${item.name} (${item.code})`;
          targetInput.focus();
        }
      });
    }
  }

  // Light dismiss fallback untuk browser tanpa atribut closedby
  if (dialog && !("closedBy" in HTMLDialogElement.prototype)) {
    let pressedOutside = false;
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    dialog.addEventListener("pointerdown", (e) => {
      pressedOutside = isOutside(e);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    });
  }

  // ==================== GLOBAL TIMELINE VIEW ====================
  function buildGlobalEvents() {
    const events = [];
    allItems.forEach((item) => {
      (item.timeline || []).forEach((ev) => {
        events.push({
          ...ev,
          itemId: item.id,
          itemName: item.name,
          itemCode: item.code,
          city: item.city,
          type: item.type
        });
      });
    });
    return events;
  }

  function renderGlobalTimeline() {
    const listEl = document.getElementById("global-timeline");
    const catSelect = document.getElementById("tl-cat-filter");
    const citySelect = document.getElementById("tl-city-filter");
    const orderSelect = document.getElementById("tl-order-filter");
    const countEl = document.getElementById("tl-count");
    if (!listEl) return;

    const allEvents = buildGlobalEvents();
    const cats = Array.from(new Set(allEvents.map((e) => e.category))).sort((a, b) => a.localeCompare(b, "id"));

    if (catSelect && catSelect.options.length <= 1) {
      catSelect.innerHTML = `<option value="all">Semua Peristiwa</option>` +
        cats.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
    }

    const cityVal = citySelect ? citySelect.value : "all";
    const catVal = catSelect ? catSelect.value : "all";
    const orderVal = orderSelect ? orderSelect.value : "desc";

    const filtered = allEvents.filter((e) => {
      if (cityVal !== "all" && e.city !== cityVal) return false;
      if (catVal !== "all" && e.category !== catVal) return false;
      return true;
    });

    filtered.sort((a, b) => {
      const ya = parseInt(a.date, 10) || 0;
      const yb = parseInt(b.date, 10) || 0;
      return orderVal === "desc" ? yb - ya : ya - yb;
    });

    if (countEl) countEl.textContent = `${filtered.length} catatan sejarah`;

    listEl.innerHTML = filtered.map((e) => `
      <li class="gtl-item">
        <span class="gtl-date">${esc(e.date)}</span>
        <div>
          <div class="gtl-kicker">
            <span class="gtl-kind">${esc(e.category)}</span>
            <span>·</span>
            <span>${esc(e.city)}</span>
            <span>·</span>
            <span>${esc(e.itemCode)}</span>
          </div>
          <h3 class="gtl-title">${esc(e.title)}</h3>
          <p class="gtl-desc">${esc(e.desc)}</p>
        </div>
        <button type="button" class="btn-subtle btn-compact" data-open-id="${esc(e.itemId)}">${esc(e.itemName)} ↗</button>
      </li>
    `).join("");

    listEl.querySelectorAll("[data-open-id]").forEach((btn) => {
      btn.addEventListener("click", () => openProfileDialog(btn.dataset.openId));
    });
  }

  // ==================== ABOUT STATS ====================
  function renderAboutBars() {
    const container = document.getElementById("about-city-bars");
    if (!container) return;
    const counts = cities.map((c) => ({
      label: c.label,
      count: allItems.filter((i) => i.city === c.id).length
    }));
    const max = Math.max(1, ...counts.map((c) => c.count));

    container.innerHTML = counts.map((c) => `
      <div class="city-bar-row">
        <span>${esc(c.label)}</span>
        <div class="city-bar-track">
          <div class="city-bar-fill" style="inline-size:${Math.round((c.count / max) * 100)}%"></div>
        </div>
        <span class="mono" style="text-align:end;color:var(--ink-muted)">${c.count}</span>
      </div>
    `).join("");
  }

  // ==================== NAVIGATION & TABS ====================
  function switchView(viewId) {
    state.view = viewId;
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      if (btn.dataset.view === viewId) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });
    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.hidden = sec.id !== `view-${viewId}`;
    });
    if (viewId === "linimasa") renderGlobalTimeline();
    if (viewId === "tentang") renderAboutBars();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function switchToolTab(toolId) {
    state.toolTab = toolId;
    document.querySelectorAll(".tool-tab").forEach((btn) => {
      btn.setAttribute("aria-selected", String(btn.dataset.tool === toolId));
    });
    document.querySelectorAll(".tool-panel").forEach((panel) => {
      panel.hidden = panel.id !== `panel-${toolId}`;
    });
  }

  // ==================== COPY & DOWNLOAD HELPERS ====================
  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg || "Disalin ke papan klip."),
        () => showToast("Gagal menyalin otomatis. Pilih teks secara manual.")
      );
    } else {
      showToast("Fitur salin otomatis tidak didukung di peramban ini.");
    }
  }

  function downloadFile(filename, content) {
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Berkas ${filename} diunduh.`);
  }

  // ==================== COMMUNITY TOOL FORMS ====================
  function generateEpkText() {
    const name = document.getElementById("epk-name")?.value.trim() || "Nama Proyek / Band";
    const city = document.getElementById("epk-city")?.value || "Pekalongan";
    const year = document.getElementById("epk-year")?.value.trim() || "2024";
    const genre = document.getElementById("epk-genre")?.value.trim() || "Indie / Alternatif";
    const members = document.getElementById("epk-members")?.value.trim() || "- Nama Personel (Instrumen)";
    const story = document.getElementById("epk-story")?.value.trim() || "Ceritakan latar belakang lahirnya proyek ini di wilayah Pantura dan pengaruh utama kalian.";
    const works = document.getElementById("epk-works")?.value.trim() || "- Judul EP / Single (Tahun)";
    const stats = document.getElementById("epk-stats")?.value.trim() || "Tersedia sesuai permintaan kurator / promotor.";
    const contact = document.getElementById("epk-contact")?.value.trim() || "email@domain.com / WhatsApp";

    return [
      `# ELECTRONIC PRESS KIT — ${name.toUpperCase()}`,
      `Asal: ${city}, Jawa Tengah · Aktif sejak ${year}`,
      `Genre / Medium: ${genre}`,
      ``,
      `## TENTANG`,
      story,
      ``,
      `## PERSONEL`,
      members,
      ``,
      `## KARYA & PANGGUNG PILIHAN`,
      works,
      ``,
      `## CAPAIAN / CATATAN AUDIENS`,
      stats,
      ``,
      `## KONTAK MANAJEMEN & BOOKING`,
      contact,
      ``,
      `---`,
      `Disusun melalui Arsip Pantura`
    ].join("\n");
  }

  function generatePressReleaseText() {
    const artist = document.getElementById("pr-artist")?.value.trim() || "Nama Musisi / Seniman";
    const city = document.getElementById("pr-city")?.value || "Tegal";
    const title = document.getElementById("pr-title")?.value.trim() || "Judul Karya Terbaru";
    const format = document.getElementById("pr-format")?.value || "Single";
    const date = document.getElementById("pr-date")?.value || "segera";
    const credits = document.getElementById("pr-credits")?.value.trim() || "Diproduksi dan dikerjakan secara mandiri";
    const theme = document.getElementById("pr-theme")?.value.trim() || "Menangkap kegelisahan dan atmosfer keseharian di pesisir utara Jawa dengan pendekatan jujur dan bersahaja.";
    const quote = document.getElementById("pr-quote")?.value.trim() || "Karya ini adalah cara kami menyimpan waktu dan suara kota tempat kami tumbuh.";
    const link = document.getElementById("pr-link")?.value.trim() || "[Tautan dengar / katalog]";
    const contact = document.getElementById("pr-contact")?.value.trim() || "[Nama Narahubung · Email / WA]";

    return [
      `SIARAN PERS — UNTUK SEGERA DITERBITKAN`,
      ``,
      `${artist} (${city}) Merilis ${format} Terbaru Bertajuk “${title}”`,
      ``,
      `${city.toUpperCase()}, ${date} — Pelaku kreatif asal ${city}, ${artist}, resmi memperkenalkan ${format.toLowerCase()} terbarunya yang berjudul “${title}”.`,
      ``,
      `${theme}`,
      ``,
      `“${quote}” ungkap ${artist} mengenai proses di balik peluncuran karya ini.`,
      ``,
      `Kredit produksi: ${credits}.`,
      ``,
      `Karya “${title}” sudah dapat disimak melalui: ${link}`,
      ``,
      `Narahubung Media:`,
      contact,
      ``,
      `---`,
      `Draf dihasilkan dari Arsip Pantura`
    ].join("\n");
  }

  function bindForms() {
    // Form 1: Daftar Profil Baru (disimpan ke localStorage & langsung tampil di Arsip!)
    const formDaftar = document.getElementById("form-daftar");
    const daftarFeedback = document.getElementById("daftar-feedback");
    if (formDaftar) {
      formDaftar.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("d-name").value.trim();
        const email = document.getElementById("d-email").value.trim();
        const type = document.getElementById("d-type").value;
        const city = document.getElementById("d-city").value;
        const genre = document.getElementById("d-genre").value.trim();
        const since = parseInt(document.getElementById("d-since").value, 10) || new Date().getFullYear();
        const bio = document.getElementById("d-bio").value.trim();
        const social = document.getElementById("d-social").value.trim();
        const drive = document.getElementById("d-drive").value.trim();
        const credit = document.getElementById("d-credit").value.trim();
        const consent = document.getElementById("d-consent").checked;

        if (!name || !email || !genre || !bio || !consent) {
          daftarFeedback.className = "form-feedback is-error";
          daftarFeedback.textContent = "Mohon lengkapi seluruh kolom bertanda bintang (*) dan centang persetujuan.";
          return;
        }

        const nextNum = String(allItems.length + 1).padStart(2, "0");
        const newItem = {
          id: `custom-${Date.now()}`,
          code: `PNT-${nextNum}`,
          name,
          type,
          city,
          genre,
          since,
          updated: new Date().toISOString().slice(0, 10),
          isDraft: true,
          posterTone: "indigo",
          posterLabel: `${type} · Entri Baru`,
          photographerName: credit || "",
          summary: bio.slice(0, 145) + (bio.length > 145 ? "…" : ""),
          bio: [bio],
          timeline: [
            {
              date: String(since),
              category: "Terbentuk",
              title: `${name} mulai aktif`,
              desc: `Tercatat dari formulir kontribusi Arsip Pantura wilayah ${city}.`,
              source: drive || "Kontribusi lokal"
            }
          ],
          contacts: [
            ...(social ? [{ label: "Tautan Sosial", value: social }] : []),
            ...(drive ? [{ label: "Folder Aset", value: drive }] : []),
            { label: "Status", value: "Tersimpan di peramban (lokal)" }
          ]
        };

        customItems.unshift(newItem);
        saveCustomItems(customItems);
        allItems = [...customItems, ...window.ARSIP_ITEMS];

        populateSelectOptions();
        renderHeroStats();
        renderCorridorNodes();
        renderTypeStrip();
        renderDirectory();
        renderAboutBars();

        formDaftar.reset();
        daftarFeedback.className = "form-feedback";
        daftarFeedback.textContent = `“${name}” (${newItem.code}) berhasil ditambahkan ke Arsip lokal!`;
        showToast(`${name} ditambahkan ke direktori.`);
      });
    }

    // Form 2: EPK Builder
    const formEpk = document.getElementById("form-epk");
    const epkOut = document.getElementById("epk-output");
    if (epkOut) epkOut.textContent = generateEpkText();
    if (formEpk && epkOut) {
      formEpk.addEventListener("input", () => { epkOut.textContent = generateEpkText(); });
      formEpk.addEventListener("submit", (e) => {
        e.preventDefault();
        epkOut.textContent = generateEpkText();
        showToast("Pratinjau EPK diperbarui.");
      });
    }
    document.getElementById("epk-copy-btn")?.addEventListener("click", () => {
      copyText(epkOut.textContent, "Teks Press Kit (EPK) disalin.");
    });
    document.getElementById("epk-download-btn")?.addEventListener("click", () => {
      const slug = (document.getElementById("epk-name")?.value.trim() || "press-kit")
        .toLowerCase().replace(/[^a-z0-9]+/g, "-");
      downloadFile(`epk-${slug}.md`, epkOut.textContent);
    });

    // Form 3: Siaran Pers
    const formPers = document.getElementById("form-pers");
    const persOut = document.getElementById("pers-output");
    if (persOut) persOut.textContent = generatePressReleaseText();
    if (formPers && persOut) {
      formPers.addEventListener("input", () => { persOut.textContent = generatePressReleaseText(); });
      formPers.addEventListener("submit", (e) => {
        e.preventDefault();
        persOut.textContent = generatePressReleaseText();
        showToast("Draf siaran pers diperbarui.");
      });
    }
    document.getElementById("pers-copy-btn")?.addEventListener("click", () => {
      copyText(persOut.textContent, "Draf siaran pers disalin.");
    });

    // Form 4: Ajukan Rilis & Koreksi
    const formRilis = document.getElementById("form-rilis");
    const rilisFeedback = document.getElementById("rilis-feedback");
    if (formRilis) {
      formRilis.addEventListener("submit", (e) => {
        e.preventDefault();
        const target = document.getElementById("r-target").value.trim();
        const email = document.getElementById("r-email").value.trim();
        const note = document.getElementById("r-note").value.trim();
        const kind = document.getElementById("r-kind").value;

        if (!target || !email || !note) {
          rilisFeedback.className = "form-feedback is-error";
          rilisFeedback.textContent = "Harap isi profil terkait, email kontak, dan detail informasi.";
          return;
        }
        formRilis.reset();
        rilisFeedback.className = "form-feedback";
        rilisFeedback.textContent = `Terima kasih! Catatan “${kind}” untuk ${target} telah direkam (mode purwarupa).`;
        showToast("Pengajuan berhasil dicatat.");
      });
    }
  }

  // ==================== INIT ====================
  function init() {
    populateSelectOptions();
    renderHeroStats();
    renderCorridorNodes();
    renderTypeStrip();
    renderSpotlight();
    renderDirectory();
    renderAboutBars();
    bindForms();
    restartSpotlightTimer();

    // Header navigation
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    document.getElementById("brand-home")?.addEventListener("click", () => switchView("arsip"));
    document.getElementById("quick-submit-btn")?.addEventListener("click", () => {
      switchView("alat");
      switchToolTab("daftar");
    });
    document.getElementById("disclaimer-submit-btn")?.addEventListener("click", () => {
      switchView("alat");
      switchToolTab("daftar");
    });
    document.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.jump));
    });

    // Tool tabs (+ navigasi panah keyboard)
    const toolTabs = Array.from(document.querySelectorAll(".tool-tab"));
    toolTabs.forEach((btn, idx) => {
      btn.addEventListener("click", () => switchToolTab(btn.dataset.tool));
      btn.addEventListener("keydown", (e) => {
        let next = -1;
        if (e.key === "ArrowRight") next = (idx + 1) % toolTabs.length;
        else if (e.key === "ArrowLeft") next = (idx - 1 + toolTabs.length) % toolTabs.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = toolTabs.length - 1;
        if (next >= 0) {
          e.preventDefault();
          toolTabs[next].focus();
          switchToolTab(toolTabs[next].dataset.tool);
        }
      });
    });

    // Spotlight controls
    document.getElementById("spotlight-prev")?.addEventListener("click", () => {
      stepSpotlight(-1);
      restartSpotlightTimer();
    });
    document.getElementById("spotlight-next")?.addEventListener("click", () => {
      stepSpotlight(1);
      restartSpotlightTimer();
    });
    document.getElementById("spotlight-toggle")?.addEventListener("click", (e) => {
      state.spotlightPaused = !state.spotlightPaused;
      e.currentTarget.setAttribute("aria-pressed", String(state.spotlightPaused));
      e.currentTarget.setAttribute("aria-label", state.spotlightPaused ? "Lanjutkan putaran otomatis" : "Jeda putaran otomatis");
      e.currentTarget.textContent = state.spotlightPaused ? "▶" : "❚❚";
      restartSpotlightTimer();
    });

    // Directory search & filters
    let searchTimer = null;
    document.getElementById("search-input")?.addEventListener("input", (e) => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.query = e.target.value;
        renderDirectory();
      }, 120);
    });

    document.getElementById("filter-type")?.addEventListener("change", (e) => {
      state.type = e.target.value;
      renderTypeStrip();
      withViewTransition(renderDirectory);
    });

    document.getElementById("filter-genre")?.addEventListener("change", (e) => {
      state.genre = e.target.value;
      withViewTransition(renderDirectory);
    });

    document.getElementById("filter-city")?.addEventListener("change", (e) => {
      state.city = e.target.value;
      renderCorridorNodes();
      withViewTransition(renderDirectory);
    });

    document.getElementById("reset-filters-btn")?.addEventListener("click", resetAllFilters);
    document.getElementById("empty-reset-btn")?.addEventListener("click", resetAllFilters);

    // View mode toggle (Grid / Index)
    document.querySelectorAll(".toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.mode;
        document.querySelectorAll(".toggle-btn").forEach((b) => {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        withViewTransition(renderDirectory);
      });
    });

    // Global timeline filters
    ["tl-city-filter", "tl-cat-filter", "tl-order-filter"].forEach((id) => {
      document.getElementById(id)?.addEventListener("change", renderGlobalTimeline);
    });

    // Dialog close button
    document.getElementById("dialog-close-btn")?.addEventListener("click", () => {
      dialog?.close();
    });

    // Back to top
    document.getElementById("back-to-top")?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
