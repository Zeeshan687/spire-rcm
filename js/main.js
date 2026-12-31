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

const web3FormsKey = 'c37ad962-8d72-4f8c-b70e-d67a7a15cce1';

function pageNameForSubject() {
  const pathname = window.location.pathname;
  if (pathname.includes('/services/')) {
    return `${document.title.replace(/^Spire RCM \| /, '')} Page`;
  }
  if (pathname.endsWith('/contact.html') || pathname.endsWith('contact.html')) {
    return 'Contact Page';
  }
  return 'Home Page';
}

function selectedChallengeText(form) {
  const selections = Array.from(form.querySelectorAll('input[name="challenges"]:checked')).map((input) => {
    const label = input.closest('label');
    return label ? label.textContent.trim() : input.value;
  });
  return selections.length ? selections.join(', ') : 'None selected';
}

document.querySelectorAll('form.consultation-form, form.challenge-form, form.contact-form').forEach((form) => {
  if (!form.querySelector('input[name="botcheck"]')) {
    const honeypot = document.createElement('input');
    honeypot.type = 'checkbox';
    honeypot.name = 'botcheck';
    honeypot.className = 'hidden';
    honeypot.style.display = 'none';
    form.append(honeypot);
  }

  let status = form.querySelector('.form-status');
  if (!status) {
    status = document.createElement('p');
    status.className = 'form-status';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    form.append(status);
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const submitButton = form.querySelector('[type="submit"]');
    const originalButtonHtml = submitButton ? submitButton.innerHTML : '';
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'Sending...';
    }
    status.textContent = 'Sending...';

    const formData = new FormData(form);
    formData.set('access_key', web3FormsKey);
    formData.set('subject', `Spire RCM Website Submission - ${pageNameForSubject()} - ${form.classList.contains('challenge-form') ? 'Challenges Form' : form.classList.contains('contact-form') ? 'Contact Form' : 'Consultation Form'}`);
    if (form.classList.contains('challenge-form')) {
      formData.set('challenges', selectedChallengeText(form));
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      const result = await response.json();

      if (response.ok && result.success) {
        status.textContent = 'Thank you. Your message was sent successfully.';
        form.reset();
      } else {
        status.innerHTML = 'Sorry, your message could not be sent. Please email <a href="mailto:info@spirercm.com">info@spirercm.com</a>.';
      }
    } catch (_error) {
      status.innerHTML = 'Sorry, your message could not be sent. Please email <a href="mailto:info@spirercm.com">info@spirercm.com</a>.';
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = originalButtonHtml;
      }
    }
  });
});
