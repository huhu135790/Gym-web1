import React, { useState } from 'react';
import { Dumbbell, Users, Package, Briefcase, DollarSign, LayoutDashboard, Menu } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import EquipmentManagement from './components/EquipmentManagement';
import StaffManagement from './components/StaffManagement';
import ServiceManagement from './components/ServiceManagement';
import CustomerManagement from './components/CustomerManagement';
import FinanceManagement from './components/FinanceManagement';

type TabType = 'dashboard' | 'equipment' | 'staff' | 'services' | 'customers' | 'finance';

export default function App() {
  const { isAuthenticated, login } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Hiển thị trang Login nếu chưa đăng nhập
  if (!isAuthenticated) {
    return <Login onLogin={login} />;
  }


  const menuItems = [
    { id: 'dashboard' as TabType, label: 'Tổng Quan', icon: LayoutDashboard },
    { id: 'equipment' as TabType, label: 'Thiết Bị', icon: Dumbbell },
    { id: 'staff' as TabType, label: 'Nhân Viên', icon: Users },
    { id: 'services' as TabType, label: 'Dịch Vụ', icon: Briefcase },
    { id: 'customers' as TabType, label: 'Khách Hàng', icon: Users },
    { id: 'finance' as TabType, label: 'Tài Chính', icon: DollarSign },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'equipment':
        return <EquipmentManagement />;
      case 'staff':
        return <StaffManagement />;
      case 'services':
        return <ServiceManagement />;
      case 'customers':
        return <CustomerManagement />;
      case 'finance':
        return <FinanceManagement />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-gradient-to-b from-blue-600 to-blue-800 text-white transition-all duration-300 flex flex-col`}
      >
        <div className="p-6 flex items-center justify-between">
          {sidebarOpen && (
            <div>
              <h1 className="font-bold text-xl">Elite Fitness</h1>
              <p className="text-blue-200 text-sm">Xuân Diệu</p>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-blue-700 rounded-lg"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-3 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === item.id
                    ? 'bg-blue-700 shadow-lg'
                    : 'hover:bg-blue-700/50'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-blue-700">
          {sidebarOpen && (
            <div className="text-sm text-blue-200">
              © 2025 Elite Fitness
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = async (username: string, password: string) => {
    const validUsers = [
      { u: 'admin', p: 'admin123' },
      { u: 'manager', p: 'manager123' },
      { u: 'trainer1', p: 'staff123' },
      { u: 'staff1', p: 'staff123' }
    ];
    
    const isValid = validUsers.some(user => user.u === username && user.p === password);
    if (isValid) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  return { isAuthenticated, login };
}

