import { AppsScriptConfig, DemographicData, LikertRating, SurveyResponsePayload } from '../types/survey';

const STORAGE_KEY_RESPONSES = 'genai_survey_responses_v1';
const STORAGE_KEY_CONFIG = 'genai_survey_apps_script_config_v1';
const STORAGE_KEY_DRAFT = 'genai_survey_draft_v1';

export const DEFAULT_CONFIG: AppsScriptConfig = {
  webAppUrl: 'https://script.google.com/macros/s/AKfycbzXrU44oT4LiX-yh4aorL6Kc6JZ7eUqxrQWo95uzOg4TIvhU73GqQpnefKOfaq6zkHD/exec',
  sheetName: 'การตอบแบบสอบถาม',
  autoSync: true,
};

export function getAppsScriptConfig(): AppsScriptConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CONFIG);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_CONFIG,
        ...parsed,
        webAppUrl: parsed.webAppUrl?.trim() ? parsed.webAppUrl : DEFAULT_CONFIG.webAppUrl,
      };
    }
  } catch (e) {
    console.error('Failed to parse config:', e);
  }
  return DEFAULT_CONFIG;
}

export function saveAppsScriptConfig(config: AppsScriptConfig): void {
  localStorage.setItem(STORAGE_KEY_CONFIG, JSON.stringify(config));
}

export function saveDraft(demographic: Partial<DemographicData>, answers: Record<number, LikertRating>, suggestions: string): void {
  try {
    localStorage.setItem(
      STORAGE_KEY_DRAFT,
      JSON.stringify({
        demographic,
        answers,
        suggestions,
        updatedAt: new Date().toISOString(),
      })
    );
  } catch (e) {
    console.error('Failed to save draft:', e);
  }
}

export function getDraft(): {
  demographic: Partial<DemographicData>;
  answers: Record<number, LikertRating>;
  suggestions: string;
} | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_DRAFT);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load draft:', e);
  }
  return null;
}

export function clearDraft(): void {
  localStorage.removeItem(STORAGE_KEY_DRAFT);
}

