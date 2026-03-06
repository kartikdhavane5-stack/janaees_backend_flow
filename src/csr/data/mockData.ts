export type OrderType = 'Direct' | 'Try Before Buy' | 'Customized' | 'Bulk';
export type Status = 'New' | 'Assigned' | 'Delivered' | 'Escalated' | 'Pending' | 'Shipped';

export interface Order {
  id: string;
  customerName: string;
  type: OrderType;
  status: Status;
  assignedCsr: string;
  paymentStatus: 'Paid' | 'Pending' | 'Refunded';
  date: string;
}

export const monthlyOrdersRefunds = [
  { name: 'Jan', orders: 320, refunds: 25 },
  { name: 'Feb', orders: 410, refunds: 32 },
  { name: 'Mar', orders: 380, refunds: 21 },
  { name: 'Apr', orders: 360, refunds: 28 },
  { name: 'May', orders: 395, refunds: 22 },
  { name: 'Jun', orders: 420, refunds: 31 },
  { name: 'Jul', orders: 390, refunds: 19 },
  { name: 'Aug', orders: 430, refunds: 26 },
  { name: 'Sep', orders: 405, refunds: 24 },
  { name: 'Oct', orders: 440, refunds: 29 },
  { name: 'Nov', orders: 470, refunds: 33 },
  { name: 'Dec', orders: 510, refunds: 35 },
];

export const orderTypeDistribution = [
  { name: 'Jan', Direct: 90, TBB: 120, Custom: 60, Bulk: 50 },
  { name: 'Feb', Direct: 110, TBB: 140, Custom: 70, Bulk: 45 },
  { name: 'Mar', Direct: 105, TBB: 130, Custom: 55, Bulk: 90 },
  { name: 'Apr', Direct: 100, TBB: 125, Custom: 65, Bulk: 70 },
  { name: 'May', Direct: 120, TBB: 150, Custom: 60, Bulk: 65 },
  { name: 'Jun', Direct: 130, TBB: 160, Custom: 80, Bulk: 50 },
  { name: 'Jul', Direct: 115, TBB: 155, Custom: 70, Bulk: 60 },
  { name: 'Aug', Direct: 135, TBB: 165, Custom: 85, Bulk: 55 },
  { name: 'Sep', Direct: 120, TBB: 140, Custom: 75, Bulk: 50 },
  { name: 'Oct', Direct: 140, TBB: 170, Custom: 90, Bulk: 60 },
  { name: 'Nov', Direct: 150, TBB: 180, Custom: 95, Bulk: 45 },
  { name: 'Dec', Direct: 160, TBB: 200, Custom: 100, Bulk: 50 },
];

export const orders: Order[] = [
  { id: 'ORD-1001', customerName: 'Fatima Khan', type: 'Direct', status: 'New', assignedCsr: '—', paymentStatus: 'Pending', date: '2026-02-01' },
  { id: 'ORD-1002', customerName: 'Ali Hassan', type: 'Try Before Buy', status: 'Assigned', assignedCsr: 'Jane', paymentStatus: 'Paid', date: '2026-02-02' },
  { id: 'ORD-1003', customerName: 'Omar Saeed', type: 'Customized', status: 'Assigned', assignedCsr: 'John', paymentStatus: 'Paid', date: '2026-02-03' },
  { id: 'ORD-1004', customerName: 'Mariam Patel', type: 'Bulk', status: 'Delivered', assignedCsr: 'Sara', paymentStatus: 'Paid', date: '2026-02-04' },
  { id: 'ORD-1005', customerName: 'Yusuf Ahmad', type: 'Direct', status: 'Escalated', assignedCsr: 'Jane', paymentStatus: 'Refunded', date: '2026-02-05' },
  { id: 'ORD-1006', customerName: 'Noor Al-Suwaidi', type: 'Try Before Buy', status: 'Assigned', assignedCsr: 'John', paymentStatus: 'Pending', date: '2026-02-06' },
  { id: 'ORD-1007', customerName: 'Hassan Ali', type: 'Customized', status: 'Pending', assignedCsr: '—', paymentStatus: 'Pending', date: '2026-02-07' },
  { id: 'ORD-1008', customerName: 'Zainab Farooq', type: 'Bulk', status: 'Shipped', assignedCsr: 'Sara', paymentStatus: 'Paid', date: '2026-02-08' },
];
