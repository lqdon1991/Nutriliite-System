import type { SurveyData, ProductRecommendation } from '../types/survey';

interface ScoringRule {
  productId: string;
  score: number;
  reason: string;
}

function scoreProducts(survey: SurveyData): Map<string, { score: number; reasons: string[] }> {
  const scores = new Map<string, { score: number; reasons: string[] }>();

  const addScore = (productId: string, score: number, reason: string) => {
    const current = scores.get(productId) ?? { score: 0, reasons: [] };
    scores.set(productId, {
      score: current.score + score,
      reasons: [...current.reasons, reason],
    });
  };

  const { step1, step2, step3, step4 } = survey;

  // ── Step 1: Personal info scoring ───────────────────────────────────────────

  // Age-based scoring
  if (step1.ageGroup === 'over60') {
    addScore('double-x', 3, 'Người cao tuổi cần bổ sung đa vi chất toàn diện');
    addScore('cal-mag-d', 3, 'Người cao tuổi có nguy cơ loãng xương cao');
    addScore('omega-3', 3, 'Người cao tuổi cần hỗ trợ tim mạch và não bộ');
    addScore('coq10', 2, 'Người cao tuổi thường thiếu CoQ10 tự nhiên');
    addScore('vitamin-c', 1, 'Hỗ trợ miễn dịch cho người cao tuổi');
  } else if (step1.ageGroup === '46-60') {
    addScore('double-x', 2, 'Người trung niên cần bổ sung vi chất toàn diện');
    addScore('omega-3', 2, 'Hỗ trợ tim mạch giai đoạn trung niên');
    addScore('cal-mag-d', 2, 'Phòng ngừa loãng xương giai đoạn trung niên');
    addScore('coq10', 2, 'Hỗ trợ năng lượng và tim mạch');
  } else if (step1.ageGroup === '31-45') {
    addScore('double-x', 1, 'Bổ sung vi chất cho giai đoạn bận rộn');
    addScore('omega-3', 1, 'Phòng ngừa sớm nguy cơ tim mạch');
  }

  // Gender-based scoring
  if (step1.gender === 'female') {
    addScore('cal-mag-d', 2, 'Phụ nữ có nhu cầu canxi cao hơn để phòng loãng xương');
    addScore('iron-folic', 2, 'Phụ nữ có nhu cầu sắt cao hơn do kinh nguyệt');
    addScore('vitamin-c', 1, 'Vitamin C giúp hấp thu sắt tốt hơn cho phụ nữ');
  }

  // Activity level scoring
  if (step1.activityLevel === 'athlete' || step1.activityLevel === 'active') {
    addScore('plant-protein', 3, 'Người tập thể dục cường độ cao cần bổ sung protein');
    addScore('coq10', 2, 'Hỗ trợ năng lượng và hiệu suất tập luyện');
    addScore('double-x', 2, 'Người tập luyện mạnh cần nhiều vi chất hơn');
    addScore('omega-3', 1, 'Giảm viêm sau tập luyện');
  } else if (step1.activityLevel === 'sedentary') {
    addScore('fiber', 2, 'Người ít vận động cần thêm chất xơ');
    addScore('omega-3', 2, 'Người ít vận động có nguy cơ tim mạch cao hơn');
    addScore('vitamin-c', 1, 'Tăng cường miễn dịch cho lối sống ít vận động');
  }

  // Sleep quality scoring
  if (step1.sleepQuality === 'poor') {
    addScore('omega-3', 2, 'Omega-3 giúp cải thiện chất lượng giấc ngủ');
    addScore('double-x', 1, 'Vitamin B và Magie hỗ trợ giấc ngủ tốt hơn');
  }

  // BMI scoring
  if (step1.bmiRange === 'overweight' || step1.bmiRange === 'obese') {
    addScore('bodykey', 3, 'BodyKey là giải pháp quản lý cân nặng hiệu quả');
    addScore('fiber', 3, 'Chất xơ giúp kiểm soát cân nặng và cảm giác no');
    addScore('omega-3', 1, 'Omega-3 hỗ trợ chuyển hóa chất béo');
  } else if (step1.bmiRange === 'underweight') {
    addScore('plant-protein', 3, 'Cần bổ sung protein để tăng cân lành mạnh');
    addScore('double-x', 2, 'Đảm bảo dinh dưỡng đầy đủ cho cơ thể gầy');
  }

  // ── Step 2: Diet habits scoring ──────────────────────────────────────────────

  // Water intake
  if (step2.waterIntake === 'under1L') {
    addScore('fiber', 2, 'Uống nhiều nước hơn khi dùng chất xơ sẽ cải thiện tiêu hóa');
    addScore('fruits-veggies', 1, 'Hỗ trợ cân bằng dinh dưỡng khi uống ít nước');
  }

  // Dietary restrictions
  if (step2.dietaryRestrictions.includes('vegan') || step2.dietaryRestrictions.includes('vegetarian')) {
    addScore('plant-protein', 3, 'Người ăn chay cần bổ sung protein từ nguồn thực vật');
    addScore('iron-folic', 3, 'Người ăn chay dễ thiếu sắt');
    addScore('double-x', 2, 'Người ăn chay cần bổ sung vitamin B12 và khoáng chất');
    addScore('cal-mag-d', 2, 'Người ăn chay thuần cần bổ sung canxi và vitamin D');
    addScore('omega-3', 2, 'Người ăn chay có thể thiếu Omega-3 DHA/EPA');
  }

  if (step2.dietaryRestrictions.includes('dairy_free')) {
    addScore('cal-mag-d', 3, 'Người không dùng sữa cần bổ sung canxi riêng');
    addScore('vitamin-c', 1, 'Vitamin C giúp hấp thu canxi từ nguồn thực vật');
  }

  if (step2.dietaryRestrictions.includes('keto')) {
    addScore('omega-3', 2, 'Chế độ keto cần cân bằng chất béo tốt');
    addScore('double-x', 2, 'Chế độ keto có thể thiếu một số vi chất');
    addScore('cal-mag-d', 1, 'Bổ sung điện giải và khoáng chất cho chế độ keto');
  }

  // Meals per day
  if (step2.mealsPerDay === '1-2') {
    addScore('double-x', 2, 'Ít bữa ăn, cần bổ sung vi chất toàn diện hơn');
    addScore('plant-protein', 2, 'Bổ sung protein khi ăn ít bữa');
    addScore('bodykey', 2, 'BodyKey là giải pháp bữa ăn tiện lợi đủ dinh dưỡng');
  }

  // ── Step 3: Health goals scoring ─────────────────────────────────────────────

  for (const goal of step3.healthGoals) {
    switch (goal) {
      case 'weight_loss':
        addScore('bodykey', 4, 'BodyKey được thiết kế đặc biệt cho mục tiêu giảm cân');
        addScore('fiber', 3, 'Chất xơ hỗ trợ giảm cân bền vững');
        addScore('plant-protein', 2, 'Protein duy trì cơ bắp trong quá trình giảm cân');
        break;

      case 'muscle_gain':
        addScore('plant-protein', 4, 'Protein là nền tảng cho phát triển cơ bắp');
        addScore('double-x', 2, 'Vi chất hỗ trợ quá trình tổng hợp cơ bắp');
        addScore('coq10', 1, 'CoQ10 tăng hiệu suất tập luyện');
        break;

      case 'energy_vitality':
        addScore('double-x', 3, 'Double X cung cấp năng lượng toàn diện');
        addScore('coq10', 3, 'CoQ10 hỗ trợ sản xuất năng lượng tế bào trực tiếp');
        addScore('plant-protein', 2, 'Protein cung cấp năng lượng bền vững');
        break;

      case 'immunity':
        addScore('vitamin-c', 4, 'Vitamin C là trụ cột của hệ miễn dịch');
        addScore('bio-c-plus', 3, 'Bio C Plus với liều cao cho hệ miễn dịch mạnh');
        addScore('double-x', 2, 'Vi chất toàn diện hỗ trợ miễn dịch nhiều tầng');
        addScore('fruits-veggies', 2, 'Dưỡng chất thực vật tăng cường miễn dịch');
        break;

      case 'brain_focus':
        addScore('omega-3', 4, 'DHA trong Omega-3 là nhiên liệu cho não bộ');
        addScore('double-x', 2, 'Vitamin B-complex hỗ trợ chức năng thần kinh');
        addScore('coq10', 1, 'CoQ10 hỗ trợ năng lượng não bộ');
        break;

      case 'heart_health':
        addScore('omega-3', 4, 'Omega-3 là giải pháp hàng đầu cho tim mạch');
        addScore('garlic-heart', 3, 'Tỏi hỗ trợ cholesterol và huyết áp');
        addScore('coq10', 3, 'CoQ10 bảo vệ cơ tim');
        addScore('fruits-veggies', 2, 'Chất chống oxy hóa bảo vệ mạch máu');
        break;

      case 'bone_joint':
        addScore('cal-mag-d', 4, 'Cal Mag D là nền tảng cho xương chắc khỏe');
        addScore('omega-3', 2, 'Omega-3 giảm viêm khớp');
        addScore('vitamin-c', 1, 'Vitamin C hỗ trợ tổng hợp collagen cho khớp');
        break;

      case 'digestive_health':
        addScore('fiber', 4, 'Chất xơ là nền tảng cho tiêu hóa khỏe mạnh');
        addScore('fruits-veggies', 2, 'Enzyme và phytonutrient hỗ trợ tiêu hóa');
        addScore('plant-protein', 1, 'Protein thực vật dễ tiêu hóa hơn');
        break;

      case 'skin_beauty':
        addScore('vitamin-c', 4, 'Vitamin C kích thích tổng hợp collagen cho da');
        addScore('omega-3', 3, 'Omega-3 dưỡng ẩm da từ bên trong');
        addScore('fruits-veggies', 2, 'Chống oxy hóa ngăn lão hóa da');
        addScore('double-x', 1, 'Vi chất toàn diện nuôi dưỡng da');
        break;

      case 'stress_management':
        addScore('double-x', 3, 'Vitamin B-complex giúp cơ thể đối phó với stress');
        addScore('omega-3', 3, 'Omega-3 hỗ trợ sức khỏe tâm thần và giảm stress');
        addScore('vitamin-c', 2, 'Vitamin C bị tiêu hao khi stress');
        break;

      case 'healthy_aging':
        addScore('double-x', 4, 'Công thức toàn diện nhất cho lão hóa khỏe mạnh');
        addScore('coq10', 3, 'CoQ10 giảm dần theo tuổi, cần bổ sung');
        addScore('omega-3', 3, 'Omega-3 bảo vệ não và tim theo tuổi tác');
        addScore('fruits-veggies', 2, 'Chống oxy hóa ngăn lão hóa tế bào');
        break;

      case 'general_wellness':
        addScore('double-x', 3, 'Double X là nền tảng sức khỏe toàn diện');
        addScore('daily', 2, 'Nutrilite Daily cho nhu cầu cơ bản hàng ngày');
        addScore('fruits-veggies', 2, 'Bổ sung dưỡng chất thực vật mỗi ngày');
        break;

      case 'weight_gain':
        addScore('plant-protein', 4, 'Protein thực vật giúp tăng cân lành mạnh');
        addScore('double-x', 2, 'Đảm bảo vi chất đầy đủ cho cơ thể');
        break;
    }
  }

  // ── Step 4: Health symptoms and conditions ───────────────────────────────────

  for (const symptom of step4.healthSymptoms) {
    switch (symptom) {
      case 'fatigue':
        addScore('coq10', 3, 'CoQ10 trực tiếp tăng sản xuất năng lượng tế bào');
        addScore('double-x', 2, 'Thiếu vi chất là nguyên nhân phổ biến của mệt mỏi');
        addScore('plant-protein', 2, 'Protein không đủ gây mệt mỏi');
        addScore('iron-folic', 2, 'Thiếu máu là nguyên nhân mệt mỏi quan trọng');
        break;

      case 'poor_immunity':
        addScore('bio-c-plus', 4, 'Bio C Plus liều cao cho hệ miễn dịch suy giảm');
        addScore('vitamin-c', 3, 'Vitamin C tăng cường hệ miễn dịch');
        addScore('double-x', 2, 'Kẽm và Selenium trong Double X hỗ trợ miễn dịch');
        break;

      case 'digestive_issues':
        addScore('fiber', 4, 'Chất xơ khắc phục vấn đề tiêu hóa hiệu quả');
        addScore('fruits-veggies', 2, 'Enzyme từ rau củ hỗ trợ tiêu hóa');
        break;

      case 'joint_pain':
        addScore('omega-3', 4, 'Omega-3 giảm viêm và đau khớp');
        addScore('cal-mag-d', 3, 'Canxi và D hỗ trợ sức khỏe khớp');
        addScore('vitamin-c', 2, 'Vitamin C cần thiết để tổng hợp collagen khớp');
        break;

      case 'poor_sleep':
        addScore('omega-3', 2, 'Omega-3 cải thiện chất lượng giấc ngủ');
        addScore('double-x', 2, 'Magie trong Double X thư giãn cơ và cải thiện giấc ngủ');
        break;

      case 'stress_anxiety':
        addScore('omega-3', 3, 'Omega-3 hỗ trợ sức khỏe tâm thần, giảm lo âu');
        addScore('double-x', 2, 'Vitamin B-complex giúp hệ thần kinh chống stress');
        addScore('vitamin-c', 2, 'Vitamin C bị cạn kiệt khi căng thẳng');
        break;

      case 'skin_problems':
        addScore('vitamin-c', 3, 'Vitamin C tổng hợp collagen cải thiện da');
        addScore('omega-3', 3, 'Omega-3 dưỡng ẩm và chữa lành da');
        addScore('fruits-veggies', 2, 'Chống oxy hóa từ rau củ cải thiện da');
        break;

      case 'hair_loss':
        addScore('double-x', 3, 'Biotin và kẽm trong Double X hỗ trợ mái tóc');
        addScore('iron-folic', 3, 'Thiếu sắt là nguyên nhân phổ biến rụng tóc');
        addScore('plant-protein', 2, 'Tóc cần protein để phát triển khỏe mạnh');
        break;

      case 'poor_concentration':
        addScore('omega-3', 4, 'DHA nuôi dưỡng não bộ cải thiện tập trung');
        addScore('double-x', 2, 'B-complex và Sắt hỗ trợ chức năng nhận thức');
        addScore('coq10', 2, 'CoQ10 cung cấp năng lượng cho hoạt động não');
        break;

      case 'muscle_weakness':
        addScore('plant-protein', 4, 'Protein là vật liệu xây dựng cơ bắp');
        addScore('cal-mag-d', 3, 'Magie và Canxi hỗ trợ co cơ và chức năng cơ');
        addScore('double-x', 2, 'Vi chất toàn diện hỗ trợ sức mạnh cơ bắp');
        break;

      case 'weight_gain':
        addScore('bodykey', 3, 'BodyKey hỗ trợ quản lý cân nặng');
        addScore('fiber', 3, 'Chất xơ kiểm soát cảm giác thèm ăn');
        break;

      case 'frequent_illness':
        addScore('bio-c-plus', 4, 'Bio C Plus tăng sức đề kháng mạnh mẽ');
        addScore('vitamin-c', 3, 'Vitamin C giảm tần suất ốm bệnh');
        addScore('double-x', 2, 'Vi chất toàn diện tăng cường miễn dịch');
        break;

      case 'anemia':
        addScore('iron-folic', 5, 'Sắt và Axit Folic trực tiếp điều trị thiếu máu');
        addScore('vitamin-c', 2, 'Vitamin C tăng hấp thu sắt gấp đôi');
        addScore('double-x', 1, 'Bổ sung vi chất toàn diện hỗ trợ');
        break;
    }
  }

  // Special conditions
  for (const condition of step4.specialConditions) {
    switch (condition) {
      case 'pregnant':
        addScore('iron-folic', 5, 'Sắt và Axit Folic THIẾT YẾU trong thai kỳ');
        addScore('cal-mag-d', 4, 'Canxi và Vitamin D rất quan trọng cho mẹ và bé');
        addScore('omega-3', 3, 'DHA từ Omega-3 phát triển não thai nhi');
        addScore('double-x', 2, 'Bổ sung đa vi chất thiết yếu trong thai kỳ');
        break;

      case 'breastfeeding':
        addScore('double-x', 3, 'Mẹ cho con bú cần nhiều vi chất hơn');
        addScore('cal-mag-d', 3, 'Canxi quan trọng cho mẹ cho con bú');
        addScore('omega-3', 2, 'DHA truyền qua sữa mẹ giúp não bé phát triển');
        addScore('iron-folic', 2, 'Bổ sung sắt sau sinh');
        break;

      case 'diabetes':
        addScore('fiber', 5, 'Chất xơ THIẾT YẾU kiểm soát đường huyết cho người tiểu đường');
        addScore('double-x', 2, 'Vi chất đặc biệt quan trọng cho người tiểu đường');
        addScore('omega-3', 2, 'Bảo vệ tim mạch - biến chứng phổ biến của tiểu đường');
        break;

      case 'hypertension':
        addScore('omega-3', 4, 'Omega-3 giảm huyết áp tự nhiên');
        addScore('garlic-heart', 4, 'Tỏi nổi tiếng với tác dụng giảm huyết áp');
        addScore('cal-mag-d', 2, 'Magie hỗ trợ thư giãn mạch máu');
        break;

      case 'high_cholesterol':
        addScore('garlic-heart', 5, 'Tỏi hỗ trợ giảm cholesterol LDL hiệu quả');
        addScore('omega-3', 4, 'Omega-3 giảm triglyceride và cholesterol');
        addScore('fiber', 3, 'Chất xơ hòa tan giảm hấp thu cholesterol');
        addScore('coq10', 2, 'CoQ10 quan trọng cho người dùng thuốc statin');
        break;

      case 'heart_disease':
        addScore('omega-3', 5, 'Omega-3 là liệu pháp hàng đầu hỗ trợ tim mạch');
        addScore('coq10', 4, 'CoQ10 hỗ trợ chức năng tim trực tiếp');
        addScore('garlic-heart', 3, 'Tỏi bảo vệ hệ tim mạch');
        break;

      case 'osteoporosis':
        addScore('cal-mag-d', 5, 'Cal Mag D THIẾT YẾU cho người loãng xương');
        addScore('vitamin-c', 2, 'Vitamin C hỗ trợ tổng hợp collagen xương');
        addScore('double-x', 2, 'Vi chất toàn diện hỗ trợ sức khỏe xương');
        break;
    }
  }

  return scores;
}

