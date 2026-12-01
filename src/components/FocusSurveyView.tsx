import React, { useMemo } from 'react';
import { LikertRating, SubDimension } from '../types/survey';
import { SURVEY_DIMENSIONS, SURVEY_QUESTIONS } from '../data/surveyData';
import { LikertCard } from './LikertCard';
import { ArrowLeft, ArrowRight, CheckCircle2, Zap, AlertCircle } from 'lucide-react';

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
    const list: {
      sub: SubDimension;
      dimensionTitle: string;
      dimensionNumber: number;
      subNumber: number;
    }[] = [];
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

  // First incomplete sub-dimension index (prevents skipping future unreached sections)
  const firstIncompleteSubIndex = useMemo(() => {
    const idx = allSubDimensions.findIndex((item) =>
      item.sub.questionIds.some((qId) => answers[qId] === undefined)
    );
    return idx === -1 ? allSubDimensions.length - 1 : idx;
  }, [allSubDimensions, answers]);

  // Missing questions in the current 5-question group
  const missingInCurrentGroup = useMemo(() => {
    return currentSub.questionIds.filter((id) => answers[id] === undefined);
  }, [currentSub, answers]);

  const isCurrentGroupComplete = missingInCurrentGroup.length === 0;
  const totalSubCount = allSubDimensions.length; // 15
  const isLastSub = currentSubIndex === totalSubCount - 1;

  // Total survey progress across all 75 questions
  const answeredTotal = Object.keys(answers).length;
  const isAll75Complete = answeredTotal >= 75;

  const handleGoToSub = (targetIdx: number) => {
    onSetSubIndex(targetIdx);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-3xl mx-auto py-6 px-4">
      {/* Top Breadcrumb & Step indicator */}
      <div className="flex items-center justify-between text-sm text-slate-600 mb-2.5">
        <div className="flex items-center gap-1.5 font-medium">
          <span className="text-indigo-600 font-semibold">
            ส่วนที่ 2 · ด้านที่ {currentItem.dimensionNumber}: {currentItem.dimensionTitle}
          </span>
        </div>
        <span className="tabular-nums font-semibold text-slate-700 shrink-0 ml-2">
          หมวดที่ {currentSubIndex + 1} / {totalSubCount}
        </span>
      </div>

      {/* Progress pill indicator bar (cannot skip past firstIncompleteSubIndex) */}
      <div className="grid grid-cols-15 gap-1 mb-6">
        {allSubDimensions.map((item, idx) => {
          const isDone = item.sub.questionIds.every((qId) => answers[qId] !== undefined);
          const isCurrent = idx === currentSubIndex;
          const isReachable = idx <= firstIncompleteSubIndex;
          return (
            <button
              key={item.sub.id}
              type="button"
              disabled={!isReachable}
              onClick={() => isReachable && handleGoToSub(idx)}
              title={
                isReachable
                  ? `${item.subNumber}. ${item.sub.title}`
                  : `กรุณาตอบหมวดที่ ${firstIncompleteSubIndex + 1} ให้ครบก่อน`
              }
              className={`h-2.5 rounded-full transition-all border-0 p-0 ${
                isCurrent
                  ? 'bg-indigo-600 ring-2 ring-indigo-200 cursor-pointer'
                  : isDone
                  ? 'bg-emerald-500 hover:bg-emerald-600 cursor-pointer'
                  : isReachable
                  ? 'bg-slate-300 hover:bg-slate-400 cursor-pointer'
                  : 'bg-slate-200 cursor-not-allowed opacity-60'
              }`}
            />
          );
        })}
      </div>

      {/* Sub-Dimension Title Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 mb-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded">
              หัวข้อย่อย {currentSubIndex + 1}/15 (5 ข้อ)
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-2 leading-snug">
              {currentSub.title}
            </h2>
          </div>

          {/* Quick-fill helper */}
          <div className="flex items-center gap-1.5 shrink-0 bg-slate-50 p-2 rounded-lg border border-slate-100">
            <span className="text-xs text-slate-600 hidden sm:inline px-1">ตั้งค่าพร้อมกัน:</span>
            {[3, 4, 5].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => onBulkSetSub(currentSub.questionIds, val as LikertRating)}
                className="px-3 py-1.5 text-sm font-medium rounded border border-slate-200 bg-white hover:bg-indigo-50 hover:border-indigo-200 text-slate-700 transition-colors cursor-pointer"
                title={`เลือกคะแนน ${val} ให้ทั้ง 5 ข้อในหมวดนี้`}
              >
                {val} ★
              </button>
            ))}
          </div>
        </div>

        {/* Clear readable legend especially helpful on mobile */}
        <div className="mt-4 pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-600 flex flex-wrap gap-x-4 gap-y-1">
          <span><strong>5</strong> = เห็นด้วยอย่างยิ่ง</span>
          <span><strong>4</strong> = เห็นด้วย</span>
          <span><strong>3</strong> = ปานกลาง</span>
          <span><strong>2</strong> = ไม่เห็นด้วย</span>
          <span><strong>1</strong> = ไม่เห็นด้วยอย่างยิ่ง</span>
        </div>
      </div>

      {/* List of 5 Questions in this Sub-dimension */}
      <div className="space-y-4 mb-6">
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

      {/* Validation Notice when current group or earlier groups are incomplete */}
      {!isCurrentGroupComplete && (
        <div className="mb-5 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-sm flex items-center gap-2.5">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
          <span>
            กรุณาตอบคำถามให้ครบทั้ง 5 ข้อในหมวดนี้ก่อนไปต่อ (ยังเหลือข้อที่{' '}
            <strong className="font-semibold">{missingInCurrentGroup.join(', ')}</strong>)
          </span>
        </div>
      )}

      {isLastSub && isCurrentGroupComplete && !isAll75Complete && (
        <div className="mb-5 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
            <span>
              ยังเหลือคำถามในหมวดก่อนหน้าที่ยังไม่ได้ตอบ (ตอบแล้ว {answeredTotal}/75 ข้อ)
            </span>
          </div>
          <button
            type="button"
            onClick={() => handleGoToSub(firstIncompleteSubIndex)}
            className="px-3.5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-medium text-sm cursor-pointer shrink-0"
          >
            ไปยังหมวดที่ยังไม่ครบ (หมวด {firstIncompleteSubIndex + 1})
          </button>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
        <button
          type="button"
          onClick={() => {
            if (currentSubIndex > 0) {
              handleGoToSub(currentSubIndex - 1);
            } else {
              onBackToDemographic();
            }
          }}
          className="px-4 py-3 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg text-sm sm:text-base font-medium transition-colors cursor-pointer flex items-center gap-2 border border-slate-200"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{currentSubIndex === 0 ? 'ย้อนกลับส่วนที่ 1' : 'หมวดก่อนหน้า'}</span>
        </button>

        {isLastSub ? (
          <button
            type="button"
            disabled={!isAll75Complete}
            onClick={onGoToSuggestions}
            className={`px-6 py-3 rounded-lg text-sm sm:text-base font-medium transition-all flex items-center gap-2 shadow-sm ${
              isAll75Complete
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <span>ไปส่วนที่ 3 (ข้อเสนอแนะ)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            disabled={!isCurrentGroupComplete}
            onClick={() => handleGoToSub(currentSubIndex + 1)}
            className={`px-6 py-3 rounded-lg text-sm sm:text-base font-medium transition-all flex items-center gap-2 shadow-sm ${
              isCurrentGroupComplete
                ? 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow cursor-pointer'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <span>หมวดถัดไป ({currentSubIndex + 2}/15)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Encouraging milestone message */}
      {answeredTotal >= 25 && answeredTotal < 50 && (
        <div className="mt-6 p-3.5 rounded-xl bg-teal-50 border border-teal-100 text-teal-800 text-sm flex items-center gap-2">
          <Zap className="w-5 h-5 text-teal-600 shrink-0" />
          <span>ผ่านหมวดที่ 1 (การรับรู้ประโยชน์) ครบ 25 ข้อแล้ว! ทำต่อไปอีกนิดกำลังจะถึงครึ่งทางแล้วครับ</span>
        </div>
      )}
      {answeredTotal >= 50 && (
        <div className="mt-6 p-3.5 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-800 text-sm flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0" />
          <span>ยอดเยี่ยมมาก! ตอบครบ 50 ข้อแล้ว เหลือหมวดสุดท้าย (การยอมรับเทคโนโลยี) เท่านั้น</span>
        </div>
      )}
    </div>
  );
};
