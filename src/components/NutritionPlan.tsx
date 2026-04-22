import React, { useEffect } from 'react';
import {
  CheckCircle2,
  Download,
  Share2,
  FlaskConical,
  ShoppingCart,
  Dna,
  Zap,
  AlertTriangle,
  ChevronRight,
  Star,
  Loader2,
  ClipboardList,
  Sparkles,
  TrendingUp,
  Shield,
  ArrowRight,
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { useSurvey } from '../context/SurveyContext';
import { NUTRILITE_PRODUCTS } from '../data/products';
import { useNavigate } from 'react-router-dom';

const PRIORITY_CONFIG = {
  essential: {
    label: 'THIẾT YẾU',
    labelColor: 'text-red-700',
    bg: 'bg-red-50',
    border: 'border-red-200',
    badge: 'bg-red-600',
    icon: Star,
  },
  recommended: {
    label: 'ĐỀ XUẤT',
    labelColor: 'text-primary',
    bg: 'bg-primary/5',
    border: 'border-primary/30',
    badge: 'bg-primary',
    icon: CheckCircle2,
  },
  optional: {
    label: 'TÙY CHỌN',
    labelColor: 'text-text-secondary',
    bg: 'bg-surface-muted/30',
    border: 'border-border-subtle',
    badge: 'bg-text-secondary',
    icon: ChevronRight,
  },
};

function MarkdownText({ text }: { text: string }) {
  const renderLine = (line: string, index: number) => {
    if (line.startsWith('**') && line.endsWith('**') && line.length > 4) {
      return (
        <h4 key={index} className="text-base font-bold text-text-primary mt-5 mb-2 first:mt-0">
          {line.slice(2, -2)}
        </h4>
      );
    }
    if (line.startsWith('# ')) {
      return (
        <h3 key={index} className="text-xl font-serif font-bold text-text-primary mt-6 mb-3">
          {line.slice(2)}
        </h3>
      );
    }
    if (line.startsWith('- ') || line.startsWith('* ')) {
      return (
        <li key={index} className="flex gap-2 text-sm text-text-primary leading-relaxed">
          <span className="text-primary font-bold mt-0.5">•</span>
          <span dangerouslySetInnerHTML={{ __html: formatInline(line.slice(2)) }} />
        </li>
      );
    }
    if (line.trim() === '') return <div key={index} className="h-2" />;

    return (
      <p
        key={index}
        className="text-sm text-text-primary leading-relaxed"
        dangerouslySetInnerHTML={{ __html: formatInline(line) }}
      />
    );
  };

  const formatInline = (text: string) =>
    text
      .replace(/\*\*(.+?)\*\*/g, '<strong class="font-bold text-primary">$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>');

  return (
    <div className="space-y-1.5">
      {text.split('\n').map((line, i) => renderLine(line, i))}
    </div>
  );
}

function EmptyState({ onGoSurvey }: { onGoSurvey: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-lg mx-auto text-center py-24 px-6"
    >
      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
        <ClipboardList size={36} className="text-primary" />
      </div>
      <h2 className="text-3xl font-serif font-bold text-text-primary mb-4">
        Chưa có dữ liệu khảo sát
      </h2>
      <p className="text-text-secondary leading-relaxed mb-8">
        Vui lòng hoàn thành khảo sát dinh dưỡng để nhận kế hoạch cá nhân hóa và đề xuất sản phẩm phù hợp nhất từ chuyên gia.
      </p>
      <button
        onClick={onGoSurvey}
        className="pill-button bg-primary text-white shadow-xl shadow-primary/25 inline-flex items-center gap-3"
      >
        Bắt Đầu Khảo Sát
        <ArrowRight size={18} />
      </button>
    </motion.div>
  );
}

export default function NutritionPlan() {
  const navigate = useNavigate();
  const { surveyData, recommendations, aiConsultation, isGenerating } = useSurvey();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (!surveyData || !recommendations) {
    return <EmptyState onGoSurvey={() => navigate('/survey')} />;
  }

  const { step1 } = surveyData;
  const { recommendations: productRecs, profile } = recommendations;

  const resolvedProducts = productRecs
    .map((rec) => {
      const product = NUTRILITE_PRODUCTS.find((p) => p.id === rec.productId);
      return product ? { ...rec, product } : null;
    })
    .filter(Boolean) as Array<(typeof productRecs)[0] & { product: (typeof NUTRILITE_PRODUCTS)[0] }>;

  const essentialProducts = resolvedProducts.filter((r) => r.priority === 'essential');
  const recommendedProducts = resolvedProducts.filter((r) => r.priority === 'recommended');
  const optionalProducts = resolvedProducts.filter((r) => r.priority === 'optional');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-[1200px] mx-auto py-8 space-y-12 pb-24 px-4"
    >
      {/* Header */}
      <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-border-subtle pb-10">
        <div className="space-y-4">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-[0.2em]"
          >
            <CheckCircle2 size={12} />
            Kết Quả Cá Nhân Hóa
          </motion.div>
          <h1 className="text-5xl font-serif font-bold text-text-primary leading-tight tracking-tight">
            Kế Hoạch Dinh Dưỡng
            <br />
            <span className="text-primary italic">
              {step1.fullName ? `của ${step1.fullName}` : 'Của Bạn'}
            </span>
          </h1>
          <p className="text-text-secondary max-w-xl leading-relaxed font-medium">
            Phân tích dựa trên hồ sơ sức khỏe cá nhân và hệ thống AI chuyên gia dinh dưỡng Nutrilite.
          </p>
        </div>
        <div className="flex gap-3 h-fit flex-wrap">
          <button className="pill-button bg-surface border border-border-subtle text-text-primary hover:bg-surface-muted flex items-center gap-2 text-sm">
            <Download size={16} />
            Tải PDF
          </button>
          <button className="pill-button bg-primary text-white shadow-xl shadow-primary/20 flex items-center gap-2 text-sm">
            <Share2 size={16} />
            Chia Sẻ
          </button>
        </div>
      </header>

      {/* Profile Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {profile.primaryNeeds.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="organic-card p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-primary/10">
                <TrendingUp size={18} className="text-primary" />
              </div>
              <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider">Mục Tiêu Chính</h3>
            </div>
            <div className="space-y-2">
              {profile.primaryNeeds.slice(0, 4).map((need) => (
                <div key={need} className="flex items-center gap-2 text-sm text-text-primary font-medium">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                  {need}
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {profile.riskFactors.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="organic-card p-6 border-red-100"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-red-50">
                <AlertTriangle size={18} className="text-red-500" />
              </div>
              <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider">Cần Chú Ý</h3>
            </div>
            <div className="space-y-2">
              {profile.riskFactors.map((risk) => (
                <div key={risk} className="flex items-center gap-2 text-sm text-red-700 font-medium">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                  {risk}
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {profile.strengthAreas.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="organic-card p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-green-50">
                <Shield size={18} className="text-green-600" />
              </div>
              <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider">Điểm Mạnh</h3>
            </div>
            <div className="space-y-2">
              {profile.strengthAreas.map((strength) => (
                <div key={strength} className="flex items-center gap-2 text-sm text-green-700 font-medium">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                  {strength}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: AI Consultation */}
        <div className="lg:col-span-7 space-y-8">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary/10">
              <Sparkles size={22} className="text-primary" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-text-primary">
              Tư Vấn Từ Chuyên Gia Dinh Dưỡng
            </h2>
          </div>

          <div className="organic-card p-8">
            {isGenerating && aiConsultation === '' ? (
              <div className="flex flex-col items-center justify-center py-16 gap-5">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
                  <Loader2 size={28} className="text-primary animate-spin" />
                </div>
                <div className="text-center">
                  <p className="font-bold text-text-primary mb-1">Chuyên gia đang phân tích...</p>
                  <p className="text-sm text-text-secondary">
                    AI đang xem xét hồ sơ và chuẩn bị tư vấn cá nhân hóa cho bạn
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {aiConsultation ? (
                  <>
                    <MarkdownText text={aiConsultation} />
                    {isGenerating && (
                      <div className="flex items-center gap-2 pt-2">
                        <Loader2 size={14} className="text-primary animate-spin" />
                        <span className="text-xs text-text-secondary">Đang tiếp tục...</span>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-center py-8 text-text-secondary">
                    <p className="text-sm">Không có dữ liệu tư vấn. Vui lòng thực hiện lại khảo sát.</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Retake survey */}
          <div className="flex items-center gap-4 pt-2">
            <button
              onClick={() => navigate('/survey')}
              className="text-sm text-primary font-bold underline underline-offset-2 hover:text-primary/70 transition-colors"
            >
              ↩ Làm lại khảo sát
            </button>
            <span className="text-text-secondary text-xs">để cập nhật đề xuất mới</span>
          </div>
        </div>

        {/* Right: Product Recommendations */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary/10">
              <FlaskConical size={22} className="text-primary" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-text-primary">
              Sản Phẩm Được Đề Xuất
            </h2>
          </div>

          {/* Essential */}
          {essentialProducts.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="h-px flex-1 bg-red-200" />
                <span className="text-[10px] font-bold text-red-600 uppercase tracking-widest px-2">
                  Ưu Tiên Cao
                </span>
                <div className="h-px flex-1 bg-red-200" />
              </div>
              {essentialProducts.map((rec, i) => (
                <ProductCard key={rec.productId} rec={rec} index={i} priority="essential" />
              ))}
            </div>
          )}

          {/* Recommended */}
          {recommendedProducts.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="h-px flex-1 bg-primary/20" />
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest px-2">
                  Đề Xuất
                </span>
                <div className="h-px flex-1 bg-primary/20" />
              </div>
              {recommendedProducts.map((rec, i) => (
                <ProductCard key={rec.productId} rec={rec} index={i + essentialProducts.length} priority="recommended" />
              ))}
            </div>
          )}

          {/* Optional */}
          {optionalProducts.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="h-px flex-1 bg-border-subtle" />
                <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest px-2">
                  Tùy Chọn Thêm
                </span>
                <div className="h-px flex-1 bg-border-subtle" />
              </div>
              {optionalProducts.map((rec, i) => (
                <ProductCard
                  key={rec.productId}
                  rec={rec}
                  index={i + essentialProducts.length + recommendedProducts.length}
                  priority="optional"
                />
              ))}
            </div>
          )}

          {/* CTA */}
          <div className="organic-card overflow-hidden">
            <div className="bg-primary p-6 text-white relative overflow-hidden">
              <div className="absolute -right-4 -bottom-4 opacity-10">
                <Dna size={80} />
              </div>
              <h3 className="text-lg font-serif font-bold mb-2 relative z-10">Gói Đề Xuất Cá Nhân</h3>
              <p className="text-xs text-white/80 relative z-10 leading-relaxed">
                Nhận tư vấn và đặt hàng các sản phẩm được cá nhân hóa cho bạn.
              </p>
            </div>
            <div className="p-5">
              <button className="pill-button w-full bg-primary text-white shadow-xl shadow-primary/20 flex items-center justify-center gap-3 text-sm">
                <ShoppingCart size={18} />
                Đặt Mua Gói Sản Phẩm
              </button>
              <p className="text-center text-[11px] text-text-secondary mt-3">
                Hoặc gọi hotline: <strong className="text-primary">1800 1700</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ProductCard({
  rec,
  index,
  priority,
}: {
  rec: {
    productId: string;
    score: number;
    priority: 'essential' | 'recommended' | 'optional';
    reasons: string[];
    product: (typeof NUTRILITE_PRODUCTS)[0];
  };
  index: number;
  priority: 'essential' | 'recommended' | 'optional';
}) {
  const config = PRIORITY_CONFIG[priority];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.05 * index }}
      className={cn('rounded-2xl border-2 overflow-hidden', config.bg, config.border)}
    >
      <div className="p-4 flex gap-4">
        <div className="w-16 h-16 rounded-xl overflow-hidden border border-border-subtle/50 shrink-0 bg-white">
          <img
            src={rec.product.imageUrl}
            alt={rec.product.nameVi}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h4 className="text-sm font-bold text-text-primary leading-tight line-clamp-2">
              {rec.product.nameVi}
            </h4>
            <span
              className={cn(
                'shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold text-white uppercase',
                config.badge
              )}
            >
              <Icon size={8} />
              {config.label}
            </span>
          </div>
          <p className="text-[11px] text-text-secondary font-medium mb-1">{rec.product.categoryVi}</p>
          <p className="text-[11px] font-bold text-primary flex items-center gap-1">
            <Zap size={10} />
            {rec.product.usageVi.split('.')[0].slice(0, 60)}...
          </p>
        </div>
      </div>

      {/* Top reasons */}
      {rec.reasons.slice(0, 2).length > 0 && (
        <div className="px-4 pb-4 flex flex-col gap-1">
          {rec.reasons.slice(0, 2).map((reason, i) => (
            <div key={i} className="flex items-start gap-1.5 text-[11px] text-text-secondary">
              <CheckCircle2 size={10} className="text-primary shrink-0 mt-0.5" />
              {reason}
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
