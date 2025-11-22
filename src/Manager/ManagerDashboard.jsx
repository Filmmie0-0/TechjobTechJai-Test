import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, ShoppingCart, DollarSign, ArrowUp, ArrowDown } from 'lucide-react';
import React, { useState } from 'react';
import generateSummaryData, { Salary } from '../data/dataSalary';

const ManagerDashboard = () => {
    const [timeRange, setTimeRange] = useState('1year');

    // ✅ Destructuring ข้อมูลจาก Salary[0]
    const { salesData, stats, categoryData, customerData, COLORS, PIE_COLORS } = Salary[0];

    // ฟังก์ชันสำหรับ Tooltip ใน BarChart
    const customBarTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="custom-tooltip bg-white p-2 border shadow-sm rounded">
                    <p className="label text-primary fw-bold mb-1">{`${label}`}</p>
                    <p className="intro text-muted mb-0">{`ยอดขาย : ฿${payload[0].value.toLocaleString('th-TH')}`}</p>
                </div>
            );
        }
        return null;
    };

    // ฟังก์ชันสำหรับ Tooltip ใน PieChart
    const customPieTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            return (
                <div className="custom-tooltip bg-white p-2 border shadow-sm rounded">
                    <p className="label fw-bold text-primary mb-1">{`${payload[0].name}`}</p>
                    <p className="intro text-muted mb-0">{`สัดส่วน: ${payload[0].value}%`}</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="p-4" style={{ width: '100%', minHeight: '100vh', marginLeft: '14rem' }}>
            {/* Header */}
            <div className="mb-4">
                <h1 className="fs-2 fw-bold">Manager Dashboard</h1>
                <p className="text-muted">ภาพรวมข้อมูลธุรกิจของคุณ</p>
            </div>

            {/* Time Range Selector */}
            <div className="mb-4">
                <div className="btn-group" role="group">
                    <button
                        type="button"
                        className={`btn ${timeRange === '1year' ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => setTimeRange('1year')}
                    >
                        1 ปี
                    </button>
                    <button
                        type="button"
                        className={`btn ${timeRange === '5years' ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => setTimeRange('5years')}
                    >
                        5 ปี
                    </button>
                    <button
                        type="button"
                        className={`btn ${timeRange === '10years' ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => setTimeRange('10years')}
                    >
                        10 ปี
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="row g-3 mb-4">
                {stats.map((stat, index) => {
                    // กำหนด Icon ตามลำดับ
                    const Icon = index === 0 ? DollarSign : ShoppingCart;
                    return (
                        <div key={index} className="col-12 col-md-6 col-lg-6">
                            <div className="card h-100 shadow-sm">
                                <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <div className={`${stat.bgColor} text-white p-3 rounded`}>
                                            <Icon size={24} />
                                        </div>
                                        <div className={`fw-bold ${stat.isPositive ? 'text-success' : 'text-danger'}`}>
                                            {stat.isPositive ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
                                            {stat.change}
                                        </div>
                                    </div>
                                    <h6 className="text-muted mb-1">{stat.title}</h6>
                                    <h3 className="fw-bold mb-0">{stat.value}</h3>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Charts Row 1 - Line Chart */}
            <div className="row g-3 mb-4">
                <div className="col-12">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h5 className="card-title fw-bold mb-3">ยอดขายรายวัน</h5>
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={salesData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="date" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Line 
                                        type="monotone" 
                                        dataKey="sales" 
                                        stroke="#0d6efd" 
                                        strokeWidth={2} 
                                        name="ยอดขาย (฿)" 
                                    />
                                    <Line 
                                        type="monotone" 
                                        dataKey="orders" 
                                        stroke="#198754" 
                                        strokeWidth={2} 
                                        name="จำนวนออเดอร์" 
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Charts Row 2 - Bar Chart & Pie Chart */}
            <div className="row g-3">
                {/* Bar Chart */}
                <div className="col-12 col-lg-6">
                    <div className="card shadow-sm h-100">
                        <div className="card-body">
                            <h5 className="card-title fw-bold mb-3">ยอดขายตามหมวดหมู่</h5>
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart data={categoryData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis 
                                        dataKey="category" 
                                        angle={-15} 
                                        textAnchor="end" 
                                        height={80} 
                                        fontSize={12}
                                    />
                                    <YAxis />
                                    <Tooltip content={customBarTooltip} />
                                    <Bar dataKey="value" fill="#8b5cf6">
                                        {categoryData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
                
                {/* Pie Chart */}
                <div className="col-12 col-lg-6">
                    <div className="card shadow-sm h-100">
                        <div className="card-body">
                            <h5 className="card-title fw-bold mb-3">สัดส่วนลูกค้า (ใหม่/เก่า)</h5>
                            <div className="d-flex justify-content-center align-items-center" style={{ height: 300 }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={customerData}
                                            dataKey="value"
                                            nameKey="name"
                                            cx="50%"
                                            cy="50%"
                                            outerRadius={100}
                                            fill="#8884d8"
                                            labelLine={false}
                                            label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                                        >
                                            {customerData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip content={customPieTooltip} />
                                        <Legend align="center" verticalAlign="bottom" layout="horizontal" />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManagerDashboard;