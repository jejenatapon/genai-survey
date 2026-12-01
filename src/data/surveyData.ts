import { Dimension, SurveyQuestion } from '../types/survey';

export const SURVEY_TITLE = 'ปัจจัยที่มีอิทธิพลต่อการยอมรับการใช้ Generative AI ของบุคลากรวัยทำงาน ในประเทศไทย';

export const SURVEY_INTRO = {
  title: 'แบบสอบถามงานวิจัย',
  topic: 'ปัจจัยที่มีอิทธิพลต่อการยอมรับการใช้ Generative AI ของบุคลากรวัยทำงาน ในประเทศไทย',
  description:
    'แบบสอบถามนี้เป็นส่วนหนึ่งของงานวิจัยเรื่อง ปัจจัยที่มีอิทธิพลต่อการยอมรับการใช้ Generative AI ของบุคลากรวัยทำงานในประเทศไทย ผู้วิจัยใคร่ขอความร่วมมือจากท่านในการตอบแบบสอบถามให้ในครั้งนี้ตรงกับความจริงของท่านมากที่สุด โดยคำตอบของท่านจะถือเป็นความลับเฉพาะผู้วิจัยและจะไม่มีผลใด ๆ ต่อท่าน ตลอดจนผลการศึกษาครั้งนี้จะใช้ในงานวิจัยเท่านั้น',
  note: 'แบบสอบถามประกอบด้วย 3 ส่วน: (1) ข้อมูลทั่วไปของผู้ตอบแบบสอบถาม (2) ข้อมูลความคิดเห็น (3) ข้อเสนอแนะ โดยขอความร่วมมือตอบให้ครบทุกข้อ',
  researcher: 'คณะผู้วิจัย / ผู้วิจัย',
};

export const DEMOGRAPHIC_OPTIONS = {
  gender: [
    { value: 'ชาย', label: 'ชาย' },
    { value: 'หญิง', label: 'หญิง' },
    { value: 'ไม่ระบุ', label: 'ไม่ระบุ' },
  ],
  age: [
    { value: '20-29 ปี', label: '20-29 ปี' },
    { value: '30-39 ปี', label: '30-39 ปี' },
    { value: '40-49 ปี', label: '40-49 ปี' },
    { value: '50 ปีขึ้นไป', label: '50 ปีขึ้นไป' },
  ],
  education: [
    { value: 'ต่ำกว่าปริญญาตรี', label: 'ต่ำกว่าปริญญาตรี' },
    { value: 'ปริญญาตรี', label: 'ปริญญาตรี' },
    { value: 'ปริญญาโท', label: 'ปริญญาโท' },
    { value: 'ปริญญาเอก', label: 'ปริญญาเอก' },
  ],
  occupation: [
    { value: 'ข้าราชการ/พนักงานราชการ', label: 'ข้าราชการ / พนักงานราชการ' },
    { value: 'พนักงานรัฐวิสาหกิจ', label: 'พนักงานรัฐวิสาหกิจ' },
    { value: 'พนักงานบริษัทเอกชน', label: 'พนักงานบริษัทเอกชน' },
    { value: 'ฟรีแลนซ์-อาชีพอิสระ', label: 'ฟรีแลนซ์ / อาชีพอิสระ' },
    { value: 'อื่น ๆ', label: 'อื่น ๆ (โปรดระบุ)' },
  ],
  income: [
    { value: 'ต่ำกว่า 15,000 บาท', label: 'ต่ำกว่า 15,000 บาท' },
    { value: '15,000–30,000 บาท', label: '15,000 – 30,000 บาท' },
    { value: '30,001–50,000 บาท', label: '30,001 – 50,000 บาท' },
    { value: '50,001–80,000 บาท', label: '50,001 – 80,000 บาท' },
    { value: 'มากกว่า 80,000 บาท', label: 'มากกว่า 80,000 บาท' },
  ],
};

