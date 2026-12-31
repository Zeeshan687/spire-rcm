const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-navigation');
const servicesItem = document.querySelector('.services-item');
const servicesToggle = document.querySelector('.services-toggle');

if (window.matchMedia('(hover: none), (pointer: coarse)').matches) {
  document.querySelectorAll('.service-grid, .specialty-grid').forEach((grid) => {
    grid.addEventListener('click', (event) => {
      const card = event.target.closest('.service-card, .specialty-card');

      if (!card || !grid.contains(card)) return;

      grid.querySelectorAll('.service-card.is-active, .specialty-card.is-active').forEach((activeCard) => {
        if (activeCard !== card) activeCard.classList.remove('is-active');
      });
      card.classList.add('is-active');
    });
  });
}

function closeNavigation() {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation menu');
  navigation.classList.remove('is-open');
  servicesItem.classList.remove('is-open');
  servicesToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  menuToggle.setAttribute('aria-label', isExpanded ? 'Open navigation menu' : 'Close navigation menu');
  navigation.classList.toggle('is-open', !isExpanded);
});

servicesToggle.addEventListener('click', () => {
  const isExpanded = servicesToggle.getAttribute('aria-expanded') === 'true';
  servicesToggle.setAttribute('aria-expanded', String(!isExpanded));
  servicesItem.classList.toggle('is-open', !isExpanded);
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    closeNavigation();
  }
});

document.addEventListener('click', (event) => {
  if (!servicesItem.contains(event.target)) {
    servicesItem.classList.remove('is-open');
    servicesToggle.setAttribute('aria-expanded', 'false');
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeNavigation();
    menuToggle.focus();
  }
});

const contactPageForm = document.querySelector('.contact-form');

if (contactPageForm) {
  const savedDraft = sessionStorage.getItem('spireContactDraft');
  if (savedDraft) {
    const draft = JSON.parse(savedDraft);
    ['name', 'email', 'phone'].forEach((fieldName) => {
      const field = contactPageForm.elements.namedItem(fieldName);
      if (field && draft[fieldName]) {
        field.value = draft[fieldName];
      }
    });
    sessionStorage.removeItem('spireContactDraft');
  }

  contactPageForm.addEventListener('submit', (event) => {
    event.preventDefault();
  });
}

document.querySelectorAll('.consultation-form, .challenge-form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const draft = {};
    ['name', 'email', 'phone'].forEach((fieldName) => {
      const field = form.elements.namedItem(fieldName);
      if (field) {
        draft[fieldName] = field.value;
      }
    });
    sessionStorage.setItem('spireContactDraft', JSON.stringify(draft));
    window.location.href = window.location.pathname.includes('/services/')
      ? '../contact.html'
      : 'contact.html';
  });
});
