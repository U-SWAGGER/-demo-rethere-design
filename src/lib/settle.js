// 낸 사람을 모두 적었을 때만 누가 누구에게 보낼지 계산함. 똑같이 나누고 남는 원 단위는 낸 사람이 냄
export const settle = (X, W) => {
  const N = W.length,
    miss = X.filter((x) => !W.includes(x.who)).length,
    b = W.map(() => 0),
    out = [];
  X.forEach((x) => {
    const e = Math.floor(x.a / N);
    W.forEach((n, i) => {
      b[i] += n === x.who ? e * (N - 1) : -e;
    });
  });
  if (!miss)
    for (;;) {
      const f = b.indexOf(Math.min(...b)),
        t = b.indexOf(Math.max(...b)),
        a = Math.min(-b[f], b[t]);
      if (!(a > 0)) break;
      b[f] += a;
      b[t] -= a;
      out.push({ f, t, a });
    }
  return { N, miss, out, per: Math.floor(X.reduce((s, x) => s + x.a, 0) / N) };
};
