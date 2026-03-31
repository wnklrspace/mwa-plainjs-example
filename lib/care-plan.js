export function addServiceToPlan(items, service) {
  const existingItem = items.find((item) => item.service.id === service.id);

  if (!existingItem) {
    return [...items, { service, visits: 1 }];
  }

  return items.map((item) =>
    item.service.id === service.id ? { ...item, visits: item.visits + 1 } : item
  );
}

export function removeServiceFromPlan(items, serviceId) {
  const existingItem = items.find((item) => item.service.id === serviceId);

  if (!existingItem) {
    return items;
  }

  if (existingItem.visits === 1) {
    return items.filter((item) => item.service.id !== serviceId);
  }

  return items.map((item) =>
    item.service.id === serviceId ? { ...item, visits: item.visits - 1 } : item
  );
}

export function getPlannedVisits(items) {
  return items.reduce((total, item) => total + item.visits, 0);
}
