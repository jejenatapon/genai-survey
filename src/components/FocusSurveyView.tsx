import React, { useMemo } from 'react';
import { LikertRating, SubDimension } from '../types/survey';
import { SURVEY_DIMENSIONS, SURVEY_QUESTIONS } from '../data/surveyData';
import { LikertCard } from './LikertCard';
import { ArrowLeft, ArrowRight, CheckCircle2, Zap } from 'lucide-react';

interface FocusSurveyViewProps {
  currentSubIndex: number;
  onSetSubIndex: (idx: number) => void;
  answers: Record<number, LikertRating>;
  onAnswerChange: (id: number, val: LikertRating) => void;
  onBulkSetSub: (qIds: number[], val: LikertRating) => void;
  onGoToSuggestions: () => void;
  onBackToDemographic: () => void;
}

export const FocusSurveyView: React.FC<FocusSurveyViewProps> = ({
  currentSubIndex,
  onSetSubIndex,
  answers,
  onAnswerChange,
  onBulkSetSub,
  onGoToSuggestions,
  onBackToDemographic,
}) => {
  // Flatten all 15 sub-dimensions
  const allSubDimensions: {
    sub: SubDimension;
    dimensionTitle: string;
    dimensionNumber: number;
    subNumber: number;
  }[] = useMemo(() => {
    const list: any[] = [];
    let count = 1;
    SURVEY_DIMENSIONS.forEach((dim) => {
      dim.subDimensions.forEach((sub) => {
        list.push({
          sub,
          dimensionTitle: dim.title,
          dimensionNumber: dim.number,
          subNumber: count++,
        });
      });
    });
    return list;
  }, []);

  const currentItem = allSubDimensions[currentSubIndex] || allSubDimensions[0];
  const currentSub = currentItem.sub;

  const currentQuestions = useMemo(() => {
    return currentSub.questionIds.map((id) => SURVEY_QUESTIONS.find((q) => q.id === id)!);
  }, [currentSub]);

  // Check if current 5 questions are complete
  const isCurrentGroupComplete = currentSub.questionIds.every((id) => answers[id] !== undefined);
  const totalSubCount = allSubDimensions.length; // 15
  const isLastSub = currentSubIndex === totalSubCount - 1;

  // Total survey progress
  const answeredTotal = Object.keys(answers).length;

  return (
    <div className="max-w-3xl mx-auto py-6 px-4">
      {/* Top Breadcrumb & Step indicator */}
      <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
        <div className="flex items-center gap-1.5 font-medium">
          <span className="text-indigo-600 font-semibold">
            ส่วนที่ 2 · ด้านที่ {currentItem.dimensionNumber}: {currentItem.dimensionTitle}
          </span>
        </div>
        <span className="tabular-nums font-semibold text-slate-700">
          หมวดที่ {currentSubIndex + 1} จาก {totalSubCount}
        </span>
      </div>

      {/* Progress pill indicator bar */}
      <div className="grid grid-cols-15 gap-1 mb-6">
        {allSubDimensions.map((item, idx) => {
          const isDone = item.sub.questionIds.every((qId) => answers[qId] !== undefined);
          const isCurrent = idx === currentSubIndex;
          return (
            <button
              key={item.sub.id}
              type="button"
              onClick={() => onSetSubIndex(idx)}
              title={`${item.subNumber}. ${item.sub.title}`}
              className={`h-2 rounded-full transition-all cursor-pointer border-0 p-0 ${
                isCurrent
                  ? 'bg-indigo-600 ring-2 ring-indigo-200'
                  : isDone
                  ? 'bg-emerald-500'
                  : 'bg-slate-200 hover:bg-slate-300'
              }`}
            />
          );
        })}
      </div>

      {/* Sub-Dimension Title Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 mb-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
              หัวข้อย่อย {currentSubIndex + 1}/15 (5 ข้อ)
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1.5">
              {currentSub.title}
            </h2>
          </div>

          {/* Quick-fill helper */}
          <div className="flex items-center gap-1.5 shrink-0 bg-slate-50 p-1.5 rounded-lg border border-slate-100">
            <span className="text-[11px] text-slate-500 hidden sm:inline px-1">ตั้งค่าพร้อมกัน:</span>
            {[3, 4, 5].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => onBulkSetSub(currentSub.questionIds, val as LikertRating)}
                className="px-2.5 py-1 text-xs font-medium rounded border border-slate-200 bg-white hover:bg-indigo-50 hover:border-indigo-200 text-slate-700 transition-colors cursor-pointer"
                title={`เลือกคะแนน ${val} ให้ทั้ง 5 ข้อในหมวดนี้`}
              >
                {val} ★
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* List of 5 Questions in this Sub-dimension */}
      <div className="space-y-3.5 mb-8">
        {currentQuestions.map((q, idx) => (
          <LikertCard
            key={q.id}
            question={q}
            value={answers[q.id]}
            onChange={onAnswerChange}
            index={idx}
          />
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
        <button
          type="button"
          onClick={() => {
            if (currentSubIndex > 0) {
              onSetSubIndex(currentSubIndex - 1);
            } else {
              onBackToDemographic();
            }
          }}
          className="px-4 py-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg text-sm font-medium transition-colors cursor-pointer flex items-center gap-2 border border-slate-200"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{currentSubIndex === 0 ? 'ย้อนกลับส่วนที่ 1' : 'หมวดก่อนหน้า'}</span>
        </button>

        {isLastSub ? (
          <button
            type="button"
            onClick={onGoToSuggestions}
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium shadow-sm transition-all cursor-pointer flex items-center gap-2"
          >
            <span>ไปส่วนที่ 3 (ข้อเสนอแนะ)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onSetSubIndex(currentSubIndex + 1)}
            className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer flex items-center gap-2 shadow-sm ${
              isCurrentGroupComplete
                ? 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow'
                : 'bg-slate-800 text-white hover:bg-slate-700'
            }`}
          >
            <span>หมวดถัดไป ({currentSubIndex + 2}/15)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Encouraging milestone message */}
      {answeredTotal >= 25 && answeredTotal < 50 && (
        <div className="mt-6 p-3 rounded-xl bg-teal-50 border border-teal-100 text-teal-800 text-xs flex items-center gap-2">
          <Zap className="w-4 h-4 text-teal-600 shrink-0" />
          <span>ผ่านหมวดที่ 1 (การรับรู้ประโยชน์) ครบ 25 ข้อแล้ว! ทำต่อไปอีกนิดกำลังจะถึงครึ่งทางแล้วครับ</span>
        </div>
      )}
      {answeredTotal >= 50 && (
        <div className="mt-6 p-3 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-800 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
          <span>ยอดเยี่ยมมาก! ตอบครบ 50 ข้อแล้ว เหลือหมวดสุดท้าย (การยอมรับเทคโนโลยี) เท่านั้น</span>
        </div>
      )}
    </div>
  );
};
