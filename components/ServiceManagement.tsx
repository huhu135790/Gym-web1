import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, Clock, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';

interface Service {
  id: number;
  name: string;
  type: string;
  price: string;
  duration: string;
  description: string;
  maxMembers: number;
  active: boolean;
}

export default function ServiceManagement() {
  const [services, setServices] = useState<Service[]>([
    { id: 1, name: 'Gói Tập 1 Tháng', type: 'Gói Tập', price: '800,000', duration: '1 tháng', description: 'Truy cập không giới hạn trong 1 tháng', maxMembers: 0, active: true },
    { id: 2, name: 'Gói Tập 3 Tháng', type: 'Gói Tập', price: '2,100,000', duration: '3 tháng', description: 'Tiết kiệm 300k so với tập theo tháng', maxMembers: 0, active: true },
    { id: 3, name: 'Gói Tập 6 Tháng', type: 'Gói Tập', price: '3,900,000', duration: '6 tháng', description: 'Tiết kiệm 900k - Tặng 1 buổi tư vấn PT', maxMembers: 0, active: true },
    { id: 4, name: 'Gói VIP 12 Tháng', type: 'Gói Tập', price: '7,000,000', duration: '12 tháng', description: 'Tiết kiệm 2.6tr - Tặng 5 buổi PT', maxMembers: 0, active: true },
    { id: 5, name: 'HLV Cá Nhân 10 Buổi', type: 'PT', price: '3,500,000', duration: '10 buổi', description: 'Huấn luyện 1-1 với PT chuyên nghiệp', maxMembers: 1, active: true },
    { id: 6, name: 'Lớp Yoga Buổi Sáng', type: 'Lớp Học', price: '150,000', duration: '1 buổi', description: 'Yoga thư giãn 6h-7h sáng', maxMembers: 20, active: true },
    { id: 7, name: 'Lớp Dance Fitness', type: 'Lớp Học', price: '150,000', duration: '1 buổi', description: 'Nhảy giảm cân vui vẻ', maxMembers: 25, active: true },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    type: '',
    price: '',
    duration: '',
    description: '',
    maxMembers: 0,
    active: true,
  });

  const filteredServices = services.filter((service) =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setEditingService(null);
    setFormData({
      name: '',
      type: '',
      price: '',
      duration: '',
      description: '',
      maxMembers: 0,
      active: true,
    });
    setIsDialogOpen(true);
  };

  const handleEdit = (service: Service) => {
    setEditingService(service);
    setFormData(service);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    setServices(services.filter((s) => s.id !== id));
  };

  const handleSave = () => {
    if (editingService) {
      setServices(
        services.map((s) => (s.id === editingService.id ? { ...formData, id: s.id } : s))
      );
    } else {
      setServices([...services, { ...formData, id: Date.now() }]);
    }
    setIsDialogOpen(false);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Gói Tập':
        return 'bg-blue-100 text-blue-800';
      case 'PT':
        return 'bg-purple-100 text-purple-800';
      case 'Lớp Học':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2">Quản Lý Dịch Vụ</h1>
          <p className="text-gray-600">Quản lý gói tập, dịch vụ và lớp học</p>
        </div>
        <Button onClick={handleAdd} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Thêm Dịch Vụ
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Tìm kiếm dịch vụ..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Service List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map((service) => (
          <Card key={service.id} className={!service.active ? 'opacity-60' : ''}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg">{service.name}</CardTitle>
                <Badge className={getTypeColor(service.type)}>
                  {service.type}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl text-blue-600">{service.price}</span>
                <span className="text-gray-600">VNĐ</span>
              </div>

              <p className="text-sm text-gray-700">{service.description}</p>

              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{service.duration}</span>
                </div>
                {service.maxMembers > 0 && (
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>Tối đa {service.maxMembers}</span>
                  </div>
                )}
              </div>

              {!service.active && (
                <Badge className="bg-gray-100 text-gray-800">Ngừng cung cấp</Badge>
              )}

              <div className="flex gap-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(service)}
                  className="flex-1"
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Sửa
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDelete(service.id)}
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
              {editingService ? 'Chỉnh Sửa Dịch Vụ' : 'Thêm Dịch Vụ Mới'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Tên Dịch Vụ</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Gói tập 1 tháng..."
              />
            </div>
            <div>
              <Label htmlFor="type">Loại Dịch Vụ</Label>
              <Input
                id="type"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                placeholder="Gói Tập, PT, Lớp Học..."
              />
            </div>
            <div>
              <Label htmlFor="price">Giá (VNĐ)</Label>
              <Input
                id="price"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="800,000"
              />
            </div>
            <div>
              <Label htmlFor="duration">Thời Hạn</Label>
              <Input
                id="duration"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                placeholder="1 tháng, 10 buổi..."
              />
            </div>
            <div>
              <Label htmlFor="description">Mô Tả</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Mô tả chi tiết về dịch vụ..."
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="maxMembers">Số Lượng Tối Đa (0 = không giới hạn)</Label>
              <Input
                id="maxMembers"
                type="number"
                value={formData.maxMembers}
                onChange={(e) => setFormData({ ...formData, maxMembers: parseInt(e.target.value) || 0 })}
                placeholder="0"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="active"
                checked={formData.active}
                onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                className="w-4 h-4"
              />
              <Label htmlFor="active" className="cursor-pointer">Đang hoạt động</Label>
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
