import React from 'react';
import { ActiveView } from '../types';
import { BookOpen, Users, Heart, ArrowRight, Award } from 'lucide-react';
import { motion } from 'motion/react';
import AntigravityCanvas from './AntigravityCanvas';

interface HomeViewProps {
  setView: (view: ActiveView) => void;
}

export default function HomeView({ setView }: HomeViewProps) {
  const stars = [
    { top: '12%', left: '8%', size: 2, delay: 0 },
    { top: '22%', left: '42%', size: 3, delay: 1.2 },
    { top: '78%', left: '18%', size: 2, delay: 0.7 },
    { top: '65%', left: '85%', size: 2.5, delay: 2.0 },
    { top: '38%', left: '92%', size: 1.5, delay: 0.9 },
    { top: '82%', left: '48%', size: 3, delay: 1.5 },
  ];

  return (
    <div className="space-y-16 pb-16 animate-fade-in font-retro text-lg">
      {/* Hero Banner Section with Antigravity space theme */}
      <section 
        className="relative overflow-hidden bg-white border-4 border-[#FF9C2A] text-black p-8 sm:p-12 md:p-16 mt-6 rounded-none grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pixel-shadow-orange"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      >
        {/* Dynamic interactive background canvas */}
        <AntigravityCanvas />

        {/* Antigravity floating gradient background meshes */}
        <motion.div
          className="absolute top-0 left-0 w-80 h-80 rounded-full bg-indigo-600/5 blur-[90px] pointer-events-none"
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -30, 20, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-violet-600/5 blur-[100px] pointer-events-none"
          animate={{
            x: [0, -50, 30, 0],
            y: [0, 40, -30, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Floating quantum/star particles */}
        {stars.map((star, idx) => (
          <motion.div
            key={idx}
            className="absolute bg-[#FF9C2A] pointer-events-none"
            style={{
              top: star.top,
              left: star.left,
              width: star.size * 2, // Larger, blockier star particles!
              height: star.size * 2,
              boxShadow: '0 0 4px rgba(255, 156, 42, 0.8)',
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 3 + idx % 3,
              repeat: Infinity,
              delay: star.delay,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Content columns */}
        <div className="lg:col-span-7 space-y-6 relative z-10">
          <span className="inline-block text-[10px] font-bold tracking-[0.2em] uppercase text-[#FF9C2A] font-display">
            [ UNIVERSITY ADAPTATION SYSTEM ]
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl leading-snug tracking-normal text-black">
            The Freshman <br />
            <span className="text-[#FF9C2A] block mt-2 text-4xl sm:text-5xl">[Resilience]</span>
          </h1>
          <p className="text-base text-slate-700 leading-relaxed max-w-lg mt-4 font-retro">
            Hành trang thích ứng toàn diện dành riêng cho tân sinh viên Đại học FPT. Vượt qua những cú sốc đầu đời, chủ động học tập và thăng hoa tại FUDA Đà Nẵng.
          </p>
          <div className="pt-4 flex flex-wrap gap-4 font-display">
            <button
              onClick={() => setView('quiz')}
              className="flex items-center justify-center px-6 py-3.5 bg-[#FF9C2A] hover:bg-[#FF9C2A]/80 font-bold tracking-wider text-black uppercase text-[10px] transition-all cursor-pointer border-2 border-black pixel-shadow-orange"
            >
              Làm bài đánh giá ngay
              <ArrowRight className="w-3.5 h-3.5 ml-2" />
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('discover-categories');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex items-center justify-center px-6 py-3.5 bg-white hover:bg-black/5 font-bold tracking-wider text-[#FF9C2A] hover:text-black border-2 border-[#FF9C2A] hover:border-black uppercase text-[10px] transition-all cursor-pointer"
            >
              Khám phá thêm
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col h-full justify-center relative z-10">
          <motion.div 
            whileHover={{ y: -4, scale: 1.01 }}
            className="bg-white border-4 border-black flex flex-col justify-between p-8 relative min-h-[260px] rounded-none pixel-shadow-orange"
          >
            <div className="space-y-4 pt-4">
              <span className="text-[10px] font-bold tracking-widest text-[#FF9C2A] uppercase font-display">ESTABLISHED 2026</span>
              <h3 className="text-2xl font-display font-bold text-[#FF9C2A] leading-tight">FUDA Life</h3>
              <p className="text-sm leading-relaxed text-slate-700 italic font-retro">
                A structured study of adaptation, social integration, and mental stamina in a high-octane academic environment.
              </p>
            </div>
            <div className="h-[2px] bg-black mt-6"></div>
          </motion.div>
        </div>
      </section>

      {/* Core Columns Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 text-black">
        {/* Card 1: Học tập hiệu quả */}
        <div 
          onClick={() => setView('study-shock')}
          className="group cursor-pointer bg-white p-8 border-4 border-black pixel-shadow-orange hover:-translate-y-1 transition-all duration-200"
        >
          <div className="w-12 h-12 border-2 border-black bg-white flex items-center justify-center text-[#FF9C2A] mb-6 group-hover:bg-[#FF9C2A] group-hover:text-white transition-colors">
            <BookOpen className="w-5 h-5" />
          </div>
          <h3 className="font-display font-bold text-xs text-black group-hover:text-[#FF9C2A] group-hover:underline uppercase tracking-wider">
            Học tập hiệu quả
          </h3>
          <p className="text-sm text-slate-700 mt-4 leading-relaxed font-retro">
            Tổng hợp tài liệu, phương pháp học tập tối ưu và lộ trình cụ thể cho từng kỳ học tại FPTU. Giúp bạn tránh bỡ ngỡ với các khóa học Coursera hay giáo trình quốc tế.
          </p>
        </div>

        {/* Card 2: Ngoại khóa & CLB */}
        <div 
          onClick={() => setView('extra-shock')}
          className="group cursor-pointer bg-white p-8 border-4 border-black pixel-shadow-orange hover:-translate-y-1 transition-all duration-200"
        >
          <div className="w-12 h-12 border-2 border-black bg-white flex items-center justify-center text-[#FF9C2A] mb-6 group-hover:bg-[#FF9C2A] group-hover:text-white transition-colors">
            <Users className="w-5 h-5" />
          </div>
          <h3 className="font-display font-bold text-xs text-black group-hover:text-[#FF9C2A] group-hover:underline uppercase tracking-wider">
            Ngoại khóa & CLB
          </h3>
          <p className="text-sm text-slate-700 mt-4 leading-relaxed font-retro">
            Khám phá cộng đồng CLB năng động, các sự kiện đình đám và cơ hội phát triển kỹ năng mềm. Đừng để bị ngợp trong "mê cung" hoạt động ở FUDA Đà Nẵng nhé!
          </p>
        </div>

        {/* Card 3: Tâm lý & Sức khỏe */}
        <div 
          onClick={() => setView('psych-shock')}
          className="group cursor-pointer bg-white p-8 border-4 border-black pixel-shadow-orange hover:-translate-y-1 transition-all duration-200"
        >
          <div className="w-12 h-12 border-2 border-black bg-white flex items-center justify-center text-[#FF9C2A] mb-6 group-hover:bg-[#FF9C2A] group-hover:text-white transition-colors">
            <Heart className="w-5 h-5" />
          </div>
          <h3 className="font-display font-bold text-xs text-black group-hover:text-[#FF9C2A] group-hover:underline uppercase tracking-wider">
            Tâm lý & Sức khỏe
          </h3>
          <p className="text-sm text-slate-700 mt-4 leading-relaxed font-retro">
            Lắng nghe và sẻ chia. Tư vấn tâm lý, cân bằng cuộc sống và duy trì năng lượng tích cực. Vượt qua khủng hoảng hiện sinh và áp lực học tập một cách lành mạnh.
          </p>
        </div>
      </section>

      {/* Discover Categories Section */}
      <section id="discover-categories" className="space-y-8 scroll-mt-20">
        <div className="text-center max-w-xl mx-auto space-y-4">
          <h2 className="font-display font-bold text-lg sm:text-xl text-[#FF9C2A] uppercase tracking-widest">
            :: Khám phá chuyên mục ::
          </h2>
          <div className="h-1 w-24 bg-[#FF9C2A] mx-auto"></div>
          <p className="text-sm text-[#FF9C2A] uppercase tracking-wider font-mono">
            Dễ dàng tìm thấy những gì bạn cần qua các chủ đề chính.
          </p>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              id: 'study-shock',
              tag: 'KIẾN THỨC',
              title: 'Sốc Học Tập',
              image: '/src/assets/images/regenerated_image_1782628730685.jpg',
              borderColor: 'border-[#FF9C2A]',
              shadowColor: 'pixel-shadow-orange',
            },
            {
              id: 'social-shock',
              tag: 'KẾT NỐI',
              title: 'Sốc Xã Hội',
              image: '/src/assets/images/regenerated_image_1782628723093.jpg',
              borderColor: 'border-[#FF9C2A]',
              shadowColor: 'pixel-shadow-orange',
            },
            {
              id: 'extra-shock',
              tag: 'SÔI ĐỘNG',
              title: 'Sốc Ngoại Khóa',
              image: '/src/assets/images/regenerated_image_1782628728027.jpg',
              borderColor: 'border-[#FF9C2A]',
              shadowColor: 'pixel-shadow-orange',
            },
            {
              id: 'psych-shock',
              tag: 'CÂN BẰNG',
              title: 'Sốc Tâm Lý\nVà Định Hướng',
              image: '/src/assets/images/regenerated_image_1782628729231.jpg',
              borderColor: 'border-[#FF9C2A]',
              shadowColor: 'pixel-shadow-orange',
            }
          ].map((category) => (
            <div
              key={category.id}
              onClick={() => setView(category.id as ActiveView)}
              className={`group relative cursor-pointer overflow-hidden border-4 ${category.borderColor} rounded-none h-80 ${category.shadowColor} hover:-translate-y-1 transition-all duration-200`}
            >
              {/* Image background */}
              <img
                src={category.image}
                alt={category.title}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-50 group-hover:opacity-75 group-hover:scale-105 transition-all duration-300"
              />
              <div className="absolute inset-0 bg-black/40 mix-blend-multiply"></div>
              
              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end text-white relative z-10 bg-black/70 border-t-2 border-white/20">
                <span className="text-[9px] font-bold tracking-widest text-[#FF9C2A] uppercase mb-2 font-display">
                  {category.tag}
                </span>
                <h3 className="font-display font-bold text-[10px] leading-relaxed whitespace-pre-line group-hover:underline uppercase text-white group-hover:text-[#FF9C2A]">
                  {category.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Onboarding & Quiz Promo Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-12 border-t-4 border-dashed border-[#FF9C2A]/20 text-black">
        {/* Onboarding checklist */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <h2 className="font-display font-bold text-lg text-[#FF9C2A] uppercase tracking-wider">
              Bắt đầu từ đâu?
            </h2>
            <p className="text-sm text-[#FF9C2A] uppercase tracking-wider font-mono mt-1">
              Lộ trình 3 bước giúp bạn chủ động hòa nhập vào FUDA Đà Nẵng.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="flex items-center justify-center w-8 h-8 border-2 border-black bg-[#FF9C2A] text-black font-display font-bold text-xs shrink-0">
                1
              </div>
              <div>
                <h4 className="font-display font-bold text-[10px] text-black uppercase tracking-wider">Xác định mục tiêu</h4>
                <p className="text-sm text-slate-700 mt-2 font-retro">
                  Định hướng những gì bạn muốn đạt được trong năm học thứ nhất tại đại học.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex items-center justify-center w-8 h-8 border-2 border-black bg-[#FF9C2A] text-black font-display font-bold text-xs shrink-0">
                2
              </div>
              <div>
                <h4 className="font-display font-bold text-[10px] text-black uppercase tracking-wider">Tùy chỉnh lộ trình</h4>
                <p className="text-sm text-slate-700 mt-2 font-retro">
                  Lựa chọn các chuyên mục và câu lạc bộ phù hợp với sở thích, năng lực cá nhân.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex items-center justify-center w-8 h-8 border-2 border-black bg-[#FF9C2A] text-black font-display font-bold text-xs shrink-0">
                3
              </div>
              <div>
                <h4 className="font-display font-bold text-[10px] text-black uppercase tracking-wider">Kết nối & Phát triển</h4>
                <p className="text-sm text-slate-700 mt-2 font-retro">
                  Tham gia cộng đồng, đặt câu hỏi tại diễn đàn để nhận hỗ trợ kịp thời từ các tiền bối khóa trên.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Banner Card (exactly matched to screenshot style) */}
        <div className="lg:col-span-7 bg-white text-black p-8 sm:p-12 rounded-none border-4 border-[#FF9C2A] relative overflow-hidden group pixel-shadow-orange">
          <div className="relative z-10 max-w-lg mx-auto text-center space-y-6">
            <span className="inline-block px-3 py-1 border-2 border-[#FF9C2A] rounded-none text-[8px] font-bold tracking-widest uppercase text-[#FF9C2A] font-display">
              TỰ ĐÁNH GIÁ
            </span>
            <h3 className="font-display font-bold text-lg sm:text-xl tracking-normal leading-relaxed uppercase text-[#FF9C2A]">
              Bạn đang bị "sốc" ở mức độ nào?
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed font-retro max-w-md mx-auto">
              Làm bài kiểm tra nhanh 12 câu hỏi đầy đủ các khía cạnh để nhận diện loại sốc và mức độ bạn đang trải qua, từ đó nhận lời khuyên thích hợp nhất.
            </p>
            
            <div className="pt-4">
              <button
                onClick={() => setView('quiz')}
                className="inline-flex items-center bg-[#FF9C2A] hover:bg-[#FF9C2A]/90 text-black font-display font-bold text-[10px] px-8 py-3.5 tracking-wider uppercase border-2 border-black transition-all cursor-pointer pixel-shadow-orange"
              >
                Bắt đầu Quiz
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
