import React from 'react';
import { ActiveView } from '../types';
import { Sparkles, MessageSquare, GraduationCap, Users, Compass, ShieldAlert, Award, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  currentView: ActiveView;
  setView: (view: ActiveView) => void;
}

export default function Navbar({ currentView, setView }: NavbarProps) {
  const { currentUser, logout, setShowAuthModal, setAuthModalTab } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-white border-b-4 border-[#FF9C2A] transition-all font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2.5 cursor-pointer group"
            onClick={() => setView('home')}
            id="nav-logo"
          >
            <div className="flex items-center justify-center w-9 h-9 border-2 border-black bg-[#FF9C2A] text-black font-display font-bold text-xs tracking-tight shadow-none group-hover:scale-105 transition-transform">
              UA
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-sm tracking-tight text-black leading-tight">
                UNI<span className="text-[#FF9C2A]">-</span>ASSIST
              </span>
              <span className="text-[8px] text-[#FF9C2A] uppercase tracking-[0.1em] font-mono font-bold">FPT Freshman Guide</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-2">
            {[
              { id: 'study-shock', label: 'HỌC TẬP', icon: GraduationCap, color: '#FF9C2A' },
              { id: 'extra-shock', label: 'NGOẠI KHÓA', icon: Compass, color: '#FF9C2A' },
              { id: 'social-shock', label: 'XÃ HỘI', icon: Users, color: '#FF9C2A' },
              { id: 'psych-shock', label: 'TÂM LÝ & SỨC KHỎE', icon: ShieldAlert, color: '#FF9C2A' },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-${item.id}`}
                  onClick={() => setView(item.id as ActiveView)}
                  className={`flex items-center px-3 py-1.5 border-2 transition-all duration-100 text-[10px] font-bold tracking-wider ${
                    isActive
                      ? 'border-black bg-[#FF9C2A] text-black font-display'
                      : 'border-transparent text-slate-800 hover:text-black hover:border-slate-300 hover:bg-black/5 font-display'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 mr-1.5 ${isActive ? 'text-black' : 'text-[#FF9C2A]'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right side CTA / Forum / Quiz / User Auth */}
          <div className="flex items-center space-x-2">
            <button
              id="nav-forum"
              onClick={() => setView('forum')}
              className={`flex items-center px-3 py-1.5 border-2 transition-all text-[10px] font-bold tracking-wider ${
                currentView === 'forum'
                  ? 'border-black bg-[#FF9C2A] text-black font-display'
                  : 'border-transparent text-slate-800 hover:text-[#FF9C2A] hover:border-slate-300 hover:bg-black/5 font-display'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 mr-1.5 text-slate-500" />
              DIỄN ĐÀN
            </button>
            
            <button
              id="nav-quiz"
              onClick={() => setView('quiz')}
              className="relative group hidden sm:flex items-center bg-[#FF9C2A] hover:bg-[#FF9C2A]/90 border-2 border-black text-black px-3 py-1.5 text-[10px] font-bold tracking-wider uppercase transition-all pixel-shadow-orange"
            >
              <Award className="w-3.5 h-3.5 mr-1.5 animate-pulse" />
              LÀM QUIZ
            </button>

            {/* Profile Avatar & Info or Login Button */}
            {currentUser ? (
              <div className="flex items-center space-x-1 border-2 border-black p-0.5 bg-white">
                <img
                  src={currentUser.avatarSeed}
                  alt={currentUser.fullName}
                  className="w-7 h-7 bg-white border border-slate-700 rounded-none shrink-0"
                  title={`Tài khoản: ${currentUser.fullName} (@${currentUser.username})`}
                />
                <span className="text-[10px] font-mono font-bold text-black px-1.5 hidden lg:inline max-w-[85px] truncate">
                  {currentUser.fullName}
                </span>
                <button
                  onClick={logout}
                  className="p-1.5 text-slate-500 hover:text-red-500 hover:bg-black/5 transition-colors cursor-pointer"
                  title="Đăng xuất"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setAuthModalTab('login');
                  setShowAuthModal(true);
                }}
                className="flex items-center px-2.5 py-1.5 border-2 border-[#FF9C2A] hover:bg-[#FF9C2A]/10 text-[#FF9C2A] text-[10px] font-bold tracking-wider transition-all uppercase cursor-pointer font-display"
                title="Đăng nhập tài khoản"
              >
                <User className="w-3.5 h-3.5 sm:mr-1.5 text-[#FF9C2A]" />
                <span className="hidden sm:inline">ĐĂNG NHẬP</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
