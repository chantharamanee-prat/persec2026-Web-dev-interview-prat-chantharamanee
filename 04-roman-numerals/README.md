# ข้อ 4 — แปลงเลขโรมัน (Modern Roman Numerals)

## โจทย์โดยย่อ
เขียน 2 ฟังก์ชัน
- `toRoman(value: number): string` แปลงจำนวนเต็มเป็นเลขโรมันมาตรฐาน (subtractive: IV, IX, XL, XC, CD, CM)
- `fromRoman(roman: string): number` แปลงเลขโรมันกลับเป็นจำนวนเต็ม

ตัวอย่าง: 1989 => `MCMLXXXIX`, 2000 => `MM`, 68 => `LXVIII`, 109 => `CIX`

## แนวคิด/อัลกอริทึม
- `toRoman`: ใช้ตารางค่า 13 ค่า (1000, 900, 500, ..., 4, 1) เรียงจากมากไปน้อย แล้วใช้วิธี greedy ลบค่าและต่อสัญลักษณ์
- `fromRoman`: อ่านทีละตัว ถ้าค่าตัวปัจจุบันน้อยกว่าตัวถัดไปให้ลบ ไม่เช่นนั้นให้บวก จากนั้น validate โดยแปลงผลกลับด้วย `toRoman` แล้วเทียบกับ input (ตัวพิมพ์ใหญ่) เพื่อปฏิเสธรูปแบบที่ผิดมาตรฐาน เช่น `IIII`, `IC`, `VX`, `MMMM`

## Complexity
- `toRoman`: Time O(1) (จำนวนรอบจำกัดด้วยช่วง 1–3999), Space O(1)
- `fromRoman`: Time O(n) เมื่อ n คือความยาว string (และ validate เพิ่ม O(1)), Space O(n)

## สมมติฐาน
- ช่วงที่รองรับ 1–3999 ค่านอกช่วง ไม่ใช่จำนวนเต็ม หรือ NaN จะ throw `RangeError`
- `fromRoman` รับตัวพิมพ์เล็กได้ (`"mmxxvi"` => 2026)
- string ว่าง ตัวอักษรที่ไม่ใช่เลขโรมัน หรือรูปแบบไม่เป็นมาตรฐาน จะ throw `RangeError`

## วิธีรัน
```bash
npm run test:q4
npx tsx 04-roman-numerals/src/demo.ts
```

## Prompt ที่ใช้สั่งงาน AI (subagent Claude Sonnet)

Prompt ที่ส่งให้ subagent:

> อ่านไฟล์ `common.md` (กติการ่วม) และ `q4.md` (โจทย์ข้อ 4) แล้วทำงานตามที่ระบุทั้งหมดให้เสร็จ ตอบกลับเป็นภาษาไทยสั้น ๆ

เนื้อหา `q4.md`:

> ## ข้อ 4 — แปลงเลขโรมัน (Modern Roman Numerals) (โฟลเดอร์ `04-roman-numerals`, prefix `04-`)
>
> เขียน 2 ฟังก์ชัน:
> - `toRoman(value: number): string` — รับ Int แปลงเป็นเลขโรมันรูปแบบมาตรฐาน (subtractive: IV=4, IX=9, XL=40, XC=90, CD=400, CM=900)
> - `fromRoman(roman: string): number` — รับ string เลขโรมันแปลงกลับเป็น Int
>
> สัญลักษณ์: I=1, V=5, X=10, L=50, C=100, D=500, M=1000 (ไม่มีเลข 0)
>
> ตัวอย่างจากโจทย์ (ต้องผ่านทั้งสองทิศทาง):
> - 1989 => "MCMLXXXIX"
> - 2000 => "MM"
> - 68 => "LXVIII"
> - 109 => "CIX"
>
> สมมติฐานและเทสต์เพิ่ม:
> - ช่วงที่รองรับ 1–3999; ค่านอกช่วง, ไม่ใช่จำนวนเต็ม, NaN → throw `RangeError`
> - `fromRoman` รับตัวพิมพ์เล็กได้ (`"mmxxvi"` → 2026) แต่ต้อง **validate รูปแบบมาตรฐาน** ด้วย — string ว่าง, ตัวอักษรที่ไม่ใช่เลขโรมัน, หรือรูปแบบผิดมาตรฐาน เช่น `"IIII"`, `"IC"`, `"VX"`, `"MMMM"` → throw `RangeError` (แนะนำ: แปลงแล้วตรวจว่า `toRoman(result) === input.toUpperCase()`)
> - เทสต์แบบ round-trip: ทุกค่า 1..3999 ต้อง `fromRoman(toRoman(n)) === n`
> - ค่าขอบ: 1 => "I", 4 => "IV", 9 => "IX", 3999 => "MMMCMXCIX"

ส่วน "กติการ่วม" (`common.md`) ที่ใช้เหมือนกันทุกข้อ ดูได้ที่ [`../prompts.md`](../prompts.md)
