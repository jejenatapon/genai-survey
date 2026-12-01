import React, { useState, useMemo } from 'react';
import { Download, Search, BarChart3, Users, Award, FileSpreadsheet, Trash2, ArrowUpDown, ChevronRight } from 'lucide-react';
import { SurveyResponsePayload } from '../types/survey';
import { SURVEY_DIMENSIONS, SURVEY_QUESTIONS } from '../data/surveyData';
import { exportResponsesToCSV } from '../services/submissionService';

interface ResearcherDashboardProps {
  responses: SurveyResponsePayload[];
  onClearData: () => void;
  onOpenAppsScript: () => void;
}

export const ResearcherDashboard: React.FC<ResearcherDashboardProps> = ({
  responses,
  onClearData,
  onOpenAppsScript,
}) => {
  const [selectedDim, setSelectedDim] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedResponse, setSelectedResponse] = useState<SurveyResponsePayload | null>(null);

  // Compute statistical overview
  const stats = useMemo(() => {
    const N = responses.length;
    if (N === 0) {
      return {
        n: 0,
        puMean: 0,
        peouMean: 0,
        accMean: 0,
        overallMean: 0,
        puSD: 0,
        peouSD: 0,
        accSD: 0,
      };
    }

    const calcMeanAndSD = (values: number[]) => {
      if (values.length === 0) return { mean: 0, sd: 0 };
      const mean = values.reduce((a, b) => a + b, 0) / values.length;
      const variance = values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / values.length;
      return {
        mean: Number(mean.toFixed(2)),
        sd: Number(Math.sqrt(variance).toFixed(2)),
      };
    };

    const puScores = responses.map((r) => r.metrics.puMean || 0);
    const peouScores = responses.map((r) => r.metrics.peouMean || 0);
    const accScores = responses.map((r) => r.metrics.acceptanceMean || 0);
    const overallScores = responses.map((r) => r.metrics.overallMean || 0);

    const pu = calcMeanAndSD(puScores);
    const peou = calcMeanAndSD(peouScores);
    const acc = calcMeanAndSD(accScores);
    const overall = calcMeanAndSD(overallScores);

    return {
      n: N,
      puMean: pu.mean,
      puSD: pu.sd,
      peouMean: peou.mean,
      peouSD: peou.sd,
      accMean: acc.mean,
      accSD: acc.sd,
      overallMean: overall.mean,
      overallSD: overall.sd,
    };
  }, [responses]);

  // Sub-dimension averages
  const subDimStats = useMemo(() => {
    const results: {
      id: string;
      title: string;
      dimId: string;
      dimTitle: string;
      mean: number;
    }[] = [];

    if (responses.length === 0) return results;

    SURVEY_DIMENSIONS.forEach((dim) => {
      dim.subDimensions.forEach((sub) => {
        let sum = 0;
        let count = 0;
        responses.forEach((r) => {
          sub.questionIds.forEach((qId) => {
            if (r.answers[qId]) {
              sum += r.answers[qId];
              count++;
            }
          });
        });
        const mean = count > 0 ? Number((sum / count).toFixed(2)) : 0;
        results.push({
          id: sub.id,
          title: sub.title,
          dimId: dim.id,
          dimTitle: dim.title,
          mean,
        });
      });
    });

    return results.sort((a, b) => b.mean - a.mean);
  }, [responses]);

  // Question-by-question averages
  const questionStats = useMemo(() => {
    return SURVEY_QUESTIONS.map((q) => {
      let sum = 0;
      let count = 0;
      responses.forEach((r) => {
        if (r.answers[q.id]) {
          sum += r.answers[q.id];
          count++;
        }
      });
      const mean = count > 0 ? Number((sum / count).toFixed(2)) : 0;
      return {
        ...q,
        mean,
        count,
      };
    });
  }, [responses]);

  // Filter questions
  const filteredQuestions = useMemo(() => {
    return questionStats.filter((q) => {
      if (selectedDim !== 'ALL' && q.dimensionId !== selectedDim) return false;
      if (searchQuery.trim() && !q.text.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    });
  }, [questionStats, selectedDim, searchQuery]);

  // Demographic distribution
  const demoCounts = useMemo(() => {
    const countBy = (key: keyof SurveyResponsePayload['demographic']) => {
      const counts: Record<string, number> = {};
      responses.forEach((r) => {
        const val = r.demographic[key] || 'ไม่ระบุ';
        counts[val] = (counts[val] || 0) + 1;
      });
      return counts;
    };

    return {
      gender: countBy('gender'),
      occupation: countBy('occupation'),
      age: countBy('age'),
      income: countBy('income'),
    };
  }, [responses]);

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6">
      {/* Header and Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wide">
            แผงควบคุมผู้วิจัย · Research Analytics Dashboard
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            ผลการวิเคราะห์ข้อมูลแบบสอบถาม
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">
            สรุปค่าสถิติ ค่าเฉลี่ย (Mean) ส่วนเบี่ยงเบนมาตรฐาน (S.D.) และผลรายข้อ 1 - 75
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => exportResponsesToCSV(responses)}
            disabled={responses.length === 0}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-medium flex items-center gap-2 cursor-pointer transition-colors shadow-xs disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>ส่งออก CSV (สำหรับ Excel / SPSS)</span>
          </button>

          <button
            onClick={onOpenAppsScript}
            className="px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-medium flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4 text-slate-500" />
            <span>ซิงค์ Google Sheets</span>
          </button>
        </div>
      </div>

      {/* Overview Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-medium">จำนวนผู้ตอบทั้งหมด (N)</span>
            <Users className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
            {stats.n} <span className="text-xs font-normal text-slate-500">คน</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">ข้อมูลในเครื่อง &amp; Google Sheets</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-medium">1. ด้านประโยชน์ (PU)</span>
            <span className="text-xs font-semibold text-indigo-600">Q1 - Q25</span>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-indigo-600 tabular-nums">
            {stats.puMean}{' '}
            <span className="text-xs font-normal text-slate-500">± {stats.puSD}</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">เต็ม 5.00 (X̄ ± S.D.)</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-medium">2. ด้านความง่าย (PEOU)</span>
            <span className="text-xs font-semibold text-teal-600">Q26 - Q50</span>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-teal-600 tabular-nums">
            {stats.peouMean}{' '}
            <span className="text-xs font-normal text-slate-500">± {stats.peouSD}</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">เต็ม 5.00 (X̄ ± S.D.)</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-medium">3. การยอมรับเทคโนโลยี</span>
            <span className="text-xs font-semibold text-violet-600">Q51 - Q75</span>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-violet-600 tabular-nums">
            {stats.accMean}{' '}
            <span className="text-xs font-normal text-slate-500">± {stats.accSD}</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">เต็ม 5.00 (X̄ ± S.D.)</p>
        </div>
      </div>

      {/* Top 5 Sub-dimensions Ranking */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <h3 className="text-sm font-bold text-slate-900 mb-1">
            การจัดลำดับค่าเฉลี่ยรายหมวดย่อย (15 หมวด)
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            เรียงลำดับจากหมวดที่กลุ่มตัวอย่างเห็นด้วยมากที่สุดไปหาน้อยที่สุด
          </p>

          <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
            {subDimStats.map((sub, idx) => (
              <div key={sub.id} className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-semibold text-slate-800 line-clamp-1">
                    {idx + 1}. {sub.title}
                  </span>
                  <span className="font-bold text-indigo-600 tabular-nums shrink-0 ml-2">
                    {sub.mean} / 5.00
                  </span>
                </div>
                <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${
                      sub.dimId === 'PU'
                        ? 'bg-indigo-600'
                        : sub.dimId === 'PEOU'
                        ? 'bg-teal-500'
                        : 'bg-violet-600'
                    }`}
                    style={{ width: `${(sub.mean / 5) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Demographic Quick Breakdown */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <h3 className="text-sm font-bold text-slate-900 mb-1">สัดส่วนผู้ตอบแบบสอบถาม</h3>
          <p className="text-xs text-slate-500 mb-4">จำแนกตามอาชีพและเพศ</p>

          <div className="mb-4">
            <span className="text-[11px] font-semibold text-slate-600 block mb-2">เพศ:</span>
            <div className="space-y-1.5">
              {Object.entries(demoCounts.gender).map(([gender, count]) => (
                <div key={gender} className="flex justify-between text-xs text-slate-700">
                  <span>{gender}</span>
                  <span className="font-semibold tabular-nums">
                    {count} คน ({Math.round((count / (stats.n || 1)) * 100)}%)
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100">
            <span className="text-[11px] font-semibold text-slate-600 block mb-2">อาชีพ:</span>
            <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
              {Object.entries(demoCounts.occupation).map(([occ, count]) => (
                <div key={occ} className="flex justify-between text-xs text-slate-700">
                  <span className="line-clamp-1">{occ}</span>
                  <span className="font-semibold tabular-nums shrink-0 ml-1">
                    {count} ({Math.round((count / (stats.n || 1)) * 100)}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Item-by-item Table (Q1 - Q75) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden mb-8">
        <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/70">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              ตารางวิเคราะห์รายข้อ (Item Analysis: Q1 - Q75)
            </h3>
            <p className="text-xs text-slate-500">
              แสดงค่าเฉลี่ย (Mean) ของแต่ละข้อคำถามจากแบบสอบถาม
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex bg-white rounded-lg border border-slate-200 p-0.5 text-xs">
              {(['ALL', 'PU', 'PEOU', 'ACCEPTANCE'] as const).map((dim) => (
                <button
                  key={dim}
                  onClick={() => setSelectedDim(dim)}
                  className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                    selectedDim === dim
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {dim === 'ALL'
                    ? 'ทั้งหมด'
                    : dim === 'PU'
                    ? '1. ประโยชน์'
                    : dim === 'PEOU'
                    ? '2. ความง่าย'
                    : '3. การยอมรับ'}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                placeholder="ค้นหาข้อคำถาม..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500 w-44"
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="max-h-96 overflow-y-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-600 sticky top-0 border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-4 font-semibold w-16 text-center">ข้อที่</th>
                <th className="py-2.5 px-4 font-semibold">ข้อความคำถาม</th>
                <th className="py-2.5 px-4 font-semibold w-24 text-right">ค่าเฉลี่ย (X̄)</th>
                <th className="py-2.5 px-4 font-semibold w-36 text-center">ระดับกราฟ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredQuestions.map((q) => (
                <tr key={q.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-2.5 px-4 text-center font-mono font-semibold text-slate-500">
                    {q.id}
                  </td>
                  <td className="py-2.5 px-4 text-slate-900 leading-snug">{q.text}</td>
                  <td className="py-2.5 px-4 text-right font-bold tabular-nums text-indigo-600">
                    {q.mean.toFixed(2)}
                  </td>
                  <td className="py-2.5 px-4">
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-indigo-600 h-full rounded-full"
                        style={{ width: `${(q.mean / 5) * 100}%` }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Submissions List & Suggestions */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-slate-900">
            รายการตอบแบบสอบถามล่าสุด ({responses.length} รายการ)
          </h3>
          <button
            onClick={onClearData}
            className="text-xs text-rose-500 hover:text-rose-700 flex items-center gap-1 cursor-pointer border-0 bg-transparent p-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>รีเซ็ตข้อมูลตัวอย่าง</span>
          </button>
        </div>

        <div className="space-y-3">
          {responses.slice(0, 10).map((r) => (
            <div
              key={r.id}
              onClick={() => setSelectedResponse(selectedResponse?.id === r.id ? null : r)}
              className="p-3.5 rounded-lg border border-slate-100 hover:border-indigo-200 bg-slate-50/60 transition-colors cursor-pointer"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-semibold text-indigo-600">{r.id}</span>
                  <span className="text-slate-400">·</span>
                  <span className="text-slate-600">
                    {r.demographic.gender} / {r.demographic.age} / {r.demographic.occupation}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-slate-700 tabular-nums">
                    Mean: {r.metrics.overallMean.toFixed(2)}
                  </span>
                  <span className="text-slate-400">{r.submittedAt}</span>
                  <ChevronRight
                    className={`w-4 h-4 text-slate-400 transition-transform ${
                      selectedResponse?.id === r.id ? 'rotate-90' : ''
                    }`}
                  />
                </div>
              </div>

              {selectedResponse?.id === r.id && (
                <div className="mt-3 pt-3 border-t border-slate-200 text-xs text-slate-600 space-y-2">
                  <div>
                    <span className="font-semibold text-slate-800">รายได้เฉลี่ย:</span>{' '}
                    {r.demographic.income || '-'} |{' '}
                    <span className="font-semibold text-slate-800">การศึกษา:</span>{' '}
                    {r.demographic.education || '-'}
                  </div>
                  {r.suggestions && (
                    <div className="p-2.5 rounded bg-white border border-slate-200 italic text-slate-700">
                      &quot;{r.suggestions}&quot;
                    </div>
                  )}
                  <div className="flex gap-4 font-mono text-[11px] text-slate-500">
                    <span>PU: {r.metrics.puMean.toFixed(2)}</span>
                    <span>PEOU: {r.metrics.peouMean.toFixed(2)}</span>
                    <span>Acceptance: {r.metrics.acceptanceMean.toFixed(2)}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
