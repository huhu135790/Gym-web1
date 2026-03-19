import { X } from 'lucide-react';
import { useState } from 'react';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function RegistrationModal({ isOpen, onClose, onSuccess }: RegistrationModalProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    plan: 'premium',
    goal: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSuccess();
    setFormData({ fullName: '', email: '', phone: '', plan: 'premium', goal: '' });
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-zinc-900 border border-white/10 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-zinc-900 border-b border-white/10 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl text-white mb-1">Đăng Ký Ngay</h2>
            <p className="text-white/60">Bắt đầu hành trình thay đổi bản thân</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="block text-white/80 mb-2">
                Họ và Tên *
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="w-full bg-black border border-white/10 text-white px-4 py-3 rounded-lg focus:border-red-600 focus:outline-none transition-colors"
                placeholder="Nguyễn Văn A"
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-white/80 mb-2">
                Số Điện Thoại *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full bg-black border border-white/10 text-white px-4 py-3 rounded-lg focus:border-red-600 focus:outline-none transition-colors"
                placeholder="0901 234 567"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-white/80 mb-2">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full bg-black border border-white/10 text-white px-4 py-3 rounded-lg focus:border-red-600 focus:outline-none transition-colors"
              placeholder="email@example.com"
            />
          </div>

          {/* Plan Selection */}
          <div>
            <label htmlFor="plan" className="block text-white/80 mb-2">
              Chọn Gói Tập *
            </label>
            <select
              id="plan"
              name="plan"
              value={formData.plan}
              onChange={handleChange}
              required
              className="w-full bg-black border border-white/10 text-white px-4 py-3 rounded-lg focus:border-red-600 focus:outline-none transition-colors"
            >
              <option value="basic">Basic - 599.000₫/tháng</option>
              <option value="premium">Premium - 999.000₫/tháng</option>
              <option value="elite">Elite - 1.999.000₫/tháng</option>
            </select>
          </div>

          {/* Goal */}
          <div>
            <label htmlFor="goal" className="block text-white/80 mb-2">
              Mục Tiêu Của Bạn (Tùy chọn)
            </label>
            <textarea
              id="goal"
              name="goal"
              value={formData.goal}
              onChange={handleChange}
              rows={3}
              className="w-full bg-black border border-white/10 text-white px-4 py-3 rounded-lg focus:border-red-600 focus:outline-none transition-colors resize-none"
              placeholder="Ví dụ: Giảm cân, tăng cơ, cải thiện sức khỏe..."
            />
          </div>

          {/* Benefits */}
          <div className="bg-red-600/10 border border-red-600/20 rounded-lg p-4">
            <h4 className="text-white mb-3">🎁 Ưu Đãi Khi Đăng Ký Hôm Nay:</h4>
            <ul className="space-y-2 text-white/80">
              <li>✓ Miễn phí 1 buổi tập thử với PT</li>
              <li>✓ Tặng túi tập + bình nước Elite Fitness</li>
              <li>✓ Tư vấn dinh dưỡng miễn phí</li>
              <li>✓ Giảm 20% nếu đăng ký gói 6 tháng trở lên</li>
            </ul>
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg border border-white/20 transition-colors"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="flex-1 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-colors"
            >
              Xác Nhận Đăng Ký
            </button>
          </div>

          {/* Privacy Note */}
          <p className="text-sm text-white/40 text-center">
            Thông tin của bạn được bảo mật tuyệt đối và chỉ dùng cho mục đích liên hệ
          </p>
        </form>
      </div>
    </div>
  );
}