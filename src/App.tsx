import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import { Toaster, toast } from "sonner";

// USER UI
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Plans } from "./components/Plans";
import { Classes } from "./components/Classes";
import { Trainers } from "./components/Trainers";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { RegistrationModal } from "./components/RegistrationModal";
import { LoginModal } from "./components/LoginModal";
import { VideoModal } from "./components/VideoModal";
import { BookingModal } from "./components/BookingModal";
import { ScheduleModal } from "./components/ScheduleModal";

// ADMIN
import AdminApp from "./admin/AdminApp";

function UserApp() {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  const [data, setData] = useState([]); // ✅ THÊM DÒNG NÀY

  useEffect(() => {
    fetch("http://localhost:3000/test")
      .then(res => res.json())
      .then(data => {
        console.log("DATA:", data);
        setData(data); // ✅ THÊM DÒNG NÀY
      });
  }, []);

  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState<any>(null);

  const handleBookClass = (classData: any) => {
    setSelectedClass(classData);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-black text-white">

      {/* 🔥 THÊM Ở ĐÂY (HIỂN THỊ DATA) */}
      <div style={{ color: "yellow" }}>
        {JSON.stringify(data)}
      </div>

      <Header
        onRegisterClick={() => setIsRegistrationOpen(true)}
        onLoginClick={() => setIsLoginOpen(true)}
      />

      {/* phần còn lại giữ nguyên */}
      <Hero
        onRegisterClick={() => setIsRegistrationOpen(true)}
        onVideoClick={() => setIsVideoOpen(true)}
      />

      <Services />
      <Plans onRegisterClick={() => setIsRegistrationOpen(true)} />

      <Classes
        onBookClass={handleBookClass}
        onViewSchedule={() => setIsScheduleOpen(true)}
      />

      <Trainers />
      <Testimonials />

      <Contact onContactSuccess={() => toast.success("Gửi tin nhắn thành công!")} />

      <Footer />

      <RegistrationModal
        isOpen={isRegistrationOpen}
        onClose={() => setIsRegistrationOpen(false)}
        onSuccess={() => toast.success("Đăng ký thành công!")}
      />

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onSwitchToRegister={() => {
          setIsLoginOpen(false);
          setIsRegistrationOpen(true);
        }}
        onLoginSuccess={() => toast.success("Đăng nhập thành công!")}
        onSignupSuccess={() => toast.success("Tạo tài khoản thành công!")}
      />

      <VideoModal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        classData={selectedClass}
        onSuccess={() => toast.success("Đặt chỗ thành công!")}
      />

      <ScheduleModal
        isOpen={isScheduleOpen}
        onClose={() => setIsScheduleOpen(false)}
        onBookClass={handleBookClass}
      />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UserApp />} />
        <Route path="/admin" element={<AdminApp />} />
      </Routes>
    </Router>
  );
}