import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, Phone, Mail, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';

interface Customer {
  id: number;
  name: string;
  phone: string;
  email: string;
  address: string;
  membershipType: string;
  startDate: string;
  endDate: string;
  status: 'Hoạt động' | 'Hết hạn' | 'Tạm ngưng';
  visits: number;
}

export default function CustomerManagement() {
  const [customers, setCustomers] = useState<Customer[]>([
    { id: 1, name: 'Nguyễn Văn A', phone: '0901111111', email: 'vana@email.com', address: '123 Đường A, Quận B, TP C', membershipType: 'VIP 12 Tháng', startDate: '2024-01-15', endDate: '2025-01-15', status: 'Hoạt động', visits: 145 },
    { id: 2, name: 'Trần Thị B', phone: '0902222222', email: 'thib@email.com', address: '456 Đường D, Quận E, TP F', membershipType: 'Gói 6 Tháng', startDate: '2024-06-01', endDate: '2024-12-01', status: 'Hoạt động', visits: 89 },
    { id: 3, name: 'Lê Văn C', phone: '0903333333', email: 'vanc@email.com', address: '789 Đường G, Quận H, TP I', membershipType: 'Gói 3 Tháng', startDate: '2024-08-15', endDate: '2024-11-15', status: 'Hết hạn', visits: 42 },
    { id: 4, name: 'Phạm Thị D', phone: '0904444444', email: 'thid@email.com', address: '101 Đường J, Quận K, TP L', membershipType: 'Gói 1 Tháng', startDate: '2024-11-01', endDate: '2024-12-01', status: 'Hoạt động', visits: 18 },
    { id: 5, name: 'Hoàng Văn E', phone: '0905555555', email: 'vane@email.com', address: '202 Đường M, Quận N, TP O', membershipType: 'VIP 12 Tháng', startDate: '2024-03-10', endDate: '2025-03-10', status: 'Tạm ngưng', visits: 78 },
    { id: 6, name: 'Ngô Thị F', phone: '0906666666', email: 'thif@email.com', address: '303 Đường P, Quận Q, TP R', membershipType: 'Gói 6 Tháng', startDate: '2024-07-20', endDate: '2025-01-20', status: 'Hoạt động', visits: 67 },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    membershipType: '',
    startDate: '',
    endDate: '',
    status: 'Hoạt động' as Customer['status'],
    visits: 0,
  });

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.phone.includes(searchTerm) ||
    customer.membershipType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setEditingCustomer(null);
    setFormData({
      name: '',
      phone: '',
      email: '',
      address: '',
      membershipType: '',
      startDate: '',
      endDate: '',
      status: 'Hoạt động',
      visits: 0,
    });
    setIsDialogOpen(true);
  };

  const handleEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    setFormData(customer);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    setCustomers(customers.filter((c) => c.id !== id));
  };

  const handleSave = () => {
    if (editingCustomer) {
      setCustomers(
        customers.map((c) => (c.id === editingCustomer.id ? { ...formData, id: c.id } : c))
      );
    } else {
      setCustomers([...customers, { ...formData, id: Date.now() }]);
    }
    setIsDialogOpen(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Hoạt động':
        return 'bg-green-100 text-green-800';
      case 'Hết hạn':
        return 'bg-red-100 text-red-800';
      case 'Tạm ngưng':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getInitials = (name: string) => {
    const words = name.split(' ');
    return words[words.length - 1][0] + (words.length > 1 ? words[0][0] : '');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Quản Lý Khách Hàng</h1>
          <p className="text-gray-600">Quản lý thông tin hội viên và gói tập</p>
        </div>
        <Button onClick={handleAdd} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Thêm Khách Hàng
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Tìm kiếm theo tên, số điện thoại hoặc gói tập..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Customer Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <div className="text-3xl text-green-600 mb-1">
                {customers.filter(c => c.status === 'Hoạt động').length}
              </div>
              <p className="text-gray-600">Đang Hoạt Động</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <div className="text-3xl text-red-600 mb-1">
                {customers.filter(c => c.status === 'Hết hạn').length}
              </div>
              <p className="text-gray-600">Hết Hạn</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <div className="text-3xl text-yellow-600 mb-1">
                {customers.filter(c => c.status === 'Tạm ngưng').length}
              </div>
              <p className="text-gray-600">Tạm Ngưng</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Customer List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCustomers.map((customer) => (
          <Card key={customer.id}>
            <CardHeader>
              <div className="flex items-center gap-4">
                <Avatar className="w-12 h-12">
                  <AvatarFallback className="bg-purple-100 text-purple-600">
                    {getInitials(customer.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <CardTitle className="text-lg">{customer.name}</CardTitle>
                  <p className="text-sm text-gray-600">{customer.membershipType}</p>
                </div>
                <Badge className={getStatusColor(customer.status)}>
                  {customer.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span>{customer.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="truncate">{customer.email}</span>
                </div>
                <div className="text-sm text-gray-600">
                  <span className="block">📍 {customer.address}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span>{customer.startDate} - {customer.endDate}</span>
                </div>
              </div>
              
              <div className="pt-2 border-t">
                <p className="text-sm"><span className="text-gray-600">Số lượt tập:</span> {customer.visits}</p>
              </div>

              <div className="flex gap-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(customer)}
                  className="flex-1"
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Sửa
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(customer.id)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingCustomer ? 'Chỉnh Sửa Khách Hàng' : 'Thêm Khách Hàng Mới'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Họ và Tên</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Nguyễn Văn A..."
              />
            </div>
            <div>
              <Label htmlFor="phone">Số Điện Thoại</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="0901234567"
              />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="email@example.com"
              />
            </div>
            <div>
              <Label htmlFor="address">Địa Chỉ</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="123 Xuân Diệu, Tây Hồ, Hà Nội"
              />
            </div>
            <div>
              <Label htmlFor="membershipType">Gói Tập</Label>
              <Input
                id="membershipType"
                value={formData.membershipType}
                onChange={(e) => setFormData({ ...formData, membershipType: e.target.value })}
                placeholder="VIP 12 Tháng, Gói 3 Tháng..."
              />
            </div>
            <div>
              <Label htmlFor="startDate">Ngày Bắt Đầu</Label>
              <Input
                id="startDate"
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="endDate">Ngày Kết Thúc</Label>
              <Input
                id="endDate"
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="visits">Số Lượt Tập</Label>
              <Input
                id="visits"
                type="number"
                value={formData.visits}
                onChange={(e) => setFormData({ ...formData, visits: parseInt(e.target.value) || 0 })}
                placeholder="0"
              />
            </div>
            <div>
              <Label htmlFor="status">Trạng Thái</Label>
              <Select
                value={formData.status}
                onValueChange={(value: Customer['status']) =>
                  setFormData({ ...formData, status: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Hoạt động">Hoạt động</SelectItem>
                  <SelectItem value="Hết hạn">Hết hạn</SelectItem>
                  <SelectItem value="Tạm ngưng">Tạm ngưng</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Hủy
            </Button>
            <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
              Lưu
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}