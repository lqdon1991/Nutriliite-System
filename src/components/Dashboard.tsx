import React from 'react';
import { 
  Users, 
  GraduationCap, 
  ClipboardList, 
  TrendingUp, 
  TrendingDown,
  Plus,
  ArrowUpRight,
  MoreHorizontal,
  CheckCircle2,
  AlertCircle,
  UserPlus
} from 'lucide-react';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const chartData = [
  { name: 'Jan', value: 4500 },
  { name: 'Feb', value: 6800 },
  { name: 'Mar', value: 5900 },
  { name: 'Apr', value: 8700 },
  { name: 'May', value: 11200 },
  { name: 'Jun', value: 14200 },
];

const kpis = [
  { title: 'Total Customers', value: '12,485', trend: '+12%', icon: Users, color: 'text-primary-container', bgColor: 'bg-surface-container' },
  { title: 'Active Trainees', value: '3,192', subtitle: 'across 45 modules', icon: GraduationCap, color: 'text-primary-container', bgColor: 'bg-surface-container' },
  { title: 'Survey Completion', value: '84%', progress: 84, icon: ClipboardList, color: 'text-primary-container', bgColor: 'bg-surface-container' },
];

const activities = [
  { id: 1, user: 'Sarah Jenkins', action: 'completed module', target: '"Foundations of Wellness"', time: '2 hours ago', icon: CheckCircle2, color: 'text-status-success', bg: 'bg-status-success/10' },
  { id: 2, user: 'Survey "Q3 Feedback"', action: 'has fallen below', target: '70% completion rate', time: '5 hours ago', icon: AlertCircle, color: 'text-error', bg: 'bg-error-container/20' },
  { id: 3, user: 'Michael Chen', action: 'registered as', target: 'new customer', time: 'Yesterday at 4:30 PM', icon: UserPlus, color: 'text-status-info', bg: 'bg-status-info/10' },
  { id: 4, action: 'System backup', target: 'completed successfully', time: 'Yesterday at 2:00 AM', icon: CheckCircle2, color: 'text-primary', bg: 'bg-primary/10' },
];

export default function Dashboard() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12 pb-20"
    >
      <header className="relative py-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-primary font-serif italic text-lg">Chào mừng trở lại,</span>
          <div className="h-[1px] flex-1 bg-border-subtle/30" />
        </div>
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-5xl font-serif font-light text-text-primary tracking-tight">Tổng Quan Hệ Thống</h2>
            <p className="text-text-secondary mt-3 max-w-lg leading-relaxed">
              Theo dõi các chỉ số sức khỏe và hành trình khách hàng trong hệ thống quản trị Nutrilite.
            </p>
          </div>
          <button className="pill-button bg-primary text-white shadow-lg shadow-primary/20 flex items-center gap-2">
            <Plus size={18} />
            <span>Tạo Báo Cáo</span>
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {kpis.map((kpi, i) => (
          <motion.div
            key={kpi.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="organic-card p-8 flex flex-col justify-between h-64 hover:shadow-xl transition-all group"
          >
            <div className="flex justify-between items-start">
              <span className="text-[12px] font-bold text-text-secondary uppercase tracking-widest">{kpi.title === 'Total Customers' ? 'Tổng Khách Hàng' : kpi.title === 'Active Surveys' ? 'Khảo Sát Hoàn Thành' : 'Tiến Độ Đào Tạo'}</span>
              <div className="p-3 rounded-full bg-background group-hover:bg-primary group-hover:text-white transition-colors">
                <kpi.icon size={20} className="text-primary group-hover:text-white" />
              </div>
            </div>
            <div>
              <div className="flex items-baseline gap-4">
                <span className="text-4xl font-serif font-bold text-text-primary">{kpi.value}</span>
                {kpi.trend && (
                  <span className="text-sm text-status-success font-semibold">
                    {kpi.trend}
                  </span>
                )}
              </div>
              {kpi.progress !== undefined && (
                <div className="mt-6 flex flex-col gap-2">
                  <div className="flex justify-between text-[11px] font-medium text-text-secondary">
                    <span>Mức độ hoàn thành</span>
                    <span>{kpi.progress}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-background rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${kpi.progress}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="bg-primary h-full rounded-full" 
                    />
                  </div>
                </div>
              )}
              {kpi.subtitle && <p className="text-xs text-text-secondary mt-2 italic">{kpi.subtitle}</p>}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 organic-card p-10 flex flex-col min-h-[500px]">
          <div className="flex justify-between items-center mb-8 border-b border-border-subtle pb-6">
            <h3 className="text-xl font-serif font-bold text-text-primary">Phân Tích Tăng Trưởng Khách Hàng</h3>
            <select className="bg-background border-none text-text-secondary text-xs font-bold rounded-full py-1.5 px-4 focus:ring-0 cursor-pointer hover:bg-surface-muted transition-colors">
              <option>30 ngày qua</option>
              <option>Quý này</option>
              <option>Năm nay</option>
            </select>
          </div>
          
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EBEBE6" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#6B6B5E' }}
                  dy={15}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#6B6B5E' }}
                />
                <Tooltip 
                  cursor={{ fill: '#F5F5F0' }}
                  contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #D9D9D1', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                />
                <Bar dataKey="value" barSize={40} radius={[20, 20, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={index === chartData.length - 1 ? '#5A5A40' : '#D9D9D1'} 
                      className="transition-all duration-300"
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="organic-card flex flex-col">
          <div className="p-8 border-b border-border-subtle flex justify-between items-center bg-surface-muted/30">
            <h3 className="text-xl font-serif font-bold text-text-primary">Hoạt Động Gần Đây</h3>
            <button className="text-primary text-xs font-bold uppercase tracking-widest hover:underline transition-all">Tất cả</button>
          </div>
          <div className="p-8 flex-1 overflow-y-auto space-y-8">
            {activities.map((item, i) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * i }}
                className="flex gap-4 group"
              >
                <div className="shrink-0 w-10 h-10 rounded-full bg-background flex items-center justify-center text-text-secondary border border-border-subtle group-hover:bg-primary group-hover:text-white transition-all">
                  <item.icon size={16} />
                </div>
                <div className="flex-1">
                  <p className="text-sm leading-relaxed text-text-primary">
                    {item.user && <span className="font-bold">{item.user} </span>}
                    {item.action === 'signed up' ? 'đã đăng ký' : item.action === 'completed survey' ? 'đã hoàn thành khảo sát' : 'đã cập nhật hồ sơ'} 
                    <span className="font-semibold text-primary"> {item.target}</span>
                  </p>
                  <p className="text-[10px] text-text-secondary font-bold uppercase tracking-tight mt-1 opacity-70">{item.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