export const LIKERT_LEVELS = [
  { value: 1, label: 'ไม่เห็นด้วยอย่างยิ่ง', shortLabel: 'ไม่เห็นด้วยอย่างยิ่ง', emoji: '😣', color: 'rose' },
  { value: 2, label: 'ไม่เห็นด้วย', shortLabel: 'ไม่เห็นด้วย', emoji: '🙁', color: 'amber' },
  { value: 3, label: 'ปานกลาง', shortLabel: 'ปานกลาง', emoji: '😐', color: 'slate' },
  { value: 4, label: 'เห็นด้วย', shortLabel: 'เห็นด้วย', emoji: '🙂', color: 'teal' },
  { value: 5, label: 'เห็นด้วยอย่างยิ่ง', shortLabel: 'เห็นด้วยอย่างยิ่ง', emoji: '🤩', color: 'emerald' },
] as const;

export const SURVEY_DIMENSIONS: Dimension[] = [
  {
    id: 'PU',
    number: 1,
    title: 'การรับรู้ถึงประโยชน์',
    subtitle: 'Perceived Usefulness (PU)',
    description: 'การประเมินว่า Generative AI ช่วยให้ทำงานเร็วขึ้น เพิ่มประสิทธิภาพ ผลิตภาพ และประสิทธิผลอย่างไร',
    iconName: 'Zap',
    color: 'indigo',
    subDimensions: [
      {
        id: 'PU1',
        title: '1. การใช้ Generative AI ช่วยให้ทำงานเสร็จเร็วขึ้น',
        dimensionId: 'PU',
        questionIds: [1, 2, 3, 4, 5],
      },
      {
        id: 'PU2',
        title: '2. การใช้ Generative AI ช่วยเพิ่มประสิทธิภาพในการปฏิบัติงาน',
        dimensionId: 'PU',
        questionIds: [6, 7, 8, 9, 10],
      },
      {
        id: 'PU3',
        title: '3. การใช้ Generative AI ช่วยเพิ่มผลิตภาพในการทำงาน',
        dimensionId: 'PU',
        questionIds: [11, 12, 13, 14, 15],
      },
      {
        id: 'PU4',
        title: '4. การใช้ Generative AI ช่วยเพิ่มประสิทธิผลในการทำงาน',
        dimensionId: 'PU',
        questionIds: [16, 17, 18, 19, 20],
      },
      {
        id: 'PU5',
        title: '5. การรับรู้ถึงประโยชน์โดยรวมในการใช้ Generative AI',
        dimensionId: 'PU',
        questionIds: [21, 22, 23, 24, 25],
      },
    ],
  },
  {
    id: 'PEOU',
    number: 2,
    title: 'การรับรู้ถึงความง่ายในการใช้งาน',
    subtitle: 'Perceived Ease of Use (PEOU)',
    description: 'ความสะดวกในการเรียนรู้ ความเข้าใจในการสั่งการ การควบคุม และความคล่องตัวในการใช้งาน',
    iconName: 'Smile',
    color: 'teal',
    subDimensions: [
      {
        id: 'PEOU1',
        title: '1. ความง่ายในการเรียนรู้การใช้งาน Generative AI',
        dimensionId: 'PEOU',
        questionIds: [26, 27, 28, 29, 30],
      },
      {
        id: 'PEOU2',
        title: '2. ความชัดเจนและเข้าใจง่ายในการโต้ตอบกับระบบ Generative AI',
        dimensionId: 'PEOU',
        questionIds: [31, 32, 33, 34, 35],
      },
      {
        id: 'PEOU3',
        title: '3. ความสามารถในการควบคุมให้ Generative AI ทำงานตามต้องการ',
        dimensionId: 'PEOU',
        questionIds: [36, 37, 38, 39, 40],
      },
      {
        id: 'PEOU4',
        title: '4. ความง่ายในการพัฒนาความชำนาญในการใช้งาน Generative AI',
        dimensionId: 'PEOU',
        questionIds: [41, 42, 43, 44, 45],
      },
      {
        id: 'PEOU5',
        title: '5. การรับรู้ถึงความง่ายในการใช้งาน Generative AI โดยรวม',
        dimensionId: 'PEOU',
        questionIds: [46, 47, 48, 49, 50],
      },
    ],
  },
  {
    id: 'ACCEPTANCE',
    number: 3,
    title: 'การยอมรับการใช้เทคโนโลยี',
    subtitle: 'Technology Acceptance & Adoption',
    description: 'ความตั้งใจ พฤติกรรมการใช้งานในปัจจุบัน ความถี่ในการใช้ และการวางแผนนำ AI มาใช้ในอนาคต',
    iconName: 'Sparkles',
    color: 'violet',
    subDimensions: [
      {
        id: 'ACC1',
        title: '1. ความตั้งใจในการใช้งาน Generative AI',
        dimensionId: 'ACCEPTANCE',
        questionIds: [51, 52, 53, 54, 55],
      },
      {
        id: 'ACC2',
        title: '2. การคาดการณ์การใช้งานในอีก 6 เดือน ข้างหน้า',
        dimensionId: 'ACCEPTANCE',
        questionIds: [56, 57, 58, 59, 60],
      },
      {
        id: 'ACC3',
        title: '3. การใช้งาน Generative AI ในปัจจุบันอย่างสม่ำเสมอ',
        dimensionId: 'ACCEPTANCE',
        questionIds: [61, 62, 63, 64, 65],
      },
      {
        id: 'ACC4',
        title: '4. การใช้งาน Generative AI บ่อยครั้ง',
        dimensionId: 'ACCEPTANCE',
        questionIds: [66, 67, 68, 69, 70],
      },
      {
        id: 'ACC5',
        title: '5. การวางแผนใช้ Generative AI เพิ่มขึ้น',
        dimensionId: 'ACCEPTANCE',
        questionIds: [71, 72, 73, 74, 75],
      },
    ],
  },
];

