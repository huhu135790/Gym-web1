import { Instagram, Facebook, Mail } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Trainers() {
  const trainers = [
    {
      name: 'Nguyễn Tuấn Anh',
      role: 'Head Trainer',
      specialty: 'Bodybuilding & Strength',
      experience: '10 năm kinh nghiệm',
      image: 'https://images.unsplash.com/photo-1540205453279-389ebbc43b5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb25hbCUyMHRyYWluZXIlMjBjb2FjaGluZ3xlbnwxfHx8fDE3NjQwMDc4MjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      social: {
        instagram: '#',
        facebook: '#',
        email: 'tuananh@elitefitness.vn',
      },
    },
    {
      name: 'Trần Minh Anh',
      role: 'Yoga Instructor',
      specialty: 'Yoga & Flexibility',
      experience: '8 năm kinh nghiệm',
      image: 'https://images.unsplash.com/photo-1630415188550-9e454489ce3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwY2xhc3MlMjBncm91cHxlbnwxfHx8fDE3NjQwMTgzMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      social: {
        instagram: '#',
        facebook: '#',
        email: 'minhanh@elitefitness.vn',
      },
    },
    {
      name: 'Lê Hùng Vương',
      role: 'Boxing Coach',
      specialty: 'Boxing & Cardio',
      experience: '12 năm kinh nghiệm',
      image: 'https://images.unsplash.com/photo-1758957646695-ec8bce3df462?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBlcXVpcG1lbnQlMjBtb2Rlcm58ZW58MXx8fHwxNzYzOTI2NjYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      social: {
        instagram: '#',
        facebook: '#',
        email: 'hungvuong@elitefitness.vn',
      },
    },
    {
      name: 'Phạm Lan Hương',
      role: 'Nutrition Expert',
      specialty: 'Nutrition & Wellness',
      experience: '7 năm kinh nghiệm',
      image: 'https://images.unsplash.com/photo-1584827386916-b5351d3ba34b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBmaXRuZXNzJTIwd29ya291dHxlbnwxfHx8fDE3NjQwMTQ1MTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      social: {
        instagram: '#',
        facebook: '#',
        email: 'lanhuong@elitefitness.vn',
      },
    },
  ];

  return (
    <section id="trainers" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block text-red-600 mb-4">ĐỘI NGŨ</div>
          <h2 className="text-4xl md:text-5xl mb-4 text-white">
            Huấn Luyện Viên Chuyên Nghiệp
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Đội ngũ HLV giàu kinh nghiệm, tận tâm và được chứng nhận quốc tế
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-white/10 rounded-xl overflow-hidden hover:border-red-600 transition-all group"
            >
              <div className="relative h-80 overflow-hidden">
                <ImageWithFallback
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent"></div>

                {/* Social Icons - Show on hover */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <a
                    href={trainer.social.instagram}
                    className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-red-600 transition-colors"
                  >
                    <Instagram className="w-5 h-5 text-white" />
                  </a>
                  <a
                    href={trainer.social.facebook}
                    className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-red-600 transition-colors"
                  >
                    <Facebook className="w-5 h-5 text-white" />
                  </a>
                  <a
                    href={`mailto:${trainer.social.email}`}
                    className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-red-600 transition-colors"
                  >
                    <Mail className="w-5 h-5 text-white" />
                  </a>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl mb-1 text-white">{trainer.name}</h3>
                <p className="text-red-600 mb-3">{trainer.role}</p>
                <p className="text-white/60 mb-2">{trainer.specialty}</p>
                <p className="text-white/40">{trainer.experience}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}