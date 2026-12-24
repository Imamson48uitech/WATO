const watoHeaderHTML = `
<header class="wato-header" id="watoHeader">
  <div class="wato-top-bar">
    <span>WATO Sovereign Portal &middot; Goldconomics &amp; Mercy Logic Protocol</span>
    <span class="status-right">1 WAC = 1g 24k Gold &middot; 99/1 SGF Active</span>
  </div>

  <div class="wato-nav-container">
    <a href="index.html" class="wato-brand">
      <img src="favicon.png" alt="WATO Emblem" class="wato-logo-img">
      <div class="wato-brand-text">
        <span class="brand-title">WATO</span>
        <span class="brand-subtitle">SOVEREIGN PORTAL</span>
      </div>
    </a>

    <nav class="wato-nav-menu" id="watoNavMenu">
      <a href="index.html" class="nav-item">Home</a>
      <a href="the-world-white-book.html" class="nav-item">The World White Book <span class="badge-pdf">PDF</span></a>
      <a href="whitepaper.html" class="nav-item">Whitepaper <span class="badge-pdf">PDF</span></a>
      <a href="technical-roadmap.html" class="nav-item">Technical Roadmap</a>
      <a href="wac-and-wacconomics.html" class="nav-item">WAC &amp; WACconomics</a>
      <a href="wap-and-wapconomics.html" class="nav-item">WAP &amp; WAPconomics</a>

      <div class="nav-dropdown">
        <button type="button" class="nav-item dropdown-toggle" aria-expanded="false">
          Gold Letters <span class="arrow">&#9662;</span>
        </button>
        <div class="dropdown-menu">
          <div class="dropdown-header">Diplomatic Communiqu&eacute;s &middot; 3 PDFs</div>
          <a href="the-7-letters.html">The 7 Letters <span class="badge-pdf">PDF</span></a>
          <a href="the-3-letters.html">The 3 Letters <span class="badge-pdf">PDF</span></a>
          <a href="open-letter-to-wgc.html">Open Letter to WGC <span class="badge-pdf">PDF</span></a>
        </div>
      </div>

      <div class="nav-dropdown">
        <button type="button" class="nav-item dropdown-toggle" aria-expanded="false">
          WATO Ecosystems <span class="arrow">&#9662;</span>
        </button>
        <div class="dropdown-menu dropdown-grid">
          <div class="dropdown-header">Governance &amp; Technical Protocols &middot; 10 Modules</div>
          <a href="ot-for-dam.html">OT for DaM</a>
          <a href="monetary-system.html">Monetary System</a>
          <a href="sovereign-banking.html">Sovereign Banking</a>
          <a href="team-15.html">Team 15</a>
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
          Early Supporters <span class="arrow">&#9662;</span>
        </button>
        <div class="dropdown-menu">
          <div class="dropdown-header">Supporters &amp; Treasury &middot; $50k Cap</div>
          <a href="contribute.html">Contribute Wallet &amp; QR</a>
          <a href="community-supporters.html">Community Supporters</a>
          <a href="ecosystem-supporters.html">Ecosystem Supporters</a>
        </div>
      </div>

      <a href="pitch-deck.html" class="nav-item">Pitch Deck <span class="badge-pdf">PDF</span></a>
      <a href="contact-us.html" class="nav-item">Contact Us</a>
    </nav>

    <div class="wato-actions">
      <button type="button" id="themeToggleBtn" class="theme-btn" title="Switch Dark/Light Mode" aria-label="Toggle Theme">
        &#9728;&#65039;
      </button>
      <a href="https://account.wato.world" target="_blank" rel="noopener noreferrer" class="btn-account">
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
          <circle cx="12" cy="7" r="4"></circle>
        </svg>
        ACCOUNT
      </a>
      <button type="button" class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Open Menu">&#9776;</button>
    </div>
  </div>
</header>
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
		<a href="disclaimer.html" class="text-gold-400 hover:text-gold-300 font-bold underline transition-all">
            <i class="fa-solid fa-scale-balanced mr-1"></i> Full Legal Disclaimer & Risk Disclosure
        </a>
		 </p>
		<hr>
        <div class="footer-motto">&ldquo;WATO ---> Global Currency, Saving Lives&rdquo;</div>
        <p class="footer-desc">
          A nationless, permissionless economic sanctuary replacing predatory debt with <strong>Mercy Logic</strong>&mdash;anchored by <strong>Goldconomics</strong> (1 WAC = 1g 24k physical gold) and governed by the programmatic <strong>99/1 SGF Wealth Redistribution Model</strong> routing 99% of capital into the untouchable World DAO Treasury.
        </p>

        <div class="footer-specs">
          <div class="spec-item">
            <span>Authority</span>
            <strong>World DAO &amp; WWC</strong>
          </div>
          <div class="spec-item">
            <span>Monetary Standard</span>
            <strong>1 WAC = 1g 24k Gold</strong>
          </div>
          <div class="spec-item">
            <span>Treasury Split</span>
            <strong>99% WDT / 1% OT for DaM</strong>
          </div>
          <div class="spec-item">
            <span>Status</span>
            <strong>Verified Constitutional Spec</strong>
          </div>
        </div>

        <div class="footer-stewardship">
          <strong>Constitutional Stewardship:</strong> Sovereign Architect SAN T. (Sani-The-Great), Leader &amp; Chief Organizer, OT for DaM &middot; Official Portal: <a href="https://wato.world" style="color: var(--gold-accent); text-decoration: none;">wato.world</a>
        </div>
      </div>

      <div>
        <span class="footer-col-tag">Section B // Governance &amp; Monetary Spec</span>
        <h3 class="footer-col-title">Core Protocols &amp; White Book</h3>
        <ul class="footer-links">
          <li><a href="index.html">Home</a></li>
          <li><a href="the-world-white-book.html">The World White Book <span class="badge-pdf">PDF</span></a></li>
          <li><a href="whitepaper.html">Whitepaper <span class="badge-pdf">PDF</span></a></li>
          <li><a href="technical-roadmap.html">Technical Roadmap</a></li>
          <li><a href="wac-and-wacconomics.html">WAC &amp; WACconomics</a></li>
          <li><a href="wap-and-wapconomics.html">WAP &amp; WAPconomics</a></li>
          <li><a href="world-dao.html">World DAO Governance</a></li>
          <li><a href="world-white-committee.html">World White Committee</a></li>
          <li><a href="sovereign-genesis-fund.html">Sovereign Genesis Fund 99/1</a></li>
        </ul>

        <div class="footer-sub-group">
          <span class="footer-sub-title">Gold Letters &amp; Diplomatic Communiqu&eacute;s</span>
          <div class="footer-pill-links">
            <a href="the-7-letters.html" class="pill-link">7 Letters</a>
            <a href="the-3-letters.html" class="pill-link">3 Letters</a>
            <a href="open-letter-to-wgc.html" class="pill-link">WGC Letter</a>
          </div>
        </div>
      </div>

      <div>
        <span class="footer-col-tag">Section C // Infrastructure &amp; Portals</span>
        <h3 class="footer-col-title">Ecosystem &amp; Portal Access</h3>
        <ul class="footer-links">
          <li><a href="sovereign-banking.html">Sovereign Banking &amp; SOFORA</a></li>
          <li><a href="monetary-system.html">Monetary System</a></li>
          <li><a href="ot-for-dam.html">OT for DaM</a></li>
          <li><a href="team-15.html">Team 15 Assembly</a></li>
          <li><a href="sgea.html">SGEA Commission</a></li>
          <li><a href="w3-soldiers.html">W3+ Soldiers Vanguard</a></li>
          <li><a href="contribute.html">Vault Contribution &amp; Wallet</a></li>
          <li><a href="community-supporters.html">Early &amp; Community Supporters</a></li>
          <li><a href="ecosystem-supporters.html">Ecosystem Supporters &amp; Audit Partners</a></li>
          <li><a href="contact-us.html">Diplomatic Contact</a></li>
        </ul>

        <div class="footer-sub-group">
          <div class="footer-pill-links">
            <a href="pitch-deck.html" class="pill-link">Pitch Deck (PDF)</a>
            <a href="privacy-policy.html" class="pill-link">Privacy Policy</a>
          </div>
          <a href="https://account.wato.world" target="_blank" rel="noopener noreferrer" class="footer-account-btn">
            Account Portal Redirect &#8599;
          </a>
        </div>
      </div>

    </div>

    <div class="footer-badges">
      <div class="verify-badge"><span class="verify-dot"></span> 99/1 SGF Untouchable Treasury Verified</div>
      <div class="verify-badge"><span class="verify-dot"></span> SOFORA Asset Seizure Immunity</div>
      <div class="verify-badge"><span class="verify-dot"></span> EVM &amp; ZK-Proof Security Audited (OpenZeppelin / CertiK)</div>
      <div class="verify-badge"><span class="verify-dot"></span> Genesis Mainnet Target Active</div>
    </div>

    <div class="footer-bottom">
      <div>&copy; 2025&ndash;2026 World Aid and Trade Organization (WATO). All Rights Reserved.</div>
      <div>Licensed under <strong>CC BY-NC-SA 4.0</strong> Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International.</div>
    </div>
  </div>
</footer>
`;