export const SURVEY_QUESTIONS: SurveyQuestion[] = [
  // 1. การรับรู้ถึงประโยชน์ (PU) - 1. ช่วยให้ทำงานเสร็จเร็วขึ้น
  { id: 1, code: 'PU1_1', dimensionId: 'PU', subDimensionId: 'PU1', text: 'การใช้ Generative AI ช่วยให้ท่านร่างเอกสารหรือข้อความได้เร็วขึ้น' },
  { id: 2, code: 'PU1_2', dimensionId: 'PU', subDimensionId: 'PU1', text: 'การใช้ Generative AI ช่วยให้ท่านค้นหาและสรุปข้อมูลได้รวดเร็วขึ้น' },
  { id: 3, code: 'PU1_3', dimensionId: 'PU', subDimensionId: 'PU1', text: 'การใช้ Generative AI ช่วยให้ท่านลดเวลาในงานที่ต้องทำซ้ำ ๆ' },
  { id: 4, code: 'PU1_4', dimensionId: 'PU', subDimensionId: 'PU1', text: 'การใช้ Generative AI ช่วยให้ท่านตอบอีเมลหรือข้อความได้เร็วขึ้น' },
  { id: 5, code: 'PU1_5', dimensionId: 'PU', subDimensionId: 'PU1', text: 'การใช้ Generative AI ช่วยให้ท่านทำงานเสร็จทันกำหนดเวลาได้ง่ายขึ้น' },

  // 2. ช่วยเพิ่มประสิทธิภาพในการปฏิบัติงาน
  { id: 6, code: 'PU2_1', dimensionId: 'PU', subDimensionId: 'PU2', text: 'การใช้ Generative AI ช่วยให้ท่านปฏิบัติงานโดยรวมได้ดีขึ้น' },
  { id: 7, code: 'PU2_2', dimensionId: 'PU', subDimensionId: 'PU2', text: 'การใช้ Generative AI ช่วยให้ท่านทำงานผิดพลาดน้อยลง' },
  { id: 8, code: 'PU2_3', dimensionId: 'PU', subDimensionId: 'PU2', text: 'การใช้ Generative AI ช่วยให้ท่านได้แนวคิดหรือแนวทางใหม่ ๆ ในการแก้ปัญหางาน' },
  { id: 9, code: 'PU2_4', dimensionId: 'PU', subDimensionId: 'PU2', text: 'การใช้ Generative AI ช่วยให้ท่านส่งมอบงานที่มีคุณภาพดีขึ้น' },
  { id: 10, code: 'PU2_5', dimensionId: 'PU', subDimensionId: 'PU2', text: 'การใช้ Generative AI ช่วยให้ท่านปฏิบัติงานได้ตามมาตรฐานของหน่วยงานดีขึ้น' },

  // 3. ช่วยเพิ่มผลิตภาพในการทำงาน
  { id: 11, code: 'PU3_1', dimensionId: 'PU', subDimensionId: 'PU3', text: 'การใช้ Generative AI ช่วยให้ท่านทำงานได้ปริมาณมากขึ้นในเวลาเท่าเดิม' },
  { id: 12, code: 'PU3_2', dimensionId: 'PU', subDimensionId: 'PU3', text: 'การใช้ Generative AI ช่วยให้ท่านรับผิดชอบงานหลาย อย่างพร้อมกันได้มากขึ้น' },
  { id: 13, code: 'PU3_3', dimensionId: 'PU', subDimensionId: 'PU3', text: 'การใช้ Generative AI ช่วยให้ท่านลดภาระงานเอกสาร และงานธุรการ' },
  { id: 14, code: 'PU3_4', dimensionId: 'PU', subDimensionId: 'PU3', text: 'การใช้ Generative AI ช่วยให้ท่านมีเวลาให้กับงานที่ต้องใช้การคิดวิเคราะห์มากขึ้น' },
  { id: 15, code: 'PU3_5', dimensionId: 'PU', subDimensionId: 'PU3', text: 'การใช้ Generative AI ช่วยให้ท่านใช้เวลาและแรงงานในการทำงานน้อยลง' },

  // 4. ช่วยเพิ่มประสิทธิผลในการทำงาน
  { id: 16, code: 'PU4_1', dimensionId: 'PU', subDimensionId: 'PU4', text: 'การใช้ Generative AI ช่วยให้ท่านบรรลุเป้าหมายของงานได้ง่ายขึ้น' },
  { id: 17, code: 'PU4_2', dimensionId: 'PU', subDimensionId: 'PU4', text: 'การใช้ Generative AI ช่วยให้ท่านตัดสินใจในการทำงาน ได้ดีขึ้น' },
  { id: 18, code: 'PU4_3', dimensionId: 'PU', subDimensionId: 'PU4', text: 'การใช้ Generative AI ช่วยให้ท่านนำเสนองานได้ชัดเจนและ น่าเชื่อถือขึ้น' },
  { id: 19, code: 'PU4_4', dimensionId: 'PU', subDimensionId: 'PU4', text: 'การใช้ Generative AI ช่วยให้ท่านแก้ปัญหาในงานได้ตรงจุด มากขึ้น' },
  { id: 20, code: 'PU4_5', dimensionId: 'PU', subDimensionId: 'PU4', text: 'การใช้ Generative AI ช่วยให้ท่านสร้างผลงานที่ตรงตามความคาดหวังของหัวหน้าหรือลูกค้ามากขึ้น' },

  // 5. การรับรู้ถึงประโยชน์โดยรวมในการใช้ Generative AI
  { id: 21, code: 'PU5_1', dimensionId: 'PU', subDimensionId: 'PU5', text: 'ท่านพบว่า Generative AI มีประโยชน์ต่องานในหน้าที่ของท่าน' },
  { id: 22, code: 'PU5_2', dimensionId: 'PU', subDimensionId: 'PU5', text: 'ท่านพบว่า Generative AI คุ้มค่ากับเวลาที่ใช้เรียนรู้และ ใช้งาน' },
  { id: 23, code: 'PU5_3', dimensionId: 'PU', subDimensionId: 'PU5', text: 'ท่านพบว่า Generative AI เป็นเครื่องมือสำคัญที่สนับสนุนงานประจำวันของท่าน' },
  { id: 24, code: 'PU5_4', dimensionId: 'PU', subDimensionId: 'PU5', text: 'ท่านพบว่า การทำงานโดยมี Generative AI ช่วย ดีกว่า การทำงานโดยไม่มี' },
  { id: 25, code: 'PU5_5', dimensionId: 'PU', subDimensionId: 'PU5', text: 'ท่านพบว่า การนำ Generative AI มาใช้เป็นประโยชน์ต่อเพื่อนร่วมงานและหน่วยงาน' },

  // 2. การรับรู้ถึงความง่ายในการใช้งาน (PEOU) - 1. ความง่ายในการเรียนรู้การใช้งาน Generative AI
  { id: 26, code: 'PEOU1_1', dimensionId: 'PEOU', subDimensionId: 'PEOU1', text: 'ท่านเรียนรู้วิธีใช้ Generative AI ได้เองโดยไม่ต้องมีผู้สอนมาก' },
  { id: 27, code: 'PEOU1_2', dimensionId: 'PEOU', subDimensionId: 'PEOU1', text: 'ท่านเริ่มใช้งาน Generative AI ได้ภายในเวลาไม่นานหลังเริ่มลองใช้' },
  { id: 28, code: 'PEOU1_3', dimensionId: 'PEOU', subDimensionId: 'PEOU1', text: 'ท่านเข้าใจฟังก์ชันหลักของ Generative AI ได้ไม่ยาก' },
  { id: 29, code: 'PEOU1_4', dimensionId: 'PEOU', subDimensionId: 'PEOU1', text: 'ท่านจำขั้นตอนการใช้งาน Generative AI ได้ง่าย' },
  { id: 30, code: 'PEOU1_5', dimensionId: 'PEOU', subDimensionId: 'PEOU1', text: 'ท่านเรียนรู้จากคู่มือ วิดีโอ หรือตัวอย่างการใช้งาน Generative AI ได้ง่าย' },

  // 2. ความชัดเจนและเข้าใจง่ายในการโต้ตอบกับระบบ Generative AI
  { id: 31, code: 'PEOU2_1', dimensionId: 'PEOU', subDimensionId: 'PEOU2', text: 'คำตอบที่ Generative AI ให้เข้าใจง่าย' },
  { id: 32, code: 'PEOU2_2', dimensionId: 'PEOU', subDimensionId: 'PEOU2', text: 'ท่านสั่งงาน Generative AI ด้วยภาษาที่ไม่เป็นทางการ แล้วได้คำตอบอย่างชัดเจน' },
  { id: 33, code: 'PEOU2_3', dimensionId: 'PEOU', subDimensionId: 'PEOU2', text: 'หน้าจอและเมนูของ Generative AI เข้าใจง่าย' },
  { id: 34, code: 'PEOU2_4', dimensionId: 'PEOU', subDimensionId: 'PEOU2', text: 'ท่านเข้าใจว่าควรพิมพ์คำสั่งอย่างไรจึงจะได้ผลลัพธ์ที่ต้องการ' },
  { id: 35, code: 'PEOU2_5', dimensionId: 'PEOU', subDimensionId: 'PEOU2', text: 'ข้อความแนะนำหรือแจ้งเตือนจากระบบมีความชัดเจน' },

  // 3. ความสามารถในการควบคุมให้ Generative AI ทำงานตามต้องการ
  { id: 36, code: 'PEOU3_1', dimensionId: 'PEOU', subDimensionId: 'PEOU3', text: 'ท่านได้ผลลัพธ์ตรงตามที่ต้องการได้โดยง่าย' },
  { id: 37, code: 'PEOU3_2', dimensionId: 'PEOU', subDimensionId: 'PEOU3', text: 'ท่านปรับแก้คำสั่งเพื่อให้ได้คำตอบที่ดีขึ้นได้โดยง่าย' },
  { id: 38, code: 'PEOU3_3', dimensionId: 'PEOU', subDimensionId: 'PEOU3', text: 'ท่านกำหนดรูปแบบ น้ำเสียง หรือความยาวของคำตอบได้ตามต้องการ' },
  { id: 39, code: 'PEOU3_4', dimensionId: 'PEOU', subDimensionId: 'PEOU3', text: 'ท่านสั่งให้ Generative AI ทำงานต่อเนื่องหลายขั้นตอน ได้โดยไม่ยุ่งยาก' },
  { id: 40, code: 'PEOU3_5', dimensionId: 'PEOU', subDimensionId: 'PEOU3', text: 'ท่านรู้สึกว่าควบคุมการทำงานของ Generative AI ได้' },

  // 4. ความง่ายในการพัฒนาความชำนาญในการใช้งาน Generative AI
  { id: 41, code: 'PEOU4_1', dimensionId: 'PEOU', subDimensionId: 'PEOU4', text: 'ท่านใช้งาน Generative AI ได้คล่องขึ้นเมื่อใช้ซ้ำ' },
  { id: 42, code: 'PEOU4_2', dimensionId: 'PEOU', subDimensionId: 'PEOU4', text: 'ท่านพัฒนาทักษะการเขียนคำสั่ง ได้ในเวลาไม่นาน' },
  { id: 43, code: 'PEOU4_3', dimensionId: 'PEOU', subDimensionId: 'PEOU4', text: 'ท่านใช้ความสามารถขั้นสูงของ Generative AI เพิ่มเติมได้ง่าย' },
  { id: 44, code: 'PEOU4_4', dimensionId: 'PEOU', subDimensionId: 'PEOU4', text: 'ท่านใช้ Generative AI กับงานหลายประเภทได้โดยไม่ต้องเรียนรู้ใหม่มาก' },
  { id: 45, code: 'PEOU4_5', dimensionId: 'PEOU', subDimensionId: 'PEOU4', text: 'ท่านเชื่อว่าตนเองจะเป็นผู้ใช้ Generative AI ที่ชำนาญได้ในเวลาไม่นาน' },

  // 5. การรับรู้ถึงความง่ายในการใช้งาน Generative AI โดยรวม
  { id: 46, code: 'PEOU5_1', dimensionId: 'PEOU', subDimensionId: 'PEOU5', text: 'ท่านพบว่า Generative AI ใช้งานง่าย' },
  { id: 47, code: 'PEOU5_2', dimensionId: 'PEOU', subDimensionId: 'PEOU5', text: 'ท่านพบว่า การใช้งาน Generative AI ไม่ต้องใช้ความพยายามหรือสมาธิมาก' },
  { id: 48, code: 'PEOU5_3', dimensionId: 'PEOU', subDimensionId: 'PEOU5', text: 'ท่านพบว่า การใช้งาน Generative AI ไม่ซับซ้อน' },
  { id: 49, code: 'PEOU5_4', dimensionId: 'PEOU', subDimensionId: 'PEOU5', text: 'ท่านใช้งาน Generative AI ได้โดยไม่ต้องมีความรู้ด้านเทคนิคหรือการเขียนโปรแกรม' },
  { id: 50, code: 'PEOU5_5', dimensionId: 'PEOU', subDimensionId: 'PEOU5', text: 'ท่านใช้งาน Generative AI ได้ง่ายทั้งบนคอมพิวเตอร์และโทรศัพท์มือถือ' },

  // 3. การยอมรับการใช้เทคโนโลยี (ACCEPTANCE) - 1. ความตั้งใจในการใช้งาน Generative AI
  { id: 51, code: 'ACC1_1', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC1', text: 'ท่านตั้งใจจะใช้ Generative AI ในการปฏิบัติงานต่อไปในอนาคต' },
  { id: 52, code: 'ACC1_2', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC1', text: 'ท่านตั้งใจจะเรียนรู้วิธีใช้ Generative AI เพิ่มเติม' },
  { id: 53, code: 'ACC1_3', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC1', text: 'ท่านพร้อมปรับวิธีการทำงาน โดยใช้ Generative AI ร่วมด้วย' },
  { id: 54, code: 'ACC1_4', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC1', text: 'ท่านจะเลือกใช้ Generative AI เป็นเครื่องมือหนึ่งในการทำงาน เมื่อเริ่มงานใหม่' },
  { id: 55, code: 'ACC1_5', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC1', text: 'ท่านมุ่งมั่นที่จะใช้ Generative AI ให้เกิดประโยชน์ต่อการทำงาน' },

  // 2. การคาดการณ์การใช้งานในอีก 6 เดือน ข้างหน้า
  { id: 56, code: 'ACC2_1', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC2', text: 'ท่านคาดว่าจะยังใช้ Generative AI ในการทำงานอย่างต่อเนื่องในอีก 6 เดือนข้างหน้า' },
  { id: 57, code: 'ACC2_2', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC2', text: 'ท่านคาดว่าจะยังใช้ Generative AI ต่อไปแม้องค์กรไม่ได้กำหนดเป็นนโยบาย' },
  { id: 58, code: 'ACC2_3', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC2', text: 'ท่านคาดว่าจะใช้ Generative AI กับงานประจำสัปดาห์ของท่าน' },
  { id: 59, code: 'ACC2_4', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC2', text: 'ท่านคาดว่าจะใช้ Generative AI กับงานหลายประเภทมากขึ้น' },
  { id: 60, code: 'ACC2_5', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC2', text: 'ท่านเชื่อว่า Generative AI จะเป็นส่วนหนึ่งของวิธีทำงานของท่าน' },

  // 3. การใช้งาน Generative AI ในปัจจุบันอย่างสม่ำเสมอ
  { id: 61, code: 'ACC3_1', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC3', text: 'ปัจจุบันท่านใช้ Generative AI ช่วยงานเป็นประจำ' },
  { id: 62, code: 'ACC3_2', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC3', text: 'ท่านใช้ Generative AI ทุกสัปดาห์' },
  { id: 63, code: 'ACC3_3', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC3', text: 'ท่านใช้ Generative AI กับงานที่ปฏิบัติจริง ไม่ใช่เพียงทดลองใช้' },
  { id: 64, code: 'ACC3_4', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC3', text: 'การใช้ Generative AI เป็นส่วนหนึ่งของกิจวัตรการทำงานของท่าน' },
  { id: 65, code: 'ACC3_5', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC3', text: 'ท่านใช้ Generative AI ในงานหลายรูปแบบ เช่น เขียน สรุป วิเคราะห์ แปลภาษา' },

  // 4. การใช้งาน Generative AI บ่อยครั้ง
  { id: 66, code: 'ACC4_1', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC4', text: 'ท่านใช้ Generative AI หลายครั้งในหนึ่งวันทำงาน' },
  { id: 67, code: 'ACC4_2', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC4', text: 'ท่านใช้ Generative AI ก่อนลงมือทำงานหลายประเภท' },
  { id: 68, code: 'ACC4_3', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC4', text: 'ท่านใช้เวลาส่วนหนึ่งของแต่ละวันทำงานกับ Generative AI อย่างสม่ำเสมอ' },
  { id: 69, code: 'ACC4_4', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC4', text: 'เมื่อติดขัดในการทำงาน ท่านมักใช้ Generative AI ช่วยเป็นอันดับแรก' },
  { id: 70, code: 'ACC4_5', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC4', text: 'ท่านใช้ Generative AI บ่อยกว่าเมื่อ 6 เดือนก่อน' },

  // 5. การวางแผนใช้ Generative AI เพิ่มขึ้น
  { id: 71, code: 'ACC5_1', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC5', text: 'ท่านวางแผนจะใช้ Generative AI ในงานให้มากขึ้น' },
  { id: 72, code: 'ACC5_2', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC5', text: 'ท่านวางแผนจะใช้กับงานใหม่ที่ยังไม่เคยใช้' },
  { id: 73, code: 'ACC5_3', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC5', text: 'ท่านวางแผนจะลงทุนเวลาเรียนรู้เพื่อใช้ให้ได้ประโยชน์มากขึ้น' },
  { id: 74, code: 'ACC5_4', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC5', text: 'ท่านวางแผนจะใช้เครื่องมือ Generative AI หลายชนิดมากขึ้น' },
  { id: 75, code: 'ACC5_5', dimensionId: 'ACCEPTANCE', subDimensionId: 'ACC5', text: 'ท่านวางแผนจะผสาน Generative AI เข้ากับขั้นตอนงานประจำให้มากขึ้น' },
];

export const QUESTION_MAP = new Map(SURVEY_QUESTIONS.map((q) => [q.id, q]));
