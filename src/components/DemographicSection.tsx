import React from 'react';
import { DemographicData } from '../types/survey';
import { DEMOGRAPHIC_OPTIONS } from '../data/surveyData';
import { Check, User, Calendar, GraduationCap, Briefcase, DollarSign } from 'lucide-react';

interface DemographicSectionProps {
  data: DemographicData;
  onChange: (key: keyof DemographicData, value: string) => void;
  onNext: () => void;
  isComplete: boolean;
}

export const DemographicSection: React.FC<DemographicSectionProps> = ({
  data,
  onChange,
  onNext,
  isComplete,
}) => {
  return (
    <div className="max-w-3xl mx-auto py-6 px-4">
      <div className="mb-6">
        <span className="text-sm font-semibold text-indigo-600 uppercase tracking-wide">ส่วนที่ 1 จาก 3</span>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">ข้อมูลทั่วไปของผู้ตอบแบบสอบถาม</h2>
        <p className="text-slate-600 text-base mt-1.5">
          คำชี้แจง: โปรดเลือกข้อความที่ตรงกับข้อมูลของท่านตามความเป็นจริง
        </p>
      </div>

      <div className="space-y-6">
        {/* 1. เพศ */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-xs">
          <label className="flex items-center gap-2 text-base sm:text-lg font-semibold text-slate-900 mb-3.5">
            <User className="w-5 h-5 text-indigo-600" />
            <span>1. เพศ</span>
            <span className="text-rose-500">*</span>
          </label>
          <div className="grid grid-cols-3 gap-3">
            {DEMOGRAPHIC_OPTIONS.gender.map((opt) => {
              const selected = data.gender === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onChange('gender', opt.value)}
                  className={`py-3.5 px-4 rounded-lg text-base font-medium border text-center transition-all cursor-pointer flex items-center justify-center gap-2 ${
                    selected
                      ? 'border-indigo-600 bg-indigo-50/50 text-indigo-900 shadow-xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span>{opt.label}</span>
                  {selected && <Check className="w-4 h-4 text-indigo-600 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. อายุ */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-xs">
          <label className="flex items-center gap-2 text-base sm:text-lg font-semibold text-slate-900 mb-3.5">
            <Calendar className="w-5 h-5 text-indigo-600" />
            <span>2. อายุ</span>
            <span className="text-rose-500">*</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {DEMOGRAPHIC_OPTIONS.age.map((opt) => {
              const selected = data.age === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onChange('age', opt.value)}
                  className={`py-3.5 px-3 rounded-lg text-base font-medium border text-center transition-all cursor-pointer flex items-center justify-center gap-2 ${
                    selected
                      ? 'border-indigo-600 bg-indigo-50/50 text-indigo-900 shadow-xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span>{opt.label}</span>
                  {selected && <Check className="w-4 h-4 text-indigo-600 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. ระดับการศึกษา */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-xs">
          <label className="flex items-center gap-2 text-base sm:text-lg font-semibold text-slate-900 mb-3.5">
            <GraduationCap className="w-5 h-5 text-indigo-600" />
            <span>3. ระดับการศึกษา</span>
            <span className="text-rose-500">*</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {DEMOGRAPHIC_OPTIONS.education.map((opt) => {
              const selected = data.education === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onChange('education', opt.value)}
                  className={`py-3.5 px-3 rounded-lg text-base font-medium border text-center transition-all cursor-pointer flex items-center justify-center gap-2 ${
                    selected
                      ? 'border-indigo-600 bg-indigo-50/50 text-indigo-900 shadow-xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span>{opt.label}</span>
                  {selected && <Check className="w-4 h-4 text-indigo-600 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. อาชีพ */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-xs">
          <label className="flex items-center gap-2 text-base sm:text-lg font-semibold text-slate-900 mb-3.5">
            <Briefcase className="w-5 h-5 text-indigo-600" />
            <span>4. อาชีพ</span>
            <span className="text-rose-500">*</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
            {DEMOGRAPHIC_OPTIONS.occupation.map((opt) => {
              const selected = data.occupation === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onChange('occupation', opt.value)}
                  className={`py-3.5 px-4 rounded-lg text-base font-medium border text-left transition-all cursor-pointer flex items-center justify-between ${
                    selected
                      ? 'border-indigo-600 bg-indigo-50/50 text-indigo-900 shadow-xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span>{opt.label}</span>
                  {selected && <Check className="w-4 h-4 text-indigo-600 shrink-0" />}
                </button>
              );
            })}
          </div>

          {data.occupation === 'อื่น ๆ' && (
            <div className="mt-2">
              <input
                type="text"
                placeholder="โปรดระบุอาชีพของท่าน..."
                value={data.occupationOther || ''}
                onChange={(e) => onChange('occupationOther', e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-base"
              />
            </div>
          )}
        </div>

        {/* 5. รายได้เฉลี่ยต่อเดือน */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-xs">
          <label className="flex items-center gap-2 text-base sm:text-lg font-semibold text-slate-900 mb-3.5">
            <DollarSign className="w-5 h-5 text-indigo-600" />
            <span>5. รายได้เฉลี่ยต่อเดือน</span>
            <span className="text-rose-500">*</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {DEMOGRAPHIC_OPTIONS.income.map((opt) => {
              const selected = data.income === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onChange('income', opt.value)}
                  className={`py-3.5 px-4 rounded-lg text-base font-medium border text-left transition-all cursor-pointer flex items-center justify-between ${
                    selected
                      ? 'border-indigo-600 bg-indigo-50/50 text-indigo-900 shadow-xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span>{opt.label}</span>
                  {selected && <Check className="w-4 h-4 text-indigo-600 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Missing fields notice */}
      {!isComplete && (
        <div className="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-sm flex items-center justify-between gap-2">
          <span>
            กรุณาเลือกข้อมูลทั่วไปให้ครบทั้ง 5 ข้อก่อนกดปุ่มถัดไป (
            {[
              !data.gender && 'เพศ',
              !data.age && 'อายุ',
              !data.education && 'ระดับการศึกษา',
              (!data.occupation || (data.occupation === 'อื่น ๆ' && !data.occupationOther?.trim())) && 'อาชีพ',
              !data.income && 'รายได้เฉลี่ยต่อเดือน',
            ]
              .filter(Boolean)
              .join(', ')}
            )
          </span>
        </div>
      )}

      {/* Advance Button */}
      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={onNext}
          disabled={!isComplete}
          className={`px-8 py-3.5 rounded-xl font-medium text-base flex items-center gap-2 transition-all shadow-sm ${
            isComplete
              ? 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow cursor-pointer'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          <span>ถัดไป: เริ่มส่วนที่ 2 (แบบประเมินความคิดเห็น)</span>
        </button>
      </div>
    </div>
  );
};