export interface RecommendationResult {
  recommendations: ProductRecommendation[];
  profile: {
    primaryNeeds: string[];
    riskFactors: string[];
    strengthAreas: string[];
  };
}

export function generateRecommendations(survey: SurveyData): RecommendationResult {
  const scores = scoreProducts(survey);

  const recommendations: ProductRecommendation[] = [];

  scores.forEach(({ score, reasons }, productId) => {
    if (score > 0) {
      let priority: ProductRecommendation['priority'];
      if (score >= 8) priority = 'essential';
      else if (score >= 4) priority = 'recommended';
      else priority = 'optional';

      recommendations.push({ productId, score, priority, reasons });
    }
  });

  // Sort by score descending, limit to top 7
  recommendations.sort((a, b) => b.score - a.score);
  const topRecommendations = recommendations.slice(0, 7);

  // Always ensure there's at least one entry-level product if score is low
  const hasBasic = topRecommendations.some((r) => r.productId === 'daily' || r.productId === 'double-x');
  if (!hasBasic && topRecommendations.length < 7) {
    topRecommendations.push({
      productId: 'daily',
      score: 2,
      priority: 'optional',
      reasons: ['Nền tảng dinh dưỡng cơ bản hàng ngày'],
    });
  }

  // Build profile summary
  const primaryNeeds: string[] = [];
  const riskFactors: string[] = [];
  const strengthAreas: string[] = [];

  if (survey.step3.healthGoals.includes('weight_loss')) primaryNeeds.push('Giảm cân & kiểm soát trọng lượng');
  if (survey.step3.healthGoals.includes('energy_vitality')) primaryNeeds.push('Tăng năng lượng & sức sống');
  if (survey.step3.healthGoals.includes('immunity')) primaryNeeds.push('Tăng cường miễn dịch');
  if (survey.step3.healthGoals.includes('heart_health')) primaryNeeds.push('Bảo vệ tim mạch');
  if (survey.step3.healthGoals.includes('brain_focus')) primaryNeeds.push('Tăng cường tập trung');
  if (survey.step3.healthGoals.includes('skin_beauty')) primaryNeeds.push('Làm đẹp da từ bên trong');
  if (survey.step3.healthGoals.includes('bone_joint')) primaryNeeds.push('Xương khớp chắc khỏe');
  if (survey.step3.healthGoals.includes('digestive_health')) primaryNeeds.push('Cải thiện tiêu hóa');

  if (survey.step4.specialConditions.includes('diabetes')) riskFactors.push('Tiểu đường');
  if (survey.step4.specialConditions.includes('hypertension')) riskFactors.push('Huyết áp cao');
  if (survey.step4.specialConditions.includes('high_cholesterol')) riskFactors.push('Cholesterol cao');
  if (survey.step4.specialConditions.includes('heart_disease')) riskFactors.push('Bệnh tim mạch');
  if (survey.step4.specialConditions.includes('osteoporosis')) riskFactors.push('Loãng xương');
  if (survey.step1.bmiRange === 'overweight' || survey.step1.bmiRange === 'obese')
    riskFactors.push('Thừa cân');

  if (survey.step1.activityLevel === 'active' || survey.step1.activityLevel === 'athlete')
    strengthAreas.push('Lối sống năng động');
  if (survey.step1.sleepQuality === 'good') strengthAreas.push('Giấc ngủ tốt');
  if (survey.step2.waterIntake === 'over2L') strengthAreas.push('Uống đủ nước');
  if (survey.step2.mealsPerDay === '3' || survey.step2.mealsPerDay === '4-5')
    strengthAreas.push('Số bữa ăn đều đặn');

  return {
    recommendations: topRecommendations,
    profile: { primaryNeeds, riskFactors, strengthAreas },
  };
}

