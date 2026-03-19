import { Dumbbell, Users, Heart, Trophy, Zap, Clock } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Dumbbell,
      title: 'Tập Tự Do',
      description: 'Khu vực tập luyện rộng rãi với đầy đủ thiết bị hiện đại từ các thương hiệu hàng đầu thế giới.',
    },
    {
      icon: Users,
      title: 'Lớp Nhóm',
      description: 'Tham gia các lớp tập nhóm sôi động như Yoga, Zumba, Boxing, và nhiều hơn nữa.',
    },
    {
      icon: Heart,
      title: 'PT 1-1',
      description: 'Huấn luyện viên cá nhân chuyên nghiệp thiết kế chương trình riêng cho bạn.',
    },
    {
      icon: Trophy,
      title: 'Dinh Dưỡng',
      description: 'Tư vấn dinh dưỡng chuyên sâu giúp tối ưu hóa kết quả tập luyện của bạn.',
    },
    {
      icon: Zap,
      title: 'Cardio Zone',
      description: 'Khu vực cardio với máy chạy bộ, xe đạp, và thiết bị tân tiến nhất.',
    },
    {
      icon: Clock,
      title: '24/7 Access',
      description: 'Tập luyện bất cứ lúc nào với hệ thống thẻ từ thông minh và an ninh 24/7.',
    },
  ];

  return (
    <section id="services" className="py-20 bg-zinc-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block text-red-600 mb-4">DỊCH VỤ</div>
          <h2 className="text-4xl md:text-5xl mb-4 text-white">
            Tại Sao Chọn Chúng Tôi?
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Chúng tôi cung cấp đầy đủ dịch vụ để giúp bạn đạt được mục tiêu fitness
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-black border border-white/10 p-8 rounded-xl hover:border-red-600 transition-all group"
            >
              <div className="w-14 h-14 bg-red-600/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-600 transition-colors">
                <service.icon className="w-7 h-7 text-red-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl mb-3 text-white">{service.title}</h3>
              <p className="text-white/60">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
