import { APP_CONTENT } from './data/app-content.js';
import { careServices } from './data/care-services.js';
import { createCarePlanStore } from './lib/create-care-plan-store.js';
import { renderApp } from './ui/render.js';

const appElement = document.querySelector('#app');

if (!appElement) {
  throw new Error('App root #app was not found.');
}

const carePlanStore = createCarePlanStore();
const careServiceById = new Map(careServices.map((service) => [service.id, service]));

function renderAppView() {
  appElement.innerHTML = renderApp({
    content: APP_CONTENT,
    services: careServices,
    items: carePlanStore.getItems(),
    plannedVisits: carePlanStore.getPlannedVisits(),
  });
}

function handleAppClick(event) {
  if (!(event.target instanceof Element)) {
    return;
  }

  const target = event.target.closest('button[data-action]');

  if (!(target instanceof HTMLButtonElement)) {
    return;
  }

  const serviceId = Number(target.dataset.serviceId);

  if (target.dataset.action === 'add') {
    const service = careServiceById.get(serviceId);

    if (!service) {
      return;
    }

    carePlanStore.addService(service);
    renderAppView();
    return;
  }

  if (target.dataset.action === 'remove') {
    carePlanStore.removeService(serviceId);
    renderAppView();
  }
}

appElement.addEventListener('click', handleAppClick);
renderAppView();
