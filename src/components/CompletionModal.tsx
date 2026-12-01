import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, Sparkles, BarChart2, RefreshCw, Download, Database } from 'lucide-react';
import { DemographicData, LikertRating } from '../types/survey';

interface CompletionModalProps {
  responseId: string;
  syncedToSheets: boolean;
  message: string;
  demographic: DemographicData;
  answers: Record<number, LikertRating>;
  onReset: () => void;
  onGoToDashboard: () => void;
}

export const CompletionModal: React.FC<CompletionModalProps> = ({
  responseId,
  syncedToSheets,
  message,
  demographic,
  answers,
  onReset,
  onGoToDashboard,
}) => {
  // Launch celebration confetti
  useEffect(() => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (e) {
      // safe fallback
    }
  }, []);

  // Compute sub-dimension scores
  const getDimensionScore = (start: number, end: number) => {
    let sum = 0;
    let count = 0;
    for (let i = start; i <= end; i++) {
      if (answers[i]) {
        sum += answers[i];
        count++;
      }
    }
    return count > 0 ? Number((sum / count).toFixed(2)) : 0;
  };

  const puScore = getDimensionScore(1, 25);
  const peouScore = getDimensionScore(26, 50);
  const accScore = getDimensionScore(51, 75);
  const overallScore = getDimensionScore(1, 75);

  // Determine Persona
  let persona = {
    title: 'AI Champion & Power User (ผู้นำนวัตกรรม AI ยุคใหม่)',
    tagline: 'ท่านมองเห็นประโยชน์และใช้งาน GenAI ได้อย่างคล่องแคล่ว มีบทบาทนำในการประยุกต์ใช้เทคโนโลยีในองค์กร',
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: '🚀',
  };

  if (overallScore < 3.2) {
    persona = {
      title: 'Pragmatic & Mindful Observer (ผู้สังเกตการณ์อย่างรอบคอบ)',
      tagline: 'ท่านเน้นความถูกต้องและเลือกใช้เครื่องมือเมื่อจำเป็น กำลังศึกษาแนวทางและข้อควรระวังในการใช้งาน',
      badgeColor: 'bg-slate-100 text-slate-700 border-slate-200',
      icon: '🛡️',
    };
  } else if (puScore >= 4.0 && peouScore < 3.6) {
    persona = {
      title: 'High-Value Strategist (นักกลยุทธ์มุ่งเน้นผลลัพธ์)',
      tagline: 'ท่านมองเห็นคุณค่าสูงมากในการทำงาน แต่อาจต้องการเครื่องมือหรือหลักสูตรที่ช่วยให้ควบคุมสั่งการได้ง่ายยิ่งขึ้น',
      badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      icon: '⚡',
    };
  } else if (peouScore >= 4.0 && puScore >= 4.0) {
    persona = {
      title: 'Intuitive AI Pioneer (ผู้บุกเบิกการผสาน AI เข้ากับงานประจำ)',
      tagline: 'ท่านเรียนรู้ได้เร็วและรู้สึกว่า AI กลายเป็นส่วนสำคัญที่ขาดไม่ได้ในการทำงานประจำวัน',
      badgeColor: 'bg-teal-50 text-teal-700 border-teal-200',
      icon: '✨',
    };
  }

  const downloadPersonalSummary = () => {
    const summaryText = `ผลการประเมินแบบสอบถามการยอมรับ Generative AI ในบุคลากรวัยทำงาน
รหัสอ้างอิง: ${responseId}
วันที่ทำรายการ: ${new Date().toLocaleString('th-TH')}
ผู้ตอบ: ${demographic.gender || ''} | ${demographic.age || ''} | ${demographic.occupation || ''}

ระดับคะแนนสรุปรายด้าน (เต็ม 5.00):
1. ด้านการรับรู้ถึงประโยชน์ (PU): ${puScore} / 5.00
2. ด้านการรับรู้ถึงความง่ายในการใช้งาน (PEOU): ${peouScore} / 5.00
3. ด้านการยอมรับการใช้เทคโนโลยี (Acceptance): ${accScore} / 5.00
- ค่าเฉลี่ยรวมทั้ง 3 ด้าน: ${overallScore} / 5.00

กลุ่ม Persona ของท่าน: ${persona.title}
${persona.tagline}

ขอขอบคุณที่ให้ความอนุเคราะห์ข้อมูลในการวิจัย`;

    const blob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `survey_result_${responseId}.txt`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="max-w-2xl mx-auto py-10 px-4 sm:px-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-sm text-center">
        {/* Success Icon */}
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center mb-5">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
          ส่งแบบสอบถามสำเร็จเรียบร้อยแล้ว
        </h2>

        <p className="text-slate-600 text-sm max-w-lg mx-auto mb-6">
          ขอขอบคุณที่ให้ความอนุเคราะห์ข้อมูลในครั้งนี้ ข้อมูลความคิดเห็นอันมีค่ายิ่งของท่านจะนำไปใช้เพื่อประโยชน์ทางการวิจัย
        </p>

        {/* Sync Status Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium mb-8 bg-slate-50 border border-slate-200">
          <Database className="w-3.5 h-3.5 text-slate-500" />
          <span>{message}</span>
          <span className="text-slate-400 font-mono">({responseId})</span>
        </div>

        {/* Persona Archetype Result Card */}
        <div className="text-left bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/40 rounded-xl border border-indigo-100 p-6 mb-8 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
              ผลวิเคราะห์รูปแบบการใช้งานของท่าน
            </span>
            <span className="text-2xl">{persona.icon}</span>
          </div>

          <h3 className="text-lg font-bold text-slate-900 mb-1.5">{persona.title}</h3>
          <p className="text-xs sm:text-sm text-slate-600 mb-5 leading-relaxed">{persona.tagline}</p>

          {/* 3 Dimension Score Bars */}
          <div className="space-y-3 pt-3 border-t border-indigo-100/60">
            <div>
              <div className="flex justify-between text-xs font-medium mb-1">
                <span className="text-slate-700">1. การรับรู้ถึงประโยชน์ (PU)</span>
                <span className="text-indigo-600 font-bold tabular-nums">{puScore} / 5.00</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-600 transition-all duration-700"
                  style={{ width: `${(puScore / 5) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium mb-1">
                <span className="text-slate-700">2. การรับรู้ถึงความง่ายในการใช้งาน (PEOU)</span>
                <span className="text-teal-600 font-bold tabular-nums">{peouScore} / 5.00</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-teal-500 transition-all duration-700"
                  style={{ width: `${(peouScore / 5) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium mb-1">
                <span className="text-slate-700">3. การยอมรับการใช้เทคโนโลยี (Acceptance)</span>
                <span className="text-violet-600 font-bold tabular-nums">{accScore} / 5.00</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-violet-600 transition-all duration-700"
                  style={{ width: `${(accScore / 5) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={downloadPersonalSummary}
            className="w-full sm:w-auto px-5 py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-medium flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>บันทึกผลสรุป (.txt)</span>
          </button>

          <button
            onClick={onGoToDashboard}
            className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium flex items-center justify-center gap-2 cursor-pointer shadow-xs transition-colors"
          >
            <BarChart2 className="w-3.5 h-3.5" />
            <span>ดูแดชบอร์ดสถิติวิจัยรวม</span>
          </button>

          <button
            onClick={onReset}
            className="w-full sm:w-auto px-5 py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-medium flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>ทำแบบสอบถามชุดใหม่</span>
          </button>
        </div>
      </div>
    </div>
  );
};
