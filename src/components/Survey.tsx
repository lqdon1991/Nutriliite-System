import React, { useState } from 'react';
import {
  Check,
  ArrowLeft,
  ArrowRight,
  User,
  UtensilsCrossed,
  Target,
  ClipboardList,
  Droplet,
  Leaf,
  Flame,
  Moon,
  Activity,
  Heart,
  Brain,
  Bone,
  Zap,
  Smile,
  Wind,
  Eye,
  Loader2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';
import { useSurvey } from '../context/SurveyContext';
import { generateRecommendations, buildGeminiPrompt } from '../lib/nutritionEngine';
import { streamNutritionConsultation, isGeminiAvailable } from '../lib/geminiClient';
import type {
  SurveyStep1,
  SurveyStep2,
  SurveyStep3,
  SurveyStep4,
  AgeGroup,
  Gender,
  ActivityLevel,
  SleepQuality,
  BMIRange,
  MealsPerDay,
  WaterIntake,
  DietaryRestriction,
  HealthGoal,
  HealthSymptom,
  SpecialCondition,
} from '../types/survey';

const STEPS = [
  { label: 'Lối Sống', icon: User },
  { label: 'Chế Độ Ăn', icon: UtensilsCrossed },
  { label: 'Mục Tiêu', icon: Target },
  { label: 'Sức Khỏe', icon: ClipboardList },
];

const DEFAULT_STEP1: SurveyStep1 = {
  fullName: '',
  ageGroup: '18-30',
  gender: 'female',
  activityLevel: 'moderate',
  sleepQuality: 'fair',
  bmiRange: 'normal',
};

const DEFAULT_STEP2: SurveyStep2 = {
  mealsPerDay: '3',
  waterIntake: '1-2L',
  dietaryRestrictions: [],
  additionalNotes: '',
};

const DEFAULT_STEP3: SurveyStep3 = {
  healthGoals: [],
};

const DEFAULT_STEP4: SurveyStep4 = {
  healthSymptoms: [],
  specialConditions: [],
  currentSupplements: '',
  doctorConsultation: false,
};

function OptionCard({
  label,
  icon: Icon,
  selected,
  onClick,
  description,
}: {
  label: string;
  icon?: React.ElementType;
  selected: boolean;
  onClick: () => void;
  description?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'relative p-5 border-2 rounded-2xl text-left transition-all duration-200 flex flex-col gap-2',
        'hover:border-primary/40 hover:shadow-md active:scale-95',
        selected
          ? 'border-primary bg-primary/5 shadow-md shadow-primary/10'
          : 'border-border-subtle bg-background'
      )}
    >
      {Icon && (
        <div
          className={cn(
            'p-2 rounded-full w-fit',
            selected ? 'bg-primary text-white' : 'bg-surface-muted text-text-secondary'
          )}
        >
          <Icon size={16} />
        </div>
      )}
      <span className={cn('text-sm font-bold leading-tight', selected ? 'text-primary' : 'text-text-primary')}>
        {label}
      </span>
      {description && <span className="text-[11px] text-text-secondary font-medium">{description}</span>}
      {selected && (
        <div className="absolute top-3 right-3 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
          <Check size={10} className="text-white" strokeWidth={3} />
        </div>
      )}
    </button>
  );
}

function MultiSelectCard({
  label,
  icon: Icon,
  selected,
  onClick,
}: {
  label: string;
  icon?: React.ElementType;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'relative flex items-center gap-3 px-4 py-3 border-2 rounded-2xl transition-all duration-200',
        'hover:border-primary/40 active:scale-95',
        selected ? 'border-primary bg-primary/5' : 'border-border-subtle bg-background'
      )}
    >
      {Icon && (
        <Icon
          size={15}
          className={cn('shrink-0', selected ? 'text-primary' : 'text-text-secondary')}
        />
      )}
      <span className={cn('text-[13px] font-bold', selected ? 'text-primary' : 'text-text-primary')}>
        {label}
      </span>
      <div
        className={cn(
          'ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all',
          selected ? 'bg-primary border-primary' : 'border-border-subtle'
        )}
      >
        {selected && <Check size={10} className="text-white" strokeWidth={3} />}
      </div>
    </button>
  );
}

