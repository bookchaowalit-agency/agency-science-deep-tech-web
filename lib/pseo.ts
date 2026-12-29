export type PseoService = Readonly<{
  kind: 'service';
  slug: string;
  name: string;
  title: string;
  description: string;
  intent: string;
  buyer: string;
  context: string;
  workflow: readonly string[];
  deliverables: readonly string[];
  evidence: readonly string[];
  readiness: string;
  agencySlug: string;
  agencyName: string;
  agencyThaiName: string;
  agencyStatus: 'incubating' | 'target' | 'locked';
  agencyStage: string;
}>;

export const pseoService: PseoService = {
  "kind": "service",
  "slug": "deep-tech-commercialization-map",
  "name": "ประเมินเทคโนโลยีและวางแผนออกตลาด",
  "title": "ประเมินเทคโนโลยีและวางแผนออกตลาด สำหรับงานวิจัย",
  "description": "ประเมินเทคโนโลยีทีละรายการ พร้อมแผนเรื่อง IP พันธมิตร ผลิตภัณฑ์ และหลักฐานที่ต้องหาเพิ่ม",
  "intent": "อยากเชื่อมงานวิจัยกับ IP ผลิตภัณฑ์ พันธมิตร และตลาด โดยแยกสิ่งที่พิสูจน์แล้วออกจากข้อสันนิษฐาน",
  "buyer": "ผู้ก่อตั้ง นักวิจัย และผู้ซื้อเทคโนโลยี",
  "context": "เริ่มจากตรวจด้านเทคนิคและทำแผนออกตลาด ก่อนลงทุนหรือตั้งกิจการ ไม่ใช่การรับรองผลวิจัย",
  "workflow": [
    "กำหนดว่าเทคโนโลยีอ้างว่าทำอะไรได้ และจะใช้กับอะไร",
    "ตรวจหลักฐาน ความพร้อม สิ่งที่ต้องพึ่งพา และคำถามเรื่อง IP",
    "วางสมมติฐานเรื่องพันธมิตร ผลิตภัณฑ์ และตลาด",
    "จัดลำดับการทดลองและหลักฐานที่ต้องหาเพิ่ม"
  ],
  "deliverables": [
    "ทะเบียนข้ออ้างทางเทคนิคกับหลักฐาน",
    "รายการคำถามเรื่อง IP และสิ่งที่ต้องพึ่งพา",
    "สมมติฐานเรื่องพันธมิตรและผลิตภัณฑ์",
    "แผนขั้นถัดไปสู่ตลาด"
  ],
  "evidence": [
    "ไม่อ้างการรับรองทางวิทยาศาสตร์ ความเป็นเจ้าของสิทธิบัตร หรือการตอบรับจากตลาดโดยไม่มีหลักฐาน",
    "ไม่เก็บงานวิจัยลับหรือ IP ที่ยังไม่เผยแพร่ไว้บนเว็บหรือคลังโค้ดสาธารณะ",
    "การรับรองทางเทคนิคและกฎหมายทรัพย์สินทางปัญญาต้องใช้ผู้เชี่ยวชาญที่เหมาะสม"
  ],
  "readiness": "ก่อนเปิดรับการสอบถาม ต้องมีผู้นำด้านวิทยาศาสตร์และเทคโนโลยี ผู้ดูแลหลักฐาน ขอบเขตเรื่อง IP และผู้ตรวจงานวิจัย",
  "agencySlug": "science-deep-tech",
  "agencyName": "Science & Deep Tech",
  "agencyThaiName": "วิทยาศาสตร์และ Deep Tech",
  "agencyStatus": "target",
  "agencyStage": "P3"
};
