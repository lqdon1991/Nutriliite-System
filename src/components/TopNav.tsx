import React from 'react';
import { Search, Bell, Settings } from 'lucide-react';

export default function TopNav() {
  return (
    <header className="fixed top-0 right-0 left-64 h-24 flex items-center justify-between px-12 bg-background/80 backdrop-blur-md border-b border-border-subtle z-40">
      <div className="flex-1 flex items-center">
        <div className="relative w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={16} />
          <input 
            type="text" 
            placeholder="Tìm kiếm hệ thống..."
            className="w-full pl-12 pr-6 py-3 bg-surface border border-border-subtle rounded-full font-sans text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all placeholder:text-text-secondary/50"
          />
        </div>
      </div>

      <div className="flex items-center gap-8">
        <div className="hidden lg:flex items-center gap-4 text-text-secondary">
          <div className="text-[10px] uppercase tracking-widest font-bold">Hà Nội, VN</div>
          <div className="h-4 w-[1px] bg-border-subtle" />
          <div className="text-[10px] uppercase tracking-widest font-bold">22 Th4, 2026</div>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="p-2.5 rounded-full text-text-secondary hover:bg-surface-muted transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-background" />
          </button>
          <button className="p-2.5 rounded-full text-text-secondary hover:bg-surface-muted transition-colors">
            <Settings size={20} />
          </button>
        </div>

        <button className="flex items-center gap-4 pl-4 border-l border-border-subtle group">
          <div className="text-right">
            <p className="text-sm font-serif font-bold text-text-primary leading-none">Bác sĩ Simmons</p>
            <p className="text-[10px] text-primary uppercase tracking-wider mt-1 font-semibold">Quản Trị Viên</p>
          </div>
          <div className="w-11 h-11 rounded-full border-2 border-border-subtle p-0.5 group-hover:border-primary transition-colors overflow-hidden">
            <img 
              alt="User profile" 
              className="w-full h-full rounded-full object-cover"
              src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100" 
            />
          </div>
        </button>
      </div>
    </header>
  );
}
