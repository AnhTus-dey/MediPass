import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Clock, Users, Brain } from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Giảm 70% thời gian chờ",
      description: "Từ 3-4 giờ xuống còn dưới 1 giờ với tự động hóa hoàn toàn"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI Pre-Diagnosis",
      description: "Chẩn đoán sơ bộ thông minh, tính Risk Score tự động"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "eKYC & EMR",
      description: "Xác thực danh tính nhanh, tạo sổ khám bệnh điện tử"
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Giám sát realtime",
      description: "Dashboard quản lý hàng chờ, thống kê chi tiết"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">
              MediPass AI
            </h1>
            <p className="text-2xl mb-4 font-semibold text-blue-100">
              Sổ Khám Bệnh Điện Tử Thông Minh
            </p>
            <p className="text-xl mb-8 text-blue-100">
              "Từ 4 giờ chờ đợi xuống còn 30 phút"
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/register" className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors">
                Đăng ký khám bệnh
              </Link>
              <Link to="/dashboard" className="bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-800 transition-colors border-2 border-white">
                Vào Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-12">
          Tính năng nổi bật
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card text-center">
              <div className="flex justify-center text-primary mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-primary mb-2">70%</div>
              <div className="text-gray-600">Giảm thời gian chờ</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">85%</div>
              <div className="text-gray-600">Độ chính xác AI</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">100%</div>
              <div className="text-gray-600">Tự động hóa</div>
            </div>
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-12">
          Quy trình khám bệnh
        </h2>
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl">
                1
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Đăng ký eKYC</h3>
                <p className="text-gray-600">Quét CCCD + chụp ảnh mặt → Tạo EMR tức thì (10-15 giây)</p>
              </div>
            </div>
            
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl">
                2
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Chẩn đoán sơ bộ AI</h3>
                <p className="text-gray-600">Nhập triệu chứng → AI tính Risk Score → Gợi ý khoa khám</p>
              </div>
            </div>
            
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl">
                3
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Phân luồng thông minh</h3>
                <p className="text-gray-600">Ưu tiên dựa trên Risk Score → Giảm thời gian chờ</p>
              </div>
            </div>
            
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl">
                4
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Khám bệnh & EMR</h3>
                <p className="text-gray-600">Bác sĩ có đầy đủ thông tin → Khám nhanh chính xác hơn</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg mb-2">MediPass AI - VNPT Hackathon 2024</p>
          <p className="text-gray-400">Team Bee | nat722003@gmail.com</p>
        </div>
      </footer>
    </div>
  );
}
