/* =========================================================
   WATO SOVEREIGN PORTAL - MASTER LAYOUT & NAVIGATION (layout.js)
   Standalone Script | Dynamic Drawer | Zero Clipping
   ========================================================= */

const watoHeaderHTML = `
<header class="wato-header" id="watoHeader">
  <div class="wato-top-bar">
    <span>WATO Sovereign Portal · Goldconomics & Mercy Logic Protocol</span>
    <span class="status-right">1 WAC = 1g 24k Gold · 99/1 SGF Active</span>
  </div>

  <div class="wato-nav-container">
    <a href="/index.html" class="wato-brand">
      <img src="favicon.png" alt="WATO Emblem" class="wato-logo-img">
      <span class="brand-title">WATO</span>
    </a>

    <nav class="wato-nav-menu" id="watoNavMenu" aria-label="Main navigation">
      <a href="index.html" class="nav-item">Home</a>
      <a href="world-blockchain.html" class="nav-item nav-item-highlight">World Blockchain</a>
      <a href="the-world-white-book.html" class="nav-item">The World White Book <span class="badge-pdf">PDF</span></a>
      <a href="whitepaper.html" class="nav-item">Whitepaper <span class="badge-pdf">PDF</span></a>
      <a href="technical-roadmap.html" class="nav-item">Technical Roadmap</a>
      <a href="wac-and-wacconomics.html" class="nav-item">WAC & WACconomics</a>
      <a href="wap-and-wapconomics.html" class="nav-item">WAP & WAPconomics</a>

      <div class="nav-dropdown">
        <button type="button" class="nav-item dropdown-toggle" aria-expanded="false">
          Gold Letters <span class="arrow">▾</span>
        </button>
        <div class="dropdown-menu">
          <div class="dropdown-header">Diplomatic Communiqués · 3 PDFs</div>
          <a href="the-7-letters.html">The 7 Letters <span class="badge-pdf">PDF</span></a>
          <a href="the-3-letters.html">The 3 Letters <span class="badge-pdf">PDF</span></a>
          <a href="open-letter-to-wgc.html">Open Letter to WGC <span class="badge-pdf">PDF</span></a>
        </div>
      </div>

      <div class="nav-dropdown">
        <button type="button" class="nav-item dropdown-toggle" aria-expanded="false">
          WATO Ecosystems <span class="arrow">▾</span>
        </button>
        <div class="dropdown-menu dropdown-grid">
          <div class="dropdown-header">Governance & Technical Protocols · 11 Modules</div>
          <a href="world-blockchain.html">World Blockchain (L1)</a>
          <a href="ot-for-dam.html">OT for DaM</a>
          <a href="monetary-system.html">Monetary System</a>
          <a href="sovereign-banking.html">Sovereign Banking</a>
          <a href="/team-15.html">Team 15</a>
          <a href="sgea.html">SGEA</a>
          <a href="privacy-policy.html">Privacy Policy <span class="badge-pdf">PDF</span></a>
          <a href="w3-soldiers.html">W3 Soldiers</a>
          <a href="world-white-committee.html">World White Committee</a>
          <a href="world-dao.html">World DAO</a>
          <a href="sovereign-genesis-fund.html">Sovereign Genesis Fund</a>
        </div>
      </div>

      <div class="nav-dropdown">
        <button type="button" class="nav-item dropdown-toggle" aria-expanded="false">
          Early Supporters <span class="arrow">▾</span>
        </button>
        <div class="dropdown-menu">
          <div class="dropdown-header">Supporters & Treasury · $50k Cap</div>
          <a href="contribute.html">Contribute Wallet & QR</a>
          <a href="community-supporters.html">Community Supporters</a>
          <a href="ecosystem-supporters.html">Ecosystem Supporters</a>
        </div>
      </div>

      <a href="pitch-deck.html" class="nav-item">Pitch Deck <span class="badge-pdf">PDF</span></a>
      <a href="contact-us.html" class="nav-item">Contact Us</a>
    </nav>

    <div class="wato-actions">
      <button type="button" id="themeToggleBtn" class="theme-btn" title="Switch Dark/Light Mode" aria-label="Toggle Theme">
        ☀️
      </button>
      <a href="https://account.wato.world" target="_blank" rel="noopener noreferrer" class="btn-account">
        <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
          <circle cx="12" cy="7" r="4"></circle>
        </svg>
        <span>ACCOUNT</span>
      </a>
      <button
        type="button"
        class="mobile-menu-btn"
        id="mobileMenuBtn"
        aria-label="Toggle navigation menu"
        aria-controls="wato-mobile-drawer"
        aria-expanded="false"
      >
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
      </button>
    </div>
  </div>
</header>

<div id="wato-drawer-backdrop" class="wato-drawer-backdrop hidden" aria-hidden="true"></div>
<nav id="wato-mobile-drawer" class="wato-mobile-drawer hidden" aria-label="Mobile navigation drawer"></nav>
`;

