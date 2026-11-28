/**
 * สร้างลำดับ Tribonacci ความยาว n จากค่าเริ่มต้น signature
 * สมาชิกถัดไป = ผลบวกของสมาชิกก่อนหน้าสูงสุด 3 ตัว (เท่าที่มี)
 *
 * @param signature ค่าเริ่มต้น 0-3 ตัว (จำนวนเต็ม)
 * @param n จำนวนสมาชิกทั้งหมดที่ต้องการ รวมค่าเริ่มต้น (จำนวนเต็มไม่ติดลบ)
 * @returns array ใหม่ความยาว n (ไม่แก้ signature เดิม)
 * @throws {RangeError} เมื่อ input ไม่ถูกต้อง
 */
export function tribonacci(signature: number[], n: number): number[] {
  if (!Array.isArray(signature) || signature.length > 3) {
    throw new RangeError('signature must be an array of at most 3 items');
  }
  if (!signature.every((value) => Number.isInteger(value))) {
    throw new RangeError('signature items must be integers');
  }
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError('n must be a non-negative integer');
  }

  const result = signature.slice(0, n);
  while (result.length < n) {
    const window = result.slice(-3);
    result.push(window.reduce((sum, value) => sum + value, 0));
  }
  return result;
}
