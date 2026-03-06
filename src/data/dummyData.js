// ============ STATUS OPTIONS ============
export const ORDER_STATUSES = ['Pending', 'Assigned', 'In Production', 'QC', 'Packed', 'Dispatched', 'Delivered', 'QC Failed', 'Cancelled', 'Returned', 'Refunded'];
export const DEPARTMENTS = ['Manufacturing', 'Embroidery', 'Warehouse'];
export const PRIORITIES = ['Normal', 'High', 'Rush'];

export const STATUS_MAP = {
  'Pending': 'pending',
  'Assigned': 'assigned',
  'In Production': 'in-production',
  'QC': 'qc',
  'Packed': 'packed',
  'Dispatched': 'dispatched',
  'Delivered': 'delivered',
  'QC Failed': 'failed',
  'Cancelled': 'cancelled',
  'Returned': 'returned',
  'Refunded': 'refunded',
};

// ============ ORDERS ============
export const allOrders = [
  { id: 'ORD-2024-001', customer: 'Ahmed Al-Rashid', type: 'Thobe', department: 'Manufacturing', items: 3, status: 'In Production', priority: 'Rush', assignedTo: 'Team A', created: '2024-02-01', deadline: '2024-02-08', amount: 1250, aging: '4d 6h' },
  { id: 'ORD-2024-002', customer: 'Fatima Hassan', type: 'Abaya', department: 'Embroidery', items: 2, status: 'QC', priority: 'High', assignedTo: 'Team B', created: '2024-02-02', deadline: '2024-02-10', amount: 890, aging: '3d 2h' },
  { id: 'ORD-2024-003', customer: 'Mohammed Khalil', type: 'Kandura', department: 'Manufacturing', items: 1, status: 'Pending', priority: 'Normal', assignedTo: 'Unassigned', created: '2024-02-03', deadline: '2024-02-15', amount: 650, aging: '2d 1h' },
  { id: 'ORD-2024-004', customer: 'Sara Al-Mansoori', type: 'Jalabiya', department: 'Embroidery', items: 4, status: 'Assigned', priority: 'Rush', assignedTo: 'Team C', created: '2024-02-03', deadline: '2024-02-07', amount: 2100, aging: '5d 0h' },
  { id: 'ORD-2024-005', customer: 'Khalid Ibrahim', type: 'Thobe', department: 'Manufacturing', items: 2, status: 'Packed', priority: 'Normal', assignedTo: 'Team A', created: '2024-02-01', deadline: '2024-02-09', amount: 780, aging: '1d 3h' },
  { id: 'ORD-2024-006', customer: 'Noor Al-Qasimi', type: 'Custom Dress', department: 'Manufacturing', items: 1, status: 'Dispatched', priority: 'High', assignedTo: 'Team D', created: '2024-01-28', deadline: '2024-02-05', amount: 1800, aging: '0d 0h' },
  { id: 'ORD-2024-007', customer: 'Yusuf Al-Maktoum', type: 'Kandura', department: 'Manufacturing', items: 5, status: 'QC Failed', priority: 'Normal', assignedTo: 'Team B', created: '2024-02-04', deadline: '2024-02-12', amount: 3200, aging: '6d 4h' },
  { id: 'ORD-2024-008', customer: 'Layla Sharma', type: 'Abaya', department: 'Embroidery', items: 2, status: 'In Production', priority: 'Rush', assignedTo: 'Team C', created: '2024-02-05', deadline: '2024-02-09', amount: 960, aging: '3d 8h' },
  { id: 'ORD-2024-009', customer: 'Omar Farooq', type: 'Thobe', department: 'Manufacturing', items: 3, status: 'Pending', priority: 'Normal', assignedTo: 'Unassigned', created: '2024-02-06', deadline: '2024-02-18', amount: 1100, aging: '1d 5h' },
  { id: 'ORD-2024-010', customer: 'Aisha Al-Nahyan', type: 'Jalabiya', department: 'Embroidery', items: 1, status: 'Assigned', priority: 'High', assignedTo: 'Team A', created: '2024-02-06', deadline: '2024-02-14', amount: 720, aging: '0d 8h' },
  { id: 'ORD-2024-011', customer: 'Hassan Mirza', type: 'Kandura', department: 'Manufacturing', items: 2, status: 'In Production', priority: 'Normal', assignedTo: 'Team D', created: '2024-02-04', deadline: '2024-02-11', amount: 1450, aging: '2d 6h' },
  { id: 'ORD-2024-012', customer: 'Zainab Al-Suwaidi', type: 'Custom Gown', department: 'Manufacturing', items: 1, status: 'Cancelled', priority: 'Normal', assignedTo: 'Team B', created: '2024-01-30', deadline: '2024-02-08', amount: 2500, aging: '0d 0h' },
  { id: 'ORD-2024-013', customer: 'Rashid Al-Falasi', type: 'Thobe', department: 'Manufacturing', items: 4, status: 'QC', priority: 'Rush', assignedTo: 'Team A', created: '2024-02-05', deadline: '2024-02-08', amount: 1680, aging: '4d 2h' },
  { id: 'ORD-2024-014', customer: 'Mariam Patel', type: 'Abaya', department: 'Embroidery', items: 2, status: 'Refunded', priority: 'Normal', assignedTo: 'Team C', created: '2024-01-25', deadline: '2024-02-01', amount: 850, aging: '0d 0h' },
  { id: 'ORD-2024-015', customer: 'Ali Al-Ketbi', type: 'Kandura', department: 'Manufacturing', items: 1, status: 'Delivered', priority: 'Normal', assignedTo: 'Team D', created: '2024-01-20', deadline: '2024-01-28', amount: 550, aging: '0d 0h' },
];

