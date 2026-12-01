import React from 'react';
import { Send, ArrowLeft, Database, CheckCircle, Sparkles } from 'lucide-react';
import { DemographicData, LikertRating } from '../types/survey';

interface SuggestionSectionProps {
  suggestions: string;
  onSuggestionChange: (val: string) => void;
  onSubmit: () => void;
  onBack: () => void;
  isSubmitting: boolean;
  demographic: DemographicData;
  answers: Record<number, LikertRating>;
  isSheetsConfigured: boolean;
}

const QUICK_SUGGESTION_TAGS = [
  'อยากให้องค์กรสนับสนุนค่าลิขสิทธิ์เครื่องมือ GenAI สำหรับพนักงาน',
  'ควรมีหลักสูตรอบรม Prompt Engineering สำหรับแต่ละสายงานโดยเฉพาะ',
  'ต้องการแนวปฏิบัติด้านความปลอดภัยและความเป็นส่วนตัวของข้อมูล (Data Privacy) ที่ชัดเจน',
  'ควรนำ GenAI มาเชื่อมต่อกับฐานข้อมูลความรู้ภายในองค์กรเพื่อค้นหาข้อมูลได้รวดเร็วขึ้น',
  'อยากให้มีเวทีแลกเปลี่ยน Best Practice และ Use Case ระหว่างเพื่อนร่วมงาน',
];

export const SuggestionSection: React.FC<SuggestionSectionProps> = ({
  suggestions,
  onSuggestionChange,
  onSubmit,
  onBack,
  isSubmitting,
  demographic,
  answers,
  isSheetsConfigured,
}) => {
  const answeredCount = Object.keys(answers).length;
  const isAllAnswered = answeredCount >= 75;

  const addTag = (text: string) => {
    if (suggestions.trim().length === 0) {
      onSuggestionChange(text);
    } else {
      onSuggestionChange(suggestions + '\n' + text);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-6 px-4">
      <div className="mb-6">
        <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wide">ส่วนที่ 3 จาก 3</span>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">ข้อเสนอแนะเพิ่มเติม</h2>
        <p className="text-slate-500 text-sm mt-1">
          ท่านมีความคิดเห็น หรือข้อเสนอแนะเพิ่มเติมเกี่ยวกับการนำ Generative AI มาใช้ในการปฏิบัติงานอย่างไรบ้าง
        </p>
      </div>

      {/* Suggestion Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs mb-6">
        <div className="mb-4">
          <label className="block text-sm font-semibold text-slate-900 mb-2">
            ข้อเสนอแนะของท่าน (ไม่บังคับ)
          </label>
          <textarea
            rows={5}
            value={suggestions}
            onChange={(e) => onSuggestionChange(e.target.value)}
            placeholder="พิมพ์ความคิดเห็น ข้อเสนอแนะ หรือมุมมองของท่านที่ต้องการฝากถึงผู้วิจัย..."
            className="w-full p-4 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm leading-relaxed"
          />
        </div>

        {/* Quick Tag Ideas */}
        <div>
          <span className="text-xs text-slate-500 font-medium block mb-2">
            ตัวอย่างหัวข้อที่ผู้ตอบท่านอื่นสนใจ (คลิกเพื่อเพิ่มลงในข้อความ):
          </span>
          <div className="flex flex-wrap gap-2">
            {QUICK_SUGGESTION_TAGS.map((tag, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => addTag(tag)}
                className="text-xs py-1.5 px-3 rounded-lg border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-200 text-slate-600 transition-colors text-left cursor-pointer"
              >
                + {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Submission Audit Summary Card */}
      <div className="bg-slate-50 rounded-xl border border-slate-200 p-5 mb-8">
        <h3 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>สรุปความพร้อมก่อนส่งแบบสอบถาม</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
          <div className="p-3 bg-white rounded-lg border border-slate-200">
            <span className="text-slate-400 block mb-0.5">ส่วนที่ 1 ข้อมูลทั่วไป</span>
            <span className="font-semibold text-slate-800">
              {demographic.gender && demographic.age && demographic.occupation
                ? `${demographic.gender} · ${demographic.age} · ${demographic.occupation}`
                : 'ยังไม่ครบถ้วน'}
            </span>
          </div>

          <div className="p-3 bg-white rounded-lg border border-slate-200">
            <span className="text-slate-400 block mb-0.5">ส่วนที่ 2 ความคิดเห็น 75 ข้อ</span>
            <span
              className={`font-semibold ${
                isAllAnswered ? 'text-emerald-600' : 'text-amber-600'
              }`}
            >
              ตอบแล้ว {answeredCount} จาก 75 ข้อ {isAllAnswered ? '✓ ครบถ้วน' : '(ยังไม่ครบ)'}
            </span>
          </div>
        </div>

        {/* Integration Status notice */}
        <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
          <Database className="w-3.5 h-3.5 text-slate-400" />
          {isSheetsConfigured ? (
            <span className="text-emerald-700 font-medium">
              ข้อมูลจะถูกบันทึกส่งตรงเข้า Google Sheets ของผู้วิจัยทันที
            </span>
          ) : (
            <span>
              ระบบจะบันทึกข้อมูลไว้ในฐานข้อมูลเบราว์เซอร์ พร้อมส่งออกเป็น CSV / Excel ได้ทันที
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2.5 text-slate-600 hover:text-slate-900 rounded-lg text-sm font-medium transition-colors cursor-pointer flex items-center gap-2 border border-slate-200"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>ย้อนกลับไปแก้ไขข้อก่อนหน้า</span>
        </button>

        <button
          type="button"
          onClick={onSubmit}
          disabled={isSubmitting || answeredCount === 0}
          className={`px-8 py-3.5 rounded-xl font-medium text-sm sm:text-base flex items-center gap-2 transition-all cursor-pointer shadow-md ${
            isSubmitting
              ? 'bg-slate-400 text-white cursor-wait'
              : 'bg-emerald-600 hover:bg-emerald-700 text-white hover:shadow-lg'
          }`}
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>กำลังบันทึกข้อมูล...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>ยืนยันและส่งแบบสอบถาม</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
