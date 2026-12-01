export const GOOGLE_APPS_SCRIPT_TEMPLATE = `/**
 * Google Apps Script สำหรับบันทึกข้อมูลแบบสอบถามวิจัย:
 * "ปัจจัยที่มีอิทธิพลต่อการยอมรับการใช้ Generative AI ของบุคลากรวัยทำงาน ในประเทศไทย"
 * 
 * วิธีการติดตั้งและใช้งาน:
 * 1. เปิด Google Sheets ใหม่ที่ต้องการเก็บข้อมูล (เช่น ตั้งชื่อว่า "ผลแบบสอบถาม Generative AI")
 * 2. ไปที่เมนู ส่วนขยาย (Extensions) > Apps Script
 * 3. ลบค้ดเดิมในไฟล์ Code.gs แล้ววางโค้ดทั้งหมดนี้ลงไป
 * 4. กดปุ่ม บันทึก (ไอคอนแผ่นดิสก์ หรือ Ctrl+S / Cmd+S)
 * 5. กดปุ่ม "ทำให้ใช้งานได้" (Deploy) ด้านบนขวา > "การทำให้ใช้งานได้ใหม่" (New deployment)
 * 6. เลือกประเภทเป็น "เว็บแอป" (Web app)
 *    - คำอธิบาย: บันทึกผลแบบสอบถาม
 *    - ดำเนินการในฐานะ (Execute as): ตัวฉัน (Me)
 *    - ผู้มีสิทธิ์เข้าถึง (Who has access): ทุกคน (Anyone)  *** สำคัญมาก! เพื่อให้เว็บฟอร์มส่งข้อมูลได้
 * 7. กดปุ่ม "ทำให้ใช้งานได้" (Deploy) แล้วอนุมัติสิทธิ์ (Authorize access)
 * 8. คัดลอก "URL ของเว็บแอป" (Web app URL ที่ลงท้ายด้วย /exec) มาวางในช่องตั้งค่าของเว็บแอปพลิเคชัน
 */

const SHEET_NAME = 'การตอบแบบสอบถาม';

// รายการหัวตารางคอลัมน์ทั้งหมด (88 คอลัมน์)
function getHeaders() {
  const headers = [
    'Timestamp',
    'Response ID',
    '1. เพศ',
    '2. อายุ',
    '3. ระดับการศึกษา',
    '4. อาชีพ',
    '4.1 อาชีพอื่นๆ',
    '5. รายได้เฉลี่ยต่อเดือน'
  ];

  // Q1 - Q25 (PU)
  for (var i = 1; i <= 25; i++) {
    headers.push('Q' + i + ' (PU)');
  }
  // Q26 - Q50 (PEOU)
  for (var j = 26; j <= 50; j++) {
    headers.push('Q' + j + ' (PEOU)');
  }
  // Q51 - Q75 (Acceptance)
  for (var k = 51; k <= 75; k++) {
    headers.push('Q' + k + ' (Tech Acceptance)');
  }

  // Calculated Scores & Open-ended
  headers.push('ค่าเฉลี่ย PU (ด้านประโยชน์)');
  headers.push('ค่าเฉลี่ย PEOU (ด้านความง่าย)');
  headers.push('ค่าเฉลี่ย การยอมรับ (Acceptance)');
  headers.push('ค่าเฉลี่ยรวม (Overall Mean)');
  headers.push('จำนวนข้อที่ตอบ (Answered Count)');
  headers.push('ข้อเสนอแนะเพิ่มเติม');

  return headers;
}

/**
 * ฟังก์ชันสร้างหัวตารางอัตโนมัติ (สามารถกด Run ฟังก์ชันนี้ใน Apps Script เพื่อเตรียมตารางได้ทันที)
 */
function setupSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME, 0);
  }

  const headers = getHeaders();
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  
  // ตกแต่งหัวตาราง
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setBackground('#1e293b');
  headerRange.setFontColor('#ffffff');
  headerRange.setFontWeight('bold');
  headerRange.setFontFamily('Prompt');
  headerRange.setHorizontalAlignment('center');
  sheet.setFrozenRows(1);
  
  Logger.log('ตั้งค่าหัวตารางเรียบร้อย จำนวน ' + headers.length + ' คอลัมน์');
}

/**
 * รับคำขอ GET สำหรับทดสอบสถานะการเชื่อมต่อ (Health Check)
 */
function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    status: 'ok',
    message: 'Google Apps Script Web App สำหรับแบบสอบถาม Generative AI ทำงานปกติพร้อมรับข้อมูล',
    timestamp: new Date().toISOString()
  })).setMimeType(ContentService.MimeType.JSON);
}

/**
 * รับคำขอ POST เพื่อบันทึกคำตอบลงใน Google Sheets
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  // รอคิวไม่เกิน 30 วินาทีเพื่อป้องกันการชนกันเมื่อมีผู้ตอบพร้อมกัน
  lock.tryLock(30000);

  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      setupSheet();
      sheet = ss.getSheetByName(SHEET_NAME);
    }

    // แปลงข้อมูล payload ที่ส่งมา
    var data = {};
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = e.parameter || {};
      }
    } else {
      data = e.parameter || {};
    }

    if (data.test) {
      return ContentService.createTextOutput(JSON.stringify({
        status: 'ok',
        message: 'เชื่อมต่อทดสอบสำเร็จ'
      })).setMimeType(ContentService.MimeType.JSON);
    }

    const demo = data.demographic || {};
    const answers = data.answers || {};
    const metrics = data.metrics || {};

    const row = [
      data.submittedAt || new Date().toLocaleString('th-TH', { timeZone: 'Asia/Bangkok' }),
      data.id || ('RESP-' + Utilities.getUuid().substring(0, 8)),
      demo.gender || '',
      demo.age || '',
      demo.education || '',
      demo.occupation || '',
      demo.occupationOther || '',
      demo.income || ''
    ];

    // ข้อ 1 ถึง 75
    for (var i = 1; i <= 75; i++) {
      var val = answers[i] !== undefined ? answers[i] : (answers['' + i] || '');
      row.push(val);
    }

    // คอลัมน์ค่าเฉลี่ยสรุป
    row.push(metrics.puMean !== undefined ? Number(metrics.puMean).toFixed(2) : '');
    row.push(metrics.peouMean !== undefined ? Number(metrics.peouMean).toFixed(2) : '');
    row.push(metrics.acceptanceMean !== undefined ? Number(metrics.acceptanceMean).toFixed(2) : '');
    row.push(metrics.overallMean !== undefined ? Number(metrics.overallMean).toFixed(2) : '');
    row.push(metrics.answeredCount !== undefined ? metrics.answeredCount : '');
    row.push(data.suggestions || '');

    // บันทึกแถวใหม่ลงตาราง
    sheet.appendRow(row);

    const result = {
      status: 'success',
      rowNumber: sheet.getLastRow(),
      message: 'บันทึกคำตอบสำเร็จเรียบร้อยแล้ว'
    };

    return ContentService.createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    Logger.log('Error: ' + error.toString());
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);

  } finally {
    lock.releaseLock();
  }
}
`;