// ============ PRODUCTION ORDERS ============
export const manufacturingOrders = allOrders.filter(o => o.department === 'Manufacturing');
export const embroideryOrders = allOrders.filter(o => o.department === 'Embroidery');
export const customOrders = allOrders.filter(o => o.type.includes('Custom'));

// ============ WAREHOUSE DATA ============
export const packPullData = [
  { id: 'PP-001', orderId: 'ORD-2024-005', sku: 'THB-WHT-L', product: 'White Thobe', size: 'L', qtyRequired: 2, qtyPicked: 2, confirmed: true },
  { id: 'PP-002', orderId: 'ORD-2024-005', sku: 'ACC-BTN-GLD', product: 'Gold Buttons Set', size: '-', qtyRequired: 1, qtyPicked: 1, confirmed: true },
  { id: 'PP-003', orderId: 'ORD-2024-006', sku: 'DRS-CUS-M', product: 'Custom Dress', size: 'M', qtyRequired: 1, qtyPicked: 1, confirmed: true },
  { id: 'PP-004', orderId: 'ORD-2024-013', sku: 'THB-BLU-XL', product: 'Blue Thobe', size: 'XL', qtyRequired: 4, qtyPicked: 3, confirmed: false },
  { id: 'PP-005', orderId: 'ORD-2024-001', sku: 'THB-BLK-M', product: 'Black Thobe', size: 'M', qtyRequired: 3, qtyPicked: 0, confirmed: false },
  { id: 'PP-006', orderId: 'ORD-2024-008', sku: 'ABA-EMB-S', product: 'Embroidered Abaya', size: 'S', qtyRequired: 2, qtyPicked: 1, confirmed: false },
];

export const trackingUpdates = [
  { id: 'TRK-001', orderId: 'ORD-2024-006', carrier: 'Aramex', trackingNo: 'ARX-78452196', status: 'In Transit', lastUpdate: '2024-02-07 14:30', eta: '2024-02-09' },
  { id: 'TRK-002', orderId: 'ORD-2024-015', carrier: 'DHL', trackingNo: 'DHL-95836241', status: 'Delivered', lastUpdate: '2024-01-28 10:15', eta: '2024-01-28' },
  { id: 'TRK-003', orderId: 'ORD-2024-005', carrier: 'FedEx', trackingNo: 'FDX-63417892', status: 'Pending Pickup', lastUpdate: '2024-02-08 09:00', eta: '2024-02-11' },
];

// ============ CHART DATA ============
export const orderStatusDistribution = [
  { name: 'Pending', value: 186, fill: '#6B7280' },
  { name: 'Assigned', value: 234, fill: '#3B82F6' },
  { name: 'In Production', value: 312, fill: '#8B5CF6' },
  { name: 'QC', value: 76, fill: '#F59E0B' },
  { name: 'Packed', value: 158, fill: '#14B8A6' },
  { name: 'Dispatched', value: 204, fill: '#22C55E' },
  { name: 'Failed', value: 38, fill: '#EF4444' },
];

