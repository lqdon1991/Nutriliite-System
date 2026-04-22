import React, { createContext, useContext, useState } from 'react';
import type { SurveyData } from '../types/survey';
import type { RecommendationResult } from '../lib/nutritionEngine';

interface SurveyContextValue {
  surveyData: SurveyData | null;
  setSurveyData: (data: SurveyData) => void;
  recommendations: RecommendationResult | null;
  setRecommendations: (r: RecommendationResult) => void;
  aiConsultation: string;
  setAiConsultation: (text: string) => void;
  isGenerating: boolean;
  setIsGenerating: (v: boolean) => void;
}

const SurveyContext = createContext<SurveyContextValue | null>(null);

export function SurveyProvider({ children }: { children: React.ReactNode }) {
  const [surveyData, setSurveyData] = useState<SurveyData | null>(null);
  const [recommendations, setRecommendations] = useState<RecommendationResult | null>(null);
  const [aiConsultation, setAiConsultation] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  return (
    <SurveyContext.Provider
      value={{
        surveyData,
        setSurveyData,
        recommendations,
        setRecommendations,
        aiConsultation,
        setAiConsultation,
        isGenerating,
        setIsGenerating,
      }}
    >
      {children}
    </SurveyContext.Provider>
  );
}

export function useSurvey(): SurveyContextValue {
  const ctx = useContext(SurveyContext);
  if (!ctx) throw new Error('useSurvey must be used within SurveyProvider');
  return ctx;
}
