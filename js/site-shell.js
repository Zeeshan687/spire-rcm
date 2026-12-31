const serviceRecordsForShell = window.SPIRE_SERVICES || [];
const shellIsNestedServicePage = window.location.pathname.includes('/services/');
const shellSiteRoot = shellIsNestedServicePage ? '../' : './';
const contactTarget = `${shellSiteRoot}contact.html`;
const serviceMenuLinks = serviceRecordsForShell.map((service) => `
  <a href="${shellSiteRoot}services/${service.slug}.html">${service.menuTitle}</a>
`).join('');
const footerServiceLinks = serviceRecordsForShell.map((service) => `
  <a href="${shellSiteRoot}services/${service.slug}.html">${service.cardTitle}</a>
`).join('');

const headerTarget = document.querySelector('[data-site-header]');
if (headerTarget) {
  headerTarget.innerHTML = `
    <a class="skip-link" href="#main-content">Skip to content</a>
    <div class="topbar">
      <div class="container topbar-inner">
        <a class="phone-placeholder" href="${contactTarget}" aria-label="Phone: contact details coming soon">
          <svg aria-hidden="true" viewBox="0 0 20 20"><path d="M5.2 2.8h2.5l1.2 3.1-1.6 1.5a12 12 0 0 0 5.3 5.3l1.5-1.6 3.1 1.2v2.5a1.8 1.8 0 0 1-1.9 1.8A13.8 13.8 0 0 1 3.4 4.7a1.8 1.8 0 0 1 1.8-1.9Z"/></svg>
          <span>Phone: <strong>Coming soon</strong></span>
        </a>
        <a class="topbar-contact" href="${contactTarget}">Contact Us <span aria-hidden="true">↗</span></a>
      </div>
    </div>
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="${shellSiteRoot}index.html#home" aria-label="Spire RCM home">
          <img src="${shellSiteRoot}images/logo-compact.png" alt="Spire RCM">
        </a>
        <button class="menu-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="primary-navigation">
          <span></span><span></span><span></span>
        </button>
        <nav class="primary-navigation" id="primary-navigation" aria-label="Main navigation">
          <a class="nav-link" href="${shellSiteRoot}index.html#home">Home</a>
          <div class="services-item">
            <button class="services-toggle nav-link" type="button" aria-expanded="false" aria-controls="services-menu">
              Services <span class="chevron" aria-hidden="true"></span>
            </button>
            <div class="services-menu" id="services-menu">
              <a class="all-services-link" href="${shellSiteRoot}services.html">All Services <span aria-hidden="true">↗</span></a>
              ${serviceMenuLinks}
            </div>
          </div>
          <a class="nav-link" href="${shellSiteRoot}specialties.html">Specialties</a>
          <a class="nav-link" href="${shellSiteRoot}about.html">About</a>
          <a class="nav-link" href="${contactTarget}">Contact</a>
          <a class="button button--primary header-cta" href="${contactTarget}">Talk To An Expert <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>
  `;
}

const footerTarget = document.querySelector('[data-site-footer]');
if (footerTarget) {
  footerTarget.innerHTML = `
    <footer class="site-footer" id="footer-contact">
      <div class="container footer-grid">
        <div class="footer-brand-column">
          <a class="footer-brand" href="${shellSiteRoot}index.html#home" aria-label="Spire RCM home">
            <img src="${shellSiteRoot}images/logo-compact-white.png" alt="Spire RCM">
          </a>
          <p>Together, we achieve more.</p>
        </div>
        <nav class="footer-column" aria-label="Footer pages">
          <h2>Pages</h2>
          <a href="${shellSiteRoot}index.html#home">Home</a>
          <a href="${shellSiteRoot}services.html">Services</a>
          <a href="${shellSiteRoot}specialties.html">Specialties</a>
          <a href="${shellSiteRoot}about.html">About</a>
          <a href="${contactTarget}">Contact</a>
        </nav>
        <nav class="footer-column footer-service-links" aria-label="Footer services">
          <h2>Services</h2>
          ${footerServiceLinks}
        </nav>
        <div class="footer-column footer-contact">
          <h2>Contact</h2>
          <p>Phone: <a href="${contactTarget}">Coming soon</a></p>
          <p>Email: <a href="mailto:info@spirercm.com">info@spirercm.com</a></p>
          <p>Location: <span>Coming soon</span></p>
        </div>
      </div>
      <div class="container footer-bottom">
        <span>© 2026 Spire RCM</span>
        <span>Collaboration · Integrity · Excellence</span>
      </div>
    </footer>
  `;
}
