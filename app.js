(function () {
  "use strict";

  const STORAGE_KEYS = {
    SITES: "sipes_uinjkt_sites_v1",
    PROFILE: "sipes_uinjkt_profile_v1",
    THEME: "sipes_uinjkt_theme_v1"
  };

  const { categories, initialSites, eaFramework } = window.UIN_EA_DATA;

  // ===== STATE =====
  const state = {
    view: "dashboard",
    sites: [],
    profile: {
      name: "",
      nim: "",
      kelas: "",
      course: "Arsitektur Integrasi Enterprise"
    },
    filters: {
      category: "all",
      status: "all",
      auth: "all",
      source: "all",
      search: ""
    },
    catalogLayout: "grid", // grid | table
    eaDomain: "bisnis",
    theme: "light"
  };

  // ===== UTILITIES =====
  function esc(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getCategory(catId) {
    return categories.find((c) => c.id === catId) || categories[0];
  }

  function statusLabel(status) {
    const map = {
      aktif: { text: "Aktif", cls: "badge-aktif" },
      internal: { text: "Internal / Non-Publik", cls: "badge-internal" },
      legacy: { text: "Legacy / Migrasi", cls: "badge-legacy" }
    };
    return map[status] || map.aktif;
  }

  function authLabel(auth) {
    const map = {
      sso: { text: "SSO UIN", cls: "badge-sso" },
      terpisah: { text: "Login Terpisah", cls: "badge-terpisah" },
      eksternal: { text: "Eksternal", cls: "badge-eksternal" },
      publik: { text: "Publik", cls: "badge-publik" }
    };
    return map[auth] || map.publik;
  }

  function sourceLabel(source) {
    const map = {
      "docx-verified": "Docx · Verifikasi",
      "new-verified": "Temuan Baru",
      manual: "Input Manual"
    };
    return map[source] || "Tercatat";
  }

  function showToast(msg) {
    const container = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 3000);
  }

  // ===== PERSISTENCE =====
  function loadState() {
    try {
      const savedSites = localStorage.getItem(STORAGE_KEYS.SITES);
      if (savedSites) {
        const parsed = JSON.parse(savedSites);
        if (Array.isArray(parsed) && parsed.length > 0) {
          state.sites = parsed;
        } else {
          state.sites = structuredClone(initialSites);
        }
      } else {
        state.sites = structuredClone(initialSites);
      }
    } catch {
      state.sites = structuredClone(initialSites);
    }

    try {
      const savedProf = localStorage.getItem(STORAGE_KEYS.PROFILE);
      if (savedProf) {
        state.profile = { ...state.profile, ...JSON.parse(savedProf) };
      }
    } catch {
      // ignore
    }

    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
    if (savedTheme === "dark" || savedTheme === "light") {
      state.theme = savedTheme;
    }
    applyTheme();
  }

  function saveSites() {
    localStorage.setItem(STORAGE_KEYS.SITES, JSON.stringify(state.sites));
  }

  function saveProfile() {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(state.profile));
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
    const icon = document.getElementById("themeIcon");
    if (icon) {
      icon.innerHTML =
        state.theme === "dark"
          ? '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'
          : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
    }
  }

  // ===== FILTERING =====
  function getFilteredSites() {
    const q = state.filters.search.trim().toLowerCase();
    return state.sites.filter((s) => {
      if (state.filters.category !== "all" && s.category !== state.filters.category) return false;
      if (state.filters.status !== "all" && s.status !== state.filters.status) return false;
      if (state.filters.auth !== "all" && s.authType !== state.filters.auth) return false;
      if (state.filters.source !== "all" && s.source !== state.filters.source) return false;
      if (q) {
        const hay = [
          s.name,
          s.url,
          s.legacyUrl,
          s.fungsi,
          s.pengguna,
          s.verificationNote,
          s.ea?.bisnis,
          s.ea?.data,
          s.ea?.aplikasi,
          s.ea?.teknologi
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  // ===== NAVIGATION =====
  const VIEW_META = {
    dashboard: {
      title: "Dashboard Portofolio Situs",
      subtitle: "Inventarisasi & pemetaan Domain Arsitektur Enterprise UIN Syarif Hidayatullah Jakarta"
    },
    catalog: {
      title: "Katalog & Sistem Pencatatan Situs",
      subtitle: "Kelola, cari, saring, dan tambah catatan portofolio situs di 6 kategori UIN Jakarta"
    },
    architecture: {
      title: "Pemetaan 4 Domain Arsitektur Enterprise",
      subtitle: "Analisis Bisnis, Data, Aplikasi, Teknologi & Roadmap Transisi sesuai materi TOGAF ADM"
    },
    export: {
      title: "Ekspor & Laporan Tugas",
      subtitle: "Atur identitas mahasiswa lalu cetak laporan PDF atau ekspor CSV, Markdown, dan JSON"
    }
  };

  function switchView(viewName, categoryFilter = null) {
    state.view = viewName;
    if (categoryFilter !== null) {
      state.filters.category = categoryFilter;
    }

    document.querySelectorAll(".view-section").forEach((el) => {
      el.classList.toggle("active", el.id === `view-${viewName}`);
    });

    document.querySelectorAll(".sidebar-nav .nav-item[data-view]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    const meta = VIEW_META[viewName] || VIEW_META.dashboard;
    document.getElementById("topbarTitle").textContent = meta.title;
    document.getElementById("topbarSubtitle").textContent = meta.subtitle;

    // Close mobile sidebar
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarOverlay").classList.remove("open");

    renderAll();
  }

  // ===== RENDER: SIDEBAR & PROFILE =====
  function renderSidebar() {
    document.getElementById("navTotalCount").textContent = state.sites.length;

    const catNav = document.getElementById("sidebarCategoryNav");
    catNav.innerHTML = categories
      .map((cat) => {
        const count = state.sites.filter((s) => s.category === cat.id).length;
        const isActive = state.view === "catalog" && state.filters.category === cat.id;
        return `
          <button class="nav-item ${isActive ? "active" : ""}" data-cat-jump="${cat.id}">
            <span class="nav-item-left">
              <span class="nav-cat-dot" style="background:${cat.color}"></span>
              <span class="nav-cat-label">${esc(cat.shortName)}</span>
            </span>
            <span class="nav-badge">${count}</span>
          </button>
        `;
      })
      .join("");

    catNav.querySelectorAll("[data-cat-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchView("catalog", btn.dataset.catJump);
      });
    });

    // Profile display
    const nameEl = document.getElementById("sidebarStudentName");
    const nimEl = document.getElementById("sidebarStudentNim");
    nameEl.textContent = state.profile.name || "Isi Nama Mahasiswa";
    nimEl.textContent = state.profile.nim
      ? `${state.profile.nim}${state.profile.kelas ? " · " + state.profile.kelas : ""}`
      : "Klik Edit untuk isi NIM";

    // Sync export profile inputs
    document.getElementById("expStudentName").value = state.profile.name || "";
    document.getElementById("expStudentNim").value = state.profile.nim || "";
    document.getElementById("expStudentClass").value = state.profile.kelas || "";
    document.getElementById("expCourse").value = state.profile.course || "Arsitektur Integrasi Enterprise";
  }

  // ===== RENDER: DASHBOARD =====
  function renderDashboard() {
    const total = state.sites.length;
    const activeCount = state.sites.filter((s) => s.status === "aktif").length;
    const ssoCount = state.sites.filter((s) => s.authType === "sso").length;
    const separateLoginCount = state.sites.filter((s) => s.authType === "terpisah").length;
    const internalCount = state.sites.filter((s) => s.status !== "aktif").length;
    const newVerifiedCount = state.sites.filter((s) => s.source === "new-verified").length;

    document.getElementById("kpiGrid").innerHTML = `
      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">Total Situs Tercatat</span>
          <span class="kpi-icon" style="background:var(--primary-soft);color:var(--primary);">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          </span>
        </div>
        <div class="kpi-value">${total}</div>
        <div class="kpi-meta">Tersebar di 6 kategori (+${newVerifiedCount} temuan baru)</div>
      </div>

      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">Terverifikasi Aktif</span>
          <span class="kpi-icon" style="background:var(--success-bg);color:var(--success);">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="20 6 9 17 4 12"/></svg>
          </span>
        </div>
        <div class="kpi-value">${activeCount}</div>
        <div class="kpi-meta">${total ? Math.round((activeCount / total) * 100) : 0}% aktif diakses (${internalCount} internal/legacy)</div>
      </div>

      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">Terhubung SSO UIN</span>
          <span class="kpi-icon" style="background:var(--info-bg);color:var(--info);">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          </span>
        </div>
        <div class="kpi-value">${ssoCount}</div>
        <div class="kpi-meta">Menggunakan Keycloak realm <code>SSOUIN</code></div>
      </div>

      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">Login Terpisah (Silo)</span>
          <span class="kpi-icon" style="background:var(--warning-bg);color:var(--warning);">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </span>
        </div>
        <div class="kpi-value">${separateLoginCount}</div>
        <div class="kpi-meta">Kandidat utama integrasi SSO Fase 1</div>
      </div>
    `;

    // Category distribution bars
    const maxCat = Math.max(1, ...categories.map((c) => state.sites.filter((s) => s.category === c.id).length));
    const catBarsEl = document.getElementById("categoryBars");
    catBarsEl.innerHTML = categories
      .map((cat) => {
        const count = state.sites.filter((s) => s.category === cat.id).length;
        const pct = Math.round((count / maxCat) * 100);
        return `
          <div class="cat-bar-row" data-bar-cat="${cat.id}">
            <div class="cat-bar-head">
              <span class="cat-bar-name">
                <span class="nav-cat-dot" style="background:${cat.color}"></span>
                ${esc(cat.name)}
              </span>
              <span class="cat-bar-count">${count} situs</span>
            </div>
            <div class="cat-bar-track">
              <div class="cat-bar-fill" style="width:${pct}%; background:${cat.color};"></div>
            </div>
          </div>
        `;
      })
      .join("");

    catBarsEl.querySelectorAll("[data-bar-cat]").forEach((row) => {
      row.addEventListener("click", () => switchView("catalog", row.dataset.barCat));
    });

    // Auth breakdown
    const authGroups = [
      {
        key: "sso",
        title: "Terintegrasi SSO UIN (Keycloak)",
        desc: "AIS, E-Semesta, e-Alumni, SSO IdP",
        color: "var(--primary)"
      },
      {
        key: "terpisah",
        title: "Login Mandiri / Terpisah",
        desc: "LMS ganda, TULIS, e-KKN, e-Beasiswa, e-Kinerja, SDM",
        color: "var(--warning)"
      },
      {
        key: "eksternal",
        title: "Sistem Eksternal (Kemenag / Nasional)",
        desc: "SIMPEG 5, Pusaka, SISTER, LITAPDIMAS, SINTA, PDDIKTI, SAKTI",
        color: "var(--purple)"
      },
      {
        key: "publik",
        title: "Portal Informasi Publik",
        desc: "Website Utama, Fakultas, PUSTIPANDA, LPM, LP2M, Perpus",
        color: "var(--info)"
      }
    ];

    document.getElementById("authBreakdown").innerHTML = authGroups
      .map((g) => {
        const count = state.sites.filter((s) => s.authType === g.key).length;
        return `
          <div class="auth-row">
            <div class="auth-row-left">
              <span class="nav-cat-dot" style="background:${g.color};width:11px;height:11px;"></span>
              <div>
                <div class="auth-row-title">${esc(g.title)}</div>
                <div class="auth-row-desc">${esc(g.desc)}</div>
              </div>
            </div>
            <div class="auth-row-num" style="color:${g.color}">${count}</div>
          </div>
        `;
      })
      .join("");

    // 6 Category summary cards
    const sumCards = document.getElementById("categorySummaryCards");
    sumCards.innerHTML = categories
      .map((cat) => {
        const items = state.sites.filter((s) => s.category === cat.id);
        const aktif = items.filter((s) => s.status === "aktif").length;
        return `
          <div class="cat-summary-card" data-summary-cat="${cat.id}">
            <div class="cat-card-top">
              <span class="cat-code" style="background:${cat.bg};color:${cat.color};">${cat.code}</span>
              <span style="font-family:var(--font-mono);font-size:12px;font-weight:700;color:${cat.color};">${items.length} sistem</span>
            </div>
            <h4 class="cat-card-title">${esc(cat.name)}</h4>
            <p class="cat-card-desc">${esc(cat.description)}</p>
            <div class="cat-card-footer">
              <span>${aktif} aktif terverifikasi</span>
              <span style="color:var(--primary);font-weight:700;">Lihat →</span>
            </div>
          </div>
        `;
      })
      .join("");

    sumCards.querySelectorAll("[data-summary-cat]").forEach((card) => {
      card.addEventListener("click", () => switchView("catalog", card.dataset.summaryCat));
    });
  }

  // ===== RENDER: CATALOG =====
  function renderCatalog() {
    // Sync filter controls
    document.getElementById("searchInput").value = state.filters.search;
    document.getElementById("filterStatus").value = state.filters.status;
    document.getElementById("filterAuth").value = state.filters.auth;
    document.getElementById("filterSource").value = state.filters.source;

    // Pills
    const pillsEl = document.getElementById("categoryPills");
    const allPill = `
      <button class="cat-pill ${state.filters.category === "all" ? "active" : ""}" data-pill-cat="all">
        Semua Kategori <span class="cat-pill-count">${state.sites.length}</span>
      </button>
    `;
    const catPills = categories
      .map((cat) => {
        const count = state.sites.filter((s) => s.category === cat.id).length;
        return `
          <button class="cat-pill ${state.filters.category === cat.id ? "active" : ""}" data-pill-cat="${cat.id}">
            ${esc(cat.shortName)} <span class="cat-pill-count">${count}</span>
          </button>
        `;
      })
      .join("");

    pillsEl.innerHTML = allPill + catPills;
    pillsEl.querySelectorAll("[data-pill-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filters.category = btn.dataset.pillCat;
        renderAll();
      });
    });

    // Layout buttons
    document.getElementById("btnViewGrid").classList.toggle("active", state.catalogLayout === "grid");
    document.getElementById("btnViewTable").classList.toggle("active", state.catalogLayout === "table");

    const filtered = getFilteredSites();
    document.getElementById("resultsCountText").textContent =
      `Menampilkan ${filtered.length} dari ${state.sites.length} situs tercatat`;

    const container = document.getElementById("catalogContainer");
    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <p style="font-size:15px;font-weight:700;margin:0 0 6px;">Tidak ada situs yang cocok dengan filter Anda</p>
          <p style="margin:0 0 14px;font-size:13px;">Coba ubah kata kunci pencarian atau tambahkan catatan situs baru.</p>
          <button class="btn btn-primary btn-sm" id="emptyResetBtn">Tampilkan Semua Situs</button>
        </div>
      `;
      document.getElementById("emptyResetBtn").addEventListener("click", clearFilters);
      return;
    }

    if (state.catalogLayout === "grid") {
      container.innerHTML = `<div class="sites-grid">${filtered.map(renderSiteCard).join("")}</div>`;
    } else {
      container.innerHTML = renderSiteTable(filtered);
    }

    // Bind item actions
    container.querySelectorAll("[data-action='detail']").forEach((el) => {
      el.addEventListener("click", () => openDetailModal(el.dataset.id));
    });
    container.querySelectorAll("[data-action='edit']").forEach((el) => {
      el.addEventListener("click", () => openFormModal(el.dataset.id));
    });
    container.querySelectorAll("[data-action='delete']").forEach((el) => {
      el.addEventListener("click", () => deleteSite(el.dataset.id));
    });
  }

  function renderSiteCard(site) {
    const cat = getCategory(site.category);
    const st = statusLabel(site.status);
    const au = authLabel(site.authType);
    const displayUrl = site.url.replace(/^https?:\/\//, "");

    return `
      <article class="site-card">
        <div class="site-card-header">
          <div class="site-badges">
            <span class="badge" style="background:${cat.bg};color:${cat.color};">${esc(cat.shortName)}</span>
            <span class="badge ${st.cls}">${st.text}</span>
            <span class="badge ${au.cls}">${au.text}</span>
          </div>
          <span class="badge badge-source">${sourceLabel(site.source)}</span>
        </div>

        <h3 class="site-title" data-action="detail" data-id="${esc(site.id)}">${esc(site.name)}</h3>

        <div class="site-url-row">
          <a href="${esc(site.url)}" target="_blank" rel="noopener noreferrer" class="site-url">
            ${esc(displayUrl)} ↗
          </a>
          ${site.legacyUrl ? `<span class="legacy-chip" title="URL Lama di referensi">${esc(site.legacyUrl)}</span>` : ""}
        </div>

        <p class="site-desc">${esc(site.fungsi)}</p>

        <div class="site-users">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          <span>${esc(site.pengguna)}</span>
        </div>

        <div class="site-card-footer">
          <button class="btn btn-secondary btn-sm" data-action="detail" data-id="${esc(site.id)}">
            Detail &amp; 4 Domain EA
          </button>
          <div class="card-actions">
            <button class="btn btn-ghost btn-sm" data-action="edit" data-id="${esc(site.id)}" title="Edit Situs">Edit</button>
            <button class="btn btn-danger btn-sm" data-action="delete" data-id="${esc(site.id)}" title="Hapus Situs">Hapus</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderSiteTable(sites) {
    const rows = sites
      .map((site, idx) => {
        const cat = getCategory(site.category);
        const st = statusLabel(site.status);
        const au = authLabel(site.authType);
        const displayUrl = site.url.replace(/^https?:\/\//, "");
        return `
          <tr>
            <td style="font-family:var(--font-mono);color:var(--text-muted);">${idx + 1}</td>
            <td>
              <div style="font-weight:700;cursor:pointer;" data-action="detail" data-id="${esc(site.id)}">${esc(site.name)}</div>
              <span class="badge" style="margin-top:4px;background:${cat.bg};color:${cat.color};">${esc(cat.shortName)}</span>
            </td>
            <td>
              <a href="${esc(site.url)}" target="_blank" rel="noopener noreferrer" class="site-url">${esc(displayUrl)} ↗</a>
              ${site.legacyUrl ? `<div><span class="legacy-chip">${esc(site.legacyUrl)}</span></div>` : ""}
            </td>
            <td style="max-width:310px;color:var(--text-secondary);">${esc(site.fungsi)}</td>
            <td>${esc(site.pengguna)}</td>
            <td>
              <div style="display:flex;flex-direction:column;gap:4px;align-items:flex-start;">
                <span class="badge ${st.cls}">${st.text}</span>
                <span class="badge ${au.cls}">${au.text}</span>
              </div>
            </td>
            <td style="white-space:nowrap;">
              <button class="btn btn-ghost btn-sm" data-action="detail" data-id="${esc(site.id)}">Detail</button>
              <button class="btn btn-ghost btn-sm" data-action="edit" data-id="${esc(site.id)}">Edit</button>
              <button class="btn btn-danger btn-sm" data-action="delete" data-id="${esc(site.id)}">Hapus</button>
            </td>
          </tr>
        `;
      })
      .join("");

    return `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>No</th>
              <th>Nama Sistem &amp; Kategori</th>
              <th>Alamat Situs (URL)</th>
              <th>Fungsi Utama</th>
              <th>Pengguna</th>
              <th>Status &amp; Auth</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  // ===== RENDER: ENTERPRISE ARCHITECTURE =====
  function renderArchitecture() {
    renderArchSvg();

    document.querySelectorAll("#eaTabs .ea-tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.domain === state.eaDomain);
    });

    const contentEl = document.getElementById("eaDomainContent");
    if (state.eaDomain === "roadmap") {
      contentEl.innerHTML = `
        <div class="panel" style="margin-bottom:16px;">
          <h3 class="panel-title">Urutan Prioritas Implementasi (TOGAF Transition Roadmap)</h3>
          <p class="panel-sub">
            Prinsip transisi bertahap: mulai dari dampak tercepat bagi sivitas akademika dengan biaya rendah (perluasan SSO &amp; konsolidasi LMS),
            dilanjutkan fondasi API middleware, lalu analitik pelaporan pimpinan.
          </p>
        </div>
        <div class="roadmap-grid">
          ${eaFramework.roadmap
            .map(
              (r) => `
            <div class="roadmap-card">
              <div class="roadmap-phase">
                <span class="roadmap-badge">${esc(r.phase)}</span>
                <span class="roadmap-time">${esc(r.timeline)}</span>
              </div>
              <h4 style="margin:4px 0 0;font-size:15px;">${esc(r.focus)}</h4>
              <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">Domain: ${esc(r.domains)}</div>
              <p style="margin:4px 0 0;font-size:13px;color:var(--text-secondary);">${esc(r.impact)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      `;
      return;
    }

    const dom = eaFramework.domains.find((d) => d.id === state.eaDomain) || eaFramework.domains[0];

    let innerHtml = `
      <div class="panel" style="margin-bottom:16px;border-top:4px solid ${dom.color};">
        <div style="font-family:var(--font-mono);font-size:11.5px;font-weight:700;color:${dom.color};margin-bottom:4px;">${esc(dom.phase)}</div>
        <h3 class="panel-title" style="font-size:17px;">${esc(dom.title)} — ${esc(dom.question)}</h3>
        <p style="margin:8px 0 0;font-size:13.5px;color:var(--text-secondary);">${esc(dom.summary)}</p>
      </div>
    `;

    if (dom.id === "bisnis") {
      innerHtml += `
        <div class="ea-grid-2">
          <div class="ea-card">
            <h4>3 Proses Bisnis Kunci yang Terdampak Fragmentasi</h4>
            <ul class="ea-list">
              ${dom.findings.map((f) => `<li><strong>${esc(f.title)}:</strong> ${esc(f.detail)}</li>`).join("")}
            </ul>
          </div>
          <div class="ea-card">
            <h4>Kapabilitas Bisnis Target yang Harus Dimiliki</h4>
            <ul class="ea-list">
              ${dom.capabilities.map((c) => `<li>${esc(c)}</li>`).join("")}
            </ul>
            <div style="margin-top:14px;padding:12px;border-radius:8px;background:var(--primary-soft);font-size:12.5px;color:var(--primary);">
              <strong>Stakeholder Paling Terdampak:</strong> Mahasiswa (mengelola beberapa akun berbeda antara AIS, 2 LMS, e-KKN, TULIS)
              dan Dosen (input ulang nilai &amp; bukti kinerja di LMS, AIS, SISTER, dan e-Kinerja).
            </div>
          </div>
        </div>
      `;
    } else if (dom.id === "data") {
      innerHtml += `
        <div class="table-wrap" style="margin-bottom:16px;">
          <table class="data-table">
            <thead>
              <tr>
                <th>Entitas Data Utama</th>
                <th>System of Record (Otoritatif)</th>
                <th>Alasan Tata Kelola Data</th>
              </tr>
            </thead>
            <tbody>
              ${dom.systemOfRecord
                .map(
                  (row) => `
                <tr>
                  <td><strong>${esc(row.entity)}</strong></td>
                  <td><span class="badge badge-sso">${esc(row.sor)}</span></td>
                  <td style="color:var(--text-secondary);">${esc(row.reason)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <div class="ea-grid-2">
          ${dom.dataGaps
            .map(
              (g) => `
            <div class="ea-card" style="border-left:4px solid var(--warning);">
              <h4>Data Gap: ${esc(g.type)}</h4>
              <p>${esc(g.example)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    } else if (dom.id === "aplikasi") {
      innerHtml += `
        <div class="ea-grid-2">
          ${dom.proposals
            .map(
              (p) => `
            <div class="ea-card">
              <h4>${esc(p.title)}</h4>
              <p>${esc(p.detail)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    } else if (dom.id === "teknologi") {
      innerHtml += `
        <div class="ea-grid-2">
          ${dom.components
            .map(
              (c) => `
            <div class="ea-card">
              <h4>${esc(c.name)}</h4>
              <p>${esc(c.detail)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }

    contentEl.innerHTML = innerHtml;
  }

  function renderArchSvg() {
    const isDark = state.theme === "dark";
    const bgCard = isDark ? "#192621" : "#f8faf9";
    const stroke = isDark ? "#354c42" : "#cbd7d1";
    const txt = isDark ? "#edf4f0" : "#13221c";
    const muted = isDark ? "#9eb3a9" : "#4a5d54";

    const counts = {};
    categories.forEach((c) => {
      counts[c.id] = state.sites.filter((s) => s.category === c.id).length;
    });

    document.getElementById("archSvgContainer").innerHTML = `
      <svg class="arch-svg" viewBox="0 0 920 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram Arsitektur Ekosistem UIN Jakarta">
        <defs>
          <marker id="arrGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F5132"/>
          </marker>
          <marker id="arrWarn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#B45309"/>
          </marker>
        </defs>

        <!-- Layer 1: Portal & SSO Hub -->
        <rect x="20" y="16" width="880" height="72" rx="12" fill="${isDark ? "rgba(39,163,104,0.12)" : "#e6f4ec"}" stroke="#0F5132" stroke-width="1.5"/>
        <text x="40" y="42" font-size="12" font-weight="800" fill="${isDark ? "#34d399" : "#0F5132"}">LAPISAN PORTAL &amp; IDENTITAS (EXISTING + TARGET FASE 1)</text>
        <rect x="40" y="50" width="240" height="28" rx="6" fill="#0F5132"/>
        <text x="160" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">Keycloak SSO (sso.uinjkt.ac.id)</text>
        <rect x="300" y="50" width="230" height="28" rx="6" fill="#0E7490"/>
        <text x="415" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">E-Semesta (e-semesta.uinjkt.ac.id)</text>
        <rect x="550" y="50" width="330" height="28" rx="6" fill="${bgCard}" stroke="#0F5132" stroke-dasharray="4 3"/>
        <text x="715" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="${txt}">Usulan: API Gateway &amp; Integration Middleware</text>

        <!-- Arrows down -->
        <line x1="160" y1="88" x2="160" y2="122" stroke="#0F5132" stroke-width="2" marker-end="url(#arrGreen)"/>
        <line x1="415" y1="88" x2="415" y2="122" stroke="#0F5132" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arrGreen)"/>
        <line x1="715" y1="88" x2="715" y2="122" stroke="#B45309" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arrWarn)"/>

        <!-- Layer 2: 6 Category Systems -->
        <!-- 1. Akademik -->
        <rect x="20" y="128" width="138" height="122" rx="10" fill="${bgCard}" stroke="#0F5132" stroke-width="1.5"/>
        <text x="32" y="148" font-size="11" font-weight="800" fill="#0F5132">1. AKADEMIK (${counts.akademik})</text>
        <text x="32" y="168" font-size="10.5" fill="${txt}">• AIS (SSO Aktif)</text>
        <text x="32" y="185" font-size="10.5" fill="#B45309">• 2x LMS (Silo!)</text>
        <text x="32" y="202" font-size="10.5" fill="${muted}">• Perpus &amp; TULIS</text>
        <text x="32" y="219" font-size="10.5" fill="${muted}">• e-SPMI, PDDIKTI</text>

        <!-- 2. Keuangan -->
        <rect x="168" y="128" width="138" height="122" rx="10" fill="${bgCard}" stroke="#B45309" stroke-width="1.5"/>
        <text x="180" y="148" font-size="11" font-weight="800" fill="#B45309">2. KEUANGAN (${counts.keuangan})</text>
        <text x="180" y="168" font-size="10.5" fill="${txt}">• UKT H2H Bank</text>
        <text x="180" y="185" font-size="10.5" fill="${muted}">• e-Beasiswa</text>
        <text x="180" y="202" font-size="10.5" fill="${muted}">• SAKTI Kemenkeu</text>
        <text x="180" y="219" font-size="10.5" fill="#B45309">• Banding/Remun*</text>

        <!-- 3. PMB -->
        <rect x="316" y="128" width="138" height="122" rx="10" fill="${bgCard}" stroke="#1D4ED8" stroke-width="1.5"/>
        <text x="328" y="148" font-size="11" font-weight="800" fill="#1D4ED8">3. PMB (${counts.pmb})</text>
        <text x="328" y="168" font-size="10.5" fill="${txt}">• SPMB Mandiri</text>
        <text x="328" y="185" font-size="10.5" fill="${txt}">• Admisi &amp; Info</text>
        <text x="328" y="202" font-size="10.5" fill="${muted}">• SNPMB Nasional</text>
        <text x="328" y="219" font-size="10.5" fill="${muted}">• SPAN/UM-PTKIN</text>

        <!-- 4. SDM -->
        <rect x="464" y="128" width="138" height="122" rx="10" fill="${bgCard}" stroke="#6D28D9" stroke-width="1.5"/>
        <text x="476" y="148" font-size="11" font-weight="800" fill="#6D28D9">4. SDM (${counts.sdm})</text>
        <text x="476" y="168" font-size="10.5" fill="${txt}">• SIMPEL SDM</text>
        <text x="476" y="185" font-size="10.5" fill="${txt}">• e-Kinerja</text>
        <text x="476" y="202" font-size="10.5" fill="${muted}">• SISTER Cloud</text>
        <text x="476" y="219" font-size="10.5" fill="${muted}">• SIMPEG, Pusaka</text>

        <!-- 5. Portal -->
        <rect x="612" y="128" width="138" height="122" rx="10" fill="${bgCard}" stroke="#0E7490" stroke-width="1.5"/>
        <text x="624" y="148" font-size="11" font-weight="800" fill="#0E7490">5. PORTAL (${counts.portal})</text>
        <text x="624" y="168" font-size="10.5" fill="${txt}">• uinjkt.ac.id</text>
        <text x="624" y="185" font-size="10.5" fill="${txt}">• e-Alumni (SSO)</text>
        <text x="624" y="202" font-size="10.5" fill="${muted}">• FST, PUSTIPANDA</text>
        <text x="624" y="219" font-size="10.5" fill="${muted}">• Karier, LPM, Mail</text>

        <!-- 6. LP2M -->
        <rect x="760" y="128" width="140" height="122" rx="10" fill="${bgCard}" stroke="#BE123C" stroke-width="1.5"/>
        <text x="772" y="148" font-size="11" font-weight="800" fill="#BE123C">6. RISET/PkM (${counts.lppm})</text>
        <text x="772" y="168" font-size="10.5" fill="${txt}">• LP2M &amp; e-KKN</text>
        <text x="772" y="185" font-size="10.5" fill="${txt}">• Journal (OJS)</text>
        <text x="772" y="202" font-size="10.5" fill="${muted}">• Repository</text>
        <text x="772" y="219" font-size="10.5" fill="${muted}">• LITAPDIMAS, SINTA</text>

        <!-- Layer 3: Data & External Ecosystem -->
        <rect x="20" y="274" width="880" height="50" rx="10" fill="${bgCard}" stroke="${stroke}" stroke-width="1.2"/>
        <text x="40" y="295" font-size="11" font-weight="800" fill="${txt}">EKOSISTEM EKSTERNAL &amp; DATA WAREHOUSE (FASE 3)</text>
        <text x="40" y="313" font-size="10.5" fill="${muted}">Bank Mitra H2H (Mandiri/BSI/BRI/BNI)  ·  Kemenag RI (SIMPEG/Pusaka/LITAPDIMAS)  ·  Kemdiktisaintek (PDDIKTI/SISTER/SINTA)  ·  Google Workspace</text>

        <!-- Legend -->
        <text x="580" y="295" font-size="10" fill="#0F5132" font-weight="700">━━ Integrasi SSO/H2H Aktif</text>
        <text x="742" y="295" font-size="10" fill="#B45309" font-weight="700">╌╌ Target Integrasi API</text>
      </svg>
    `;
  }

  // ===== MODALS: ADD / EDIT / DETAIL / PROFILE =====
  function openModal(id) {
    document.getElementById(id).classList.add("open");
  }

  function closeModal(id) {
    document.getElementById(id).classList.remove("open");
  }

  function openFormModal(siteId = null) {
    const form = document.getElementById("siteForm");
    form.reset();

    // Populate category select
    const catSelect = document.getElementById("fieldCategory");
    catSelect.innerHTML = categories
      .map((c) => `<option value="${c.id}">${esc(c.name)}</option>`)
      .join("");

    if (siteId) {
      const site = state.sites.find((s) => s.id === siteId);
      if (!site) return;
      document.getElementById("siteFormTitle").textContent = "Edit Catatan Situs";
      document.getElementById("fieldId").value = site.id;
      document.getElementById("fieldName").value = site.name;
      document.getElementById("fieldCategory").value = site.category;
      document.getElementById("fieldStatus").value = site.status;
      document.getElementById("fieldUrl").value = site.url;
      document.getElementById("fieldLegacyUrl").value = site.legacyUrl || "";
      document.getElementById("fieldAuth").value = site.authType;
      document.getElementById("fieldPengguna").value = site.pengguna;
      document.getElementById("fieldFungsi").value = site.fungsi;
      document.getElementById("fieldNote").value = site.verificationNote || "";
      document.getElementById("fieldEaBisnis").value = site.ea?.bisnis || "";
      document.getElementById("fieldEaData").value = site.ea?.data || "";
      document.getElementById("fieldEaAplikasi").value = site.ea?.aplikasi || "";
      document.getElementById("fieldEaTeknologi").value = site.ea?.teknologi || "";
    } else {
      document.getElementById("siteFormTitle").textContent = "Catat Situs UIN Jakarta Baru";
      document.getElementById("fieldId").value = "";
      if (state.filters.category !== "all") {
        catSelect.value = state.filters.category;
      }
    }

    openModal("siteFormModal");
  }

  function handleSaveSite(e) {
    e.preventDefault();
    const id = document.getElementById("fieldId").value.trim();
    const rawUrl = document.getElementById("fieldUrl").value.trim();
    const normalizedUrl = /^https?:\/\//i.test(rawUrl) ? rawUrl : "https://" + rawUrl;

    const payload = {
      name: document.getElementById("fieldName").value.trim(),
      category: document.getElementById("fieldCategory").value,
      status: document.getElementById("fieldStatus").value,
      url: normalizedUrl,
      legacyUrl: document.getElementById("fieldLegacyUrl").value.trim(),
      authType: document.getElementById("fieldAuth").value,
      pengguna: document.getElementById("fieldPengguna").value.trim(),
      fungsi: document.getElementById("fieldFungsi").value.trim(),
      verificationNote:
        document.getElementById("fieldNote").value.trim() || "Dicatat secara manual oleh mahasiswa.",
      ea: {
        bisnis: document.getElementById("fieldEaBisnis").value.trim() || "Mendukung proses operasional unit terkait.",
        data: document.getElementById("fieldEaData").value.trim() || "Data layanan dan transaksi sistem terkait.",
        aplikasi: document.getElementById("fieldEaAplikasi").value.trim() || "Tercatat dalam portofolio aplikasi kampus.",
        teknologi: document.getElementById("fieldEaTeknologi").value.trim() || "Aplikasi berbasis Web."
      }
    };

    if (id) {
      const idx = state.sites.findIndex((s) => s.id === id);
      if (idx !== -1) {
        state.sites[idx] = { ...state.sites[idx], ...payload };
        showToast(`Catatan "${payload.name}" diperbarui.`);
      }
    } else {
      const newSite = {
        id: "sys-" + Date.now().toString(36),
        source: "manual",
        ...payload
      };
      state.sites.unshift(newSite);
      showToast(`Situs baru "${payload.name}" berhasil dicatat.`);
    }

    saveSites();
    closeModal("siteFormModal");
    renderAll();
  }

  function deleteSite(siteId) {
    const site = state.sites.find((s) => s.id === siteId);
    if (!site) return;
    if (!confirm(`Hapus "${site.name}" dari daftar pencatatan situs?`)) return;
    state.sites = state.sites.filter((s) => s.id !== siteId);
    saveSites();
    closeModal("siteDetailModal");
    showToast(`"${site.name}" dihapus dari katalog.`);
    renderAll();
  }

  function openDetailModal(siteId) {
    const site = state.sites.find((s) => s.id === siteId);
    if (!site) return;
    const cat = getCategory(site.category);
    const st = statusLabel(site.status);
    const au = authLabel(site.authType);

    document.getElementById("detailModalTitle").textContent = site.name;
    document.getElementById("detailModalBody").innerHTML = `
      <div class="site-badges" style="margin-bottom:14px;">
        <span class="badge" style="background:${cat.bg};color:${cat.color};">${esc(cat.name)}</span>
        <span class="badge ${st.cls}">${st.text}</span>
        <span class="badge ${au.cls}">${au.text}</span>
        <span class="badge badge-source">${sourceLabel(site.source)}</span>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">Alamat Situs (URL)</div>
        <div>
          <a href="${esc(site.url)}" target="_blank" rel="noopener noreferrer" class="site-url" style="font-size:13.5px;">
            ${esc(site.url)} ↗
          </a>
          ${
            site.legacyUrl
              ? `<div style="margin-top:5px;font-size:12px;color:var(--text-muted);">URL lama / referensi sebelumnya: <span class="legacy-chip">${esc(site.legacyUrl)}</span></div>`
              : ""
          }
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">Fungsi Utama</div>
        <p style="margin:0;font-size:13.5px;color:var(--text-secondary);">${esc(site.fungsi)}</p>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">Pengguna Utama</div>
        <p style="margin:0;font-size:13.5px;font-weight:600;">${esc(site.pengguna)}</p>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">Hasil Verifikasi &amp; Observasi Teknis</div>
        <p style="margin:0;font-size:13px;color:var(--text-secondary);background:var(--surface-alt);padding:10px 12px;border-radius:8px;border:1px solid var(--border);">
          ${esc(site.verificationNote || "-")}
        </p>
      </div>

      <div class="detail-section" style="margin-bottom:0;">
        <div class="detail-section-title">Pemetaan 4 Domain Arsitektur Enterprise</div>
        <div class="detail-ea-grid">
          <div class="detail-ea-item">
            <strong>1. Arsitektur Bisnis</strong>
            <span>${esc(site.ea?.bisnis || "-")}</span>
          </div>
          <div class="detail-ea-item">
            <strong>2. Arsitektur Data</strong>
            <span>${esc(site.ea?.data || "-")}</span>
          </div>
          <div class="detail-ea-item">
            <strong>3. Arsitektur Aplikasi</strong>
            <span>${esc(site.ea?.aplikasi || "-")}</span>
          </div>
          <div class="detail-ea-item">
            <strong>4. Arsitektur Teknologi</strong>
            <span>${esc(site.ea?.teknologi || "-")}</span>
          </div>
        </div>
      </div>
    `;

    document.getElementById("detailModalFooter").innerHTML = `
      <a href="${esc(site.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Buka Situs ↗</a>
      <button class="btn btn-secondary" id="detEditBtn">Edit Catatan</button>
      <button class="btn btn-danger" id="detDelBtn">Hapus</button>
      <button class="btn btn-primary" data-close-modal="siteDetailModal">Tutup</button>
    `;

    document.getElementById("detEditBtn").addEventListener("click", () => {
      closeModal("siteDetailModal");
      openFormModal(site.id);
    });
    document.getElementById("detDelBtn").addEventListener("click", () => deleteSite(site.id));
    document.querySelector("#detailModalFooter [data-close-modal]").addEventListener("click", () => closeModal("siteDetailModal"));

    openModal("siteDetailModal");
  }

  function openProfileModal() {
    document.getElementById("profName").value = state.profile.name || "";
    document.getElementById("profNim").value = state.profile.nim || "";
    document.getElementById("profClass").value = state.profile.kelas || "";
    document.getElementById("profCourse").value = state.profile.course || "Arsitektur Integrasi Enterprise";
    openModal("profileModal");
  }

  // ===== EXPORT & PRINT =====
  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function exportCsv() {
    const headers = [
      "No",
      "Kategori",
      "Nama Sistem / Layanan",
      "Alamat Situs (URL)",
      "URL Lama",
      "Fungsi Utama",
      "Pengguna Utama",
      "Status Verifikasi",
      "Autentikasi",
      "Domain Bisnis",
      "Domain Data",
      "Domain Aplikasi",
      "Domain Teknologi",
      "Catatan Verifikasi"
    ];

    const csvEsc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = state.sites.map((s, i) => [
      i + 1,
      getCategory(s.category).name,
      s.name,
      s.url,
      s.legacyUrl || "",
      s.fungsi,
      s.pengguna,
      statusLabel(s.status).text,
      authLabel(s.authType).text,
      s.ea?.bisnis || "",
      s.ea?.data || "",
      s.ea?.aplikasi || "",
      s.ea?.teknologi || "",
      s.verificationNote || ""
    ]);

    const csv = "\uFEFF" + [headers.map(csvEsc).join(","), ...rows.map((r) => r.map(csvEsc).join(","))].join("\r\n");
    downloadFile("portofolio-situs-uin-jakarta.csv", csv, "text/csv;charset=utf-8;");
    showToast("File CSV berhasil diunduh.");
  }

  function exportMarkdown() {
    const nama = state.profile.name || "[Isi Nama Anda]";
    const nim = state.profile.nim || "[Isi NIM Anda]";
    const kelas = state.profile.kelas || "[Isi Kelas / Prodi]";
    const mk = state.profile.course || "Arsitektur Integrasi Enterprise";

    let md = `# Sistem Pencatatan Portofolio Situs UIN Syarif Hidayatullah Jakarta\n\n`;
    md += `- **Nama:** ${nama}\n`;
    md += `- **NIM:** ${nim}\n`;
    md += `- **Kelas / Prodi:** ${kelas}\n`;
    md += `- **Mata Kuliah:** ${mk}\n`;
    md += `- **Total Situs Tercatat:** ${state.sites.length} sistem di 6 kategori\n\n`;

    categories.forEach((cat, idx) => {
      const items = state.sites.filter((s) => s.category === cat.id);
      md += `## ${idx + 1}. ${cat.name} (${items.length} Sistem)\n\n`;
      md += `| No | Nama Sistem / Layanan | Alamat Situs (URL) | Fungsi Utama | Pengguna Utama | Status & Auth |\n`;
      md += `| --- | --- | --- | --- | --- | --- |\n`;
      items.forEach((s, i) => {
        const urlCol = s.legacyUrl ? `${s.url} (lama: ${s.legacyUrl})` : s.url;
        md += `| ${i + 1} | **${s.name}** | ${urlCol} | ${s.fungsi.replace(/\|/g, "/")} | ${s.pengguna} | ${statusLabel(s.status).text} / ${authLabel(s.authType).text} |\n`;
      });
      md += `\n`;
    });

    md += `## Ringkasan Pemetaan 4 Domain Arsitektur Enterprise\n\n`;
    eaFramework.domains.forEach((d) => {
      md += `### ${d.title} (${d.phase})\n${d.summary}\n\n`;
    });

    md += `## Roadmap Transisi Bertahap\n\n`;
    md += `| Fase | Rentang Waktu | Fokus Implementasi | Domain | Dampak |\n| --- | --- | --- | --- | --- |\n`;
    eaFramework.roadmap.forEach((r) => {
      md += `| ${r.phase} | ${r.timeline} | ${r.focus} | ${r.domains} | ${r.impact} |\n`;
    });

    downloadFile("pencatatan-situs-uin-jakarta.md", md, "text/markdown;charset=utf-8;");
    showToast("Laporan Markdown (.md) berhasil diunduh.");
  }

  function exportJson() {
    const payload = {
      exportedAt: new Date().toISOString(),
      profile: state.profile,
      sites: state.sites
    };
    downloadFile("sipes-uin-jakarta-backup.json", JSON.stringify(payload, null, 2), "application/json");
    showToast("Backup JSON berhasil diunduh.");
  }

  function importJson(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        const importedSites = Array.isArray(data) ? data : data.sites;
        if (!Array.isArray(importedSites) || importedSites.length === 0) {
          throw new Error("Format JSON tidak memiliki array sites.");
        }
        state.sites = importedSites;
        if (data.profile && typeof data.profile === "object") {
          state.profile = { ...state.profile, ...data.profile };
          saveProfile();
        }
        saveSites();
        renderAll();
        showToast(`Berhasil mengimpor ${importedSites.length} catatan situs.`);
      } catch (err) {
        alert("Gagal mengimpor file JSON: " + err.message);
      }
    };
    reader.readAsText(file);
  }

  function buildPrintReport() {
    const nama = state.profile.name || "....................................................";
    const nim = state.profile.nim || "....................................................";
    const kelas = state.profile.kelas || "....................................................";
    const mk = state.profile.course || "Arsitektur Integrasi Enterprise";
    const today = new Date().toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

    const catTablesHtml = categories
      .map((cat, cIdx) => {
        const items = state.sites.filter((s) => s.category === cat.id);
        return `
          <h2 class="print-cat-title">${String.fromCharCode(65 + cIdx)}. ${esc(cat.name)} (${items.length} Sistem)</h2>
          <p style="margin:0 0 8px;font-size:9.5pt;color:#444;">${esc(cat.description)}</p>
          <table class="print-table">
            <thead>
              <tr>
                <th style="width:28px;">No</th>
                <th style="width:19%;">Nama Sistem / Layanan</th>
                <th style="width:20%;">Alamat Situs (URL)</th>
                <th>Fungsi Utama</th>
                <th style="width:16%;">Pengguna Utama</th>
                <th style="width:13%;">Status / Auth</th>
              </tr>
            </thead>
            <tbody>
              ${items
                .map(
                  (s, idx) => `
                <tr>
                  <td>${idx + 1}</td>
                  <td><strong>${esc(s.name)}</strong></td>
                  <td style="word-break:break-all;font-family:monospace;font-size:8.5pt;">
                    ${esc(s.url.replace(/^https?:\/\//, ""))}
                    ${s.legacyUrl ? `<br><span style="color:#666;">(lama: ${esc(s.legacyUrl)})</span>` : ""}
                  </td>
                  <td>${esc(s.fungsi)}</td>
                  <td>${esc(s.pengguna)}</td>
                  <td>${statusLabel(s.status).text}<br>${authLabel(s.authType).text}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        `;
      })
      .join("");

    const sorRows = eaFramework.domains
      .find((d) => d.id === "data")
      .systemOfRecord.map(
        (r) => `
        <tr>
          <td><strong>${esc(r.entity)}</strong></td>
          <td>${esc(r.sor)}</td>
          <td>${esc(r.reason)}</td>
        </tr>
      `
      )
      .join("");

    const roadmapRows = eaFramework.roadmap
      .map(
        (r) => `
        <tr>
          <td><strong>${esc(r.phase)}</strong> (${esc(r.timeline)})</td>
          <td>${esc(r.focus)}</td>
          <td>${esc(r.domains)}</td>
          <td>${esc(r.impact)}</td>
        </tr>
      `
      )
      .join("");

    document.getElementById("print-report").innerHTML = `
      <div class="print-header">
        <h1>TUGAS ARSITEKTUR INTEGRASI ENTERPRISE</h1>
        <p><strong>Pemetaan Portofolio Situs &amp; Analisis 4 Domain Arsitektur Enterprise UIN Syarif Hidayatullah Jakarta</strong></p>
        <p>Dicetak dari SIPES UIN Jakarta · Tanggal: ${esc(today)}</p>
      </div>

      <div class="print-meta">
        <div><strong>Nama:</strong> ${esc(nama)}</div>
        <div><strong>NIM:</strong> ${esc(nim)}</div>
        <div><strong>Kelas / Prodi:</strong> ${esc(kelas)}</div>
        <div><strong>Mata Kuliah:</strong> ${esc(mk)}</div>
      </div>

      <h2 class="print-cat-title">1. Pencatatan Portofolio Situs Berdasarkan 6 Kategori (${state.sites.length} Sistem)</h2>
      ${catTablesHtml}

      <h2 class="print-cat-title">2. Pemetaan System of Record (Arsitektur Data)</h2>
      <table class="print-table">
        <thead>
          <tr>
            <th>Entitas Data</th>
            <th>System of Record</th>
            <th>Alasan</th>
          </tr>
        </thead>
        <tbody>${sorRows}</tbody>
      </table>

      <h2 class="print-cat-title">3. Roadmap Transisi Integrasi (TOGAF ADM)</h2>
      <table class="print-table">
        <thead>
          <tr>
            <th>Fase &amp; Durasi</th>
            <th>Fokus Implementasi</th>
            <th>Domain</th>
            <th>Dampak Bisnis</th>
          </tr>
        </thead>
        <tbody>${roadmapRows}</tbody>
      </table>
    `;
  }

  function triggerPrint() {
    buildPrintReport();
    window.print();
  }

  function clearFilters() {
    state.filters = {
      category: "all",
      status: "all",
      auth: "all",
      source: "all",
      search: ""
    };
    renderAll();
  }

  // ===== MASTER RENDER =====
  function renderAll() {
    renderSidebar();
    renderDashboard();
    renderCatalog();
    renderArchitecture();
  }

  // ===== EVENTS =====
  function bindEvents() {
    // Sidebar navigation
    document.querySelectorAll(".sidebar-nav .nav-item[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    // Mobile sidebar
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");
    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
      sidebar.classList.toggle("open");
      overlay.classList.toggle("open");
    });
    overlay.addEventListener("click", () => {
      sidebar.classList.remove("open");
      overlay.classList.remove("open");
    });

    // Hero buttons
    document.getElementById("heroGoCatalog").addEventListener("click", () => switchView("catalog"));
    document.getElementById("heroGoEA").addEventListener("click", () => switchView("architecture"));

    // Topbar actions
    document.getElementById("btnAddSite").addEventListener("click", () => openFormModal());
    document.getElementById("btnQuickPrint").addEventListener("click", triggerPrint);
    document.getElementById("btnToggleTheme").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
      renderArchitecture();
    });

    // Catalog filters
    document.getElementById("searchInput").addEventListener("input", (e) => {
      state.filters.search = e.target.value;
      renderCatalog();
    });
    document.getElementById("filterStatus").addEventListener("change", (e) => {
      state.filters.status = e.target.value;
      renderCatalog();
    });
    document.getElementById("filterAuth").addEventListener("change", (e) => {
      state.filters.auth = e.target.value;
      renderCatalog();
    });
    document.getElementById("filterSource").addEventListener("change", (e) => {
      state.filters.source = e.target.value;
      renderCatalog();
    });
    document.getElementById("btnClearFilters").addEventListener("click", clearFilters);

    document.getElementById("btnViewGrid").addEventListener("click", () => {
      state.catalogLayout = "grid";
      renderCatalog();
    });
    document.getElementById("btnViewTable").addEventListener("click", () => {
      state.catalogLayout = "table";
      renderCatalog();
    });

    // EA tabs
    document.querySelectorAll("#eaTabs .ea-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.eaDomain = btn.dataset.domain;
        renderArchitecture();
      });
    });

    // Forms
    document.getElementById("siteForm").addEventListener("submit", handleSaveSite);
    document.getElementById("btnEditProfile").addEventListener("click", openProfileModal);
    document.getElementById("profileForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.profile = {
        name: document.getElementById("profName").value.trim(),
        nim: document.getElementById("profNim").value.trim(),
        kelas: document.getElementById("profClass").value.trim(),
        course: document.getElementById("profCourse").value.trim() || "Arsitektur Integrasi Enterprise"
      };
      saveProfile();
      closeModal("profileModal");
      renderSidebar();
      showToast("Identitas mahasiswa berhasil disimpan.");
    });

    // Export page profile save
    document.getElementById("btnSaveExportProfile").addEventListener("click", () => {
      state.profile = {
        name: document.getElementById("expStudentName").value.trim(),
        nim: document.getElementById("expStudentNim").value.trim(),
        kelas: document.getElementById("expStudentClass").value.trim(),
        course: document.getElementById("expCourse").value.trim() || "Arsitektur Integrasi Enterprise"
      };
      saveProfile();
      renderSidebar();
      showToast("Identitas laporan berhasil disimpan.");
    });

    // Export actions
    document.getElementById("btnExportPrint").addEventListener("click", triggerPrint);
    document.getElementById("btnExportCsv").addEventListener("click", exportCsv);
    document.getElementById("btnExportMd").addEventListener("click", exportMarkdown);
    document.getElementById("btnExportJson").addEventListener("click", exportJson);
    document.getElementById("inputImportJson").addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) {
        importJson(e.target.files[0]);
        e.target.value = "";
      }
    });

    document.getElementById("btnResetData").addEventListener("click", () => {
      if (!confirm("Kembalikan seluruh catatan situs ke 41 data awal terverifikasi?")) return;
      state.sites = structuredClone(initialSites);
      saveSites();
      clearFilters();
      showToast("Dataset dikembalikan ke 41 situs awal terverifikasi.");
    });

    // Close modals
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.classList.remove("open");
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
      }
    });
  }

  // ===== INIT =====
  loadState();
  bindEvents();
  renderAll();
})();
