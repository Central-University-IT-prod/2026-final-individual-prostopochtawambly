//Вайбкод частично
function normaliseAns(ans: string): string {
  return ans
    .trim()
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/\s+/g, " ")
    .replace(/-+/g, "-");
}
function getWords(s: string): string[] {
  return normaliseAns(s)
    .split(" ")
    .map((w) => w.trim())
    .filter((w) => w.length > 1);
}
function wordsMatch(user: string, correct: string): boolean {
  const userSet = new Set(getWords(user));
  const correctSet = new Set(getWords(correct));
  if (correctSet.size === 0) return false;
  let cnt = 0;
  for (const now of correctSet) {
    if (userSet.has(now)) {
      cnt++;
    }
  }
  return correctSet.size === 1 ? cnt === 1 : cnt / correctSet.size >= 0.8;
}

function getBigrams(s: string): string[] {
  const t = normaliseAns(s);
  const res: string[] = [];
  for (let i = 0; i < t.length - 1; i++) {
    res.push(t.slice(i, i + 2));
  }
  return res;
}
function bigramSimilarity(a: string, b: string): number {
  const A = getBigrams(a);
  const B = getBigrams(b);
  if (A.length === 0 || B.length === 0) return 0;
  const cnt = new Map<string, number>();
  for (const x of A) cnt.set(x, (cnt.get(x) ?? 0) + 1);
  let common = 0;
  for (const y of B) {
    const n = cnt.get(y) ?? 0;
    if (n > 0) {
      common++;
      cnt.set(y, n - 1);
    }
  }
  return (2 * common) / (A.length + B.length);
}
function fuzzyMatch(user: string, correct: string): boolean {
  const u = normaliseAns(user);
  const c = normaliseAns(correct);
  if (!u || !c) return false;

  const sim = bigramSimilarity(u, c);
  const maxLen = Math.max(u.length, c.length);

  if (maxLen <= 6) return sim >= 0.9;
  return sim >= 0.82;
}

export function checkAns(
  userAns: string,
  correctAns: string | string[],
): boolean {
  if (!userAns || !correctAns) return false;

  const list = Array.isArray(correctAns) ? correctAns : [correctAns];
  const userNorm = normaliseAns(userAns);

  for (const now of list) {
    if (normaliseAns(now) === userNorm) return true;
  }

  for (const now of list) {
    if (wordsMatch(userAns, now)) return true;
  }

  for (const now of list) {
    if (fuzzyMatch(userAns, now)) return true;
  }

  return false;
}
