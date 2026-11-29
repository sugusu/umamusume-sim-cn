/* 浏览器里没有 node:assert，这里给个等价的最小实现 */
function assertOk(v: any, msg?: string) {
  if (!v) throw new Error(typeof msg === "string" ? msg : "assertion failed");
}
export const strict: any = assertOk;
strict.ok = assertOk;
strict.equal = (a: any, b: any, m?: string) => assertOk(a == b, m);
strict.deepEqual = (a: any, b: any, m?: string) => assertOk(a === b, m);
export default assertOk;
