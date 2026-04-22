export type AgeGroup = 'under18' | '18-30' | '31-45' | '46-60' | 'over60';
export type Gender = 'male' | 'female' | 'other';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'athlete';
export type SleepQuality = 'good' | 'fair' | 'poor';
export type MealsPerDay = '1-2' | '3' | '4-5' | '6+';
export type WaterIntake = 'under1L' | '1-2L' | 'over2L';

export type DietaryRestriction =
  | 'vegetarian'
  | 'vegan'
  | 'gluten_free'
  | 'dairy_free'
  | 'keto'
  | 'paleo'
  | 'none';

export type HealthGoal =
  | 'weight_loss'
  | 'weight_gain'
  | 'muscle_gain'
  | 'energy_vitality'
  | 'immunity'
  | 'brain_focus'
  | 'heart_health'
  | 'bone_joint'
  | 'digestive_health'
  | 'skin_beauty'
  | 'stress_management'
  | 'healthy_aging'
  | 'general_wellness';

export type HealthSymptom =
  | 'fatigue'
  | 'poor_immunity'
  | 'digestive_issues'
  | 'joint_pain'
  | 'poor_sleep'
  | 'stress_anxiety'
  | 'skin_problems'
  | 'hair_loss'
  | 'poor_concentration'
  | 'muscle_weakness'
  | 'weight_gain'
  | 'frequent_illness'
  | 'anemia'
  | 'none';

export type SpecialCondition =
  | 'pregnant'
  | 'breastfeeding'
  | 'diabetes'
  | 'hypertension'
  | 'high_cholesterol'
  | 'heart_disease'
  | 'osteoporosis'
  | 'none';

export type BMIRange = 'underweight' | 'normal' | 'overweight' | 'obese';

export interface SurveyStep1 {
  fullName: string;
  ageGroup: AgeGroup;
  gender: Gender;
  activityLevel: ActivityLevel;
  sleepQuality: SleepQuality;
  bmiRange: BMIRange;
}

export interface SurveyStep2 {
  mealsPerDay: MealsPerDay;
  waterIntake: WaterIntake;
  dietaryRestrictions: DietaryRestriction[];
  additionalNotes: string;
}

export interface SurveyStep3 {
  healthGoals: HealthGoal[];
}

export interface SurveyStep4 {
  healthSymptoms: HealthSymptom[];
  specialConditions: SpecialCondition[];
  currentSupplements: string;
  doctorConsultation: boolean;
}

export interface SurveyData {
  step1: SurveyStep1;
  step2: SurveyStep2;
  step3: SurveyStep3;
  step4: SurveyStep4;
  completedAt: Date;
}

export interface ProductRecommendation {
  productId: string;
  score: number;
  priority: 'essential' | 'recommended' | 'optional';
  reasons: string[];
}
