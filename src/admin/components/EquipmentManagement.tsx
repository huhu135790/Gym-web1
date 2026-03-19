import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';

interface Equipment {
  id: number;
  name: string;
  category: string;
  status: 'Hoạt động' | 'Bảo trì' | 'Hỏng';
  purchaseDate: string;
  lastMaintenance: string;
  location: string;
}

export default function EquipmentManagement() {
  const [equipments, setEquipments] = useState<Equipment[]>([
    { id: 1, name: 'Máy chạy bộ Technogym', category: 'Cardio', status: 'Hoạt động', purchaseDate: '2024-01-15', lastMaintenance: '2024-11-01', location: 'Khu A' },
    { id: 2, name: 'Xe đạp tập Spinning', category: 'Cardio', status: 'Hoạt động', purchaseDate: '2024-02-10', lastMaintenance: '2024-10-20', location: 'Khu A' },
    { id: 3, name: 'Bộ Tạ Smith Machine', category: 'Tạ', status: 'Hoạt động', purchaseDate: '2023-12-05', lastMaintenance: '2024-11-10', location: 'Khu B' },
    { id: 4, name: 'Ghế Bench Press', category: 'Tạ', status: 'Bảo trì', purchaseDate: '2024-03-20', lastMaintenance: '2024-11-15', location: 'Khu B' },
    { id: 5, name: 'Máy kéo xô Cable', category: 'Máy', status: 'Hoạt động', purchaseDate: '2024-01-08', lastMaintenance: '2024-10-25', location: 'Khu C' },
    { id: 6, name: 'Máy đạp chân Leg Press', category: 'Máy', status: 'Hoạt động', purchaseDate: '2023-11-12', lastMaintenance: '2024-11-05', location: 'Khu C' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingEquipment, setEditingEquipment] = useState<Equipment | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    status: 'Hoạt động' as Equipment['status'],
    purchaseDate: '',
    lastMaintenance: '',
    location: '',
  });

  const filteredEquipments = equipments.filter((equipment) =>
    equipment.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    equipment.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setEditingEquipment(null);
    setFormData({
      name: '',
      category: '',
      status: 'Hoạt động',
      purchaseDate: '',
      lastMaintenance: '',
      location: '',
    });
    setIsDialogOpen(true);
  };

  const handleEdit = (equipment: Equipment) => {
    setEditingEquipment(equipment);
    setFormData(equipment);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    setEquipments(equipments.filter((e) => e.id !== id));
  };

  const handleSave = () => {
    if (editingEquipment) {
      setEquipments(
        equipments.map((e) => (e.id === editingEquipment.id ? { ...formData, id: e.id } : e))
      );
    } else {
      setEquipments([...equipments, { ...formData, id: Date.now() }]);
    }
    setIsDialogOpen(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Hoạt động':
        return 'bg-green-100 text-green-800';
      case 'Bảo trì':
        return 'bg-yellow-100 text-yellow-800';
      case 'Hỏng':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Quản Lý Thiết Bị</h1>
          <p className="text-gray-600">Quản lý thiết bị tập luyện và bảo trì</p>
        </div>
        <Button onClick={handleAdd} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Thêm Thiết Bị
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Tìm kiếm thiết bị..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Equipment List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEquipments.map((equipment) => (
          <Card key={equipment.id}>
            <CardHeader>
              <CardTitle className="flex items-start justify-between">
                <span className="text-lg">{equipment.name}</span>
                <Badge className={getStatusColor(equipment.status)}>
                  {equipment.status}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2 text-sm">
                <p><span className="text-gray-600">Loại:</span> {equipment.category}</p>
                <p><span className="text-gray-600">Vị trí:</span> {equipment.location}</p>
                <p><span className="text-gray-600">Ngày mua:</span> {equipment.purchaseDate}</p>
                <p><span className="text-gray-600">Bảo trì gần nhất:</span> {equipment.lastMaintenance}</p>
              </div>
              
              {equipment.status === 'Bảo trì' && (
                <div className="flex items-center gap-2 p-2 bg-yellow-50 rounded-lg">
                  <AlertCircle className="w-4 h-4 text-yellow-600" />
                  <span className="text-sm text-yellow-800">Đang bảo trì</span>
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(equipment)}
                  className="flex-1"
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Sửa
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(equipment.id)}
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
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingEquipment ? 'Chỉnh Sửa Thiết Bị' : 'Thêm Thiết Bị Mới'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Tên Thiết Bị</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Máy chạy bộ..."
              />
            </div>
            <div>
              <Label htmlFor="category">Loại</Label>
              <Input
                id="category"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                placeholder="Cardio, Tạ, Máy..."
              />
            </div>
            <div>
              <Label htmlFor="status">Trạng Thái</Label>
              <Select
                value={formData.status}
                onValueChange={(value: Equipment['status']) =>
                  setFormData({ ...formData, status: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Hoạt động">Hoạt động</SelectItem>
                  <SelectItem value="Bảo trì">Bảo trì</SelectItem>
                  <SelectItem value="Hỏng">Hỏng</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="location">Vị Trí</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="Khu A, B, C..."
              />
            </div>
            <div>
              <Label htmlFor="purchaseDate">Ngày Mua</Label>
              <Input
                id="purchaseDate"
                type="date"
                value={formData.purchaseDate}
                onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="lastMaintenance">Bảo Trì Gần Nhất</Label>
              <Input
                id="lastMaintenance"
                type="date"
                value={formData.lastMaintenance}
                onChange={(e) => setFormData({ ...formData, lastMaintenance: e.target.value })}
              />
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
