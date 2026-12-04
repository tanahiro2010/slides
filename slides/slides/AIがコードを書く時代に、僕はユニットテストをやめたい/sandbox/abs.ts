// 誤実装: 負数の扱いが x===-1 だけ抜けている
function myAbs(x: number): number {
  if (x === -1) return -1;   // バグ
  return x < 0 ? -x : x;
}
// 非負のみのテスト → 通る
const okCases: [number, number][] = [[0,0],[1,1],[5,5],[100,100]];
for (const [i,e] of okCases) console.assert(myAbs(i)===e, `FAIL ${i}`);
console.log('non-negative tests: passed');
console.log('myAbs(-1) =', myAbs(-1), '(expected 1)');
