const catalogDescription =
  'Choose a few low-friction follow-ups to demonstrate state updates.';
const planDescription =
  'Each click adds or removes a visit, just like the original cart demo.';
const emptyPlanMessage =
  'No services selected yet. Add a virtual visit or therapy check-in to build the demo plan.';

function formatCurrency(value) {
  return `$${value}`;
}

function renderAppHeader({ content, selectedServicesCount, plannedVisits }) {
  return `
    <section class="hero">
      <div>
        <p class="eyebrow">${content.frameworkLabel}</p>
        <h1>${content.title}</h1>
        <p class="hero-copy">${content.description}</p>
      </div>

      <div class="stats">
        <div class="stat">
          <span>Patient</span>
          <strong>${content.patientName}</strong>
        </div>
        <div class="stat">
          <span>Selected services</span>
          <strong>${selectedServicesCount}</strong>
        </div>
        <div class="stat">
          <span>Planned visits</span>
          <strong>${plannedVisits}</strong>
        </div>
      </div>
    </section>
  `;
}

function renderCareCatalog(services) {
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
            ${services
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

function renderCarePlan(items) {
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
          ${items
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
      ${items.length === 0 ? `<div class="empty-state">${emptyPlanMessage}</div>` : planTable}
    </section>
  `;
}

export function renderApp({ content, services, items, plannedVisits }) {
  return `
    <main class="app-shell">
      ${renderAppHeader({
        content,
        selectedServicesCount: items.length,
        plannedVisits,
      })}

      <section class="content-grid">
        ${renderCareCatalog(services)}
        ${renderCarePlan(items)}
      </section>
    </main>
  `;
}
