import {
  addServiceToPlan,
  getPlannedVisits,
  removeServiceFromPlan,
} from './care-plan.js';

export function createCarePlanStore(initialItems = []) {
  let items = [...initialItems];

  return {
    getItems() {
      return items;
    },
    getPlannedVisits() {
      return getPlannedVisits(items);
    },
    addService(service) {
      items = addServiceToPlan(items, service);
    },
    removeService(serviceId) {
      items = removeServiceFromPlan(items, serviceId);
    },
  };
}