document.addEventListener("DOMContentLoaded", () => {
  const headerPlaceholder = document.getElementById("header-placeholder");
  if (headerPlaceholder) {
headerPlaceholder.innerHTML = watoHeaderHTML;
}
const footerPlaceholder = document.getElementById("footer-placeholder");
if (footerPlaceholder) {
footerPlaceholder.innerHTML = watoFooterHTML;
}
initLayoutFunctionality();
});
function initLayoutFunctionality() {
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
const currentPath = window.location.pathname.split("/").pop() || "index.html";
const allLinks = document.querySelectorAll(".wato-nav-menu a, .footer-links a");
allLinks.forEach((link) => {
if (link.getAttribute("href") === currentPath) {
link.classList.add("active");
}
});
const dropdowns = document.querySelectorAll(".nav-dropdown");
dropdowns.forEach((dropdown) => {
const btn = dropdown.querySelector(".dropdown-toggle");
if (!btn) return;
btn.addEventListener("click", (e) => {
e.stopPropagation();
const isOpen = dropdown.classList.contains("open");
dropdowns.forEach((d) => d.classList.remove("open"));
if (!isOpen) dropdown.classList.add("open");
});
});
document.addEventListener("click", () => {
dropdowns.forEach((d) => d.classList.remove("open"));
});
document.addEventListener("keydown", (e) => {
if (e.key === "Escape") {
dropdowns.forEach((d) => d.classList.remove("open"));
}
});
const mobileBtn = document.getElementById("mobileMenuBtn");
const navMenu = document.getElementById("watoNavMenu");
if (mobileBtn && navMenu) {
mobileBtn.addEventListener("click", () => {
navMenu.classList.toggle("mobile-open");
});
}
}