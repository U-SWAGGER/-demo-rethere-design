import { won } from './format.js';

// 카카오톡은 200자까지라, 넘으면 지출 목록을 뺀다
export const costT = (t, X, K, W) => {
  const sum = '총 지출 ' + won(X.reduce((s, x) => s + x.a, 0)) + '원',
    who = K.out.length
      ? '\n\n' + K.out.map((x) => W[x.f] + ' → ' + W[x.t] + ' ' + won(x.a) + '원').join('\n')
      : X.length && K.N > 1
        ? '\n한 사람당 ' + won(K.per) + '원'
        : '',
    f = (l) =>
      t.t +
      ' 경비 정산이에요.\n' +
      (t.s ? t.d + '\n' : '') +
      '\n' +
      l +
      sum +
      who +
      '\n\n보낼 계좌: \n\n정산 내역 https://rethere.example/s/8Fk2Qz',
    a = f(
      X.length
        ? [...X]
            .reverse()
            .map((x) => '- ' + x.n + ' ' + won(x.a) + '원')
            .join('\n') + '\n'
        : '',
    );
  return a.length > 200 ? f('') : a;
};
