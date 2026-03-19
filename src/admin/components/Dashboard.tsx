import React from 'react';
import { Users, Dumbbell, DollarSign, TrendingUp, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

export default function Dashboard() {
  const stats = [
    {
      title: 'Tổng Khách Hàng',
      value: '342',
      change: '+12%',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Thiết Bị',
      value: '89',
      change: '+3',
      icon: Dumbbell,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Doanh Thu Tháng',
      value: '456M',
      change: '+18%',
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      title: 'Lượt Tập Hôm Nay',
      value: '128',
      change: '+8%',
      icon: Activity,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
  ];

  const revenueData = [
    { month: 'T1', revenue: 320 },
    { month: 'T2', revenue: 380 },
    { month: 'T3', revenue: 420 },
    { month: 'T4', revenue: 390 },
    { month: 'T5', revenue: 450 },
    { month: 'T6', revenue: 456 },
  ];

  const attendanceData = [
    { day: 'T2', count: 95 },
    { day: 'T3', count: 112 },
    { day: 'T4', count: 98 },
    { day: 'T5', count: 125 },
    { day: 'T6', count: 140 },
    { day: 'T7', count: 156 },
    { day: 'CN', count: 128 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Tổng Quan</h1>
        <p className="text-gray-600">Elite Fitness Xuân Diệu - Dashboard Quản Lý</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-1">{stat.title}</p>
                    <h3 className="text-3xl mb-1">{stat.value}</h3>
                    <p className="text-green-600 text-sm flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      {stat.change} từ tháng trước
                    </p>
                  </div>
                  <div className={`${stat.bgColor} ${stat.color} p-3 rounded-lg`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Doanh Thu 6 Tháng Gần Nhất</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Lượt Tập Trong Tuần</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke="#8b5cf6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <CardTitle>Hoạt Động Gần Đây</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { action: 'Khách hàng mới', name: 'Nguyễn Văn A', time: '10 phút trước', type: 'customer' },
              { action: 'Thanh toán gói VIP', name: 'Trần Thị B', time: '25 phút trước', type: 'payment' },
              { action: 'Bảo trì thiết bị', name: 'Máy chạy bộ #12', time: '1 giờ trước', type: 'maintenance' },
              { action: 'Gia hạn thẻ', name: 'Lê Văn C', time: '2 giờ trước', type: 'renewal' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                <div className={`w-2 h-2 rounded-full ${
                  activity.type === 'customer' ? 'bg-blue-500' :
                  activity.type === 'payment' ? 'bg-green-500' :
                  activity.type === 'maintenance' ? 'bg-orange-500' :
                  'bg-purple-500'
                }`} />
                <div className="flex-1">
                  <p><span className="text-gray-600">{activity.action}:</span> {activity.name}</p>
                </div>
                <span className="text-sm text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
