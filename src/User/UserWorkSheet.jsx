import React, { useState } from 'react';
import { Calendar, MapPin, Camera, FileText, Bell, User } from 'lucide-react';
import { Link } from 'react-router-dom'

export default function TechJobWorksheet() {
  const mockWorksheets = [
    {
      id: 'WS001',
      type: 'ติดตั้งระบบไฟฟ้า',
      location: 'อาคาร A ชั้น 5',
      date: '2024-11-18',
      status: 'กำลังดำเนินการ',
      progress: 60
    },
    {
      id: 'WS002',
      type: 'ซ่อมแซมระบบ HVAC',
      location: 'โรงงาน B',
      date: '2024-11-17',
      status: 'เสร็จสิ้น',
      progress: 100
    },
    {
      id: 'WS003',
      type: 'ตรวจสอบความปลอดภัย',
      location: 'พื้นที่ก่อสร้าง C',
      date: '2024-11-16',
      status: 'รอตรวจสอบ',
      progress: 85
    }
  ];

  return (
    <div className="flex flex-col h-screen bg-gray-50 w-100">
      
      {/* Header */}
      <div className="bg-white border-b px-6 py-4 flex items-center justify-between shadow-sm">
        <button className="p-2 text-gray-500 hover:text-gray-800">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-gray-800">รายการใบงาน</h1>
        <button className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center shadow-lg">
          <Bell className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 p-8 bg-gray-50 overflow-y-auto">
     <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-2xl p-8 space-y-8 border border-gray-100 overflow-y-auto h-100">
          
          {mockWorksheets.map((worksheet) => (
            <div key={worksheet.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border border-gray-100">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg text-gray-800">{worksheet.type}</h3>
                  <p className="text-sm text-gray-600 flex items-center gap-1 mt-2">
                    <MapPin className="w-4 h-4" />
                    {worksheet.location}
                  </p>
                </div>
                <span className={`px-4 py-1 rounded-full text-sm font-semibold ${
                  worksheet.status === 'เสร็จสิ้น' 
                    ? 'bg-green-100 text-green-700'
                    : worksheet.status === 'กำลังดำเนินการ'
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-orange-100 text-orange-700'
                }`}>
                  {worksheet.status}
                </span>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                <Calendar className="w-4 h-4" />
                <span>{worksheet.date}</span>
                <span className="ml-auto font-semibold">รหัส: {worksheet.id}</span>
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600 font-semibold">ความคืบหน้า</span>
                  <span className="font-bold text-blue-600">{worksheet.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className="bg-blue-600 h-2.5 rounded-full transition-all"
                    style={{ width: `${worksheet.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md">
                  <Link to="/sheet-v2"className="flex-1 py-2 bg-blue-600 text-white text-center rounded-lg font-medium hover:bg-blue-700 transition-colors"
                   >รายละเอียดงาน
                </Link> 
                  </button>
                <button className="px-6 py-3 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors shadow-md">
                  แก้ไข
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}