export const ordersByDepartment = [
  { name: 'Manufacturing', orders: 645, completed: 520, pending: 125 },
  { name: 'Embroidery', orders: 389, completed: 310, pending: 79 },
  { name: 'Warehouse', orders: 250, completed: 210, pending: 40 },
];

export const refundTrends = [
  { month: 'Sep', refunds: 8, amount: 4200 },
  { month: 'Oct', refunds: 12, amount: 6800 },
  { month: 'Nov', refunds: 6, amount: 3100 },
  { month: 'Dec', refunds: 15, amount: 8900 },
  { month: 'Jan', refunds: 10, amount: 5600 },
  { month: 'Feb', refunds: 12, amount: 7200 },
];

export const weeklyThroughput = [
  { week: 'W1', orders: 210, completed: 185, returned: 8 },
  { week: 'W2', orders: 245, completed: 220, returned: 5 },
  { week: 'W3', orders: 198, completed: 175, returned: 12 },
  { week: 'W4', orders: 278, completed: 260, returned: 6 },
  { week: 'W5', orders: 310, completed: 285, returned: 9 },
  { week: 'W6', orders: 265, completed: 240, returned: 7 },
];

export const departmentPerformance = [
  { name: 'Manufacturing', efficiency: 87, throughput: 92, quality: 94 },
  { name: 'Embroidery', efficiency: 82, throughput: 85, quality: 91 },
  { name: 'Warehouse', efficiency: 91, throughput: 88, quality: 96 },
];

export const dailyOrders = [
  { day: 'Mon', orders: 42, completed: 38 },
  { day: 'Tue', orders: 55, completed: 48 },
  { day: 'Wed', orders: 38, completed: 35 },
  { day: 'Thu', orders: 61, completed: 52 },
  { day: 'Fri', orders: 48, completed: 44 },
  { day: 'Sat', orders: 30, completed: 28 },
  { day: 'Sun', orders: 12, completed: 10 },
];

export const rushBreakdown = [
  { name: 'Manufacturing', value: 18, fill: '#EF4444' },
  { name: 'Embroidery', value: 10, fill: '#F59E0B' },
  { name: 'Warehouse', value: 6, fill: '#8B5CF6' },
];

export const productionProgress = [
  { day: 'Mon', completed: 18, inProgress: 12, pending: 5 },
  { day: 'Tue', completed: 22, inProgress: 8, pending: 8 },
  { day: 'Wed', completed: 15, inProgress: 14, pending: 3 },
  { day: 'Thu', completed: 28, inProgress: 10, pending: 6 },
  { day: 'Fri', completed: 20, inProgress: 11, pending: 4 },
];

export const outputPerDay = [
  { day: 'Mon', output: 24 },
  { day: 'Tue', output: 31 },
  { day: 'Wed', output: 18 },
  { day: 'Thu', output: 35 },
  { day: 'Fri', output: 28 },
  { day: 'Sat', output: 15 },
];

export const reworkPercentage = [
  { month: 'Oct', rework: 8 },
  { month: 'Nov', rework: 5 },
  { month: 'Dec', rework: 12 },
  { month: 'Jan', rework: 6 },
  { month: 'Feb', rework: 4 },
];

export const digitizationLoad = [
  { day: 'Mon', pending: 8, completed: 12 },
  { day: 'Tue', pending: 5, completed: 15 },
  { day: 'Wed', pending: 10, completed: 9 },
  { day: 'Thu', pending: 3, completed: 18 },
  { day: 'Fri', pending: 7, completed: 14 },
];

export const operatorPerformance = [
  { name: 'Operator A', completed: 45, quality: 96 },
  { name: 'Operator B', completed: 38, quality: 92 },
  { name: 'Operator C', completed: 52, quality: 98 },
  { name: 'Operator D', completed: 41, quality: 89 },
];

export const warehouseStatus = [
  { name: 'Awaiting Pack', value: 32, fill: '#F59E0B' },
  { name: 'In Packing', value: 18, fill: '#8B5CF6' },
  { name: 'QC Pending', value: 12, fill: '#3B82F6' },
  { name: 'Ready Dispatch', value: 24, fill: '#22C55E' },
  { name: 'Delayed', value: 6, fill: '#EF4444' },
];