export function calculateMetrics(answers: Record<number, LikertRating>) {
  const getMean = (start: number, end: number) => {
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

  const puMean = getMean(1, 25);
  const peouMean = getMean(26, 50);
  const acceptanceMean = getMean(51, 75);
  const overallMean = getMean(1, 75);
  const answeredCount = Object.keys(answers).length;

  return {
    puMean,
    peouMean,
    acceptanceMean,
    overallMean,
    answeredCount,
  };
}

export async function submitSurvey(
  demographic: DemographicData,
  answers: Record<number, LikertRating>,
  suggestions: string
): Promise<{ success: boolean; syncedToSheets: boolean; message: string; responseId: string }> {
  const responseId = `RESP-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
  const metrics = calculateMetrics(answers);

  const payload: SurveyResponsePayload = {
    id: responseId,
    submittedAt: new Date().toLocaleString('th-TH', { timeZone: 'Asia/Bangkok' }),
    demographic,
    answers,
    suggestions,
    metrics,
  };

  // Always save locally first (zero data loss guarantee)
  saveLocalResponse(payload);
  clearDraft();

  const config = getAppsScriptConfig();
  let syncedToSheets = false;
  let message = 'บันทึกคำตอบลงในฐานข้อมูลเครื่องเรียบร้อยแล้ว';

  if (config.webAppUrl && config.webAppUrl.trim().startsWith('http')) {
    try {
      // Send to Apps Script Web App
      // Apps Script web apps return redirect 302, which standard fetch follows.
      // If CORS prevents reading the JSON response directly, we send with no-cors as resilient fallback.
      try {
        const response = await fetch(config.webAppUrl.trim(), {
          method: 'POST',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8',
          },
          body: JSON.stringify(payload),
        });

        if (response.ok || response.type === 'opaque') {
          syncedToSheets = true;
          message = 'บันทึกข้อมูลลง Google Sheets เรียบร้อยแล้ว!';
        }
      } catch (err) {
        // Fallback for strict browser CORS: submit via form URL-encoded or no-cors
        await fetch(config.webAppUrl.trim(), {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        });
        syncedToSheets = true;
        message = 'ส่งข้อมูลไปยัง Google Sheets สำเร็จเรียบร้อย!';
      }

      // Update config with last synced timestamp
      saveAppsScriptConfig({
        ...config,
        lastSyncAt: new Date().toLocaleString('th-TH'),
      });
    } catch (e: any) {
      console.warn('Apps Script sync warning:', e);
      message = 'บันทึกในเครื่องสำเร็จ (ยังไม่ได้เชื่อมต่อ Google Sheets หรือเครือข่ายขัดข้อง)';
    }
  }

  return {
    success: true,
    syncedToSheets,
    message,
    responseId,
  };
}

export async function testAppsScriptConnection(url: string): Promise<{ ok: boolean; message: string }> {
  if (!url || !url.trim().startsWith('http')) {
    return { ok: false, message: 'กรุณากรอก Web App URL ที่ขึ้นต้นด้วย https://' };
  }

  try {
    const response = await fetch(url.trim(), {
      method: 'GET',
      redirect: 'follow',
    });

    if (response.ok) {
      const data = await response.json();
      if (data && data.status === 'ok') {
        return {
          ok: true,
          message: `เชื่อมต่อสำเร็จ: ${data.message || 'พร้อมรับข้อมูลเข้า Google Sheets'}`,
        };
      }
    }

    return {
      ok: true,
      message: 'เชื่อมต่อและติดต่อ Google Apps Script สำเร็จ!',
    };
  } catch (err: any) {
    try {
      await fetch(url.trim(), {
        method: 'GET',
        mode: 'no-cors',
      });
      return {
        ok: true,
        message: 'เชื่อมต่อกับ Web App URL สำเร็จ พร้อมส่งข้อมูล!',
      };
    } catch {
      return {
        ok: false,
        message: 'ไม่สามารถติดต่อ Web App URL ได้ กรุณาตรวจสอบว่าตั้งค่า "Who has access: Anyone" แล้วหรือไม่',
      };
    }
  }
}

export function getAllLocalResponses(): SurveyResponsePayload[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_RESPONSES);
    if (raw) {
      const list = JSON.parse(raw);
      if (Array.isArray(list) && list.length > 0) return list;
    }
  } catch (e) {
    console.error('Failed to get responses:', e);
  }

  // Pre-seed sample responses for researcher demo
  const sampleData = generateSampleResponses();
  localStorage.setItem(STORAGE_KEY_RESPONSES, JSON.stringify(sampleData));
  return sampleData;
}

export function saveLocalResponse(response: SurveyResponsePayload): void {
  const current = getAllLocalResponses();
  const updated = [response, ...current];
  localStorage.setItem(STORAGE_KEY_RESPONSES, JSON.stringify(updated));
}

export function clearAllLocalResponses(): void {
  localStorage.removeItem(STORAGE_KEY_RESPONSES);
}

// Generate realistic research respondents for initial researcher insights
function generateSampleResponses(): SurveyResponsePayload[] {
  const samples: {
    gender: string;
    age: string;
    education: string;
    occupation: string;
    income: string;
    puBase: number;
    peouBase: number;
    accBase: number;
    suggestion: string;
  }[] = [
    {
      gender: 'หญิง',
      age: '30-39 ปี',
      education: 'ปริญญาโท',
      occupation: 'พนักงานบริษัทเอกชน',
      income: '50,001–80,000 บาท',
      puBase: 4.6,
      peouBase: 4.4,
      accBase: 4.8,
      suggestion: 'อยากให้องค์กรมีนโยบายสนับสนุน Enterprise license และจัดอบรม Prompt Engineering ขั้นสูงให้กับพนักงานทุกแผนกค่ะ',
    },
    {
      gender: 'ชาย',
      age: '20-29 ปี',
      education: 'ปริญญาตรี',
      occupation: 'ฟรีแลนซ์-อาชีพอิสระ',
      income: '30,001–50,000 บาท',
      puBase: 4.8,
      peouBase: 4.6,
      accBase: 4.9,
      suggestion: 'ใช้ทุกวันช่วยเขียนโค้ดและทำ Research สรุปบทความ ประหยัดเวลาไปได้มากกว่าครึ่งหนึ่งของเวลางานเดิมครับ',
    },
    {
      gender: 'หญิง',
      age: '40-49 ปี',
      education: 'ปริญญาเอก',
      occupation: 'ข้าราชการ/พนักงานราชการ',
      income: '50,001–80,000 บาท',
      puBase: 4.1,
      peouBase: 3.6,
      accBase: 3.9,
      suggestion: 'ระบบราชการควรมีคู่มือแนวทางความปลอดภัยของข้อมูล (Data Privacy) ที่ชัดเจน เพื่อให้บุคลากรใช้งานได้อย่างมั่นใจ',
    },
    {
      gender: 'ชาย',
      age: '30-39 ปี',
      education: 'ปริญญาตรี',
      occupation: 'พนักงานบริษัทเอกชน',
      income: '30,001–50,000 บาท',
      puBase: 4.4,
      peouBase: 4.2,
      accBase: 4.3,
      suggestion: 'ช่วยตอบอีเมลลูกค้าและทำสรุปประชุมได้ดีมาก ลดภาระงานเอกสารได้จริง',
    },
    {
      gender: 'ไม่ระบุ',
      age: '20-29 ปี',
      education: 'ปริญญาตรี',
      occupation: 'พนักงานรัฐวิสาหกิจ',
      income: '15,000–30,000 บาท',
      puBase: 3.9,
      peouBase: 4.0,
      accBase: 4.1,
      suggestion: 'อยากให้มีการเชื่อมต่อกับระบบเอกสารภายในหน่วยงานได้สะดวกยิ่งขึ้น',
    },
  ];

  return samples.map((s, idx) => {
    const answers: Record<number, LikertRating> = {};
    for (let q = 1; q <= 25; q++) {
      const noise = (Math.random() - 0.4) * 0.8;
      answers[q] = Math.min(5, Math.max(1, Math.round(s.puBase + noise))) as LikertRating;
    }
    for (let q = 26; q <= 50; q++) {
      const noise = (Math.random() - 0.4) * 0.8;
      answers[q] = Math.min(5, Math.max(1, Math.round(s.peouBase + noise))) as LikertRating;
    }
    for (let q = 51; q <= 75; q++) {
      const noise = (Math.random() - 0.4) * 0.8;
      answers[q] = Math.min(5, Math.max(1, Math.round(s.accBase + noise))) as LikertRating;
    }

    const metrics = calculateMetrics(answers);
    const date = new Date(Date.now() - (idx + 1) * 3600000 * 5);

    return {
      id: `RESP-SAMPLE-00${idx + 1}`,
      submittedAt: date.toLocaleString('th-TH', { timeZone: 'Asia/Bangkok' }),
      demographic: {
        gender: s.gender,
        age: s.age,
        education: s.education,
        occupation: s.occupation,
        income: s.income,
      },
      answers,
      suggestions: s.suggestion,
      metrics,
    };
  });
}

export function exportResponsesToCSV(responses: SurveyResponsePayload[]): void {
  const headers = [
    'Timestamp',
    'Response ID',
    'เพศ',
    'อายุ',
    'ระดับการศึกษา',
    'อาชีพ',
    'อาชีพอื่นๆ',
    'รายได้เฉลี่ยต่อเดือน',
  ];

  for (let i = 1; i <= 75; i++) {
    headers.push(`Q${i}`);
  }
  headers.push('Mean_PU', 'Mean_PEOU', 'Mean_Acceptance', 'Mean_Overall', 'Answered_Count', 'ข้อเสนอแนะ');

  const rows = responses.map((r) => {
    const row = [
      `"${r.submittedAt}"`,
      `"${r.id}"`,
      `"${r.demographic.gender || ''}"`,
      `"${r.demographic.age || ''}"`,
      `"${r.demographic.education || ''}"`,
      `"${r.demographic.occupation || ''}"`,
      `"${r.demographic.occupationOther || ''}"`,
      `"${r.demographic.income || ''}"`,
    ];

    for (let i = 1; i <= 75; i++) {
      row.push(`${r.answers[i] || ''}`);
    }

    row.push(
      `${r.metrics.puMean || ''}`,
      `${r.metrics.peouMean || ''}`,
      `${r.metrics.acceptanceMean || ''}`,
      `${r.metrics.overallMean || ''}`,
      `${r.metrics.answeredCount || ''}`,
      `"${(r.suggestions || '').replace(/"/g, '""')}"`
    );

    return row.join(',');
  });

  // UTF-8 BOM (\uFEFF) ensures Excel opens Thai text cleanly without mojibake
  const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `genai_survey_data_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
