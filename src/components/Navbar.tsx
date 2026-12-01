import React from 'react';
import { Database, BarChart3, Sparkles, CheckCircle2 } from 'lucide-react';

interface NavbarProps {
  currentTab: 'survey' | 'dashboard';
  setCurrentTab: (tab: 'survey' | 'dashboard') => void;
  onOpenAppsScriptModal: () => void;
  isSheetsConfigured: boolean;
  answeredCount: number;
  totalQuestions: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  onOpenAppsScriptModal,
  isSheetsConfigured,
  answeredCount,
  totalQuestions,
}) => {
  const percent = Math.round((answeredCount / totalQuestions) * 100);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text wordmark */}
        <button
          onClick={() => setCurrentTab('survey')}
          className="text-left group cursor-pointer border-0 bg-transparent p-0"
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-sm">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
              GenAI Research Survey
            </span>
          </div>
        </button>

        {/* Zone 2: 4 nav links with clean typography */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <button
            onClick={() => setCurrentTab('survey')}
            className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 border-0 bg-transparent cursor-pointer ${
              currentTab === 'survey' ? 'text-indigo-600 font-semibold' : ''
            }`}
          >
            แบบสอบถาม
          </button>

          <button
            onClick={onOpenAppsScriptModal}
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 border-0 bg-transparent cursor-pointer flex items-center gap-1.5"
          >
            <Database className="w-4 h-4 text-slate-400" />
            <span>เชื่อมต่อ Google Sheets</span>
            {isSheetsConfigured && (
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" title="เชื่อมต่อแล้ว" />
            )}
          </button>

          <button
            onClick={() => setCurrentTab('dashboard')}
            className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 border-0 bg-transparent cursor-pointer flex items-center gap-1.5 ${
              currentTab === 'dashboard' ? 'text-indigo-600 font-semibold' : ''
            }`}
          >
            <BarChart3 className="w-4 h-4 text-slate-400" />
            <span>แดชบอร์ดสถิติวิจัย</span>
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          {currentTab === 'survey' ? (
            <div className="flex items-center gap-2 bg-slate-100 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-700">
              <span className="hidden sm:inline">ความคืบหน้า</span>
              <span className="font-semibold text-indigo-600 tabular-nums">
                {answeredCount}/{totalQuestions}
              </span>
              <span className="text-slate-400">({percent}%)</span>
              <div className="w-14 h-2 bg-slate-200 rounded-full overflow-hidden ml-1">
                <div
                  className="h-full bg-indigo-600 transition-all duration-300"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          ) : (
            <button
              onClick={() => setCurrentTab('survey')}
              className="px-4 py-2 text-xs font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 shadow-sm"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>กลับสู่แบบสอบถาม</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
