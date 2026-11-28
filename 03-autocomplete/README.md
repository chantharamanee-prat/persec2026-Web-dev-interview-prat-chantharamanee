# ข้อ 3 — autocomplete

## โจทย์โดยย่อ
`autocomplete(search, items, maxResult)` ค้นหา `search` ใน `items` แบบ ignore case แล้วเรียงผลลัพธ์: ขึ้นต้น → อยู่ระหว่างกลาง → อยู่ท้ายคำ (stable ในแต่ละกลุ่ม) และตัดเหลือไม่เกิน `maxResult`
ตัวอย่าง: `autocomplete("th", ["Mother","Think","Worthy","Apple","Android"], 2)` => `["Think","Mother"]`

## แนวคิด/อัลกอริทึม
วนผ่าน items ครั้งเดียว หาตำแหน่งแรก (`indexOf`) ของ search ในคำที่แปลงเป็นตัวพิมพ์เล็ก แล้วแยกลง 3 กลุ่ม (index 0 = ขึ้นต้น, index + ความยาว = ความยาวคำ = ท้ายคำ, นอกนั้น = กลาง) จากนั้นต่อกลุ่มตามลำดับแล้ว `slice` ตาม `maxResult`

## Complexity
- Time: O(n · m) เมื่อ n = จำนวน items, m = ความยาวคำโดยเฉลี่ย
- Space: O(n)

## สมมติฐาน
- ใช้ตำแหน่งที่พบครั้งแรก (indexOf) ในการจัดกลุ่ม; คำที่เท่ากับ search พอดีถือเป็นกลุ่มขึ้นต้น
- `maxResult <= 0` หรือ NaN → `[]`; มากกว่าจำนวนผลลัพธ์ → คืนทั้งหมด
- `search` ว่าง หรือ items ว่าง → `[]`
- คืนคำตามตัวพิมพ์เดิม และไม่แก้ array เดิม

## วิธีรัน
- เทสต์: `npm run test:q3`
- demo: `npx tsx 03-autocomplete/src/demo.ts`

## Prompt ที่ใช้สั่งงาน AI (subagent Claude Sonnet)

Prompt ที่ส่งให้ subagent:

> อ่านไฟล์ `common.md` (กติการ่วม) และ `q3.md` (โจทย์ข้อ 3) แล้วทำงานตามที่ระบุทั้งหมดให้เสร็จ ตอบกลับเป็นภาษาไทยสั้น ๆ

เนื้อหา `q3.md`:

> ## ข้อ 3 — ฟังก์ชัน autocomplete (โฟลเดอร์ `03-autocomplete`, prefix `03-`)
>
> เขียนฟังก์ชัน `autocomplete(search: string, items: string[], maxResult: number): string[]`
> - ค้นหา `search` ใน `items` แบบ ignore case คืนเฉพาะคำที่มี `search` เป็นส่วนหนึ่งของข้อความ
> - เรียงลำดับผลลัพธ์:
>   1. คำที่ **ขึ้นต้น** ด้วย search มาก่อน
>   2. ถัดมาคือคำที่ search อยู่ **ระหว่างกลาง**
>   3. สุดท้ายคือคำที่ search อยู่ **ท้ายคำ**
> - ภายในกลุ่มเดียวกันให้คงลำดับเดิมตาม items (stable)
> - ตัดผลลัพธ์ให้เหลือไม่เกิน `maxResult`
>
> ตัวอย่างจากโจทย์ (ต้องผ่าน):
> `autocomplete("th", ["Mother", "Think", "Worthy", "Apple", "Android"], 2)` => `["Think", "Mother"]`
> (ค้นเจอ Mother, Think, Worthy → เรียงได้ Think, Mother, Worthy → ตัดเหลือ 2)
>
> สมมติฐานที่ต้องจัดการและเขียนเทสต์:
> - ใช้ตำแหน่งที่พบ **ครั้งแรก** (indexOf) ในการจัดกลุ่ม; ถ้าคำเท่ากับ search พอดี ถือเป็นกลุ่ม "ขึ้นต้น"
> - `maxResult <= 0` → `[]`, `maxResult` มากกว่าจำนวนผลลัพธ์ → คืนทั้งหมด
> - `search` ว่าง → `[]`; items ว่าง → `[]`
> - คืนค่าคำตามตัวพิมพ์เดิมใน items และไม่แก้ array เดิม

ส่วน "กติการ่วม" (`common.md`) ที่ใช้เหมือนกันทุกข้อ ดูได้ที่ [`../prompts.md`](../prompts.md)