const watoFooterHTML = `
<footer class="wato-footer">
  <div class="footer-container">
    <div class="footer-grid">
      <div>
        <span class="footer-col-tag">Section A // Constitutional Sanctuary</span>
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px;">
          <img src="favicon.png" alt="WATO Emblem" class="wato-logo-img">
          <h3 class="footer-col-title" style="margin:0;">DISCLAIMER</h3>
        </div>
        <p class="footer-desc">
          WATO operates as a decentralized, non-debt Web3 economic framework. WAC and WAP are cryptographic utility assets and do not constitute legal tender or investment contracts. Please read our full [Legal Disclaimer & Risk Disclosure (disclaimer.html)] before participating.
          GO TO DISCLAIMER PAGE --->
          <a href="disclaimer.html" class="text-gold-400 hover:text-gold-300 font-bold underline transition-all" style="color: var(--gold-accent);">
            <i class="fa-solid fa-scale-balanced mr-1"></i> Full Legal Disclaimer & Risk Disclosure
          </a>
        </p>
        <hr>
        <div class="footer-motto">“WATO ---> Global Currency, Saving Lives”</div>
        <p class="footer-desc">
          A nationless, permissionless economic sanctuary replacing predatory debt with <strong>Mercy Logic</strong>—anchored by <strong>Goldconomics</strong> (1 WAC = 1g 24k physical gold) and governed by the programmatic <strong>99/1 SGF Wealth Redistribution Model</strong> routing 99% of capital into the untouchable World DAO Treasury.
        </p>
        <div class="footer-specs">
          <div class="spec-item"><span>Authority</span><strong>World DAO & WWC</strong></div>
          <div class="spec-item"><span>Monetary Standard</span><strong>1 WAC = 1g 24k Gold</strong></div>
          <div class="spec-item"><span>Treasury Split</span><strong>99% WDT / 1% OT for DaM</strong></div>
          <div class="spec-item"><span>Status</span><strong>Verified Constitutional Spec</strong></div>
        </div>
        <div class="footer-stewardship">
          <strong>Constitutional Stewardship:</strong> Sovereign Architect SAN T. (Sani-The-Great), Leader & Chief Organizer, OT for DaM · Official Portal: <a href="https://wato.world" style="color: var(--gold-accent); text-decoration: none;">wato.world</a>
        </div>
      </div>

      <div>
        <span class="footer-col-tag">Section B // Governance & Monetary Spec</span>
        <h3 class="footer-col-title">Core Protocols & White Book</h3>
        <ul class="footer-links">
          <li><a href="index.html">Home</a></li>
          <li><a href="world-blockchain.html" style="color: var(--gold-accent); font-weight: 700;">World Blockchain (L1)</a></li>
          <li><a href="the-world-white-book.html">The World White Book <span class="badge-pdf">PDF</span></a></li>
          <li><a href="whitepaper.html">Whitepaper <span class="badge-pdf">PDF</span></a></li>
          <li><a href="technical-roadmap.html">Technical Roadmap</a></li>
          <li><a href="wac-and-wacconomics.html">WAC & WACconomics</a></li>
          <li><a href="wap-and-wapconomics.html">WAP & WAPconomics</a></li>
          <li><a href="world-dao.html">World DAO Governance</a></li>
          <li><a href="world-white-committee.html">World White Committee</a></li>
          <li><a href="sovereign-genesis-fund.html">Sovereign Genesis Fund 99/1</a></li>
        </ul>
        <div class="footer-sub-group">
          <span class="footer-sub-title">Gold Letters & Diplomatic Communiqués</span>
          <div class="footer-pill-links">
            <a href="the-7-letters.html" class="pill-link">7 Letters</a>
            <a href="the-3-letters.html" class="pill-link">3 Letters</a>
            <a href="open-letter-to-wgc.html" class="pill-link">WGC Letter</a>
          </div>
        </div>
      </div>

      <div>
        <span class="footer-col-tag">Section C // Infrastructure & Portals</span>
        <h3 class="footer-col-title">Ecosystem & Portal Access</h3>
        <ul class="footer-links">
          <li><a href="sovereign-banking.html">Sovereign Banking & SOFORA</a></li>
          <li><a href="monetary-system.html">Monetary System</a></li>
          <li><a href="ot-for-dam.html">OT for DaM</a></li>
          <li><a href="team-15.html">Team 15 Assembly</a></li>
          <li><a href="sgea.html">SGEA Commission</a></li>
          <li><a href="w3-soldiers.html">W3+ Soldiers Vanguard</a></li>
          <li><a href="contribute.html">Vault Contribution & Wallet</a></li>
          <li><a href="community-supporters.html">Early & Community Supporters</a></li>
          <li><a href="ecosystem-supporters.html">Ecosystem Supporters & Audit Partners</a></li>
          <li><a href="contact-us.html">Diplomatic Contact</a></li>
        </ul>
        <div class="footer-sub-group">
          <div class="footer-pill-links">
            <a href="pitch-deck.html" class="pill-link">Pitch Deck (PDF)</a>
            <a href="privacy-policy.html" class="pill-link">Privacy Policy</a>
          </div>
          <a href="https://account.wato.world" target="_blank" rel="noopener noreferrer" class="footer-account-btn">
            Account Portal Redirect ↗
          </a>
        </div>
      </div>
    </div>

    <div class="footer-badges">
      <div class="verify-badge"><span class="verify-dot"></span> 99/1 SGF Untouchable Treasury Verified</div>
      <div class="verify-badge"><span class="verify-dot"></span> SOFORA Asset Seizure Immunity</div>
      <div class="verify-badge"><span class="verify-dot"></span> EVM & ZK-Proof Security Audited (OpenZeppelin / CertiK)</div>
      <div class="verify-badge"><span class="verify-dot"></span> Genesis Mainnet Target Active</div>
    </div>

    <div class="footer-bottom">
      <div>© 2025–2026 World Aid and Trade Organization (WATO). All Rights Reserved.</div>
      <div>Licensed under <strong>CC BY-NC-SA 4.0</strong> Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International.</div>
    </div>
  </div>
</footer>
`;

