import React, { useState } from 'react';
import { X, Copy, Check, ExternalLink, Play, AlertCircle, Database, Sheet, HelpCircle } from 'lucide-react';
import { GOOGLE_APPS_SCRIPT_TEMPLATE } from '../utils/appsScriptCode';
import { getAppsScriptConfig, saveAppsScriptConfig, testAppsScriptConnection } from '../services/submissionService';
import { AppsScriptConfig } from '../types/survey';

interface AppsScriptModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfigUpdated: () => void;
}

export const AppsScriptModal: React.FC<AppsScriptModalProps> = ({
  isOpen,
  onClose,
  onConfigUpdated,
}) => {
  const [config, setConfig] = useState<AppsScriptConfig>(getAppsScriptConfig());
  const [copied, setCopied] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; message: string } | null>(null);
  const [activeTab, setActiveTab] = useState<'setup' | 'code'>('setup');

  if (!isOpen) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(GOOGLE_APPS_SCRIPT_TEMPLATE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSave = () => {
    saveAppsScriptConfig(config);
    onConfigUpdated();
    onClose();
  };

  const handleTestConnection = async () => {
    if (!config.webAppUrl || !config.webAppUrl.trim()) {
      setTestResult({ ok: false, message: 'กรุณากรอก Web App URL ก่อนกดทดสอบ' });
      return;
    }
    setTesting(true);
    setTestResult(null);
    const res = await testAppsScriptConnection(config.webAppUrl);
    setTesting(false);
    setTestResult(res);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full shadow-2xl overflow-hidden my-8">
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-xs">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                ตั้งค่าเชื่อมต่อ Google Sheets ผ่าน Apps Script
              </h2>
              <p className="text-xs text-slate-500">
                ส่งข้อมูลคำตอบทั้ง 75 ข้อและข้อมูลทั่วไปเข้า Google Sheets อัตโนมัติ
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 px-6 pt-2 bg-white">
          <button
            onClick={() => setActiveTab('setup')}
            className={`pb-3 text-xs font-semibold px-4 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'setup'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            ขั้นตอนการตั้งค่า (Step-by-Step)
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`pb-3 text-xs font-semibold px-4 border-b-2 transition-colors cursor-pointer ${
              activeTab === 'code'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            โค้ด Google Apps Script (Code.gs)
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-6">
          {activeTab === 'setup' ? (
            <>
              {/* Step 1 */}
              <div className="flex gap-4">
                <div className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center shrink-0">
                  1
                </div>
                <div className="flex-1 text-xs sm:text-sm text-slate-700">
                  <h4 className="font-bold text-slate-900 mb-1">สร้าง Google Sheets สำหรับเก็บผล</h4>
                  <p className="text-slate-600 mb-2">
                    เปิด{' '}
                    <a
                      href="https://sheets.new"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 font-semibold inline-flex items-center gap-1 hover:underline"
                    >
                      sheets.new <ExternalLink className="w-3 h-3" />
                    </a>{' '}
                    ในแท็บใหม่ ตั้งชื่อไฟล์ เช่น &quot;ผลการวิจัยการยอมรับ Generative AI&quot;
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex gap-4">
                <div className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center shrink-0">
                  2
                </div>
                <div className="flex-1 text-xs sm:text-sm text-slate-700">
                  <h4 className="font-bold text-slate-900 mb-1">เปิด Apps Script และวางโค้ด</h4>
                  <p className="text-slate-600 mb-2">
                    ใน Google Sheets คลิกเมนู <span className="font-semibold text-slate-800">ส่วนขยาย (Extensions)</span> &gt;{' '}
                    <span className="font-semibold text-slate-800">Apps Script</span>
                  </p>
                  <button
                    onClick={handleCopyCode}
                    className="px-3.5 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer border border-indigo-200"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'คัดลอกโค้ดสคริปต์แล้ว!' : 'คัดลอกโค้ด Code.gs ทั้งหมด (คลิกเดียว)'}</span>
                  </button>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex gap-4">
                <div className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center shrink-0">
                  3
                </div>
                <div className="flex-1 text-xs sm:text-sm text-slate-700">
                  <h4 className="font-bold text-slate-900 mb-1">ทำให้ใช้งานได้เป็น &quot;เว็บแอป&quot; (Deploy as Web App)</h4>
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs space-y-1.5 text-slate-600 mb-2">
                    <p>• กดปุ่ม <span className="font-semibold text-slate-800">&quot;ทำให้ใช้งานได้&quot; (Deploy)</span> &gt; <span className="font-semibold text-slate-800">การทำให้ใช้งานได้ใหม่ (New deployment)</span></p>
                    <p>• เลือกประเภท: <span className="font-semibold text-indigo-600">เว็บแอป (Web app)</span></p>
                    <p>• ดำเนินการในฐานะ (Execute as): <span className="font-semibold text-slate-800">ตัวฉัน (Me)</span></p>
                    <p className="text-rose-600 font-semibold">
                      • ผู้มีสิทธิ์เข้าถึง (Who has access): ทุกคน (Anyone) *** สำคัญมาก เพื่อให้เว็บฟอร์มส่งข้อมูลได้
                    </p>
                    <p>• กด <span className="font-semibold text-slate-800">ทำให้ใช้งานได้</span> แล้วคัดลอก <span className="font-semibold text-indigo-600">URL ของเว็บแอป (/exec)</span></p>
                  </div>
                </div>
              </div>

              {/* Step 4: Paste URL */}
              <div className="flex gap-4">
                <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold flex items-center justify-center shrink-0">
                  4
                </div>
                <div className="flex-1 text-xs sm:text-sm text-slate-700">
                  <h4 className="font-bold text-slate-900 mb-1">วาง Web App URL ของท่าน</h4>
                  <div className="space-y-2">
                    <input
                      type="url"
                      placeholder="https://script.google.com/macros/s/.../exec"
                      value={config.webAppUrl}
                      onChange={(e) => setConfig({ ...config, webAppUrl: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs font-mono"
                    />

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleTestConnection}
                        disabled={testing || !config.webAppUrl}
                        className="px-3.5 py-1.5 rounded-md text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                      >
                        <Play className="w-3 h-3" />
                        <span>{testing ? 'กำลังทดสอบ...' : 'ทดสอบการเชื่อมต่อ (Test Connection)'}</span>
                      </button>

                      {config.lastSyncAt && (
                        <span className="text-[11px] text-slate-400">
                          ส่งสำเร็จล่าสุด: {config.lastSyncAt}
                        </span>
                      )}
                    </div>

                    {testResult && (
                      <div
                        className={`p-3 rounded-lg text-xs flex items-start gap-2 ${
                          testResult.ok
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-rose-50 text-rose-800 border border-rose-200'
                        }`}
                      >
                        {testResult.ok ? (
                          <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                        )}
                        <span>{testResult.message}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-500">
                  โค้ดนี้จะสร้างชีต &quot;การตอบแบบสอบถาม&quot; พร้อมจัดหัวตาราง 88 คอลัมน์โดยอัตโนมัติ
                </span>
                <button
                  onClick={handleCopyCode}
                  className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'คัดลอกแล้ว' : 'คัดลอกโค้ด'}</span>
                </button>
              </div>

              <pre className="p-4 rounded-xl bg-slate-900 text-slate-100 text-xs font-mono overflow-x-auto leading-relaxed max-h-96">
                <code>{GOOGLE_APPS_SCRIPT_TEMPLATE}</code>
              </pre>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 hidden sm:inline">
              หากยังไม่ได้เชื่อมต่อ ระบบจะเก็บคำตอบไว้ในเครื่องอย่างปลอดภัย
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-200/60 cursor-pointer"
            >
              ปิดหน้าต่าง
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 rounded-lg text-xs font-medium bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer shadow-xs"
            >
              บันทึกการตั้งค่า
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
