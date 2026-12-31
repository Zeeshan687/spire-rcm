const specialtyRecords = [
  {
    title: 'Laboratory',
    text: 'Structure billing around ordered tests, specimen details and the work recorded by your lab.',
    icon: '<svg aria-hidden="true" viewBox="0 0 32 32"><path d="M12 4h8M14 4v9L7 25a2 2 0 0 0 2 3h14a2 2 0 0 0 2-3l-7-12V4M10 22h12M12 18h8"/></svg>'
  },
  {
    title: 'Urology',
    text: 'Keep visit, procedure and coding details connected across urology claim workflows.',
    icon: '<svg aria-hidden="true" viewBox="0 0 32 32"><path d="M16 4S7 14 7 20a9 9 0 0 0 18 0c0-6-9-16-9-16Z"/><path d="M12 21a4 4 0 0 0 4 4"/></svg>'
  },
  {
    title: 'Cardiology',
    text: 'Organize diagnostic and professional service details through cardiology claim workflows.',
    icon: '<svg aria-hidden="true" viewBox="0 0 32 32"><path d="M27 11a6 6 0 0 0-11-3 6 6 0 0 0-11 3c0 7 11 15 11 15s11-8 11-15Z"/><path d="M5 16h6l3-5 4 10 3-5h6"/></svg>'
  },
  {
    title: 'Behavioral Health',
    text: 'Coordinate billing and coding around documented behavioral health visits and services.',
    icon: '<svg aria-hidden="true" viewBox="0 0 32 32"><path d="M16 5a5 5 0 0 0-9 3 5 5 0 0 0-2 9 5 5 0 0 0 4 8h7V5Zm0 0a5 5 0 0 1 9 3 5 5 0 0 1 2 9 5 5 0 0 1-4 8h-7"/><path d="M11 12h2M19 12h2M11 19h2M19 19h2M16 8v16"/></svg>'
  },
  {
    title: 'Urgent Care',
    text: 'Support claim workflows for walk-in visits, procedures and follow-up documentation.',
    icon: '<svg aria-hidden="true" viewBox="0 0 32 32"><path d="M13 4h6v9h9v6h-9v9h-6v-9H4v-6h9V4Z"/></svg>'
  },
  {
    title: 'Orthopedics',
    text: 'Align procedure details, coding and payer responses across orthopedic billing work.',
    icon: '<svg aria-hidden="true" viewBox="0 0 32 32"><path d="M10 7a4 4 0 1 0-5 5l6 6-3 3a4 4 0 1 0 5 5l3-3 3 3a4 4 0 1 0 5-5l-3-3 6-6a4 4 0 1 0-5-5l-6 6-6-6Z"/></svg>'
  },
  {
    title: 'Pediatrics',
    text: 'Organize claim details around pediatric visits, procedures and care records.',
    icon: '<svg aria-hidden="true" viewBox="0 0 32 32"><circle cx="12" cy="9" r="4"/><path d="M5 27c.5-5 2.8-8 7-8s6.5 3 7 8M24 7v9m-4.5-4.5h9"/></svg>'
  },
  {
    title: 'Family Medicine',
    text: 'Connect preventive, acute and ongoing care details across family practice claims.',
    icon: '<svg aria-hidden="true" viewBox="0 0 32 32"><circle cx="11" cy="9" r="3.5"/><circle cx="22" cy="11" r="3"/><path d="M4 26c.5-5 2.8-8 7-8s6.5 3 7 8m.5-5c1-.7 2.2-1 3.5-1 3.7 0 5.5 2.4 6 6h-5"/></svg>'
  },
  {
    title: 'Mental Health',
    text: 'Keep behavioral health visit details and coding aligned for claim review.',
    icon: '<svg aria-hidden="true" viewBox="0 0 32 32"><path d="M16 27H11a8 8 0 0 1-8-8v-2a7 7 0 0 1 4-6.3A9 9 0 0 1 24 14a6 6 0 0 1 1 12h-3v3"/><path d="M12 14h.01M18 14h.01M12 20c2.5 2 5.5 2 8 0"/></svg>'
  },
  {
    title: 'Home Health',
    text: 'Coordinate visit records, care details and billing steps for home health services.',
    icon: '<svg aria-hidden="true" viewBox="0 0 32 32"><path d="m4 15 12-10 12 10v13H4V15Zm8 13v-8h8v8M16 9v6m-3-3h6"/></svg>'
  },
  {
    title: 'Podiatry',
    text: 'Support clear coding and claim workflows for foot and ankle care services.',
    icon: '<svg aria-hidden="true" viewBox="0 0 32 32"><path d="M18 27c-4 0-9-1-10-4-1-3 1-6 2-9 .7-2 0-6 2-8 1.4-1.6 3.5-.8 4 1 .8 2.3-.4 5 1 7 1.4 2.1 4.5 3.7 6 5.5 2.4 3.1.3 7.5-5 7.5Z"/><circle cx="7" cy="7" r="1.5"/></svg>'
  }
];

document.querySelectorAll('[data-specialty-list]').forEach((list) => {
  const limit = Number(list.dataset.specialtyLimit);
  const records = limit > 0 ? specialtyRecords.slice(0, limit) : specialtyRecords;

  list.innerHTML = records.map((specialty) => `
    <article class="specialty-card">
      <span class="specialty-icon">${specialty.icon}</span>
      <h3>${specialty.title}</h3>
      <p>${specialty.text}</p>
    </article>
  `).join('');
});