export const processingTimeTrend = [
  { week: 'W1', avgHours: 4.2 },
  { week: 'W2', avgHours: 3.8 },
  { week: 'W3', avgHours: 5.1 },
  { week: 'W4', avgHours: 3.5 },
  { week: 'W5', avgHours: 3.2 },
  { week: 'W6', avgHours: 4.0 },
];

export const rushVsNormal = [
  { name: 'Rush', value: 34, fill: '#EF4444' },
  { name: 'Normal', value: 178, fill: '#3B82F6' },
];

export const jobStatusData = [
  { name: 'Assigned', value: 8, fill: '#3B82F6' },
  { name: 'In Progress', value: 5, fill: '#8B5CF6' },
  { name: 'Pending QC', value: 3, fill: '#F59E0B' },
  { name: 'Completed', value: 12, fill: '#22C55E' },
];

export const dailyOutputStaff = [
  { day: 'Mon', output: 4 },
  { day: 'Tue', output: 5 },
  { day: 'Wed', output: 3 },
  { day: 'Thu', output: 6 },
  { day: 'Fri', output: 4 },
];

export const taskDistribution = [
  { name: 'Packing', value: 12, fill: '#8B5CF6' },
  { name: 'QC Check', value: 8, fill: '#F59E0B' },
  { name: 'Labeling', value: 6, fill: '#3B82F6' },
  { name: 'Dispatch', value: 10, fill: '#22C55E' },
];

export const completedToday = [
  { hour: '9AM', completed: 2 },
  { hour: '10AM', completed: 5 },
  { hour: '11AM', completed: 3 },
  { hour: '12PM', completed: 4 },
  { hour: '1PM', completed: 1 },
  { hour: '2PM', completed: 6 },
  { hour: '3PM', completed: 4 },
];

export const qcReturnTrend = [
  { week: 'W1', returns: 3 },
  { week: 'W2', returns: 1 },
  { week: 'W3', returns: 4 },
  { week: 'W4', returns: 2 },
  { week: 'W5', returns: 5 },
  { week: 'W6', returns: 2 },
];

// ============ REFUND DATA ============
export const refundRequests = [
  { id: 'REF-001', orderId: 'ORD-2024-014', customer: 'Mariam Patel', amount: 850, reason: 'Quality Issue', status: 'Approved', requestedDate: '2024-02-01' },
  { id: 'REF-002', orderId: 'ORD-2024-012', customer: 'Zainab Al-Suwaidi', amount: 2500, reason: 'Order Cancelled', status: 'Pending', requestedDate: '2024-02-05' },
  { id: 'REF-003', orderId: 'ORD-2024-007', customer: 'Yusuf Al-Maktoum', amount: 3200, reason: 'QC Failed', status: 'Under Review', requestedDate: '2024-02-06' },
  { id: 'REF-004', orderId: 'ORD-2024-009', customer: 'Omar Farooq', amount: 1100, reason: 'Wrong Size', status: 'Pending', requestedDate: '2024-02-07' },
];

// ============ ROLE PERMISSIONS ============
export const rolePermissions = [
  { feature: 'View Dashboard', superAdmin: true, admin: true, manager: true, production: true, warehouse: true },
  { feature: 'View All Orders', superAdmin: true, admin: true, manager: false, production: false, warehouse: false },
  { feature: 'Assign Orders', superAdmin: true, admin: true, manager: false, production: false, warehouse: false },
  { feature: 'Cancel Orders', superAdmin: true, admin: false, manager: false, production: false, warehouse: false },
  { feature: 'Approve Refunds', superAdmin: true, admin: false, manager: false, production: false, warehouse: false },
  { feature: 'Initiate Refund', superAdmin: true, admin: true, manager: false, production: false, warehouse: false },
  { feature: 'View Production', superAdmin: true, admin: true, manager: true, production: true, warehouse: false },
  { feature: 'Start Production', superAdmin: true, admin: true, manager: true, production: true, warehouse: false },
  { feature: 'QC Review', superAdmin: true, admin: true, manager: true, production: false, warehouse: false },
  { feature: 'Pack & Pull', superAdmin: true, admin: true, manager: true, production: false, warehouse: true },
  { feature: 'Dispatch Approval', superAdmin: true, admin: true, manager: true, production: false, warehouse: false },
  { feature: 'Tracking Updates', superAdmin: true, admin: true, manager: true, production: false, warehouse: false },
  { feature: 'View Reports', superAdmin: true, admin: true, manager: true, production: false, warehouse: false },
  { feature: 'System Settings', superAdmin: true, admin: false, manager: false, production: false, warehouse: false },
  { feature: 'Role Management', superAdmin: true, admin: false, manager: false, production: false, warehouse: false },
  { feature: 'Upload Proof', superAdmin: true, admin: true, manager: true, production: true, warehouse: false },
  { feature: 'Update Status', superAdmin: true, admin: true, manager: true, production: true, warehouse: true },
  { feature: 'Bulk Actions', superAdmin: true, admin: true, manager: true, production: false, warehouse: false },
];

