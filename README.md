# persec2026-Web-dev-interview-prat-chantharamanee

คำตอบแบบทดสอบ Pre-Interview ตำแหน่ง **Web Developer** — Persec 2026
เขียนด้วย **TypeScript** ทั้งหมด พร้อม unit test (Vitest) ทุกข้อ

> ใช้ AI ช่วยเขียนโค้ด — prompt ทั้งหมดที่ใช้อยู่ใน [`prompts.md`](./prompts.md) และใน README ของแต่ละข้อ (หัวข้อ "Prompt ที่ใช้สั่งงาน AI")

## โครงสร้างโปรเจกต์

```
.
├── 01-valid-brackets/       ข้อ 1  ตรวจสอบการเปิด-ปิดวงเล็บ
├── 02-natural-sort/         ข้อ 2  เรียง array string (natural sort)
├── 03-autocomplete/         ข้อ 3  autocomplete
├── 04-roman-numerals/       ข้อ 4  แปลงเลขโรมัน ↔ Int
├── 05-descending-digits/    ข้อ 5  เรียงหลักตัวเลขจากมากไปน้อย
├── 06-tribonacci/           ข้อ 6  Tribonacci
├── prompts.md               prompt ที่ใช้กับ AI ทุกข้อ
├── package.json
├── tsconfig.json
└── vitest.config.ts
```

ทุกข้อมีโครงสร้างเหมือนกัน:

```
NN-xxx/
├── src/index.ts         โค้ดคำตอบ (export ฟังก์ชัน)
├── src/demo.ts          รันตัวอย่างจากโจทย์แล้วพิมพ์ผลลัพธ์
├── tests/index.test.ts  unit test
└── README.md            แนวคิด, complexity, สมมติฐาน
```

## สิ่งที่ต้องมี

- Node.js 18 ขึ้นไป (ทดสอบกับ Node 22)

```bash
npm install
```

## วิธีรันทดสอบ

### รันเทสต์ทุกข้อ

```bash
npm test
```

### รันเทสต์ทีละข้อ

| ข้อ | หัวข้อ | รันเทสต์ | รันตัวอย่าง (demo) |
|---|---|---|---|
| 1 | ตรวจสอบวงเล็บ | `npm run test:q1` | `npx tsx 01-valid-brackets/src/demo.ts` |
| 2 | Natural sort | `npm run test:q2` | `npx tsx 02-natural-sort/src/demo.ts` |
| 3 | Autocomplete | `npm run test:q3` | `npx tsx 03-autocomplete/src/demo.ts` |
| 4 | เลขโรมัน | `npm run test:q4` | `npx tsx 04-roman-numerals/src/demo.ts` |
| 5 | เรียงหลักตัวเลข | `npm run test:q5` | `npx tsx 05-descending-digits/src/demo.ts` |
| 6 | Tribonacci | `npm run test:q6` | `npx tsx 06-tribonacci/src/demo.ts` |

### คำสั่งอื่น ๆ

```bash
npm run test:watch      # รันเทสต์แบบ watch mode ระหว่างแก้โค้ด
npm run test:coverage   # รันเทสต์พร้อมรายงาน coverage
npm run typecheck       # ตรวจ type ด้วย tsc (strict mode)
```

## สรุปฟังก์ชันแต่ละข้อ

| ข้อ | ฟังก์ชัน | ตัวอย่าง |
|---|---|---|
| 1 | `isValidBrackets(input: string): boolean` | `"([{}])"` → `true` |
| 2 | `sortCodes(items: string[]): string[]` | `["TH19","SG20","TH2"]` → `["SG20","TH2","TH19"]` |
| 3 | `autocomplete(search, items, maxResult): string[]` | `("th", ["Mother","Think","Worthy","Apple","Android"], 2)` → `["Think","Mother"]` |
| 4 | `toRoman(value: number): string` / `fromRoman(roman: string): number` | `1989` ↔ `"MCMLXXXIX"` |
| 5 | `sortDigitsDescending(value: number): number` | `3008` → `8300` |
| 6 | `tribonacci(signature: number[], n: number): number[]` | `([1,3,5], 5)` → `[1,3,5,9,17]` |

> **หมายเหตุข้อ 6:** ตัวอย่างในโจทย์ `[2, 3, 1, 6, 9, 16]` ไม่ตรงกับกฎ "บวก 3 ตัวก่อนหน้า" (3 + 1 + 6 = 10) ลำดับที่ถูกต้องคือ `[2, 3, 1, 6, 10, 17]` เทสต์จึงใช้ค่าที่ถูกต้อง รายละเอียดอยู่ใน [`06-tribonacci/README.md`](./06-tribonacci/README.md)

สมมติฐานในกรณีที่โจทย์ไม่ได้ระบุ (เช่น input ไม่ถูกต้อง หรือ signature ของ Tribonacci มีไม่ถึง 3 ตัว) อธิบายไว้ใน README ของแต่ละข้อ
