import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useState } from 'react';

export function Contact({ onContactSuccess }: { onContactSuccess: () => void }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onContactSuccess();
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Địa chỉ',
      content: '123 Đường Xuân Diệu, Quận Tây Hồ, Hà Nội',
    },
    {
      icon: Phone,
      title: 'Điện thoại',
      content: '(024) 1234 5678',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@elitefitness.vn',
    },
    {
      icon: Clock,
      title: 'Giờ mở cửa',
      content: 'Thứ 2 - Chủ Nhật: 5:00 - 23:00',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block text-red-600 mb-4">LIÊN HỆ</div>
          <h2 className="text-4xl md:text-5xl mb-4 text-white">
            Bắt Đầu Hành Trình Của Bạn
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Đăng ký ngay hôm nay để được tư vấn miễn phí và trải nghiệm phòng tập
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div>
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="bg-zinc-900 border border-white/10 p-6 rounded-xl"
                >
                  <div className="w-12 h-12 bg-red-600/10 rounded-lg flex items-center justify-center mb-4">
                    <info.icon className="w-6 h-6 text-red-600" />
                  </div>
                  <h4 className="text-white mb-2">{info.title}</h4>
                  <p className="text-white/60">{info.content}</p>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="bg-zinc-900 border border-white/10 rounded-xl h-64 flex items-center justify-center">
              <MapPin className="w-12 h-12 text-red-600" />
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-zinc-900 border border-white/10 p-8 rounded-xl">
            <h3 className="text-2xl text-white mb-6">Gửi Tin Nhắn</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-white/80 mb-2">
                  Họ và Tên *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-black border border-white/10 text-white px-4 py-3 rounded-lg focus:border-red-600 focus:outline-none transition-colors"
                  placeholder="Nguyễn Văn A"
                />
              </div>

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

              <div>
                <label htmlFor="phone" className="block text-white/80 mb-2">
                  Số Điện Thoại
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-black border border-white/10 text-white px-4 py-3 rounded-lg focus:border-red-600 focus:outline-none transition-colors"
                  placeholder="0901 234 567"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-white/80 mb-2">
                  Tin Nhắn *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full bg-black border border-white/10 text-white px-4 py-3 rounded-lg focus:border-red-600 focus:outline-none transition-colors resize-none"
                  placeholder="Tôi muốn tìm hiểu thêm về..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg transition-colors"
              >
                Gửi Tin Nhắn
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}