// ============ STAFF ASSIGNMENTS ============
export const productionStaffOrders = [
  { id: 'ORD-2024-001', type: 'Thobe', customization: 'Gold Thread Embroidery', start: '2024-02-03', deadline: '2024-02-08', status: 'In Production' },
  { id: 'ORD-2024-008', type: 'Abaya', customization: 'Floral Pattern + Beading', start: '2024-02-05', deadline: '2024-02-09', status: 'In Production' },
  { id: 'ORD-2024-011', type: 'Kandura', customization: 'Standard Fit', start: '2024-02-04', deadline: '2024-02-11', status: 'In Production' },
  { id: 'ORD-2024-013', type: 'Thobe', customization: 'Pearl Buttons + Collar Embroidery', start: '2024-02-06', deadline: '2024-02-08', status: 'QC' },
  { id: 'ORD-2024-004', type: 'Jalabiya', customization: 'Sequin Work + Custom Lining', start: '2024-02-04', deadline: '2024-02-07', status: 'Assigned' },
];

export const warehouseStaffOrders = [
  { id: 'ORD-2024-005', type: 'Thobe', items: 2, status: 'In Packing', priority: 'Normal', time: '2h 15m' },
  { id: 'ORD-2024-006', type: 'Custom Dress', items: 1, status: 'Ready for QC', priority: 'High', time: '1h 30m' },
  { id: 'ORD-2024-013', type: 'Thobe', items: 4, status: 'Pending Pack', priority: 'Rush', time: '3h 45m' },
  { id: 'ORD-2024-001', type: 'Thobe', items: 3, status: 'Packaging Pending', priority: 'Rush', time: '4h 20m' },
  { id: 'ORD-2024-008', type: 'Abaya', items: 2, status: 'In Packing', priority: 'Normal', time: '1h 10m' },
];

// ============ STATUS CONFIGS ============
export const statusConfigs = [
  { id: 1, name: 'Pending', color: '#6B7280', bgColor: '#F3F4F6', order: 1, active: true },
  { id: 2, name: 'Assigned', color: '#3B82F6', bgColor: '#EFF6FF', order: 2, active: true },
  { id: 3, name: 'In Production', color: '#8B5CF6', bgColor: '#F5F3FF', order: 3, active: true },
  { id: 4, name: 'QC', color: '#F59E0B', bgColor: '#FFFBEB', order: 4, active: true },
  { id: 5, name: 'Packed', color: '#14B8A6', bgColor: '#F0FDFA', order: 5, active: true },
  { id: 6, name: 'Dispatched', color: '#22C55E', bgColor: '#F0FDF4', order: 6, active: true },
  { id: 7, name: 'Delivered', color: '#22C55E', bgColor: '#F0FDF4', order: 7, active: true },
  { id: 8, name: 'QC Failed', color: '#EF4444', bgColor: '#FEF2F2', order: 8, active: true },
  { id: 9, name: 'Cancelled', color: '#EF4444', bgColor: '#FEF2F2', order: 9, active: true },
  { id: 10, name: 'Returned', color: '#EF4444', bgColor: '#FEF2F2', order: 10, active: true },
  { id: 11, name: 'Refunded', color: '#EF4444', bgColor: '#FEF2F2', order: 11, active: true },
];
