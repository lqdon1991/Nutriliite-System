import React from 'react';
import { 
  Play, 
  FileText, 
  BookOpen, 
  Download, 
  Plus, 
  Search, 
  Video, 
  Clock, 
  ChevronRight,
  Monitor
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const contents = [
  { 
    id: 1, 
    type: 'video', 
    title: 'Nutrilite Core Phyto-Vite X: Deep Dive', 
    desc: 'A comprehensive breakdown of the botanical ingredients and scientific formulation behind our flagship multivitamin supplement.',
    duration: '45 min', 
    views: '1.2k views',
    image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=800',
    featured: true
  },
  { 
    id: 2, 
    type: 'manual', 
    title: 'Compliance & Safety Guidelines 2024', 
    desc: 'Required reading for all staff regarding facility safety protocols and regulatory compliance standards.',
    category: 'Required',
    icon: FileText,
    color: 'bg-error-container text-error'
  },
  { 
    id: 3, 
    type: 'workshop', 
    title: 'Effective Customer Consultations', 
    desc: 'Learn to guide customers through their health journey.',
    time: '18:24',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=400'
  }
];

export default function Training() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-8 pb-12"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex-1">
          <h2 className="text-4xl font-serif font-bold text-text-primary tracking-tight">Trung Tâm Đào Tạo</h2>
          <p className="text-text-secondary mt-2">Nâng cao kiến thức chuyên môn và kỹ năng tư vấn cùng Nutrilite.</p>
        </div>
        <div className="flex flex-col items-end gap-3 w-full md:w-auto">
          <button className="pill-button bg-primary text-white shadow-lg shadow-primary/20 flex items-center gap-2">
            <Plus size={18} />
            <span>Thêm Nội Dung</span>
          </button>
          
          <div className="w-full md:w-64 organic-card p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Tiến độ học tập</span>
              <span className="text-xs font-bold text-primary">68%</span>
            </div>
            <div className="h-1.5 w-full bg-background rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '68%' }}
                transition={{ duration: 1.5 }}
                className="h-full bg-primary rounded-full shadow-[0_0_8px_rgba(90,90,64,0.4)]" 
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Featured Video */}
        <motion.article 
          whileHover={{ y: -5 }}
          className="col-span-1 md:col-span-2 organic-card overflow-hidden flex flex-col group cursor-pointer"
        >
          <div className="relative w-full h-80 overflow-hidden">
            <img alt="Thumbnail" src={contents[0].image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/10 transition-colors">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 transform transition-transform group-hover:scale-110 shadow-2xl">
                <Play size={32} className="text-white fill-white ml-1" />
              </div>
            </div>
            <div className="absolute top-6 left-6">
              <span className="px-4 py-1.5 bg-primary text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-full shadow-lg">Nổi bật</span>
            </div>
          </div>
          <div className="p-8 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-serif font-bold text-text-primary group-hover:text-primary transition-colors leading-tight">
                {contents[0].title === 'Nutrilite Core Phyto-Vite X: Deep Dive' ? 'Chuyên sâu về Nutrilite Core Phyto-Vite X' : contents[0].title}
              </h3>
              <p className="text-text-secondary mt-4 leading-relaxed font-medium">
                {contents[0].desc === 'A comprehensive breakdown of the botanical ingredients and scientific formulation behind our flagship multivitamin supplement.' ? 'Phân tích chi tiết về thành phần thực vật và công thức khoa học đằng sau dòng sản phẩm đa vitamin hàng đầu của chúng tôi.' : contents[0].desc}
              </p>
            </div>
            <div className="mt-8 flex items-center gap-6 text-[11px] font-bold text-text-secondary uppercase tracking-widest">
              <span className="flex items-center gap-2"><Clock size={16} className="text-primary" /> {contents[0].duration === '45 min' ? '45 phút' : contents[0].duration}</span>
              <span className="flex items-center gap-2"><Monitor size={16} className="text-primary" /> {contents[0].views === '1.2k views' ? '1.2k lượt xem' : contents[0].views}</span>
            </div>
          </div>
        </motion.article>

        {/* Regular Item */}
        <motion.article 
          whileHover={{ y: -5 }}
          className="organic-card p-8 flex flex-col group cursor-pointer"
        >
          <div className="w-14 h-14 rounded-2xl bg-surface-muted flex items-center justify-center mb-6 border border-border-subtle group-hover:bg-primary group-hover:text-white transition-all overflow-hidden relative">
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            {contents[1].icon && React.createElement(contents[1].icon, { size: 24, className: "relative z-10" })}
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-serif font-bold text-text-primary group-hover:text-primary transition-colors leading-tight">
              {contents[1].title === 'Compliance & Safety Guidelines 2024' ? 'Hướng dẫn Tuân thủ & An toàn 2024' : contents[1].title}
            </h3>
            <p className="text-sm text-text-secondary mt-3 leading-relaxed font-medium">
              {contents[1].desc === 'Required reading for all staff regarding facility safety protocols and regulatory compliance standards.' ? 'Tài liệu bắt buộc cho tất cả nhân viên về quy trình an toàn và tiêu chuẩn tuân thủ.' : contents[1].desc}
            </p>
          </div>
          <div className="mt-8 pt-6 border-t border-border-subtle flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-text-secondary py-1 px-3 bg-surface-muted rounded-full">{contents[1].category === 'Required' ? 'Bắt buộc' : contents[1].category}</span>
            <div className="p-2 rounded-full hover:bg-primary/10 hover:text-primary transition-all text-text-secondary">
              <Download size={18} />
            </div>
          </div>
        </motion.article>

        {/* Workshop Video */}
        <motion.article 
          whileHover={{ y: -5 }}
          className="organic-card overflow-hidden flex flex-col group cursor-pointer"
        >
          <div className="relative w-full h-48 overflow-hidden">
            <img src={contents[2].image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Workshop" />
            <div className="absolute inset-0 bg-black/10 transition-colors" />
            <div className="absolute bottom-4 right-4 bg-black/70 text-white text-[10px] font-bold px-2 py-1 rounded-full backdrop-blur-md border border-white/20">
              {contents[2].time === '18:24' ? '18:24' : contents[2].time}
            </div>
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/20">
                <Play size={20} fill="white" />
              </div>
            </div>
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-serif font-bold text-text-primary group-hover:text-primary transition-colors leading-tight">
                {contents[2].title === 'Effective Customer Consultations' ? 'Kỹ năng tư vấn khách hàng hiệu quả' : contents[2].title}
              </h3>
              <p className="text-sm text-text-secondary mt-2 leading-relaxed font-medium line-clamp-2">
                {contents[2].desc === 'Learn to guide customers through their health journey.' ? 'Học cách hướng dẫn khách hàng trong hành trình chăm sóc sức khỏe của họ.' : contents[2].desc}
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 text-primary font-bold text-[11px] uppercase tracking-[0.15em] group-hover:gap-3 transition-all">
              <span>Xem ngay</span>
              <ChevronRight size={14} />
            </div>
          </div>
        </motion.article>

        {/* Learning Card */}
        <div className="organic-card p-8 bg-surface-muted/30 border-2 border-dashed border-border-subtle flex flex-col items-center text-center group cursor-pointer hover:border-primary/50 transition-all">
          <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-primary shadow-sm mb-6 group-hover:scale-110 transition-transform">
            <Plus size={32} />
          </div>
          <h3 className="text-xl font-serif font-bold text-text-primary mb-2">Thêm Khóa Học Mới</h3>
          <p className="text-sm text-text-secondary leading-relaxed font-medium">Tải lên các tài liệu hoặc video đào tạo của riêng bạn.</p>
        </div>
      </div>
    </motion.div>
  );
}
