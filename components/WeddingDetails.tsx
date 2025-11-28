import React from 'react';
import FadeIn from './FadeIn';
import { Heart } from 'lucide-react';

const WeddingDetails: React.FC = () => {
  return (
    <section className="py-12 px-4 bg-wedding-50">
      <FadeIn className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-2">
            <span className="h-px w-8 bg-wedding-300"></span>
            <Heart size={16} className="text-wedding-400 fill-wedding-400" />
            <span className="h-px w-8 bg-wedding-300"></span>
        </div>
        <h2 className="text-3xl font-serif text-wedding-800 mb-2">Nơi Hạnh Phúc Bắt Đầu</h2>
        <p className="text-wedding-500 text-sm italic">Chi tiết chương trình lễ cưới</p>
      </FadeIn>

      <div className="flex flex-col gap-8">
        {/* Nhà Gái Card */}
        <FadeIn direction="left" className="w-full">
          <div className="group bg-white rounded-xl overflow-hidden shadow-lg border-t-4 border-wedding-300 relative">
            <div className="p-8 text-center">
              <h3 className="font-serif text-2xl font-bold text-wedding-800 uppercase tracking-widest mb-1">Lễ Vu Quy</h3>
              <p className="font-script text-xl text-wedding-500 mb-6">(Nhà Gái)</p>
              
              {/* Parents Info */}
              <div className="mb-6">
                <p className="text-[10px] uppercase tracking-widest text-wedding-400 font-bold mb-1">Gia Đình Nhà Gái</p>
                <p className="text-wedding-800 font-serif text-sm">Ông: Trần Văn B</p>
                <p className="text-wedding-800 font-serif text-sm">Bà: Lê Thị C</p>
              </div>

              <div className="space-y-2 mb-6">
                 <p className="text-wedding-900 font-bold text-lg">09:00 • 30/11/2025</p>
                 <p className="text-wedding-500 text-xs italic">(11 tháng 10 năm Ất Tỵ)</p>
              </div>
              
              <div className="w-16 h-px bg-wedding-200 mx-auto mb-6"></div>

              <div className="space-y-1 mb-8">
                 <p className="text-wedding-900 font-bold text-base">Tư Gia Nhà Gái</p>
                 <p className="text-wedding-600 text-sm">123 Đường Nguyễn Trãi, Quận 1, TP. HCM</p>
              </div>

              <a 
                href="https://www.google.com/maps/search/?api=1&query=123+Đường+Nguyễn+Trãi,+Quận+1,+TP.+HCM" 
                target="_blank"
                rel="noreferrer"
                className="inline-block px-8 py-3 border border-wedding-300 text-wedding-600 rounded-sm text-[10px] font-bold uppercase tracking-widest hover:bg-wedding-800 hover:text-white hover:border-wedding-800 transition-all"
              >
                Xem bản đồ
              </a>
            </div>
          </div>
        </FadeIn>

        {/* Nhà Trai Card */}
        <FadeIn direction="right" className="w-full">
          <div className="group bg-white rounded-xl overflow-hidden shadow-lg border-t-4 border-wedding-800 relative">
            <div className="p-8 text-center">
              <h3 className="font-serif text-2xl font-bold text-wedding-800 uppercase tracking-widest mb-1">Lễ Thành Hôn</h3>
              <p className="font-script text-xl text-wedding-500 mb-6">(Nhà Trai)</p>
              
              {/* Parents Info */}
              <div className="mb-6">
                <p className="text-[10px] uppercase tracking-widest text-wedding-400 font-bold mb-1">Gia Đình Nhà Trai</p>
                <p className="text-wedding-800 font-serif text-sm">Ông: Nguyễn Văn A</p>
                <p className="text-wedding-800 font-serif text-sm">Bà: Phạm Thị D</p>
              </div>

              <div className="space-y-2 mb-6">
                 <p className="text-wedding-900 font-bold text-lg">17:30 • 30/11/2025</p>
                 <p className="text-wedding-500 text-xs italic">(11 tháng 10 năm Ất Tỵ)</p>
              </div>

              <div className="w-16 h-px bg-wedding-200 mx-auto mb-6"></div>

              <div className="space-y-1 mb-8">
                 <p className="text-wedding-900 font-bold text-base">White Palace</p>
                 <p className="text-wedding-600 text-sm">194 Hoàng Văn Thụ, Phường 9, Phú Nhuận</p>
              </div>

              <a 
                href="https://www.google.com/maps/search/?api=1&query=White+Palace+194+Hoàng+Văn+Thụ" 
                target="_blank"
                rel="noreferrer"
                className="inline-block px-8 py-3 bg-wedding-800 text-white rounded-sm text-[10px] font-bold uppercase tracking-widest hover:bg-wedding-600 transition-colors shadow-lg hover:shadow-xl"
              >
                Xem bản đồ
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default WeddingDetails;