function updateHeaderHeightVar() {
  const header = document.getElementById("watoHeader");
  if (header) {
    document.documentElement.style.setProperty(
      "--wato-header-height",
      `${header.offsetHeight}px`
    );
  }
}

function setMobileDrawerState(isOpen) {
  const drawer = document.getElementById("wato-mobile-drawer");
  const backdrop = document.getElementById("wato-drawer-backdrop");
  const btn = document.getElementById("mobileMenuBtn");
  if (!drawer || !btn) return;

  updateHeaderHeightVar();

  drawer.classList.toggle("hidden", !isOpen);
  if (backdrop) backdrop.classList.toggle("hidden", !isOpen);
  btn.classList.toggle("is-open", isOpen);
  btn.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("wato-drawer-open", isOpen);
}

window.toggleMobileMenu = function () {
  const drawer = document.getElementById("wato-mobile-drawer");
  if (!drawer) return;
  const isCurrentlyOpen = !drawer.classList.contains("hidden");
  setMobileDrawerState(!isCurrentlyOpen);
};

function populateMobileDrawer() {
  const drawer = document.getElementById("wato-mobile-drawer");
  if (!drawer) return;

  const seen = new Set();
  const currentPath = window.location.pathname.split("/").pop() || "index.html";

  function normalizeHref(href) {
    return (href || "").trim().toLowerCase().replace(/^\.\//, "");
  }

  function addLink(href, label, extraClass) {
    const cleanHref = (href || "").trim();
    const cleanLabel = (label || "").replace(/\s+/g, " ").trim();
    if (!cleanHref || !cleanLabel || cleanHref === "#") return;

    const key = `${normalizeHref(cleanHref)}|${cleanLabel.toLowerCase()}`;
    if (seen.has(key)) return;
    seen.add(key);

    const a = document.createElement("a");
    a.href = cleanHref;
    a.textContent = cleanLabel;
    if (extraClass) a.className = extraClass;

    if (normalizeHref(cleanHref) === normalizeHref(currentPath)) {
      a.classList.add("active");
    }

    a.addEventListener("click", () => setMobileDrawerState(false));
    drawer.appendChild(a);
  }

  const labelCore = document.createElement("div");
  labelCore.className = "drawer-section-label";
  labelCore.textContent = "Core Navigation";
  drawer.appendChild(labelCore);

  addLink("world-blockchain.html", "World Blockchain (L1)", "drawer-highlight");

  document.querySelectorAll("#watoNavMenu a[href]").forEach((link) => {
    if (normalizeHref(link.getAttribute("href")) === "world-blockchain.html") return;
    addLink(link.getAttribute("href"), link.textContent);
  });

  const secondaryLinks = document.querySelectorAll(
    ".sub-header a[href], .sub-nav a[href], .wato-sub-header a[href], nav.secondary-nav a[href]"
  );
  if (secondaryLinks.length > 0) {
    const labelSub = document.createElement("div");
    labelSub.className = "drawer-section-label";
    labelSub.textContent = "Sub-Pages & Resources";
    drawer.appendChild(labelSub);
    secondaryLinks.forEach((link) => addLink(link.getAttribute("href"), link.textContent));
  }

  const labelActions = document.createElement("div");
  labelActions.className = "drawer-section-label";
  labelActions.textContent = "Legal & Participation";
  drawer.appendChild(labelActions);

  addLink("disclaimer.html", "Legal Disclaimer & Risk Disclosure");
  addLink("contribute.html", "Phase 1 Grant / Donate (CTA)", "drawer-cta");
}

document.addEventListener("DOMContentLoaded", () => {
  const headerPlaceholder =
    document.getElementById("header-placeholder") ||
    document.getElementById("wato-header-placeholder");
  if (headerPlaceholder) {
    headerPlaceholder.innerHTML = watoHeaderHTML;
  } else {
    document.body.insertAdjacentHTML("afterbegin", watoHeaderHTML);
  }

  const footerPlaceholder =
    document.getElementById("footer-placeholder") ||
    document.getElementById("wato-footer-placeholder");
  if (footerPlaceholder) {
    footerPlaceholder.innerHTML = watoFooterHTML;
  } else {
    document.body.insertAdjacentHTML("beforeend", watoFooterHTML);
  }

  initLayoutFunctionality();
});

function initLayoutFunctionality() {
  updateHeaderHeightVar();
  populateMobileDrawer();

  // Theme Toggle
  const themeBtn = document.getElementById("themeToggleBtn");
  const savedTheme = localStorage.getItem("wato-theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    if (themeBtn) themeBtn.innerHTML = "🌙";
  }
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");
      const isLight = document.body.classList.contains("light-mode");
      themeBtn.innerHTML = isLight ? "🌙" : "☀️";
      localStorage.setItem("wato-theme", isLight ? "light" : "dark");
    });
  }

  // Active Link Highlight
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".wato-nav-menu a, .footer-links a").forEach((link) => {
    if (link.getAttribute("href") === currentPath) link.classList.add("active");
  });

  // Desktop Dropdowns
  const dropdowns = document.querySelectorAll(".nav-dropdown");
  dropdowns.forEach((dropdown) => {
    const btn = dropdown.querySelector(".dropdown-toggle");
    if (!btn) return;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = dropdown.classList.contains("open");
      dropdowns.forEach((d) => {
        d.classList.remove("open");
        const b = d.querySelector(".dropdown-toggle");
        if (b) b.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        dropdown.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Mobile Menu & Backdrop
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const backdrop = document.getElementById("wato-drawer-backdrop");
  const drawer = document.getElementById("wato-mobile-drawer");

  if (mobileBtn) {
    mobileBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      window.toggleMobileMenu();
    });
  }
  if (backdrop) {
    backdrop.addEventListener("click", () => setMobileDrawerState(false));
  }

  document.addEventListener("click", (e) => {
    dropdowns.forEach((d) => {
      d.classList.remove("open");
      const b = d.querySelector(".dropdown-toggle");
      if (b) b.setAttribute("aria-expanded", "false");
    });
    if (
      drawer &&
      !drawer.classList.contains("hidden") &&
      !drawer.contains(e.target) &&
      mobileBtn &&
      !mobileBtn.contains(e.target)
    ) {
      setMobileDrawerState(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      dropdowns.forEach((d) => {
        d.classList.remove("open");
        const b = d.querySelector(".dropdown-toggle");
        if (b) b.setAttribute("aria-expanded", "false");
      });
      setMobileDrawerState(false);
    }
  });

  window.addEventListener("resize", () => {
    updateHeaderHeightVar();
    if (window.innerWidth > 1024) setMobileDrawerState(false);
  });
}
