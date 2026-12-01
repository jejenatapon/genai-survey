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
}) => {
  return (
    <div
      id={`question-card-${question.id}`}
      className={`p-4 sm:p-6 rounded-xl border transition-all duration-200 ${
        value
          ? 'bg-white border-indigo-200/80 shadow-xs'
          : 'bg-white border-slate-200/90 hover:border-slate-300'
      }`}
    >
      {/* Question Header */}
      <div className="flex items-start gap-3.5 mb-4">
        <span
          className={`shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-lg text-sm sm:text-base font-semibold flex items-center justify-center transition-colors ${
            value
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-100 text-slate-700'
          }`}
        >
          {question.id}
        </span>
        <div className="flex-1 pt-0.5">
          <p className="text-base sm:text-lg font-medium text-slate-900 leading-relaxed">
            {question.text}
          </p>
        </div>
      </div>

      {/* 5-point Likert Choice Buttons */}
      <div className="grid grid-cols-5 gap-1.5 sm:gap-2.5">
        {LIKERT_LEVELS.map((lvl) => {
          const isSelected = value === lvl.value;
          return (
            <button
              key={lvl.value}
              type="button"
              onClick={() => onChange(question.id, lvl.value as LikertRating)}
              className={`py-2.5 sm:py-3 px-1 sm:px-2 rounded-lg text-center transition-all cursor-pointer flex flex-col items-center justify-center border ${
                isSelected
                  ? 'border-indigo-600 bg-indigo-50/70 text-indigo-900 font-semibold ring-1 ring-indigo-600'
                  : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700'
              }`}
            >
              <span className="text-xl sm:text-2xl mb-1" role="img" aria-label={lvl.label}>
                {lvl.emoji}
              </span>
              <span className="text-sm sm:text-base font-bold line-clamp-1">{lvl.value}</span>
              <span className="text-xs hidden sm:block text-slate-600 mt-0.5 leading-tight px-0.5">
                {lvl.shortLabel}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