export function buildGeminiPrompt(survey: SurveyData, recommendations: ProductRecommendation[]): string {
  const ageLabels: Record<string, string> = {
    under18: 'Dưới 18 tuổi',
    '18-30': '18-30 tuổi',
    '31-45': '31-45 tuổi',
    '46-60': '46-60 tuổi',
    over60: 'Trên 60 tuổi',
  };
  const genderLabels: Record<string, string> = { male: 'Nam', female: 'Nữ', other: 'Khác' };
  const activityLabels: Record<string, string> = {
    sedentary: 'Ít vận động (văn phòng)',
    light: 'Vận động nhẹ',
    moderate: 'Vận động vừa phải',
    active: 'Vận động tích cực',
    athlete: 'Vận động viên/Tập luyện cường độ cao',
  };
  const bmiLabels: Record<string, string> = {
    underweight: 'Thiếu cân',
    normal: 'Bình thường',
    overweight: 'Thừa cân',
    obese: 'Béo phì',
  };

  const productNames: Record<string, string> = {
    'double-x': 'Nutrilite™ Double X™',
    'plant-protein': 'Nutrilite™ Bột Đạm Thực Vật',
    'cal-mag-d': 'Nutrilite™ Cal Mag D',
    'omega-3': 'Nutrilite™ Triple Omega-3',
    'vitamin-c': 'Nutrilite™ Vitamin C Extended Release',
    fiber: 'Nutrilite™ Bột Chất Xơ',
    bodykey: 'BodyKey™ Thức Uống Thay Thế Bữa Ăn',
    daily: 'Nutrilite™ Daily',
    'fruits-veggies': 'Nutrilite™ Rau Củ Quả Cô Đặc',
    'bio-c-plus': 'Nutrilite™ Bio C Plus',
    'iron-folic': 'Nutrilite™ Sắt & Axit Folic',
    'garlic-heart': 'Nutrilite™ Tỏi Chăm Sóc Tim Mạch',
    coq10: 'Nutrilite™ CoQ10',
    'kids-chewable': 'Nutrilite™ Vitamin Nhai Cho Trẻ Em',
  };

  const productList = recommendations
    .slice(0, 5)
    .map((r, i) => `${i + 1}. ${productNames[r.productId] || r.productId} (${r.reasons.slice(0, 2).join(', ')})`)
    .join('\n');

  return `Bạn là một chuyên gia dinh dưỡng cấp cao của Amway Việt Nam với hơn 15 năm kinh nghiệm tư vấn sức khỏe và dinh dưỡng. Hãy phân tích hồ sơ sức khỏe của khách hàng và đưa ra tư vấn chuyên sâu bằng tiếng Việt.

**THÔNG TIN KHÁCH HÀNG:**
- Tên: ${survey.step1.fullName || 'Khách hàng'}
- Độ tuổi: ${ageLabels[survey.step1.ageGroup]}
- Giới tính: ${genderLabels[survey.step1.gender]}
- Mức độ vận động: ${activityLabels[survey.step1.activityLevel]}
- Chỉ số BMI: ${bmiLabels[survey.step1.bmiRange]}
- Chất lượng giấc ngủ: ${survey.step1.sleepQuality === 'good' ? 'Tốt' : survey.step1.sleepQuality === 'fair' ? 'Trung bình' : 'Kém'}

**CHẾ ĐỘ ĂN UỐNG:**
- Số bữa ăn/ngày: ${survey.step2.mealsPerDay}
- Lượng nước uống: ${survey.step2.waterIntake === 'under1L' ? 'Dưới 1 lít' : survey.step2.waterIntake === '1-2L' ? '1-2 lít' : 'Trên 2 lít'}
- Hạn chế ăn uống: ${survey.step2.dietaryRestrictions.length > 0 ? survey.step2.dietaryRestrictions.join(', ') : 'Không có'}
${survey.step2.additionalNotes ? `- Ghi chú thêm: ${survey.step2.additionalNotes}` : ''}

**MỤC TIÊU SỨC KHỎE:**
${survey.step3.healthGoals.join(', ')}

**TRIỆU CHỨNG VÀ TÌNH TRẠNG:**
- Triệu chứng: ${survey.step4.healthSymptoms.join(', ') || 'Không có'}
- Tình trạng đặc biệt: ${survey.step4.specialConditions.join(', ') || 'Không có'}
${survey.step4.currentSupplements ? `- Thực phẩm bổ sung hiện tại: ${survey.step4.currentSupplements}` : ''}

**SẢN PHẨM NUTRILITE ĐỀ XUẤT:**
${productList}

**YÊU CẦU TƯ VẤN:**
Hãy viết một bản tư vấn dinh dưỡng chuyên nghiệp và ấm áp, bao gồm:

1. **Đánh giá tổng quan** (2-3 câu): Nhận xét về hồ sơ sức khỏe của khách hàng một cách chân thành

2. **Lý do đề xuất sản phẩm** (cho từng sản phẩm top 3-4): Giải thích tại sao sản phẩm này phù hợp với khách hàng cụ thể này, không phải giải thích chung chung

3. **Thực đơn gợi ý trong ngày** (đơn giản, thực tế với người Việt):
   - Sáng: [gợi ý + sản phẩm bổ sung buổi sáng]
   - Trưa: [gợi ý + sản phẩm bổ sung buổi trưa]
   - Tối: [gợi ý + sản phẩm bổ sung buổi tối]

4. **Lời khuyên lối sống** (2-3 điểm): Phù hợp với mục tiêu và hoàn cảnh cụ thể của khách hàng

5. **Lưu ý quan trọng**: Nhắc nhở về việc tham khảo bác sĩ nếu có tình trạng sức khỏe đặc biệt

Viết bằng tiếng Việt, giọng văn chuyên nghiệp nhưng thân thiện, như một người bạn chuyên gia đang nói chuyện trực tiếp với khách hàng. Giới hạn khoảng 400-500 từ.`;
}
