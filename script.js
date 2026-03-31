const appElement = document.querySelector('#app');

if (!appElement) {
  throw new Error('App root #app was not found.');
}

const appContent = {
  frameworkLabel: 'Plain HTML, CSS, and JavaScript',
  title: 'Harbor Health follow-up planner',
  description:
    'Pick services from a list, add them to a care plan, and remove visits one at a time.',
  patientName: 'Florian Winkler',
};

const careServices = [
  {
    id: 1,
    name: 'Virtual GP follow-up',
    team: 'Family medicine',
    duration: '15 min',
    copay: 24,
    note: 'Medication check after discharge.',
  },
  {
    id: 2,
    name: 'Lab results review',
    team: 'Diagnostics',
    duration: '10 min',
    copay: 18,
    note: 'Quick clinician call to review markers.',
  },
  {
    id: 3,
    name: 'Physio progress visit',
    team: 'Rehab',
    duration: '30 min',
    copay: 42,
    note: 'Mobility and home-exercise adjustments.',
  },
];

const catalogDescription =
  'Choose a few low-friction follow-ups to demonstrate state updates.';
const planDescription =
  'Each click adds or removes a visit, just like the original cart demo.';
const emptyPlanMessage =
  'No services selected yet. Add a virtual visit or therapy check-in to build the demo plan.';

let planItems = [];

function formatCurrency(value) {
  return `$${value}`;
}

function getPlannedVisits() {
  return planItems.reduce((total, item) => total + item.visits, 0);
}

function addServiceToPlan(serviceId) {
  const service = careServices.find((item) => item.id === serviceId);

  if (!service) {
    return;
  }

  const existingItem = planItems.find((item) => item.service.id === serviceId);

  if (!existingItem) {
    planItems.push({ service, visits: 1 });
    return;
  }

  existingItem.visits += 1;
}

function removeServiceFromPlan(serviceId) {
  const existingItem = planItems.find((item) => item.service.id === serviceId);

  if (!existingItem) {
    return;
  }

  if (existingItem.visits === 1) {
    planItems = planItems.filter((item) => item.service.id !== serviceId);
    return;
  }

  existingItem.visits -= 1;
}

function renderHeader() {
  return `
    <section class="hero">
      <div>
        <p class="eyebrow">${appContent.frameworkLabel}</p>
        <h1>${appContent.title}</h1>
        <p class="hero-copy">${appContent.description}</p>
      </div>

      <div class="stats">
        <div class="stat">
          <span>Patient</span>
          <strong>${appContent.patientName}</strong>
        </div>
        <div class="stat">
          <span>Selected services</span>
          <strong>${planItems.length}</strong>
        </div>
        <div class="stat">
          <span>Planned visits</span>
          <strong>${getPlannedVisits()}</strong>
        </div>
      </div>
    </section>
  `;
}

function renderCatalog() {
  return `
    <section class="panel">
      <div class="panel-heading">
        <div>
          <p class="eyebrow">Recommended services</p>
          <h2>Next-step care options</h2>
        </div>
        <p class="muted">${catalogDescription}</p>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Service</th>
              <th>Team</th>
              <th>Time</th>
              <th>Copay</th>
              <th aria-label="Action"></th>
            </tr>
          </thead>
          <tbody>
            ${careServices
              .map(
                (service) => `
                  <tr>
                    <td>
                      <div class="service-name">${service.name}</div>
                      <div class="muted">${service.note}</div>
                    </td>
                    <td>${service.team}</td>
                    <td>${service.duration}</td>
                    <td>${formatCurrency(service.copay)}</td>
                    <td>
                      <button
                        class="action-button"
                        type="button"
                        data-action="add"
                        data-service-id="${service.id}"
                      >
                        Add to plan
                      </button>
                    </td>
                  </tr>
                `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

function renderPlan() {
  const planTable = `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Service</th>
            <th>Copay</th>
            <th>Visits</th>
            <th aria-label="Action"></th>
          </tr>
        </thead>
        <tbody>
          ${planItems
            .map(
              (item) => `
                <tr>
                  <td>
                    <div class="service-name">${item.service.name}</div>
                    <div class="muted">${item.service.team}</div>
                  </td>
                  <td>${formatCurrency(item.service.copay)}</td>
                  <td>${item.visits}</td>
                  <td>
                    <button
                      class="action-button secondary"
                      type="button"
                      data-action="remove"
                      data-service-id="${item.service.id}"
                    >
                      Remove visit
                    </button>
                  </td>
                </tr>
              `
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;

  return `
    <section class="panel">
      <div class="panel-heading">
        <div>
          <p class="eyebrow">Selected follow-ups</p>
          <h2>Care plan</h2>
        </div>
        <p class="muted">${planDescription}</p>
      </div>
      ${planItems.length === 0 ? `<div class="empty-state">${emptyPlanMessage}</div>` : planTable}
    </section>
  `;
}

function renderApp() {
  appElement.innerHTML = `
    <main class="app-shell">
      ${renderHeader()}
      <section class="content-grid">
        ${renderCatalog()}
        ${renderPlan()}
      </section>
    </main>
  `;
}

appElement.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) {
    return;
  }

  const button = event.target.closest('button[data-action]');

  if (!button) {
    return;
  }

  const serviceId = Number(button.dataset.serviceId);

  if (button.dataset.action === 'add') {
    addServiceToPlan(serviceId);
  }

  if (button.dataset.action === 'remove') {
    removeServiceFromPlan(serviceId);
  }

  renderApp();
});

renderApp();
