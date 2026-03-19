import React, { useState, useEffect } from 'react';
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
  const [staffList, setStaffList] = useState<Staff[]>([]);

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
// ================= LOAD DATA =================
const loadData = () => {
  fetch("http://localhost:3000/staff")
    .then(res => res.json())
    .then(data => {
      console.log("Dữ liệu:", data);

      const formatted = (data || []).map((item: any) => ({
        id: item.ID,
        name: item.NAME,
        position: item.POSITION,
        phone: item.PHONE,
        email: item.EMAIL,
        address: item.ADDRESS,
        joinDate: item.JOIN_DATE,
        salary: item.SALARY,
        status: item.STATUS || "Đang làm"
      }));

      setStaffList(formatted); // 🔥 luôn set
    })
    .catch(err => console.error("Lỗi fetch:", err));
};

useEffect(() => {
  loadData();
}, []);
  const filteredStaff = staffList.filter((staff) =>
    staff.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    staff.position.toLowerCase().includes(searchTerm.toLowerCase())
  );
// ================= ADD (chỉ mở form) =================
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

const handleDelete = async (id: number) => {
  if (window.confirm("Bạn có chắc muốn xóa?")) {
    try {
      await fetch(`http://localhost:3000/staff/${id}`, {
        method: "DELETE",
      });

      alert("🗑️ Xóa thành công");
      loadData();
    } catch (err) {
      console.error(err);
      alert("❌ Lỗi xóa");
    }
  }
};

const handleSave = async () => {
  const url = editingStaff
    ? `http://localhost:3000/staff/${editingStaff.id}`
    : "http://localhost:3000/staff";

  const method = editingStaff ? "PUT" : "POST";

  try {
    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const result = await res.json();
    console.log("Response:", result);

    if (res.ok) {
      alert("✅ Lưu thành công");

      loadData(); // 🔥 reload DB
      setIsDialogOpen(false);
      setEditingStaff(null);
    } else {
      alert("❌ Lỗi: " + (result.error || "Unknown"));
    }
  } catch (err) {
    console.error(err);
    alert("❌ Không kết nối server");
  }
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
               <p> <span className="text-gray-600">Ngày vào làm:</span>{" "}
                   {staff.joinDate ? staff.joinDate.split("T")[0] : ""}
               </p>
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