import React from 'react';
import { ArrowRight, ShieldCheck, Clock, Award, Sparkles, Database, Check } from 'lucide-react';
import { SURVEY_INTRO } from '../data/surveyData';

interface CoverIntroProps {
  onStart: () => void;
  hasDraft: boolean;
  onClearDraft: () => void;
  onOpenAppsScript: () => void;
  isSheetsConfigured: boolean;
}

export const CoverIntro: React.FC<CoverIntroProps> = ({
  onStart,
  hasDraft,
  onClearDraft,
  onOpenAppsScript,
  isSheetsConfigured,
}) => {
  return (
    <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6">
      {/* Research Badge Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 shadow-sm text-center relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-50 rounded-full blur-3xl pointer-events-none -z-0" />

        <div className="relative z-10 max-w-2xl mx-auto">
          {/* Institutional Emblem / Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-600 text-white shadow-md shadow-indigo-100 mb-6">
            <Sparkles className="w-8 h-8" />
          </div>

          <p className="text-xs font-semibold tracking-wider text-indigo-600 uppercase mb-2">
            งานวิจัยเชิงวิชาการ · Academic Survey 2026
          </p>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 mb-4 text-balance">
            {SURVEY_INTRO.topic}
          </h1>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8 text-pretty">
            {SURVEY_INTRO.description}
          </p>

          {/* 3 Pillars from PDF */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 text-left">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-indigo-100 transition-colors">
              <span className="text-xs font-semibold text-indigo-600 block mb-1">ส่วนที่ 1</span>
              <h3 className="text-sm font-bold text-slate-800 mb-1">ข้อมูลทั่วไป</h3>
              <p className="text-xs text-slate-500">เพศ อายุ การศึกษา อาชีพ และระดับรายได้</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-indigo-100 transition-colors">
              <span className="text-xs font-semibold text-teal-600 block mb-1">ส่วนที่ 2</span>
              <h3 className="text-sm font-bold text-slate-800 mb-1">ข้อมูลความคิดเห็น</h3>
              <p className="text-xs text-slate-500">ประโยชน์ ความง่าย และการยอมรับ GenAI (75 ข้อ)</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-indigo-100 transition-colors">
              <span className="text-xs font-semibold text-violet-600 block mb-1">ส่วนที่ 3</span>
              <h3 className="text-sm font-bold text-slate-800 mb-1">ข้อเสนอแนะ</h3>
              <p className="text-xs text-slate-500">ข้อเสนอแนะเพิ่มเติมเพื่อพัฒนาการทำงาน</p>
            </div>
          </div>

          {/* Trust & Engagement Features */}
          <div className="flex flex-wrap items-center justify-center gap-6 py-4 border-y border-slate-100 text-xs text-slate-600 mb-8">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>เก็บรักษาข้อมูลเป็นความลับ 100%</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>ใช้เวลาตอบประมาณ 4–6 นาที</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500 shrink-0" />
              <span>สรุป AI Persona เมื่อตอบเสร็จ</span>
            </div>
          </div>

          {/* CTA Group */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onStart}
              className="w-full sm:w-auto px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer"
            >
              <span>{hasDraft ? 'ทำแบบสอบถามต่อ (บันทึกค้างไว้)' : 'เริ่มทำแบบสอบถาม'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenAppsScript}
              className="w-full sm:w-auto px-6 py-3.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium rounded-xl transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
            >
              <Database className="w-4 h-4 text-slate-500" />
              <span>ตั้งค่า Google Sheets</span>
              {isSheetsConfigured ? (
                <span className="inline-flex items-center gap-1 text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md font-medium">
                  <Check className="w-3 h-3" /> เชื่อมแล้ว
                </span>
              ) : null}
            </button>
          </div>

          {hasDraft && (
            <div className="mt-4 text-center">
              <button
                onClick={onClearDraft}
                className="text-xs text-slate-400 hover:text-rose-500 underline border-0 bg-transparent cursor-pointer"
              >
                ล้างคำตอบที่บันทึกค้างไว้แล้วเริ่มใหม่
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
