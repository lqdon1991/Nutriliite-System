import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  ChevronDown, 
  Eye, 
  Edit2, 
  MoreVertical,
  Filter
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const customers = [
  { id: '1', name: 'Jane Doe', email: 'jane.doe@example.com', status: 'Active', lastSurvey: 'Oct 12, 2023', initials: 'JD', avatar: null },
  { id: '2', name: 'Michael Smith', email: 'm.smith@example.com', status: 'Inactive', lastSurvey: 'Sep 05, 2023', initials: 'MS', avatar: null },
  { id: '3', name: 'Sarah Johnson', email: 'sarah.j@example.com', status: 'Active', lastSurvey: 'Nov 01, 2023', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100' },
  { id: '4', name: 'Robert Jones', email: 'rjones@company.net', status: 'Active', lastSurvey: 'Oct 28, 2023', initials: 'RJ', avatar: null },
  { id: '5', name: 'David Lee', email: 'd.lee@example.com', status: 'Inactive', lastSurvey: null, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100' },
];

export default function Customers() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-8 pb-12"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-serif font-bold text-text-primary tracking-tight">Khách Hàng</h2>
          <p className="text-text-secondary mt-2">Quản lý và theo dõi thông tin chi tiết của khách hàng.</p>
        </div>
        <button className="pill-button bg-primary text-white shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
          <Plus size={20} />
          <span>Thêm Khách Hàng</span>
        </button>
      </div>

      <div className="organic-card p-6 flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
          <input 
            type="text"
            placeholder="Tìm kiếm khách hàng theo tên hoặc email..."
            className="w-full pl-12 pr-6 py-3 bg-background border border-border-subtle rounded-full text-sm focus:outline-none focus:border-primary transition-all"
          />
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <label className="text-sm font-bold text-text-primary whitespace-nowrap">Lọc trạng thái:</label>
          <div className="relative w-full md:w-48">
            <select className="w-full bg-background border border-border-subtle rounded-full px-5 py-3 text-sm appearance-none focus:outline-none focus:border-primary cursor-pointer">
              <option>Tất cả trạng thái</option>
              <option>Đang hoạt động</option>
              <option>Ngưng hoạt động</option>
            </select>
            <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-secondary" />
          </div>
        </div>
      </div>

      <div className="organic-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-muted/50 border-b border-border-subtle">
                <th className="py-5 px-8 text-[11px] font-bold text-text-secondary uppercase tracking-widest">Tên Khách Hàng</th>
                <th className="py-5 px-6 text-[11px] font-bold text-text-secondary uppercase tracking-widest">Trạng Thái</th>
                <th className="py-5 px-6 text-[11px] font-bold text-text-secondary uppercase tracking-widest">Ngày Khảo Sát</th>
                <th className="py-5 px-8 text-[11px] font-bold text-text-secondary uppercase tracking-widest text-right">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle/50">
              {customers.map((customer, i) => (
                <motion.tr 
                  key={customer.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="hover:bg-background/30 transition-colors group"
                >
                  <td className="py-5 px-8">
                    <div className="flex items-center gap-4">
                      {customer.avatar ? (
                        <img src={customer.avatar} className="w-10 h-10 rounded-full border border-border-subtle object-cover" alt={customer.name} />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-surface-muted flex items-center justify-center text-primary font-bold text-sm border border-border-subtle">
                          {customer.initials}
                        </div>
                      )}
                      <div>
                        <div className="text-sm font-bold text-text-primary group-hover:text-primary transition-colors">{customer.name}</div>
                        <div className="text-[12px] text-text-secondary">{customer.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-5 px-6">
                    <span className={cn(
                      "inline-flex items-center px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                      customer.status === 'Active' 
                        ? "bg-green-50 text-green-700 border-green-200" 
                        : "bg-red-50 text-red-700 border-red-200"
                    )}>
                      {customer.status === 'Active' ? 'Hoạt Động' : 'Ngưng'}
                    </span>
                  </td>
                  <td className="py-5 px-6 text-sm font-medium text-text-primary">
                    {customer.lastSurvey ? customer.lastSurvey : <span className="italic text-text-secondary opacity-60">Chưa khảo sát</span>}
                  </td>
                  <td className="py-5 px-8 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2.5 text-text-secondary hover:text-primary hover:bg-surface rounded-full shadow-sm hover:shadow-md transition-all">
                        <Eye size={18} />
                      </button>
                      <button className="p-2.5 text-text-secondary hover:text-primary hover:bg-surface rounded-full shadow-sm hover:shadow-md transition-all">
                        <Edit2 size={18} />
                      </button>
                      <button className="p-2.5 text-text-secondary hover:text-text-primary hover:bg-surface rounded-full shadow-sm hover:shadow-md transition-all">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="px-8 py-5 bg-surface-muted/30 border-t border-border-subtle flex items-center justify-between">
          <span className="text-xs font-bold text-text-secondary uppercase tracking-widest">Hiển thị 5 trên 24 mục</span>
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 border border-border-subtle rounded-full text-xs font-bold text-text-secondary hover:bg-surface transition-all">Trước</button>
            <button className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded-full text-xs font-bold shadow-md">1</button>
            <button className="w-8 h-8 flex items-center justify-center hover:bg-surface rounded-full text-xs font-bold text-text-secondary transition-all">2</button>
            <button className="w-8 h-8 flex items-center justify-center hover:bg-surface rounded-full text-xs font-bold text-text-secondary transition-all">3</button>
            <button className="px-4 py-2 border border-border-subtle rounded-full text-xs font-bold text-text-secondary hover:bg-surface transition-all">Tiếp</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
