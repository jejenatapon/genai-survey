import React from 'react';
import { LikertRating, SurveyQuestion } from '../types/survey';
import { LIKERT_LEVELS } from '../data/surveyData';

interface LikertCardProps {
  question: SurveyQuestion;
  value?: LikertRating;
  onChange: (id: number, val: LikertRating) => void;
  index: number;
}

export const LikertCard: React.FC<LikertCardProps> = ({
  question,
  value,
  onChange,
  index,
}) => {
  return (
    <div
      id={`question-card-${question.id}`}
      className={`p-4 sm:p-5 rounded-xl border transition-all duration-200 ${
        value
          ? 'bg-white border-indigo-200/80 shadow-xs'
          : 'bg-white border-slate-200/90 hover:border-slate-300'
      }`}
    >
      {/* Question Header */}
      <div className="flex items-start gap-3 mb-4">
        <span
          className={`shrink-0 w-7 h-7 rounded-lg text-xs font-semibold flex items-center justify-center transition-colors ${
            value
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-100 text-slate-600'
          }`}
        >
          {question.id}
        </span>
        <div className="flex-1">
          <p className="text-sm sm:text-base font-medium text-slate-900 leading-snug">
            {question.text}
          </p>
        </div>
      </div>

      {/* 5-point Likert Choice Buttons */}
      <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
        {LIKERT_LEVELS.map((lvl) => {
          const isSelected = value === lvl.value;
          return (
            <button
              key={lvl.value}
              type="button"
              onClick={() => onChange(question.id, lvl.value as LikertRating)}
              className={`py-2 sm:py-2.5 px-1 sm:px-2 rounded-lg text-center transition-all cursor-pointer flex flex-col items-center justify-center border ${
                isSelected
                  ? 'border-indigo-600 bg-indigo-50/70 text-indigo-900 font-semibold ring-1 ring-indigo-600'
                  : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-600'
              }`}
            >
              <span className="text-base sm:text-lg mb-0.5" role="img" aria-label={lvl.label}>
                {lvl.emoji}
              </span>
              <span className="text-xs font-medium line-clamp-1">{lvl.value}</span>
              <span className="text-[10px] hidden md:block text-slate-500 mt-0.5 whitespace-nowrap overflow-hidden text-ellipsis max-w-full">
                {lvl.shortLabel}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
