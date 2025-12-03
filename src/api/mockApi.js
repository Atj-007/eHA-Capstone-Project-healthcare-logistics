
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const mockInventory = [
  { id: '1', name: 'Bandages', quantity: 100 },
  { id: '2', name: 'Syringes', quantity: 50 },
  { id: '3', name: 'Gloves', quantity: 200 },
];

const mockShipments = [
  { id: '1', origin: 'Warehouse A', destination: 'Hospital X', itemsCount: 20, remark: 'Urgent', status: 'incoming' },
  { id: '2', origin: 'Warehouse B', destination: 'Clinic Y', itemsCount: 10, remark: 'Standard', status: 'delivered' },
];

export const fetchInventory = async () => {
  await delay(500); // Simulate network delay
  return [...mockInventory];
};

export const fetchShipments = async () => {
  await delay(500);
  return [...mockShipments];
};

export const createShipment = async (shipment) => {
  await delay(500);
  const newShipment = { ...shipment, id: Date.now().toString(), status: 'incoming' };
  mockShipments.push(newShipment);
  return newShipment;
};

export const adjustInventory = async (id, adjustment) => {
  await delay(500);
  const item = mockInventory.find(i => i.id === id);
  if (!item) throw new Error('Item not found');
  item.quantity += adjustment;
  if (item.quantity < 0) throw new Error('Insufficient inventory');
  return mockInventory;
};
