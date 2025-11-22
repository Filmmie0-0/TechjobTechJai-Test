

// ข้อมูลสำหรับกราฟเส้น - ยอดขายรายวัน
export const salesData = [
  { date: '01/11', sales: 4200, orders: 24 },
  { date: '02/11', sales: 3800, orders: 21 },
  { date: '03/11', sales: 5100, orders: 28 },
  { date: '04/11', sales: 4600, orders: 25 },
  { date: '05/11', sales: 6200, orders: 32 },
  { date: '06/11', sales: 5800, orders: 30 },
  { date: '07/11', sales: 7100, orders: 38 },
];

// ข้อมูลสำหรับกราฟแท่ง - ยอดขายตามหมวดหมู่
export const categoryData = [
  { category: 'อิเล็กทรอนิกส์', value: 12500 },
  { category: 'แฟชั่น', value: 8900 },
  { category: 'อาหาร', value: 6700 },
  { category: 'บ้าน', value: 5200 },
  { category: 'กีฬา', value: 4100 },
];

// ข้อมูลสำหรับกราฟวงกลม
export const customerData = [
  { name: 'ลูกค้าใหม่', value: 35 },
  { name: 'ลูกค้าเก่า', value: 65 },
];

// ข้อมูล Stats Cards
export const stats = [
  {
    title: 'รายได้รวม',
    value: '฿47,250',
    change: '+12.5%',
    isPositive: true,
    bgColor: 'bg-primary',
  },
  {
    title: 'จำนวนงาน',
    value: '198',
    change: '+8.2%',
    isPositive: true,
    bgColor: 'bg-success',
  },
];

// สี
export const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
export const PIE_COLORS = ['#3b82f6', '#10b981'];