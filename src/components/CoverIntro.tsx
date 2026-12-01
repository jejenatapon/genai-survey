import React from 'react';
import { ArrowRight, ShieldCheck, Clock, Award, Sparkles } from 'lucide-react';
import { SURVEY_INTRO } from '../data/surveyData';

interface CoverIntroProps {
  onStart: () => void;
  hasDraft: boolean;
  onClearDraft: () => void;
}

export const CoverIntro: React.FC<CoverIntroProps> = ({
  onStart,
  hasDraft,
  onClearDraft,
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

          <p className="text-sm font-semibold tracking-wider text-indigo-600 uppercase mb-2">
            งานวิจัยเชิงวิชาการ · Academic Survey 2026
          </p>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 mb-5 leading-snug text-balance">
            {SURVEY_INTRO.topic}
          </h1>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 text-pretty">
            {SURVEY_INTRO.description}
          </p>

          {/* 3 Pillars from PDF */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 text-left">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-indigo-100 transition-colors">
              <span className="text-sm font-semibold text-indigo-600 block mb-1">ส่วนที่ 1</span>
              <h3 className="text-base font-bold text-slate-800 mb-1">ข้อมูลทั่วไป</h3>
              <p className="text-sm text-slate-600 leading-relaxed">เพศ อายุ การศึกษา อาชีพ และระดับรายได้</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-indigo-100 transition-colors">
              <span className="text-sm font-semibold text-teal-600 block mb-1">ส่วนที่ 2</span>
              <h3 className="text-base font-bold text-slate-800 mb-1">ข้อมูลความคิดเห็น</h3>
              <p className="text-sm text-slate-600 leading-relaxed">ประโยชน์ ความง่าย และการยอมรับ GenAI (75 ข้อ)</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-indigo-100 transition-colors">
              <span className="text-sm font-semibold text-violet-600 block mb-1">ส่วนที่ 3</span>
              <h3 className="text-base font-bold text-slate-800 mb-1">ข้อเสนอแนะ</h3>
              <p className="text-sm text-slate-600 leading-relaxed">ข้อเสนอแนะเพิ่มเติมเพื่อพัฒนาการทำงาน</p>
            </div>
          </div>

          {/* Trust & Engagement Features */}
          <div className="flex flex-wrap items-center justify-center gap-6 py-4 border-y border-slate-100 text-sm text-slate-600 mb-8">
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

          {/* CTA */}
          <div className="flex items-center justify-center">
            <button
              onClick={onStart}
              className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 text-base sm:text-lg cursor-pointer"
            >
              <span>{hasDraft ? 'ทำแบบสอบถามต่อ (บันทึกค้างไว้)' : 'เริ่มทำแบบสอบถาม'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {hasDraft && (
            <div className="mt-4 text-center">
              <button
                onClick={onClearDraft}
                className="text-sm text-slate-500 hover:text-rose-500 underline border-0 bg-transparent cursor-pointer"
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
