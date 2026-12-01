import React from 'react';
import { Sparkles } from 'lucide-react';

interface NavbarProps {
  onGoHome: () => void;
  answeredCount: number;
  totalQuestions: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onGoHome,
  answeredCount,
  totalQuestions,
}) => {
  const percent = Math.round((answeredCount / totalQuestions) * 100);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onGoHome}
          className="text-left group cursor-pointer border-0 bg-transparent p-0"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-sm">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
              GenAI Research Survey
            </span>
          </div>
        </button>

        <div className="flex items-center gap-2 bg-slate-100 rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 shrink-0">
          <span className="hidden sm:inline">ความคืบหน้า</span>
          <span className="font-semibold text-indigo-600 tabular-nums">
            {answeredCount}/{totalQuestions}
          </span>
          <span className="text-slate-500">({percent}%)</span>
          <div className="w-16 h-2.5 bg-slate-200 rounded-full overflow-hidden ml-1">
            <div
              className="h-full bg-indigo-600 transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>
    </header>
  );
};