// ── Step 1: Lifestyle ─────────────────────────────────────────────────────────
function Step1({ data, onChange }: { data: SurveyStep1; onChange: (d: SurveyStep1) => void }) {
  const set = <K extends keyof SurveyStep1>(key: K, val: SurveyStep1[K]) =>
    onChange({ ...data, [key]: val });

  const ageOptions: { value: AgeGroup; label: string }[] = [
    { value: 'under18', label: 'Dưới 18' },
    { value: '18-30', label: '18 – 30' },
    { value: '31-45', label: '31 – 45' },
    { value: '46-60', label: '46 – 60' },
    { value: 'over60', label: 'Trên 60' },
  ];

  const genderOptions: { value: Gender; label: string; icon: React.ElementType }[] = [
    { value: 'male', label: 'Nam', icon: User },
    { value: 'female', label: 'Nữ', icon: User },
    { value: 'other', label: 'Khác', icon: User },
  ];

  const activityOptions: { value: ActivityLevel; label: string; desc: string; icon: React.ElementType }[] = [
    { value: 'sedentary', label: 'Ít vận động', desc: 'Ngồi bàn suốt ngày', icon: Moon },
    { value: 'light', label: 'Vận động nhẹ', desc: '1-2 lần/tuần', icon: Leaf },
    { value: 'moderate', label: 'Vừa phải', desc: '3-4 lần/tuần', icon: Activity },
    { value: 'active', label: 'Tích cực', desc: '5-6 lần/tuần', icon: Flame },
    { value: 'athlete', label: 'Vận động viên', desc: 'Hàng ngày, cường độ cao', icon: Zap },
  ];

  const bmiOptions: { value: BMIRange; label: string; desc: string }[] = [
    { value: 'underweight', label: 'Thiếu cân', desc: 'BMI < 18.5' },
    { value: 'normal', label: 'Bình thường', desc: 'BMI 18.5 – 24.9' },
    { value: 'overweight', label: 'Thừa cân', desc: 'BMI 25 – 29.9' },
    { value: 'obese', label: 'Béo phì', desc: 'BMI ≥ 30' },
  ];

  const sleepOptions: { value: SleepQuality; label: string; desc: string }[] = [
    { value: 'good', label: 'Tốt', desc: 'Ngủ đủ 7-8h, sâu giấc' },
    { value: 'fair', label: 'Trung bình', desc: 'Đôi khi khó ngủ' },
    { value: 'poor', label: 'Kém', desc: 'Thường xuyên mất ngủ' },
  ];

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <label className="block text-lg font-serif font-bold text-text-primary border-l-4 border-primary pl-4">
          Họ và tên của bạn
        </label>
        <input
          type="text"
          value={data.fullName}
          onChange={(e) => set('fullName', e.target.value)}
          placeholder="Nhập họ và tên..."
          className="w-full rounded-2xl border-2 border-border-subtle bg-background px-6 py-4 text-sm text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-primary transition-all"
        />
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-serif font-bold text-text-primary border-l-4 border-primary pl-4">
          Nhóm tuổi
        </h3>
        <div className="flex flex-wrap gap-3">
          {ageOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => set('ageGroup', opt.value)}
              className={cn(
                'px-5 py-2.5 rounded-full border-2 text-sm font-bold transition-all active:scale-95',
                data.ageGroup === opt.value
                  ? 'bg-primary border-primary text-white shadow-md'
                  : 'border-border-subtle text-text-secondary hover:border-primary/40'
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-serif font-bold text-text-primary border-l-4 border-primary pl-4">
          Giới tính
        </h3>
        <div className="grid grid-cols-3 gap-4">
          {genderOptions.map((opt) => (
            <OptionCard
              key={opt.value}
              label={opt.label}
              selected={data.gender === opt.value}
              onClick={() => set('gender', opt.value)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-serif font-bold text-text-primary border-l-4 border-primary pl-4">
          Mức độ vận động hàng ngày
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {activityOptions.map((opt) => (
            <OptionCard
              key={opt.value}
              label={opt.label}
              icon={opt.icon}
              description={opt.desc}
              selected={data.activityLevel === opt.value}
              onClick={() => set('activityLevel', opt.value)}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-4">
          <h3 className="text-lg font-serif font-bold text-text-primary border-l-4 border-primary pl-4">
            Chỉ số cân nặng (BMI)
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {bmiOptions.map((opt) => (
              <OptionCard
                key={opt.value}
                label={opt.label}
                description={opt.desc}
                selected={data.bmiRange === opt.value}
                onClick={() => set('bmiRange', opt.value)}
              />
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-serif font-bold text-text-primary border-l-4 border-primary pl-4">
            Chất lượng giấc ngủ
          </h3>
          <div className="flex flex-col gap-3">
            {sleepOptions.map((opt) => (
              <OptionCard
                key={opt.value}
                label={opt.label}
                description={opt.desc}
                selected={data.sleepQuality === opt.value}
                onClick={() => set('sleepQuality', opt.value)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Step 2: Diet Habits ───────────────────────────────────────────────────────
function Step2({ data, onChange }: { data: SurveyStep2; onChange: (d: SurveyStep2) => void }) {
  const set = <K extends keyof SurveyStep2>(key: K, val: SurveyStep2[K]) =>
    onChange({ ...data, [key]: val });

  const toggleRestriction = (r: DietaryRestriction) => {
    if (r === 'none') {
      set('dietaryRestrictions', ['none']);
      return;
    }
    const current = data.dietaryRestrictions.filter((x) => x !== 'none');
    if (current.includes(r)) {
      set('dietaryRestrictions', current.filter((x) => x !== r));
    } else {
      set('dietaryRestrictions', [...current, r]);
    }
  };

  const mealsOptions: { value: MealsPerDay; label: string; icon: React.ElementType }[] = [
    { value: '1-2', label: '1 – 2 bữa', icon: UtensilsCrossed },
    { value: '3', label: '3 bữa', icon: UtensilsCrossed },
    { value: '4-5', label: '4 – 5 bữa', icon: UtensilsCrossed },
    { value: '6+', label: 'Hơn 6 bữa', icon: UtensilsCrossed },
  ];

  const waterOptions: { value: WaterIntake; label: string; sub: string }[] = [
    { value: 'under1L', label: 'Dưới 1 lít', sub: '1-3 ly/ngày' },
    { value: '1-2L', label: '1 – 2 lít', sub: '4-8 ly/ngày' },
    { value: 'over2L', label: 'Hơn 2 lít', sub: 'Trên 8 ly/ngày' },
  ];

  const restrictionOptions: { value: DietaryRestriction; label: string; icon: React.ElementType }[] = [
    { value: 'vegetarian', label: 'Ăn Chay Có Trứng/Sữa', icon: Leaf },
    { value: 'vegan', label: 'Ăn Chay Thuần', icon: Leaf },
    { value: 'gluten_free', label: 'Không Gluten', icon: Leaf },
    { value: 'dairy_free', label: 'Không Sản Phẩm Sữa', icon: Leaf },
    { value: 'keto', label: 'Chế Độ Keto', icon: Flame },
    { value: 'paleo', label: 'Chế Độ Paleo', icon: Leaf },
    { value: 'none', label: 'Không Có Hạn Chế', icon: Check },
  ];

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <h3 className="text-lg font-serif font-bold text-text-primary border-l-4 border-primary pl-4">
          Bạn thường ăn bao nhiêu bữa mỗi ngày?
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {mealsOptions.map((opt) => (
            <OptionCard
              key={opt.value}
              label={opt.label}
              icon={opt.icon}
              selected={data.mealsPerDay === opt.value}
              onClick={() => set('mealsPerDay', opt.value)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-serif font-bold text-text-primary border-l-4 border-primary pl-4">
          <span className="flex items-center gap-2">
            <Droplet size={18} className="text-blue-500" />
            Lượng nước uống mỗi ngày
          </span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {waterOptions.map((opt) => (
            <OptionCard
              key={opt.value}
              label={opt.label}
              description={opt.sub}
              selected={data.waterIntake === opt.value}
              onClick={() => set('waterIntake', opt.value)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-serif font-bold text-text-primary border-l-4 border-primary pl-4">
          Bạn có hạn chế ăn uống nào? (Có thể chọn nhiều)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {restrictionOptions.map((opt) => (
            <MultiSelectCard
              key={opt.value}
              label={opt.label}
              icon={opt.icon}
              selected={data.dietaryRestrictions.includes(opt.value)}
              onClick={() => toggleRestriction(opt.value)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-serif font-bold text-text-primary border-l-4 border-primary pl-4">
          Chúng tôi nên biết thêm điều gì không?
        </h3>
        <textarea
          rows={3}
          value={data.additionalNotes}
          onChange={(e) => set('additionalNotes', e.target.value)}
          placeholder="Ví dụ: Tôi đang theo chế độ nhịn ăn gián đoạn 16:8, không ăn hải sản..."
          className="w-full rounded-2xl border-2 border-border-subtle bg-background px-6 py-4 text-sm text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-primary transition-all resize-none"
        />
      </div>
    </div>
  );
}

// ── Step 3: Health Goals ──────────────────────────────────────────────────────
function Step3({ data, onChange }: { data: SurveyStep3; onChange: (d: SurveyStep3) => void }) {
  const toggleGoal = (g: HealthGoal) => {
    const current = data.healthGoals;
    if (current.includes(g)) {
      onChange({ healthGoals: current.filter((x) => x !== g) });
    } else {
      onChange({ healthGoals: [...current, g] });
    }
  };

  const goalOptions: { value: HealthGoal; label: string; icon: React.ElementType; desc: string }[] = [
    { value: 'weight_loss', label: 'Giảm Cân', icon: Activity, desc: 'Giảm mỡ thừa' },
    { value: 'muscle_gain', label: 'Tăng Cơ', icon: Zap, desc: 'Phát triển cơ bắp' },
    { value: 'energy_vitality', label: 'Tăng Năng Lượng', icon: Flame, desc: 'Sức sống mỗi ngày' },
    { value: 'immunity', label: 'Tăng Miễn Dịch', icon: Smile, desc: 'Ít ốm vặt hơn' },
    { value: 'brain_focus', label: 'Não Bộ & Tập Trung', icon: Brain, desc: 'Tư duy sắc bén' },
    { value: 'heart_health', label: 'Tim Mạch', icon: Heart, desc: 'Bảo vệ tim' },
    { value: 'bone_joint', label: 'Xương Khớp', icon: Bone, desc: 'Xương chắc, khớp dẻo' },
    { value: 'digestive_health', label: 'Tiêu Hóa', icon: Wind, desc: 'Đường ruột khỏe' },
    { value: 'skin_beauty', label: 'Làn Da & Sắc Đẹp', icon: Eye, desc: 'Da rạng rỡ' },
    { value: 'stress_management', label: 'Giảm Stress', icon: Moon, desc: 'Thư giãn tâm trí' },
    { value: 'healthy_aging', label: 'Lão Hóa Khỏe Mạnh', icon: Leaf, desc: 'Trẻ lâu, sống khỏe' },
    { value: 'general_wellness', label: 'Sức Khỏe Tổng Quát', icon: Check, desc: 'Nền tảng sức khỏe' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 flex gap-3">
        <Target size={18} className="text-primary shrink-0 mt-0.5" />
        <p className="text-sm text-text-secondary font-medium">
          Chọn <strong className="text-primary">tất cả mục tiêu</strong> phù hợp với bạn. Không giới hạn lựa chọn.
          Hệ thống sẽ ưu tiên sản phẩm phù hợp nhất với tổ hợp mục tiêu của bạn.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {goalOptions.map((opt) => (
          <OptionCard
            key={opt.value}
            label={opt.label}
            icon={opt.icon}
            description={opt.desc}
            selected={data.healthGoals.includes(opt.value)}
            onClick={() => toggleGoal(opt.value)}
          />
        ))}
      </div>

      {data.healthGoals.length === 0 && (
        <p className="text-center text-sm text-text-secondary italic py-4">
          Vui lòng chọn ít nhất 1 mục tiêu sức khỏe để tiếp tục.
        </p>
      )}
    </div>
  );
}

// ── Step 4: Health Assessment ─────────────────────────────────────────────────
function Step4({ data, onChange }: { data: SurveyStep4; onChange: (d: SurveyStep4) => void }) {
  const set = <K extends keyof SurveyStep4>(key: K, val: SurveyStep4[K]) =>
    onChange({ ...data, [key]: val });

  const toggleSymptom = (s: HealthSymptom) => {
    if (s === 'none') {
      set('healthSymptoms', ['none']);
      return;
    }
    const current = data.healthSymptoms.filter((x) => x !== 'none');
    set('healthSymptoms', current.includes(s) ? current.filter((x) => x !== s) : [...current, s]);
  };

  const toggleCondition = (c: SpecialCondition) => {
    if (c === 'none') {
      set('specialConditions', ['none']);
      return;
    }
    const current = data.specialConditions.filter((x) => x !== 'none');
    set('specialConditions', current.includes(c) ? current.filter((x) => x !== c) : [...current, c]);
  };

  const symptomOptions: { value: HealthSymptom; label: string; icon: React.ElementType }[] = [
    { value: 'fatigue', label: 'Mệt mỏi thường xuyên', icon: Zap },
    { value: 'poor_immunity', label: 'Miễn dịch yếu', icon: Smile },
    { value: 'digestive_issues', label: 'Vấn đề tiêu hóa', icon: Wind },
    { value: 'joint_pain', label: 'Đau khớp/Nhức xương', icon: Bone },
    { value: 'poor_sleep', label: 'Khó ngủ/Mất ngủ', icon: Moon },
    { value: 'stress_anxiety', label: 'Stress/Lo lắng nhiều', icon: Brain },
    { value: 'skin_problems', label: 'Da xấu/Nổi mụn', icon: Eye },
    { value: 'hair_loss', label: 'Rụng tóc', icon: Leaf },
    { value: 'poor_concentration', label: 'Khó tập trung', icon: Brain },
    { value: 'muscle_weakness', label: 'Yếu cơ', icon: Activity },
    { value: 'frequent_illness', label: 'Hay ốm vặt', icon: Smile },
    { value: 'anemia', label: 'Thiếu máu/Xanh xao', icon: Heart },
    { value: 'none', label: 'Không có triệu chứng', icon: Check },
  ];

  const conditionOptions: { value: SpecialCondition; label: string }[] = [
    { value: 'pregnant', label: 'Đang mang thai' },
    { value: 'breastfeeding', label: 'Đang cho con bú' },
    { value: 'diabetes', label: 'Tiểu đường' },
    { value: 'hypertension', label: 'Huyết áp cao' },
    { value: 'high_cholesterol', label: 'Cholesterol cao' },
    { value: 'heart_disease', label: 'Bệnh tim mạch' },
    { value: 'osteoporosis', label: 'Loãng xương' },
    { value: 'none', label: 'Không có' },
  ];

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <h3 className="text-lg font-serif font-bold text-text-primary border-l-4 border-primary pl-4">
          Bạn đang gặp triệu chứng nào? (Có thể chọn nhiều)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {symptomOptions.map((opt) => (
            <MultiSelectCard
              key={opt.value}
              label={opt.label}
              icon={opt.icon}
              selected={data.healthSymptoms.includes(opt.value)}
              onClick={() => toggleSymptom(opt.value)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-serif font-bold text-text-primary border-l-4 border-primary pl-4">
          Tình trạng sức khỏe đặc biệt
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {conditionOptions.map((opt) => (
            <MultiSelectCard
              key={opt.value}
              label={opt.label}
              selected={data.specialConditions.includes(opt.value)}
              onClick={() => toggleCondition(opt.value)}
            />
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-serif font-bold text-text-primary border-l-4 border-primary pl-4">
          Bạn đang dùng thực phẩm bổ sung nào không?
        </h3>
        <input
          type="text"
          value={data.currentSupplements}
          onChange={(e) => set('currentSupplements', e.target.value)}
          placeholder="Ví dụ: Vitamin C, Collagen, Canxi... hoặc để trống nếu không"
          className="w-full rounded-2xl border-2 border-border-subtle bg-background px-6 py-4 text-sm text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-primary transition-all"
        />
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex gap-4">
        <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center shrink-0">
          <Heart size={16} className="text-amber-600" />
        </div>
        <div>
          <p className="text-sm font-bold text-amber-800 mb-1">Lưu ý quan trọng</p>
          <p className="text-sm text-amber-700 leading-relaxed">
            Thực phẩm bổ sung không thay thế thuốc điều trị bệnh. Nếu bạn có tình trạng sức khỏe đặc biệt,
            vui lòng tham khảo ý kiến bác sĩ trước khi sử dụng sản phẩm.
          </p>
          <label className="flex items-center gap-3 mt-3 cursor-pointer">
            <div
              onClick={() => set('doctorConsultation', !data.doctorConsultation)}
              className={cn(
                'w-5 h-5 rounded border-2 flex items-center justify-center transition-all',
                data.doctorConsultation ? 'bg-primary border-primary' : 'border-amber-400'
              )}
            >
              {data.doctorConsultation && <Check size={12} className="text-white" strokeWidth={3} />}
            </div>
            <span className="text-sm text-amber-700 font-medium">
              Tôi đã hiểu và sẽ tham khảo bác sĩ nếu cần thiết
            </span>
          </label>
        </div>
      </div>
    </div>
  );
}

// ── Main Survey Component ─────────────────────────────────────────────────────
export default function Survey() {
  const navigate = useNavigate();
  const { setSurveyData, setRecommendations, setAiConsultation, setIsGenerating } = useSurvey();

  const [step, setStep] = useState(1);
  const [step1, setStep1] = useState<SurveyStep1>(DEFAULT_STEP1);
  const [step2, setStep2] = useState<SurveyStep2>(DEFAULT_STEP2);
  const [step3, setStep3] = useState<SurveyStep3>(DEFAULT_STEP3);
  const [step4, setStep4] = useState<SurveyStep4>(DEFAULT_STEP4);
  const [loading, setLoading] = useState(false);

  const canProceed = () => {
    if (step === 3 && step3.healthGoals.length === 0) return false;
    return true;
  };

  const handleSubmit = async () => {
    setLoading(true);

    const surveyData = {
      step1,
      step2,
      step3,
      step4,
      completedAt: new Date(),
    };

    const result = generateRecommendations(surveyData);
    setSurveyData(surveyData);
    setRecommendations(result);

    if (isGeminiAvailable()) {
      setIsGenerating(true);
      const prompt = buildGeminiPrompt(surveyData, result.recommendations);
      setAiConsultation('');

      navigate('/plan');
      setLoading(false);

      try {
        let accumulated = '';
        await streamNutritionConsultation(prompt, (chunk) => {
          accumulated += chunk;
          setAiConsultation(accumulated);
        });
      } catch (err) {
        console.error('Gemini error:', err);
        setAiConsultation(
          `**Đánh giá hồ sơ của ${step1.fullName || 'bạn'}**\n\nDựa trên thông tin bạn cung cấp, hệ thống đã phân tích và đề xuất các sản phẩm Nutrilite phù hợp nhất với mục tiêu sức khỏe của bạn. Vui lòng tham khảo danh sách sản phẩm bên dưới và liên hệ tư vấn viên để được hỗ trợ thêm.`
        );
      } finally {
        setIsGenerating(false);
      }
    } else {
      setAiConsultation(
        `**Xin chào ${step1.fullName || 'bạn'}!** 👋\n\nDựa trên hồ sơ sức khỏe của bạn, chúng tôi đã phân tích và đề xuất các sản phẩm Nutrilite phù hợp nhất. Để nhận tư vấn AI chi tiết hơn, vui lòng cấu hình GEMINI_API_KEY trong file .env.local.`
      );
      navigate('/plan');
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (step < 4) setStep((s) => s + 1);
    else handleSubmit();
  };

  const handleBack = () => {
    if (step > 1) setStep((s) => s - 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-[900px] mx-auto py-10 px-4"
    >
      <div className="mb-12 text-center max-w-2xl mx-auto">
        <h2 className="text-5xl font-serif font-bold text-text-primary mb-4 tracking-tight">
          Khảo Sát Dinh Dưỡng
        </h2>
        <p className="text-lg text-text-secondary leading-relaxed font-medium">
          Chia sẻ thông tin sức khỏe để chuyên gia Nutrilite thiết kế lộ trình dinh dưỡng cá nhân hóa cho bạn.
        </p>
      </div>

      {/* Progress */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold text-primary uppercase tracking-[0.2em]">
            Bước {step} / 4
          </span>
          <span className="text-xs font-bold text-text-secondary uppercase tracking-[0.2em]">
            {STEPS[step - 1].label}
          </span>
        </div>
        <div className="h-2 w-full bg-surface-muted rounded-full overflow-hidden">
          <motion.div
            animate={{ width: `${(step / 4) * 100}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="h-full bg-primary rounded-full"
          />
        </div>
        <div className="flex justify-between mt-5 px-1">
          {STEPS.map((s, i) => {
            const done = i + 1 < step;
            const current = i + 1 === step;
            return (
              <div key={s.label} className="flex flex-col items-center gap-1.5">
                <div
                  className={cn(
                    'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all',
                    done
                      ? 'bg-primary border-primary text-white'
                      : current
                      ? 'bg-white border-primary text-primary'
                      : 'bg-white border-border-subtle text-text-secondary'
                  )}
                >
                  {done ? <Check size={12} strokeWidth={3} /> : i + 1}
                </div>
                <span
                  className={cn(
                    'text-[10px] font-bold uppercase tracking-wider',
                    done || current ? 'text-primary' : 'text-text-secondary'
                  )}
                >
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Form content */}
      <div className="organic-card p-8 md:p-12 shadow-xl shadow-primary/5">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -30, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {step === 1 && <Step1 data={step1} onChange={setStep1} />}
            {step === 2 && <Step2 data={step2} onChange={setStep2} />}
            {step === 3 && <Step3 data={step3} onChange={setStep3} />}
            {step === 4 && <Step4 data={step4} onChange={setStep4} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-10 px-2">
        <button
          onClick={handleBack}
          disabled={step === 1}
          className={cn(
            'flex items-center gap-3 px-7 py-3.5 rounded-full border-2 font-bold text-xs uppercase tracking-widest transition-all active:scale-95',
            step === 1
              ? 'border-border-subtle/50 text-text-secondary/50 cursor-not-allowed'
              : 'border-border-subtle text-text-secondary hover:bg-surface-muted'
          )}
        >
          <ArrowLeft size={15} />
          Quay Lại
        </button>

        <button
          onClick={handleNext}
          disabled={!canProceed() || loading}
          className={cn(
            'flex items-center gap-3 px-8 py-3.5 rounded-full bg-primary text-white font-bold text-xs uppercase tracking-widest shadow-xl shadow-primary/25 transition-all active:scale-95',
            (!canProceed() || loading) ? 'opacity-50 cursor-not-allowed' : 'hover:bg-primary/90'
          )}
        >
          {loading ? (
            <>
              <Loader2 size={15} className="animate-spin" />
              Đang phân tích...
            </>
          ) : step === 4 ? (
            <>
              Xem Kết Quả
              <Zap size={15} />
            </>
          ) : (
            <>
              Tiếp Tục
              <ArrowRight size={15} />
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
}
