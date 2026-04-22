import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  Lock, 
  ClipboardList, 
  HelpCircle, 
  LogOut,
  Leaf,
  Sparkles,
} from 'lucide-react';
import { cn } from '../lib/utils';

const navItems: { icon: React.ElementType; label: string; path: string; highlight?: boolean }[] = [
  { icon: LayoutDashboard, label: 'Tổng Quan', path: '/' },
  { icon: Users, label: 'Khách Hàng', path: '/customers' },
  { icon: GraduationCap, label: 'Đào Tạo', path: '/training' },
  { icon: Lock, label: 'Phân Quyền', path: '/permissions' },
  { icon: ClipboardList, label: 'Khảo Sát', path: '/survey' },
  { icon: Sparkles, label: 'Kế Hoạch DN', path: '/plan', highlight: true },
];

export default function Sidebar() {
  return (
    <nav className="fixed left-0 top-0 h-screen w-64 border-r border-border-subtle bg-surface flex flex-col p-8 z-50">
      <div className="flex items-center gap-3 mb-12 border-b border-border-subtle pb-6">
        <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white shadow-lg">
          <Leaf size={20} />
        </div>
        <div>
          <h1 className="text-xl font-serif font-bold text-primary leading-tight">Nutrilite</h1>
          <p className="text-[10px] text-text-secondary uppercase tracking-[0.1em] font-medium">Hệ Thống Quản Trị</p>
        </div>
      </div>

      <div className="flex-1 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 font-sans text-[14px] font-medium active:scale-95 group",
              isActive 
                ? "bg-primary text-white shadow-md" 
                : item.highlight
                ? "text-primary bg-primary/8 border border-primary/20 hover:bg-primary/15"
                : "text-text-secondary hover:bg-surface-muted hover:text-primary"
            )}
          >
            {({ isActive }) => (
              <>
                <item.icon size={18} className={cn("transition-colors", isActive ? "text-white" : item.highlight ? "text-primary" : "group-hover:text-primary")} />
                <span>{item.label}</span>
                {item.highlight && !isActive && (
                  <span className="ml-auto text-[9px] bg-primary text-white px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wide">
                    AI
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>

      <div className="mt-auto space-y-2 pt-8 border-t border-border-subtle">
        <button className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-text-secondary hover:bg-surface-muted hover:text-primary transition-all font-sans text-[14px] font-medium active:scale-95">
          <HelpCircle size={18} />
          <span>Hỗ Trợ</span>
        </button>
        <button className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-text-secondary hover:bg-red-50 hover:text-red-600 transition-all font-sans text-[14px] font-medium active:scale-95">
          <LogOut size={18} />
          <span>Thoát</span>
        </button>
      </div>
    </nav>
  );
}
