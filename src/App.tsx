/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { DemographicData, LikertRating, SurveyResponsePayload } from './types/survey';
import { SURVEY_QUESTIONS } from './data/surveyData';
import {
  clearAllLocalResponses,
  clearDraft,
  getAllLocalResponses,
  getAppsScriptConfig,
  getDraft,
  saveDraft,
  submitSurvey,
} from './services/submissionService';
import { Navbar } from './components/Navbar';
import { CoverIntro } from './components/CoverIntro';
import { DemographicSection } from './components/DemographicSection';
import { FocusSurveyView } from './components/FocusSurveyView';
import { GridSurveyView } from './components/GridSurveyView';
import { SuggestionSection } from './components/SuggestionSection';
import { CompletionModal } from './components/CompletionModal';
import { AppsScriptModal } from './components/AppsScriptModal';
import { ResearcherDashboard } from './components/ResearcherDashboard';
import { LayoutGrid, Layers, Check, Database } from 'lucide-react';

type SurveyStep = 'cover' | 'demographic' | 'likert' | 'suggestions' | 'completed';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'survey' | 'dashboard'>('survey');
  const [currentStep, setCurrentStep] = useState<SurveyStep>('cover');
  const [viewMode, setViewMode] = useState<'focus' | 'grid'>('focus');
  const [currentSubIndex, setCurrentSubIndex] = useState(0);

  // Form states
  const [demographic, setDemographic] = useState<DemographicData>({
    gender: '',
    age: '',
    education: '',
    occupation: '',
    occupationOther: '',
    income: '',
  });
  const [answers, setAnswers] = useState<Record<number, LikertRating>>({});
  const [suggestions, setSuggestions] = useState<string>('');
  const [hasDraftState, setHasDraftState] = useState<boolean>(false);

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<{
    responseId: string;
    syncedToSheets: boolean;
    message: string;
  } | null>(null);

  // Apps Script modal & config
  const [isAppsScriptModalOpen, setIsAppsScriptModalOpen] = useState(false);
  const [appsScriptConfig, setAppsScriptConfig] = useState(getAppsScriptConfig());

  // Researcher responses
  const [responses, setResponses] = useState<SurveyResponsePayload[]>([]);

  // Load draft & responses on mount
  useEffect(() => {
    const draft = getDraft();
    if (draft && Object.keys(draft.answers || {}).length > 0) {
      setHasDraftState(true);
      setDemographic((prev) => ({ ...prev, ...(draft.demographic || {}) }));
      setAnswers(draft.answers || {});
      setSuggestions(draft.suggestions || '');
    }
    setResponses(getAllLocalResponses());
  }, []);

  // Auto-save draft on changes
  useEffect(() => {
    if (currentStep !== 'cover' && currentStep !== 'completed') {
      saveDraft(demographic, answers, suggestions);
    }
  }, [demographic, answers, suggestions, currentStep]);

  // Handle demographic changes
  const handleDemographicChange = (key: keyof DemographicData, value: string) => {
    setDemographic((prev) => ({ ...prev, [key]: value }));
  };

  // Check if demographic is complete
  const isDemographicComplete = useMemo(() => {
    if (!demographic.gender || !demographic.age || !demographic.education || !demographic.income) {
      return false;
    }
    if (!demographic.occupation) return false;
    if (demographic.occupation === 'อื่น ๆ' && !demographic.occupationOther?.trim()) {
      return false;
    }
    return true;
  }, [demographic]);

  // Handle answering Likert item
  const handleAnswerChange = useCallback((id: number, val: LikertRating) => {
    setAnswers((prev) => ({ ...prev, [id]: val }));
  }, []);

  // Handle bulk setting rating for a 5-question sub-dimension
  const handleBulkSetSub = useCallback((qIds: number[], val: LikertRating) => {
    setAnswers((prev) => {
      const next = { ...prev };
      qIds.forEach((id) => {
        next[id] = val;
      });
      return next;
    });
  }, []);

  // Submit survey
  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const result = await submitSurvey(demographic, answers, suggestions);
      setSubmissionResult({
        responseId: result.responseId,
        syncedToSheets: result.syncedToSheets,
        message: result.message,
      });
      setCurrentStep('completed');
      setResponses(getAllLocalResponses());
      setHasDraftState(false);
    } catch (e: any) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reset survey for a new entry
  const handleReset = () => {
    clearDraft();
    setDemographic({
      gender: '',
      age: '',
      education: '',
      occupation: '',
      occupationOther: '',
      income: '',
    });
    setAnswers({});
    setSuggestions('');
    setCurrentSubIndex(0);
    setCurrentStep('cover');
    setSubmissionResult(null);
    setHasDraftState(false);
  };

  // Clear researcher data
  const handleClearData = () => {
    if (window.confirm('คุณต้องการรีเซ็ตข้อมูลตัวอย่างทั้งหมดใช่หรือไม่?')) {
      clearAllLocalResponses();
      setResponses([]);
    }
  };

  const answeredCount = Object.keys(answers).length;
  const isSheetsConfigured = Boolean(
    appsScriptConfig.webAppUrl && appsScriptConfig.webAppUrl.trim().startsWith('http')
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Navbar with 3-zone contract */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        onOpenAppsScriptModal={() => setIsAppsScriptModalOpen(true)}
        isSheetsConfigured={isSheetsConfigured}
        answeredCount={answeredCount}
        totalQuestions={75}
      />

      {/* Main Container */}
      <main className="flex-1 pb-20">
        {currentTab === 'dashboard' ? (
          <ResearcherDashboard
            responses={responses}
            onClearData={handleClearData}
            onOpenAppsScript={() => setIsAppsScriptModalOpen(true)}
          />
        ) : (
          <>
            {currentStep === 'cover' && (
              <CoverIntro
                onStart={() => {
                  if (isDemographicComplete) {
                    setCurrentStep('likert');
                  } else {
                    setCurrentStep('demographic');
                  }
                }}
                hasDraft={hasDraftState}
                onClearDraft={handleReset}
                onOpenAppsScript={() => setIsAppsScriptModalOpen(true)}
                isSheetsConfigured={isSheetsConfigured}
              />
            )}

            {currentStep === 'demographic' && (
              <DemographicSection
                data={demographic}
                onChange={handleDemographicChange}
                onNext={() => setCurrentStep('likert')}
                isComplete={isDemographicComplete}
              />
            )}

            {currentStep === 'likert' && (
              <>
                {/* Floating View Mode Switcher */}
                <div className="max-w-3xl mx-auto px-4 pt-4 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 p-1 bg-white rounded-lg border border-slate-200 shadow-xs text-xs">
                    <button
                      type="button"
                      onClick={() => setViewMode('focus')}
                      className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                        viewMode === 'focus'
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>โหมดโฟกัสทีละหมวด (แนะนำ)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                        viewMode === 'grid'
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                      <span>โหมดแสดงภาพรวมทั้งหมด</span>
                    </button>
                  </div>

                  <span className="text-xs text-slate-500 font-medium hidden sm:inline">
                    บันทึกคำตอบอัตโนมัติ ✓
                  </span>
                </div>

                {viewMode === 'focus' ? (
                  <FocusSurveyView
                    currentSubIndex={currentSubIndex}
                    onSetSubIndex={setCurrentSubIndex}
                    answers={answers}
                    onAnswerChange={handleAnswerChange}
                    onBulkSetSub={handleBulkSetSub}
                    onGoToSuggestions={() => setCurrentStep('suggestions')}
                    onBackToDemographic={() => setCurrentStep('demographic')}
                  />
                ) : (
                  <GridSurveyView
                    answers={answers}
                    onAnswerChange={handleAnswerChange}
                    onGoToSuggestions={() => setCurrentStep('suggestions')}
                    onBackToDemographic={() => setCurrentStep('demographic')}
                    onBulkSetSub={handleBulkSetSub}
                  />
                )}
              </>
            )}

            {currentStep === 'suggestions' && (
              <SuggestionSection
                suggestions={suggestions}
                onSuggestionChange={setSuggestions}
                onSubmit={handleSubmit}
                onBack={() => setCurrentStep('likert')}
                isSubmitting={isSubmitting}
                demographic={demographic}
                answers={answers}
                isSheetsConfigured={isSheetsConfigured}
              />
            )}

            {currentStep === 'completed' && submissionResult && (
              <CompletionModal
                responseId={submissionResult.responseId}
                syncedToSheets={submissionResult.syncedToSheets}
                message={submissionResult.message}
                demographic={demographic}
                answers={answers}
                onReset={handleReset}
                onGoToDashboard={() => setCurrentTab('dashboard')}
              />
            )}
          </>
        )}
      </main>

      {/* Floating Bottom Helper in Likert Mode */}
      {currentTab === 'survey' && currentStep === 'likert' && (
        <div className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-slate-200 py-2.5 px-4 z-30 shadow-lg">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs">
              <div className="w-24 sm:w-36 h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-600 transition-all duration-300"
                  style={{ width: `${(answeredCount / 75) * 100}%` }}
                />
              </div>
              <span className="font-semibold text-slate-700 tabular-nums">
                {answeredCount}/75 ข้อ
              </span>
              <span className="text-slate-400 hidden sm:inline">
                ({Math.round((answeredCount / 75) * 100)}%)
              </span>
            </div>

            <div className="flex items-center gap-2">
              {answeredCount >= 75 ? (
                <button
                  type="button"
                  onClick={() => setCurrentStep('suggestions')}
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-medium flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>ตอบครบแล้ว ไปส่งแบบสอบถาม</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setCurrentStep('suggestions')}
                  className="px-3.5 py-1.5 text-slate-600 hover:text-slate-900 text-xs font-medium cursor-pointer"
                >
                  ข้ามไปสรุป ({answeredCount}/75)
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Google Apps Script Modal */}
      <AppsScriptModal
        isOpen={isAppsScriptModalOpen}
        onClose={() => setIsAppsScriptModalOpen(false)}
        onConfigUpdated={() => setAppsScriptConfig(getAppsScriptConfig())}
      />
    </div>
  );
}
