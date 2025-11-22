// ข้อมูลสำหรับกราฟเส้น - ยอดขายรายเดือน
const salesData = [
    { date: '01/01', sales: 4200, orders: 24 },
    { date: '01/02', sales: 3800, orders: 21 },
    { date: '01/03', sales: 5100, orders: 28 },
    { date: '01/04', sales: 4600, orders: 25 },
    { date: '01/05', sales: 6200, orders: 32 },
    { date: '01/06', sales: 5800, orders: 30 },
    { date: '01/07', sales: 7100, orders: 38 },
    { date: '01/08', sales: 8300, orders: 45 },
    { date: '01/09', sales: 9870, orders: 49 },
    { date: '01/10', sales: 10980, orders: 57 },
    { date: '01/11', sales: 12340, orders: 67 },
    { date: '01/12', sales: 14000, orders: 90 },
];

// ข้อมูลสำหรับกราฟแท่ง - ยอดขายตามหมวดหมู่
const categoryData = [
    { category: 'อิเล็กทรอนิกส์', value: 12500 },
    { category: 'แฟชั่น', value: 8900 },
    { category: 'อาหาร', value: 6700 },
    { category: 'บ้าน', value: 5200 },
    { category: 'กีฬา', value: 4100 },
    { category: 'เกม', value: 34900 },
    { category: 'บอร์ดเกม', value: 59000 },
    { category: 'เฟอร์นิเจอร์', value: 78000 },
    { category: 'เงินเดือน', value: 98000 },
];

// ข้อมูลสำหรับกราฟวงกลม
const customerData = [
    { name: 'ลูกค้าใหม่', value: 35 },
    { name: 'ลูกค้าเก่า', value: 65 },
];

// ฟังก์ชันสำหรับคำนวณยอดรวมและจัดรูปแบบ
export function generateSummaryData(data) {
    // คำนวณยอดรวมรายได้ (Sales)
    const totalSales = data.reduce((sum, item) => sum + item.sales, 0);

    // คำนวณยอดรวมจำนวนงาน (Orders)
    const totalOrders = data.reduce((sum, item) => sum + item.orders, 0);

    // จัดรูปแบบตัวเลขสำหรับแสดงผล
    const formattedSales = '฿' + totalSales.toLocaleString('th-TH');
    const formattedOrders = totalOrders.toString();

    return {
        formattedSales,
        formattedOrders,
        totalSales,
        totalOrders
    };
}

// คำนวณข้อมูลสรุป
const summaryData = generateSummaryData(salesData);

// สีสำหรับกราฟ
const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
const PIE_COLORS = ['#3b82f6', '#10b981'];

// ข้อมูลสถิติ
const stats = [
    {
        title: 'รายได้รวม',
        value: summaryData.formattedSales,
        change: '+12.5%',
        isPositive: true,
        bgColor: 'bg-primary',
    },
    {
        title: 'จำนวนงาน',
        value: summaryData.formattedOrders,
        change: '+8.2%',
        isPositive: true,
        bgColor: 'bg-success',
    }
];

// Export ข้อมูลในรูปแบบ Array เพื่อให้เข้ากับโค้ดเดิม
export const Salary = [
    {
        salesData,
        categoryData,
        customerData,
        stats,
        summaryData,
        COLORS,
        PIE_COLORS,
    }
];

// Export เป็น default สำหรับ import แบบ default
export default generateSummaryData;