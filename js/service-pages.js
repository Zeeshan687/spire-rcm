const serviceRecords = [
  {
    slug: 'medical-billing',
    menuTitle: 'Medical Billing',
    cardTitle: 'Medical Billing',
    title: 'Medical Billing',
    summary: 'Charge entry, claim filing and payment posting handled accurately.',
    icon: '<svg aria-hidden="true" viewBox="0 0 32 32"><path d="M8 4h11l6 6v18H8V4Z"/><path d="M19 4v7h6M12 16h9M12 20h9M12 24h5"/></svg>',
    intro: 'Support for the billing work that connects each patient visit to a clear, complete claim and account record.',
    work: [
      'Enter charges using visit details and the information supplied by your practice.',
      'Prepare claims and send them to the appropriate payer.',
      'Review payer responses and post payments and adjustments to the account.',
      'Track open balances and follow up on claims that need attention.',
      'Keep billing activity organized for your team to review.'
    ],
    helps: [
      { title: 'A more orderly claim flow', text: 'Keep routine billing work moving from charge entry through submission and response.' },
      { title: 'Clearer account records', text: 'Connect payments and adjustments with the claim and patient account they relate to.' },
      { title: 'Support for your team', text: 'Make billing tasks and outstanding follow-up easier to see.' }
    ],
    faqs: [
      { question: 'What does medical billing include?', answer: 'Medical billing includes preparing claims from visit information, submitting them to payers, posting responses and following up on open balances.' },
      { question: 'Do you handle payment posting?', answer: 'Yes. Payments and adjustments can be posted using the remittance details available to your practice.' },
      { question: 'Can you follow up on unpaid claims?', answer: 'We can track claim status, review the available response and take the next appropriate follow-up step.' }
    ]
  },
  {
    slug: 'medical-coding',
    menuTitle: 'Medical Coding',
    cardTitle: 'Medical Coding',
    title: 'Medical Coding',
    summary: 'Services translated into correct ICD-10, CPT and HCPCS codes.',
    icon: '<svg aria-hidden="true" viewBox="0 0 32 32"><path d="m11 10-6 6 6 6M21 10l6 6-6 6M18 7l-4 18"/></svg>',
    intro: 'Turn clinical documentation into clear diagnosis and service codes that support the claim submission process.',
    work: [
      'Review visit documentation supplied for coding.',
      'Select applicable ICD-10, CPT and HCPCS codes based on the record.',
      'Check code combinations and claim edits before submission.',
      'Flag missing or unclear details for the practice to review.',
      'Keep coding notes organized with the related account.'
    ],
    helps: [
      { title: 'Documentation alignment', text: 'Keep coded services connected to the information recorded in the patient visit.' },
      { title: 'Earlier issue visibility', text: 'Identify questions and edit conflicts while a claim is being prepared.' },
      { title: 'Consistent records', text: 'Make coding decisions easier for the billing team to review alongside each claim.' }
    ],
    faqs: [
      { question: 'Which code sets do you work with?', answer: 'Coding support can include ICD-10 diagnosis codes and CPT or HCPCS service codes, as appropriate to the documentation.' },
      { question: 'What documentation is used?', answer: 'Coding is based on the clinical and service documentation provided by the practice.' },
      { question: 'What if information is unclear?', answer: 'We flag the question for your team rather than assume details that are not supported by the record.' }
    ]
  },
  {
    slug: 'billing-audit',
    menuTitle: 'Medical Billing Audit',
    cardTitle: 'Billing Audit',
    title: 'Medical Billing Audit',
    summary: 'A review of your claims to find errors and missed revenue.',
    icon: '<svg aria-hidden="true" viewBox="0 0 32 32"><circle cx="14" cy="14" r="8"/><path d="m20 20 7 7M10.5 14l2.4 2.4 4.7-5"/></svg>',
    intro: 'A focused review of claim records, coding details and payer responses to help your team see where issues may occur.',
    work: [
      'Review claim records and the supporting information available.',
      'Compare charges, codes and payer responses for inconsistencies.',
      'Look for recurring edits, denials or payment posting questions.',
      'Flag missing details and items that may need correction.',
      'Summarize observations for your practice to consider.'
    ],
    helps: [
      { title: 'Issues in view', text: 'Bring potential claim and posting concerns together for easier review.' },
      { title: 'Patterns to discuss', text: 'See recurring questions that may benefit from a workflow or documentation review.' },
      { title: 'Practical next steps', text: 'Give your team a clear set of observations to review and prioritize.' }
    ],
    faqs: [
      { question: 'What can a billing audit review?', answer: 'A review may cover claim details, coding, payer responses, denials and payment posting using records provided by your practice.' },
      { question: 'Will the audit identify every issue?', answer: 'An audit is a review of the records and scope agreed with your practice. It is not a guarantee that every issue will be found.' },
      { question: 'What do we receive afterward?', answer: 'You receive a summary of observations and items your team may want to review further.' }
    ]
  },
  {
    slug: 'revenue-cycle-management',
    menuTitle: 'RCM',
    cardTitle: 'Revenue Cycle Management',
    title: 'Revenue Cycle Management',
    summary: 'Support for every stage from eligibility check to final payment.',
    icon: '<svg aria-hidden="true" viewBox="0 0 32 32"><path d="M8 10a10 10 0 0 1 17-3l2 2M27 5v4h-4M24 22a10 10 0 0 1-17 3l-2-2M5 27v-4h4"/><path d="M11 16h10M18 12l4 4-4 4"/></svg>',
    intro: 'Coordinate the financial steps around a patient visit, from coverage review and claim preparation to payment follow-up.',
    work: [
      'Check eligibility details before services when information is available.',
      'Support charge capture, coding and claim preparation.',
      'Submit claims and review payer acknowledgements.',
      'Track accounts receivable and follow up on open items.',
      'Organize payment posting and regular billing reports.'
    ],
    helps: [
      { title: 'Connected workflows', text: 'Keep billing steps linked instead of treating each handoff as a separate task.' },
      { title: 'Fewer process gaps', text: 'Make it easier to see which stage an account has reached and what needs attention.' },
      { title: 'Useful visibility', text: 'Give your practice a clearer view of work in progress and outstanding accounts.' }
    ],
    faqs: [
      { question: 'What is revenue cycle management?', answer: 'Revenue cycle management covers the administrative and billing steps from patient registration and eligibility through claims, payment and follow-up.' },
      { question: 'Can you support only certain stages?', answer: 'The work can be discussed around your practice’s needs and current workflows.' },
      { question: 'How do we begin?', answer: 'Share your practice details using the form and we can discuss which billing stages need support.' }
    ]
  },
  {
    slug: 'credentialing',
    menuTitle: 'Credentialing',
    cardTitle: 'Credentialing',
    title: 'Provider Credentialing',
    summary: 'Help with provider enrollment and payer applications.',
    icon: '<svg aria-hidden="true" viewBox="0 0 32 32"><circle cx="16" cy="10" r="5"/><path d="M6 27c.5-5.3 4-8 10-8s9.5 2.7 10 8H6Z"/><path d="m11 24 3 3 7-8"/></svg>',
    intro: 'Organize provider enrollment tasks and payer applications so your team can follow requests and application status.',
    work: [
      'Collect provider details and the documents required for an application.',
      'Prepare payer enrollment forms using information supplied by your practice.',
      'Submit applications through the appropriate payer process.',
      'Track payer requests and coordinate responses with your team.',
      'Keep application status and follow-up dates organized.'
    ],
    helps: [
      { title: 'Organized applications', text: 'Keep provider details and application materials together for easier review.' },
      { title: 'Visible next steps', text: 'Track outstanding payer requests and the information still needed.' },
      { title: 'Less administrative chasing', text: 'Bring enrollment follow-up into a consistent workflow for your team.' }
    ],
    faqs: [
      { question: 'Can you help with payer enrollment applications?', answer: 'Yes. Support can include preparing and tracking applications using the provider information your practice supplies.' },
      { question: 'How long does credentialing take?', answer: 'Timing varies by payer, application completeness and the provider’s circumstances.' },
      { question: 'What information should we prepare?', answer: 'Common items include provider identifiers, practice details and supporting documents requested by the payer.' }
    ]
  },
  {
    slug: 'clearinghouse',
    menuTitle: 'Clearinghouse',
    cardTitle: 'Clearinghouse',
    title: 'Clearinghouse Support',
    summary: 'Electronic claim submission to payers, with errors flagged for correction.',
    icon: '<svg aria-hidden="true" viewBox="0 0 32 32"><rect x="4" y="7" width="10" height="8" rx="2"/><rect x="18" y="17" width="10" height="8" rx="2"/><path d="M14 11h5a4 4 0 0 1 4 4v2M18 21h-5a4 4 0 0 1-4-4v-2M11 9l3 2-3 2M21 19l-3 2 3 2"/></svg>',
    intro: 'Route claims electronically and review clearinghouse responses so your billing team can address submission issues.',
    work: [
      'Prepare claim files for electronic routing.',
      'Send claims to the selected payer destinations.',
      'Review acknowledgements and identify transmission or format edits.',
      'Return flagged items to the team for correction.',
      'Keep submission responses with the related claim activity.'
    ],
    helps: [
      { title: 'Centralized routing', text: 'Bring electronic claim submission and response review into a more consistent process.' },
      { title: 'Earlier edit visibility', text: 'See transmission issues so the team can review them before payer adjudication.' },
      { title: 'Organized responses', text: 'Keep acknowledgements and flagged items easier to trace.' }
    ],
    faqs: [
      { question: 'What does a clearinghouse do?', answer: 'A clearinghouse routes electronic claims and returns acknowledgements or format edits before or during payer processing.' },
      { question: 'Does a clearinghouse decide whether a claim is paid?', answer: 'No. The payer makes claim coverage and payment decisions.' },
      { question: 'What happens when an edit is returned?', answer: 'The flagged information is reviewed, corrected when appropriate and submitted again through the relevant process.' }
    ]
  },
  {
    slug: 'healthcare-seo',
    menuTitle: 'Healthcare SEO',
    cardTitle: 'Healthcare SEO',
    title: 'Healthcare SEO',
    summary: 'Helping patients find your practice online.',
    icon: '<svg aria-hidden="true" viewBox="0 0 32 32"><circle cx="13" cy="13" r="8"/><path d="m19 19 7 7M9 15l3-3 2 2 4-5M9 17h8"/></svg>',
    intro: 'Make practice information clearer and easier to discover across your website and local online listings.',
    work: [
      'Review service and location information on your practice website.',
      'Organize pages around the services and specialties your practice provides.',
      'Check business details for consistency across online listings.',
      'Create clear, useful page copy for prospective patients.',
      'Review search visibility and update information as the practice changes.'
    ],
    helps: [
      { title: 'Clearer practice details', text: 'Help visitors understand what your practice offers and where it is located.' },
      { title: 'Consistent listings', text: 'Keep essential business information aligned across online profiles.' },
      { title: 'Useful service pages', text: 'Present practice information in a structure that is easier to browse.' }
    ],
    faqs: [
      { question: 'What does healthcare SEO include?', answer: 'It can include improving website structure and service information, reviewing local listings and keeping practice details consistent.' },
      { question: 'Can SEO guarantee a search position?', answer: 'No. Search results depend on many factors outside a practice’s control. The work focuses on clear, accurate information and sound site organization.' },
      { question: 'How often should online practice details be reviewed?', answer: 'Review them whenever services, locations or contact information change, and periodically to catch outdated details.' }
    ]
  },
  {
    slug: 'denial-management',
    menuTitle: 'Denial Management',
    cardTitle: 'Denial Management',
    title: 'Denial Management',
    summary: 'Finding why claims were denied, correcting them and appealing.',
    icon: '<svg aria-hidden="true" viewBox="0 0 32 32"><path d="M16 3 27 7v8c0 7-4.6 11.6-11 14C9.6 26.6 5 22 5 15V7l11-4Z"/><path d="M16 10v7M16 22h.01"/></svg>',
    intro: 'Review denied claims, identify the response reason and coordinate corrections or appeals with your practice.',
    work: [
      'Review payer denial messages and related claim details.',
      'Group issues by reason to make recurring patterns easier to see.',
      'Check documentation and claim data for information that needs correction.',
      'Prepare corrected claims or appeal materials when appropriate.',
      'Track resubmissions and payer responses.'
    ],
    helps: [
      { title: 'Reasons made clearer', text: 'Connect payer messages with the claim details and next action.' },
      { title: 'Coordinated corrections', text: 'Keep updates, supporting information and resubmissions together.' },
      { title: 'Recurring issues in view', text: 'Make patterns easier for your team to review and address in its workflow.' }
    ],
    faqs: [
      { question: 'What should we do when a claim is denied?', answer: 'Review the payer reason, compare it with the claim and supporting record, then correct or appeal when appropriate.' },
      { question: 'Are all denied claims appealed?', answer: 'The next step depends on the denial reason, available documentation and payer requirements.' },
      { question: 'Can recurring denial reasons be tracked?', answer: 'Yes. Denial reasons and follow-up status can be organized so recurring issues are easier to review.' }
    ]
  },
  {
    slug: 'physician-billing',
    menuTitle: 'Physician Billing',
    cardTitle: 'Physician Billing',
    title: 'Physician Billing',
    summary: 'Billing for professional services of individual and group practices.',
    icon: '<svg aria-hidden="true" viewBox="0 0 32 32"><path d="M5 27h22M8 27V12l8-6 8 6v15M12 16h2M18 16h2M12 20h2M18 20h2M14 27v-4h4v4"/></svg>',
    intro: 'Billing support for professional services provided by individual physicians and group practices.',
    work: [
      'Review professional service details and supporting visit documentation.',
      'Prepare physician claims with applicable procedure and diagnosis codes.',
      'Submit claims and review payer responses.',
      'Post payments and adjustments to the related account.',
      'Follow open claims and organize outstanding account information.'
    ],
    helps: [
      { title: 'Professional claims in order', text: 'Keep provider services connected to their claim and account activity.' },
      { title: 'A clearer follow-up path', text: 'Make payer responses and open items easier for the billing team to track.' },
      { title: 'Support for practice workflows', text: 'Coordinate recurring billing tasks around the way your practice works.' }
    ],
    faqs: [
      { question: 'What is physician billing?', answer: 'Physician billing covers claims for professional services provided by individual practitioners or group practices.' },
      { question: 'Can you support group practices?', answer: 'Yes. Billing workflows can be organized around the providers and processes used by a group practice.' },
      { question: 'How are payer responses handled?', answer: 'Responses can be reviewed, posted to accounts and routed for correction or follow-up when needed.' }
    ]
  },
  {
    slug: 'hospital-billing',
    menuTitle: 'Hospital Billing',
    cardTitle: 'Hospital Billing',
    title: 'Hospital Billing',
    summary: 'Facility claim support for hospitals.',
    icon: '<svg aria-hidden="true" viewBox="0 0 32 32"><path d="M5 27h22M7 27V9h18v18M12 9V5h8v4M12 14h2M18 14h2M12 19h2M18 19h2M14 27v-5h4v5"/><path d="M16 11v4M14 13h4"/></svg>',
    intro: 'Facility billing support that helps hospital teams organize claims, payer responses and account follow-up.',
    work: [
      'Review facility account and service details supplied for billing.',
      'Prepare facility claims with the applicable coding and billing information.',
      'Submit claims and review payer acknowledgements and responses.',
      'Post payments and adjustments to the related facility account.',
      'Track denials and outstanding balances for follow-up.'
    ],
    helps: [
      { title: 'Facility details connected', text: 'Keep service and account information aligned with the claim record.' },
      { title: 'Open items easier to track', text: 'Organize payer responses, denials and outstanding account work.' },
      { title: 'Billing team visibility', text: 'Make claim progress and follow-up needs clearer across the workflow.' }
    ],
    faqs: [
      { question: 'What is hospital billing?', answer: 'Hospital billing includes facility claims for services, resources and supplies associated with a hospital encounter.' },
      { question: 'How is facility billing different from physician billing?', answer: 'Facility billing covers the hospital’s services and resources; physician billing covers professional services provided by clinicians.' },
      { question: 'Can you help track hospital claim denials?', answer: 'Yes. Denial reasons and follow-up status can be organized for review and next steps.' }
    ]
  }
];

