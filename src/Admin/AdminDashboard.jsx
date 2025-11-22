import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, ShoppingCart, DollarSign, ArrowUp, ArrowDown } from 'lucide-react';
import React, { useState } from 'react';
import { salesData, categoryData, customerData, stats, COLORS, PIE_COLORS } from '../data/dataMoney';

const AdminDashboard = () => {
  const [timeRange, setTimeRange] = useState('7days');

  return (
    <div className="p-4" style={{ width: '100%', minHeight: '100vh', marginLeft: '14rem' }}>
      {/* Header */}
      <div className="mb-4">
        <h1 className="fs-2 fw-bold">Admin Dashboard</h1>
        <p className="text-muted">ภาพรวมข้อมูลธุรกิจของคุณ</p>
      </div>

      {/* Time Range Selector */}
      <div className="mb-4">
        <div className="btn-group" role="group">
          <button
            type="button"
            className={`btn ${timeRange === '7days' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setTimeRange('7days')}
          >
            7 วัน
          </button>
          <button
            type="button"
            className={`btn ${timeRange === '30days' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setTimeRange('30days')}
          >
            30 วัน
          </button>
          <button
            type="button"
            className={`btn ${timeRange === '90days' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setTimeRange('90days')}
          >
            90 วัน
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row g-3 mb-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon === 'DollarSign' ? DollarSign : ShoppingCart;
          return (
            <div key={index} className="col-12 col-md-6 col-lg-3 w-50">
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

      {/* Charts Row 1 */}
      <div className="row g-3 mb-4">
        {/* Line Chart */}
        <div className="col-12 col-lg-6 w-100">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title fw-bold mb-3">การทำงาน</h5>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="sales" stroke="#0d6efd" strokeWidth={2} name="ยอดขาย (฿)" />
                  <Line type="monotone" dataKey="orders" stroke="#198754" strokeWidth={2} name="จำนวนออเดอร์" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
      <div className="row g-3">
        
      </div>

    </div>
  );
};

export default AdminDashboard;