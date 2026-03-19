import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, Phone, Mail } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';

interface Staff {
  id: number;
  name: string;
  position: string;
  phone: string;
  email: string;
  address: string;
  joinDate: string;
  salary: string;
  status: 'Đang làm' | 'Nghỉ phép' | 'Đã nghỉ';
}

export default function StaffManagement() {
  const [staffList, setStaffList] = useState<Staff[]>([
    { id: 1, name: 'Nguyễn Văn Nam', position: 'Quản Lý', phone: '0901234567', email: 'nam@elitefitness.vn', address: '123 Xuân Diệu, Tây Hồ, Hà Nội', joinDate: '2023-01-15', salary: '15,000,000', status: 'Đang làm' },
    { id: 2, name: 'Trần Thị Lan', position: 'HLV Cá Nhân', phone: '0912345678', email: 'lan@elitefitness.vn', address: '456 Hoàng Hoa Thám, Ba Đình, Hà Nội', joinDate: '2023-03-20', salary: '12,000,000', status: 'Đang làm' },
    { id: 3, name: 'Lê Hoàng Minh', position: 'HLV Nhóm', phone: '0923456789', email: 'minh@elitefitness.vn', address: '789 Láng Hạ, Đống Đa, Hà Nội', joinDate: '2023-06-10', salary: '10,000,000', status: 'Đang làm' },
    { id: 4, name: 'Phạm Thu Hà', position: 'Lễ Tân', phone: '0934567890', email: 'ha@elitefitness.vn', address: '321 Nguyễn Chí Thanh, Đống Đa, Hà Nội', joinDate: '2023-08-05', salary: '8,000,000', status: 'Nghỉ phép' },
    { id: 5, name: 'Hoàng Văn Đức', position: 'Bảo Trì', phone: '0945678901', email: 'duc@elitefitness.vn', address: '654 Thái Hà, Đống Đa, Hà Nội', joinDate: '2023-09-12', salary: '9,000,000', status: 'Đang làm' },
    { id: 6, name: 'Ngô Thị Mai', position: 'HLV Yoga', phone: '0956789012', email: 'mai@elitefitness.vn', address: '987 Trần Duy Hưng, Cầu Giấy, Hà Nội', joinDate: '2024-01-20', salary: '11,000,000', status: 'Đang làm' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<Staff | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    position: '',
    phone: '',
    email: '',
    address: '',
    joinDate: '',
    salary: '',
    status: 'Đang làm' as Staff['status'],
  });

  const filteredStaff = staffList.filter((staff) =>
    staff.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    staff.position.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setEditingStaff(null);
    setFormData({
      name: '',
      position: '',
      phone: '',
      email: '',
      address: '',
      joinDate: '',
      salary: '',
      status: 'Đang làm',
    });
    setIsDialogOpen(true);
  };

  const handleEdit = (staff: Staff) => {
    setEditingStaff(staff);
    setFormData(staff);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    setStaffList(staffList.filter((s) => s.id !== id));
  };

  const handleSave = () => {
    if (editingStaff) {
      setStaffList(
        staffList.map((s) => (s.id === editingStaff.id ? { ...formData, id: s.id } : s))
      );
    } else {
      setStaffList([...staffList, { ...formData, id: Date.now() }]);
    }
    setIsDialogOpen(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Đang làm':
        return 'bg-green-100 text-green-800';
      case 'Nghỉ phép':
        return 'bg-yellow-100 text-yellow-800';
      case 'Đã nghỉ':
        return 'bg-gray-100 text-gray-800';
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
          <h1 className="text-3xl mb-2">Quản Lý Nhân Viên</h1>
          <p className="text-gray-600">Quản lý thông tin nhân viên và huấn luyện viên</p>
        </div>
        <Button onClick={handleAdd} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Thêm Nhân Viên
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Tìm kiếm nhân viên..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Staff List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStaff.map((staff) => (
          <Card key={staff.id}>
            <CardHeader>
              <div className="flex items-center gap-4">
                <Avatar className="w-12 h-12">
                  <AvatarFallback className="bg-blue-100 text-blue-600">
                    {getInitials(staff.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <CardTitle className="text-lg">{staff.name}</CardTitle>
                  <p className="text-sm text-gray-600">{staff.position}</p>
                </div>
                <Badge className={getStatusColor(staff.status)}>
                  {staff.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span>{staff.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="truncate">{staff.email}</span>
                </div>
                <div className="text-sm text-gray-600">
                  <span className="block">📍 {staff.address}</span>
                </div>
              </div>
              
              <div className="pt-2 border-t space-y-1 text-sm">
                <p><span className="text-gray-600">Ngày vào làm:</span> {staff.joinDate}</p>
                <p><span className="text-gray-600">Lương:</span> {staff.salary} VNĐ</p>
              </div>

              <div className="flex gap-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(staff)}
                  className="flex-1"
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Sửa
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(staff.id)}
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
              {editingStaff ? 'Chỉnh Sửa Nhân Viên' : 'Thêm Nhân Viên Mới'}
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
              <Label htmlFor="position">Vị Trí</Label>
              <Input
                id="position"
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                placeholder="HLV, Quản lý..."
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
                placeholder="email@elitefitness.vn"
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
              <Label htmlFor="joinDate">Ngày Vào Làm</Label>
              <Input
                id="joinDate"
                type="date"
                value={formData.joinDate}
                onChange={(e) => setFormData({ ...formData, joinDate: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="salary">Lương (VNĐ)</Label>
              <Input
                id="salary"
                value={formData.salary}
                onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                placeholder="10,000,000"
              />
            </div>
            <div>
              <Label htmlFor="status">Trạng Thái</Label>
              <Select
                value={formData.status}
                onValueChange={(value: Staff['status']) =>
                  setFormData({ ...formData, status: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Đang làm">Đang làm</SelectItem>
                  <SelectItem value="Nghỉ phép">Nghỉ phép</SelectItem>
                  <SelectItem value="Đã nghỉ">Đã nghỉ</SelectItem>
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