window.SPIRE_SERVICES = serviceRecords;

const serviceList = document.querySelector('[data-service-list]');
const servicePage = document.querySelector('[data-service-page]');
const isNestedServicePage = window.location.pathname.includes('/services/');
const siteRoot = isNestedServicePage ? '../' : './';

if (serviceList) {
  serviceList.innerHTML = serviceRecords.map((service) => `
    <article class="service-card">
      <span class="service-icon">${service.icon}</span>
      <h3>${service.cardTitle}</h3>
      <p>${service.summary}</p>
      <a href="${siteRoot}services/${service.slug}.html">Explore More <span aria-hidden="true">↗</span></a>
    </article>
  `).join('');
}

if (servicePage) {
  const service = serviceRecords.find((record) => record.slug === servicePage.dataset.servicePage);

  if (!service) {
    servicePage.innerHTML = '<section class="service-page-banner"><div class="container"><h1>Service not found</h1><a href="../services.html">Browse all services</a></div></section>';
  } else {
    document.title = `Spire RCM | ${service.title}`;
    const benefitIcons = [
      '<svg aria-hidden="true" viewBox="0 0 32 32"><path d="m6 16 6 6L26 8"/></svg>',
      '<svg aria-hidden="true" viewBox="0 0 32 32"><path d="M5 26h22M8 22V14M16 22V7M24 22v-5"/><path d="m6 11 8-5 7 4 6-5"/></svg>',
      '<svg aria-hidden="true" viewBox="0 0 32 32"><circle cx="16" cy="16" r="11"/><path d="M11 16h10M16 11v10"/></svg>'
    ];
    const workItems = service.work.map((item) => `<li>${item}</li>`).join('');
    const benefitCards = service.helps.map((item, index) => `
      <article class="service-card benefit-card">
        <span class="service-icon">${benefitIcons[index]}</span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </article>
    `).join('');
    const faqItems = service.faqs.map((item) => `
      <details class="faq-item">
        <summary>${item.question}</summary>
        <p>${item.answer}</p>
      </details>
    `).join('');

    servicePage.innerHTML = `
      <section class="service-page-banner">
        <div class="container service-page-banner-inner">
          <a class="service-breadcrumb" href="${siteRoot}services.html">Our Services <span aria-hidden="true">/</span> ${service.cardTitle}</a>
          <h1>${service.title}</h1>
          <p>${service.intro}</p>
          <a class="button button--primary" href="${siteRoot}contact.html">Talk To An Expert <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <section class="service-detail-work">
        <div class="container service-work-layout">
          <header class="service-subheading">
            <p class="section-kicker">The work</p>
            <h2>What we do</h2>
          </header>
          <ul class="service-work-list">${workItems}</ul>
        </div>
      </section>
      <section class="service-benefits">
        <div class="container">
          <header class="section-heading">
            <p class="section-kicker">Practice support</p>
            <h2>How it helps <span>your practice</span></h2>
          </header>
          <div class="service-benefit-grid">${benefitCards}</div>
        </div>
      </section>
      <section class="faq-section service-faq" aria-labelledby="service-faq-title">
        <div class="container faq-container">
          <header class="section-heading">
            <p class="section-kicker">Helpful answers</p>
            <h2 id="service-faq-title">${service.cardTitle} <span>FAQs</span></h2>
          </header>
          <div class="faq-list">${faqItems}</div>
        </div>
      </section>
      <section class="service-contact" id="service-contact" aria-labelledby="service-contact-title">
        <div class="container">
          <div class="service-contact-card">
            <header class="section-heading">
              <p class="section-kicker">Start a conversation</p>
              <h2 id="service-contact-title">Talk with our team</h2>
              <p>Share your contact details and we can discuss your practice’s billing needs.</p>
            </header>
            <form class="consultation-form service-contact-form">
              <label class="field"><span>Name</span><input type="text" name="name" autocomplete="name" placeholder="Your name" required></label>
              <label class="field"><span>Email</span><input type="email" name="email" autocomplete="email" placeholder="you@example.com" required></label>
              <label class="field"><span>Phone</span><input type="tel" name="phone" autocomplete="tel" placeholder="Your phone number" required></label>
              <button class="button button--primary form-submit" type="submit">Request a Consultation <span aria-hidden="true">↗</span></button>
              <p class="form-status" role="status" aria-live="polite"></p>
              <p class="contact-privacy-note">Please do not include patient information.</p>
            </form>
          </div>
        </div>
      </section>
    `;
  }
}
