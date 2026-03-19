import { Menu, X, Dumbbell } from 'lucide-react';
import { useState } from 'react';

export function Header({ onRegisterClick, onLoginClick }: { onRegisterClick: () => void; onLoginClick: () => void }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Trang Chủ', href: '#home' },
    { name: 'Dịch Vụ', href: '#services' },
    { name: 'Gói Tập', href: '#plans' },
    { name: 'Lịch Tập', href: '#classes' },
    { name: 'Huấn Luyện Viên', href: '#trainers' },
    { name: 'Liên Hệ', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // Height of fixed header
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-white/10">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Dumbbell className="w-8 h-8 text-red-600" />
            <span className="text-xl text-white">Elite Fitness Xuân Diệu</span>
          </div>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-white/80 hover:text-red-600 transition-colors"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <button 
              onClick={onLoginClick}
              className="text-white/80 hover:text-white px-3 py-2 transition-colors whitespace-nowrap"
            >
              Đăng Nhập
            </button>
            <button 
              onClick={onRegisterClick}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors whitespace-nowrap"
            >
              Đăng Ký
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <ul className="flex flex-col gap-4">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="text-white/80 hover:text-red-600 transition-colors block"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
              <li>
                <button 
                  onClick={() => {
                    onLoginClick();
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-white/80 hover:text-white px-4 py-2 transition-colors text-left"
                >
                  Đăng Nhập
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    onRegisterClick();
                    setIsMenuOpen(false);
                  }}
                  className="w-full bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition-colors"
                >
                  Đăng Ký Ngay
                </button>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}