import React from 'react';
import { ActiveView } from '../types';

interface FooterProps {
  setView: (view: ActiveView) => void;
}

export default function Footer({ setView }: FooterProps) {
  return (
    <footer className="bg-white border-t-4 border-[#FF9C2A] mt-auto py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          {/* Logo Brand */}
          <div className="flex items-center space-x-2.5 cursor-pointer" onClick={() => setView('home')}>
            <div className="flex items-center justify-center w-7 h-7 border-2 border-black bg-[#FF9C2A] text-black font-display font-bold text-[9px] tracking-tight">
              UA
            </div>
            <span className="font-display font-bold text-xs tracking-tight text-black uppercase">
              UNI-ASSISTANCE
            </span>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 text-[10px] font-bold uppercase tracking-widest text-slate-800 font-display">
            <button onClick={() => setView('study-shock')} className="hover:text-[#FF9C2A] transition-colors">Sốc Học Tập</button>
            <button onClick={() => setView('extra-shock')} className="hover:text-[#FF9C2A] transition-colors">Sốc Ngoại Khóa</button>
            <button onClick={() => setView('social-shock')} className="hover:text-[#FF9C2A] transition-colors">Sốc Xã Hội</button>
            <button onClick={() => setView('psych-shock')} className="hover:text-[#FF9C2A] transition-colors">Sốc Tâm Lý</button>
            <button onClick={() => setView('forum')} className="hover:text-[#FF9C2A] transition-colors">Diễn Đàn SV</button>
            <button onClick={() => setView('quiz')} className="hover:text-[#FF9C2A] transition-colors underline font-bold normal-case text-xs text-[#FF9C2A]">Trắc Nghiệm Sốc ↗</button>
          </div>
        </div>

        <div className="border-t-2 border-black/20 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] tracking-widest uppercase text-slate-500">
          <p>
            &copy; 2026 Uni-Assistance. Crafted for FPTU Students.
          </p>
          
          <div className="flex space-x-12 mt-4 sm:mt-0 items-end">
            <div className="flex flex-col items-end">
              <span className="text-[8px] uppercase font-bold tracking-widest mb-1 italic text-slate-400 font-display">READ & LEARN</span>
              <div className="h-1 w-16 bg-[#FF9C2A]"></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
