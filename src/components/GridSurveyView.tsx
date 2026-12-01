import React, { useState, useMemo } from 'react';
import { LikertRating } from '../types/survey';
import { SURVEY_DIMENSIONS, SURVEY_QUESTIONS } from '../data/surveyData';
import { LikertCard } from './LikertCard';
import { ChevronDown, ChevronUp, ArrowRight, ArrowLeft, AlertCircle } from 'lucide-react';

interface GridSurveyViewProps {
  answers: Record<number, LikertRating>;
  onAnswerChange: (id: number, val: LikertRating) => void;
  onGoToSuggestions: () => void;
  onBackToDemographic: () => void;
  onBulkSetSub: (qIds: number[], val: LikertRating) => void;
}

export const GridSurveyView: React.FC<GridSurveyViewProps> = ({
  answers,
  onAnswerChange,
  onGoToSuggestions,
  onBackToDemographic,
  onBulkSetSub,
}) => {
  const [collapsedDims, setCollapsedDims] = useState<Record<string, boolean>>({});

  const toggleDim = (dimId: string) => {
    setCollapsedDims((prev) => ({ ...prev, [dimId]: !prev[dimId] }));
  };

  const missingQuestionIds = useMemo(() => {
    return SURVEY_QUESTIONS.filter((q) => answers[q.id] === undefined).map((q) => q.id);
  }, [answers]);

  const answeredCount = 75 - missingQuestionIds.length;
  const isAllAnswered = missingQuestionIds.length === 0;

  const scrollToQuestion = (qId: number) => {
    const q = SURVEY_QUESTIONS.find((item) => item.id === qId);
    if (q && collapsedDims[q.dimensionId]) {
      setCollapsedDims((prev) => ({ ...prev, [q.dimensionId]: false }));
    }
    setTimeout(() => {
      const el = document.getElementById(`question-card-${qId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
  };

  return (
    <div className="max-w-4xl mx-auto py-6 px-4">
      {/* Intro header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-sm font-semibold text-indigo-600 uppercase tracking-wide">ส่วนที่ 2 จาก 3</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            ข้อมูลความคิดเห็นต่อ Generative AI (ข้อ 1 - 75)
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-1">
            ระดับคะแนน: 5 = เห็นด้วยอย่างยิ่ง, 4 = เห็นด้วย, 3 = ปานกลาง, 2 = ไม่เห็นด้วย, 1 = ไม่เห็นด้วยอย่างยิ่ง
          </p>
        </div>

        {/* Quick jump */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-sm text-slate-500">ข้ามไปด้าน:</span>
          {SURVEY_DIMENSIONS.map((dim) => (
            <a
              key={dim.id}
              href={`#dim-${dim.id}`}
              className="px-3 py-1.5 text-sm font-medium rounded border border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
            >
              ด้านที่ {dim.number}
            </a>
          ))}
        </div>
      </div>

      {/* 3 Main Dimensions */}
      <div className="space-y-8">
        {SURVEY_DIMENSIONS.map((dim) => {
          const isCollapsed = !!collapsedDims[dim.id];
          const dimQuestionIds = dim.subDimensions.flatMap((s) => s.questionIds);
          const dimAnswered = dimQuestionIds.filter((id) => answers[id] !== undefined).length;
          const isDimComplete = dimAnswered === dimQuestionIds.length;

          return (
            <div
              key={dim.id}
              id={`dim-${dim.id}`}
              className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden scroll-mt-20"
            >
              {/* Dimension Section Header */}
              <div
                onClick={() => toggleDim(dim.id)}
                className="p-5 bg-slate-50/80 border-b border-slate-200 flex items-center justify-between cursor-pointer hover:bg-slate-100/70 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded">
                      ด้านที่ {dim.number}
                    </span>
                    <span className="text-sm text-slate-600">
                      ตอบแล้ว {dimAnswered}/{dimQuestionIds.length} ข้อ
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mt-1.5">{dim.title}</h3>
                  <p className="text-sm text-slate-600 mt-0.5">{dim.description}</p>
                </div>

                <div className="flex items-center gap-3">
                  {isDimComplete && (
                    <span className="hidden sm:inline-flex text-sm font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-md">
                      ครบแล้ว ✓
                    </span>
                  )}
                  {isCollapsed ? (
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                  ) : (
                    <ChevronUp className="w-5 h-5 text-slate-400" />
                  )}
                </div>
              </div>

              {/* Sub-dimensions within this dimension */}
              {!isCollapsed && (
                <div className="p-5 space-y-6">
                  {dim.subDimensions.map((sub) => {
                    const subQuestions = sub.questionIds.map(
                      (id) => SURVEY_QUESTIONS.find((q) => q.id === id)!
                    );
                    return (
                      <div key={sub.id} className="pt-2">
                        <div className="flex items-center justify-between mb-3 pb-1.5 border-b border-slate-100">
                          <h4 className="text-base sm:text-lg font-bold text-slate-800">{sub.title}</h4>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs text-slate-500 mr-1 hidden sm:inline">ตั้งค่าทั้ง 5 ข้อ:</span>
                            {[3, 4, 5].map((val) => (
                              <button
                                key={val}
                                type="button"
                                onClick={() => onBulkSetSub(sub.questionIds, val as LikertRating)}
                                className="px-2.5 py-1 text-xs font-medium rounded border border-slate-200 bg-white hover:bg-indigo-50 text-slate-700 cursor-pointer"
                              >
                                {val}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-4">
                          {subQuestions.map((q, idx) => (
                            <LikertCard
                              key={q.id}
                              question={q}
                              value={answers[q.id]}
                              onChange={onAnswerChange}
                              index={idx}
                            />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Missing Questions Jump Bar */}
      {!isAllAnswered && (
        <div className="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm">
          <div className="flex items-center gap-2 font-semibold mb-2.5">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
            <span>
              กรุณาตอบคำถามให้ครบทั้ง 75 ข้อก่อนไปส่วนที่ 3 (ยังเหลืออีก {missingQuestionIds.length} ข้อ — คลิกหมายเลขเพื่อข้ามไปยังข้อนั้น)
            </span>
          </div>
          <div className="flex flex-wrap gap-2 max-h-28 overflow-y-auto">
            {missingQuestionIds.map((qId) => (
              <button
                key={qId}
                type="button"
                onClick={() => scrollToQuestion(qId)}
                className="px-2.5 py-1 rounded bg-white border border-amber-300 hover:bg-amber-100 text-amber-800 font-mono text-xs cursor-pointer"
              >
                ข้อ {qId}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-200">
        <button
          type="button"
          onClick={onBackToDemographic}
          className="px-4 py-3 text-slate-700 hover:text-slate-900 rounded-lg text-sm sm:text-base font-medium transition-colors cursor-pointer flex items-center gap-2 border border-slate-200"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ย้อนกลับไปส่วนที่ 1</span>
        </button>

        <button
          type="button"
          disabled={!isAllAnswered}
          onClick={onGoToSuggestions}
          className={`px-8 py-3.5 rounded-xl text-sm sm:text-base font-medium transition-all flex items-center gap-2 shadow-sm ${
            isAllAnswered
              ? 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow cursor-pointer'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          <span>
            {isAllAnswered
              ? 'ไปส่วนที่ 3 (ข้อเสนอแนะ) ✓'
              : `กรุณาตอบให้ครบ (${answeredCount}/75)`}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
