import React from 'react';
import { 
  UserPlus, 
  Search, 
  Shield, 
  School, 
  User, 
  Save,
  Users,
  BookOpen,
  Edit2
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const users = [
  { id: 1, name: 'Sarah Jenkins', email: 'sarah.j@nutrilite.com', role: 'Trainer', status: 'Active', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100', color: 'bg-secondary-container text-secondary' },
  { id: 2, name: 'Marcus Chen', email: 'm.chen@nutrilite.com', role: 'Admin', status: 'Active', initials: 'MC', color: 'bg-primary-container text-white' },
  { id: 3, name: 'David Miller', email: 'david.m@nutrilite.com', role: 'Newbie', status: 'Pending Invite', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100', color: 'bg-slate-100 text-slate-500' },
  { id: 4, name: 'Elena Rodriguez', email: 'elena.r@nutrilite.com', role: 'Trainer', status: 'Active', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100', color: 'bg-secondary-container text-secondary' },
];

export default function Permissions() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 pb-12"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-serif font-bold text-text-primary tracking-tight">Quản Lý Tuy Cập</h2>
          <p className="text-text-secondary mt-2">Quản lý người dùng, gán vai trò và cấu hình quyền hạn hệ thống.</p>
        </div>
        <button className="pill-button bg-primary text-white shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
          <UserPlus size={20} />
          <span>Mời Thành Viên</span>
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 organic-card overflow-hidden flex flex-col h-[700px]">
          <div className="p-6 border-b border-border-subtle flex flex-col sm:flex-row justify-between items-center gap-6 bg-surface-muted/30">
            <div className="flex gap-2">
              <button className="px-5 py-2 rounded-full bg-primary text-white text-[11px] font-bold uppercase tracking-wider shadow-md">Tất Cả (24)</button>
              <button className="px-5 py-2 rounded-full hover:bg-surface text-text-secondary text-[11px] font-bold uppercase tracking-wider transition-all border border-transparent hover:border-border-subtle">Quản Trị</button>
            </div>
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={16} />
              <input 
                type="text" 
                placeholder="Tìm theo tên hoặc email..."
                className="w-full pl-12 pr-6 py-2.5 bg-background border border-border-subtle rounded-full text-sm focus:outline-none focus:border-primary transition-all"
              />
            </div>
          </div>

          <div className="flex-1 overflow-auto">
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 bg-surface-muted border-b border-border-subtle z-10">
                <tr>
                  <th className="py-5 px-8 text-[11px] font-bold uppercase tracking-widest text-text-secondary">Thành Viên</th>
                  <th className="py-5 px-6 text-[11px] font-bold uppercase tracking-widest text-text-secondary">Vai Trò</th>
                  <th className="py-5 px-6 text-[11px] font-bold uppercase tracking-widest text-text-secondary">Trạng Thái</th>
                  <th className="py-5 px-8 text-[11px] font-bold uppercase tracking-widest text-text-secondary text-right">Thao Tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle/50">
                {users.map((u, i) => (
                  <tr key={u.id} className={cn(
                    "transition-colors group",
                    i === 0 ? "bg-primary/5" : "hover:bg-background/50"
                  )}>
                    <td className="py-5 px-8">
                      <div className="flex items-center gap-4">
                        {u.avatar ? (
                          <img src={u.avatar} className="w-10 h-10 rounded-full border border-border-subtle object-cover" alt={u.name} />
                        ) : (
                          <div className={cn("w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border border-border-subtle", u.color)}>
                            {u.initials}
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-bold text-text-primary leading-tight group-hover:text-primary transition-colors">{u.name}</p>
                          <p className="text-[12px] text-text-secondary mt-0.5">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-6">
                      <div className={cn(
                        "inline-flex items-center gap-2 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                        u.role === 'Admin' ? "bg-primary text-white border-primary shadow-sm" : "bg-surface-muted text-text-secondary border-border-subtle"
                      )}>
                        {u.role === 'Trainer' && <School size={12} />}
                        {u.role === 'Admin' && <Shield size={12} />}
                        {u.role === 'Newbie' && <User size={12} />}
                        {u.role === 'Admin' ? 'Quản Trị' : u.role === 'Trainer' ? 'Đào Tạo' : 'Thành Viên'}
                      </div>
                    </td>
                    <td className="py-5 px-6">
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "w-2 h-2 rounded-full",
                          u.status === 'Active' ? "bg-green-500 shadow-[0_0_8px_#4ade80]" : "bg-amber-500"
                        )} />
                        <span className="text-xs font-bold text-text-secondary uppercase tracking-tight">{u.status === 'Active' ? 'Trực tuyến' : 'Chờ duyệt'}</span>
                      </div>
                    </td>
                    <td className="py-5 px-8 text-right">
                      <button className={cn(
                        "p-2.5 rounded-full transition-all",
                        i === 0 ? "bg-primary text-white shadow-md" : "text-text-secondary hover:text-primary hover:bg-surface hover:shadow-sm"
                      )}>
                        <Edit2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="organic-card flex flex-col h-[700px] relative overflow-hidden border-2 border-primary/20">
          <div className="p-8 border-b border-border-subtle bg-surface-muted/30">
            <h3 className="text-2xl font-serif font-bold text-text-primary">Sửa Quyền Hạn</h3>
            <p className="text-sm text-text-secondary mt-1">Cấu hình chi tiết cho người dùng đã chọn.</p>
            
            <div className="mt-8 flex items-center gap-5 p-5 bg-background rounded-3xl border border-border-subtle shadow-sm">
              <img src={users[0].avatar} className="w-16 h-16 rounded-full object-cover border-2 border-primary/20 p-0.5" alt={users[0].name} />
              <div>
                <p className="font-bold text-text-primary text-base leading-tight">{users[0].name}</p>
                <p className="text-xs text-text-secondary mt-1">{users[0].email}</p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-widest text-text-secondary mb-5">Vai Trò Hệ Thống</label>
              <div className="grid grid-cols-3 gap-4">
                {['Admin', 'Trainer', 'Newbie'].map((role) => (
                  <label key={role} className="cursor-pointer">
                    <input type="radio" name="role" className="peer sr-only" defaultChecked={role === 'Trainer'} />
                    <div className="text-center p-4 rounded-2xl border-2 border-border-subtle peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:text-primary text-text-secondary transition-all hover:bg-background/50">
                      <div className="mb-3 mx-auto transition-transform peer-checked:scale-110">
                        {role === 'Admin' && <Shield size={24} className="mx-auto" />}
                        {role === 'Trainer' && <School size={24} className="mx-auto" />}
                        {role === 'Newbie' && <User size={24} className="mx-auto" />}
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider">{role === 'Admin' ? 'Quản Trị' : role === 'Trainer' ? 'Đào Tạo' : 'Mới'}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <label className="block text-[11px] font-bold uppercase tracking-widest text-text-secondary">Quyền Mô-đun</label>
              
              {[
                { label: 'Quản Lý Khách Hàng', icon: Users, keys: ['XEM', 'GHI', 'XÓA'] },
                { label: 'Nội Dung Đào Tạo', icon: BookOpen, keys: ['XEM', 'GHI', 'XÓA'] }
              ].map((mod) => (
                <div key={mod.label} className="p-6 rounded-3xl border border-border-subtle bg-background space-y-5 shadow-sm hover:border-primary/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-surface-muted text-primary">
                      <mod.icon size={20} />
                    </div>
                    <span className="text-sm font-bold text-text-primary uppercase tracking-tight">{mod.label}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 pt-5 border-t border-border-subtle">
                    {mod.keys.map((perm) => (
                      <label key={perm} className="flex flex-col items-center gap-3 cursor-pointer group">
                        <div className="relative">
                          <input type="checkbox" className="sr-only peer" defaultChecked={perm !== 'XÓA'} />
                          <div className="w-12 h-6 bg-surface-muted rounded-full peer peer-checked:bg-primary transition-all duration-300" />
                          <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-300 peer-checked:translate-x-6 shadow-sm" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-text-secondary group-hover:text-primary transition-colors">{perm}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 border-t border-border-subtle bg-surface-muted/30 flex items-center justify-end gap-4 mt-auto">
            <button className="px-6 py-3 text-sm font-bold text-text-secondary hover:text-text-primary transition-colors uppercase tracking-widest">Hủy Bỏ</button>
            <button className="pill-button bg-primary text-white shadow-lg shadow-primary/20 flex items-center gap-2">
              <Save size={18} />
              <span>Lưu Thay Đổi</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
