import { Check } from 'lucide-react';

export function Plans({ onRegisterClick }: { onRegisterClick: () => void }) {
  const plans = [
    {
      name: 'Basic',
      price: '599.000',
      period: 'tháng',
      description: 'Phù hợp cho người mới bắt đầu',
      features: [
        'Tập luyện không giới hạn',
        'Sử dụng tất cả thiết bị',
        'Khu vực thay đồ & tắm',
        'WiFi miễn phí',
        'Khăn tập miễn phí',
      ],
      popular: false,
    },
    {
      name: 'Premium',
      price: '999.000',
      period: 'tháng',
      description: 'Lựa chọn phổ biến nhất',
      features: [
        'Tất cả quyền lợi Basic',
        'Tham gia tất cả lớp nhóm',
        'Tư vấn dinh dưỡng',
        'Massage phục hồi',
        'Đồ uống protein miễn phí',
        'Ưu tiên đặt chỗ',
      ],
      popular: true,
    },
    {
      name: 'Elite',
      price: '1.999.000',
      period: 'tháng',
      description: 'Trải nghiệm cao cấp nhất',
      features: [
        'Tất cả quyền lợi Premium',
        '8 buổi PT 1-1/tháng',
        'Phòng tập riêng VIP',
        'Sauna & Jacuzzi',
        'Kế hoạch dinh dưỡng riêng',
        'Miễn phí khách mời',
      ],
      popular: false,
    },
  ];

  return (
    <section id="plans" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block text-red-600 mb-4">GÓI TẬP</div>
          <h2 className="text-4xl md:text-5xl mb-4 text-white">
            Chọn Gói Phù Hợp Với Bạn
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Linh hoạt, minh bạch, không ràng buộc dài hạn
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 ${
                plan.popular
                  ? 'bg-red-600 transform md:-translate-y-4'
                  : 'bg-zinc-900 border border-white/10'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-black px-4 py-1 rounded-full">
                  Phổ Biến Nhất
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className={`text-2xl mb-2 ${plan.popular ? 'text-white' : 'text-white'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-6 ${plan.popular ? 'text-white/80' : 'text-white/60'}`}>
                  {plan.description}
                </p>
                <div className="flex items-end justify-center gap-1">
                  <span className={`text-5xl ${plan.popular ? 'text-white' : 'text-white'}`}>
                    {plan.price}
                  </span>
                  <span className={`text-lg mb-2 ${plan.popular ? 'text-white/80' : 'text-white/60'}`}>
                    ₫/{plan.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check
                      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        plan.popular ? 'text-white' : 'text-red-600'
                      }`}
                    />
                    <span className={plan.popular ? 'text-white' : 'text-white/80'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-lg transition-colors ${
                  plan.popular
                    ? 'bg-white text-red-600 hover:bg-white/90'
                    : 'bg-red-600 text-white hover:bg-red-700'
                }`}
                onClick={onRegisterClick}
              >
                Chọn Gói Này
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}