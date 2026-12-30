// 첫 화면의 필름을 canvas에 그린다. canvas 안의 img 세 장이 필름 칸, 네 번째가 릴이다
const FILM = (() => {
  const K = [
      [91.0, 589.4, 133, 841.5, -0.5],
      [92.0, 584.0, 134.1, 840.6, -0.37],
      [94.0, 574.6, 136.3, 838.4, -0.11],
      [97.0, 567.1, 139.5, 835.2, 0.21],
      [101.0, 561.0, 143.9, 831.4, 0.61],
      [106.0, 555.3, 149.3, 827.0, 1.0],
      [113.0, 548.5, 157.0, 821.6, 1.38],
      [122.0, 541.5, 166.8, 816.4, 1.75],
      [134.0, 533.7, 179.8, 810.8, 2.21],
      [148.0, 526.3, 195.0, 805.4, 2.68],
      [164.0, 519.3, 212.2, 800.0, 3.19],
      [182.0, 512.7, 231.3, 794.8, 3.72],
      [202.0, 506.5, 252.1, 790.2, 4.27],
      [228.0, 499.2, 278.8, 785.0, 4.95],
      [254.0, 492.7, 305.4, 781.1, 5.6],
      [280.0, 487.8, 332.0, 778.4, 6.25],
      [306.0, 484.0, 358.6, 775.9, 6.88],
      [332.0, 480.6, 385.0, 773.4, 7.51],
      [358.0, 477.6, 411.5, 770.8, 8.13],
      [384.0, 474.9, 437.8, 768.0, 8.74],
      [410.0, 472.3, 464.2, 764.7, 9.35],
      [436.0, 469.8, 490.4, 761.0, 9.96],
      [462.0, 467.5, 516.7, 757.3, 10.58],
      [488.0, 465.4, 542.8, 753.7, 11.19],
      [514.0, 463.0, 569.0, 750.2, 11.8],
      [540.0, 460.1, 595.1, 746.6, 12.42],
      [566.0, 456.6, 621.2, 742.6, 13.05],
      [592.0, 452.8, 647.3, 738.0, 13.67],
      [618.0, 448.7, 673.4, 733.1, 14.28],
      [644.0, 444.2, 699.5, 727.9, 14.9],
      [670.0, 439.2, 725.5, 722.8, 15.52],
      [696.0, 434.7, 751.6, 718.3, 16.13],
      [722.0, 430.0, 777.7, 713.3, 16.75],
      [748.0, 424.2, 803.8, 708.1, 17.36],
      [774.0, 418.2, 829.8, 702.9, 17.98],
      [800.0, 412.4, 855.9, 697.3, 18.59],
      [826.0, 406.5, 881.9, 691.4, 19.21],
      [852.0, 400.7, 907.9, 686.3, 19.83],
      [878.0, 394.9, 934.0, 680.7, 20.44],
      [904.0, 388.4, 960.0, 674.8, 21.06],
      [930.0, 382.1, 986.0, 669.6, 21.67],
      [956.0, 376.3, 1012.0, 664.1, 22.29],
      [982.0, 370.4, 1037.7, 658.3, 22.9],
      [1008.0, 364.6, 1063.1, 653.7, 23.52],
      [1034.0, 358.7, 1088.3, 649.3, 24.14],
      [1060.0, 353.4, 1113.2, 644.9, 24.75],
      [1086.0, 348.2, 1137.9, 641.2, 25.37],
      [1112.0, 342.8, 1162.4, 637.1, 25.98],
      [1138.0, 337.4, 1186.9, 632.3, 26.61],
      [1164.0, 332.1, 1211.3, 627.1, 27.24],
      [1190.0, 326.8, 1235.6, 621.7, 27.88],
      [1216.0, 321.6, 1260.0, 616.5, 28.53],
      [1242.0, 316.5, 1284.5, 611.1, 29.17],
      [1268.0, 311.9, 1309.0, 605.4, 29.83],
      [1294.0, 307.5, 1333.3, 599.1, 30.5],
      [1318.0, 303.2, 1355.8, 592.8, 31.13],
      [1340.0, 298.7, 1376.3, 586.4, 31.72],
      [1360.0, 294.3, 1394.8, 579.8, 32.28],
      [1380.0, 289.5, 1413.4, 572.2, 32.87],
      [1396.0, 285.1, 1428.2, 564.8, 33.4],
      [1408.0, 281.6, 1439.2, 558.3, 33.85],
      [1418.0, 278.3, 1448.5, 552.1, 34.26],
      [1426.0, 274.5, 1455.9, 545.7, 34.63],
      [1432.0, 269.1, 1461.4, 538.6, 35.0],
      [1435.5, 264.5, 1464.6, 531.3, 35.33],
      [1437.0, 262.4, 1466.0, 527.8, 35.5],
    ],
    PT = 48,
    H = 336,
    LOOP = 30 * PT,
    FW = LOOP / 3,
    AX = [330.442, 105.143, -56.433, 186.266, 1596.278, 135.467];
  const lerp = (a, b, t) => a + (b - a) * t,
    cut = [];
  for (let i = 0; i < K.length - 1; i++) {
    const a = K[i],
      b = K[i + 1],
      n = Math.max(1, Math.round((b[0] - a[0]) / 5));
    for (let j = 0; j < n; j++)
      cut.push(
        [0, 1, 2, 3, 4].map((k) => lerp(a[k], b[k], j / n)).concat([0, 1, 4].map((k) => lerp(a[k], b[k], (j + 1) / n))),
      );
  }
  const box = (x, a, b, w, h, r) => {
    x.beginPath();
    x.roundRect ? x.roundRect(a, b, w, h, r) : x.rect(a, b, w, h);
  };
  const strip = (imgs) => {
    const c = document.createElement('canvas'),
      W = LOOP + 200;
    c.width = W;
    c.height = H;
    const x = c.getContext('2d');
    x.fillStyle = '#2b2320';
    x.fillRect(0, 0, W, H);
    x.imageSmoothingQuality = 'high';
    for (let i = 0; i < 4; i++) {
      const m = imgs[i % 3],
        w = FW - 22,
        h = 230,
        r = m.naturalWidth / m.naturalHeight,
        sw = Math.min(m.naturalWidth, (m.naturalHeight * w) / h),
        sh = Math.min(m.naturalHeight, (m.naturalWidth * h) / w);
      x.save();
      box(x, i * FW + 11, 48, w, h, 4);
      x.clip();
      x.drawImage(m, (m.naturalWidth - sw) / 2, (m.naturalHeight - sh) * 0.3, sw, sh, i * FW + 11, 48, w, h);
      x.restore();
    }
    for (let i = 0; i * PT < W; i++) {
      x.fillStyle = '#efe6dd';
      box(x, i * PT + 12, 15, 23, 23, 4);
      x.fill();
      x.fillStyle = '#d5c7bc';
      box(x, i * PT + 12, 297, 23, 23, 4);
      x.fill();
    }
    return c;
  };
  const NEAR = [
      [1437, 258, 1437, 320, 35.6],
      [1427, 250, 1422, 335, 36.4],
      [1412, 246.5, 1404, 345, 37.1],
      [1400, 244, 1388, 352, 37.6],
      [1360, 236.5, 1340, 362, 39],
      [1313, 224.5, 1288, 362, 40.1],
      [1267, 209.5, 1238, 355, 41.2],
      [1225, 192.5, 1194, 341, 42.3],
      [1195, 178.5, 1165, 325, 43.2],
      [1170, 163.5, 1143, 306, 44.1],
      [1150, 150, 1126, 286, 44.9],
      [1138, 141, 1114, 267.5, 45.4],
      [1130, 132, 1104, 246, 46.1],
      [1126, 122, 1098, 224, 46.6],
      [1123.5, 111, 1096.5, 201, 47],
    ],
    FAR = [
      [1123.5, 111, 1135, 143, 47],
      [1125, 99, 1138, 143, 47.6],
      [1131, 87, 1143, 141, 48.2],
      [1146, 72.5, 1155, 137, 49],
      [1165, 61.5, 1172, 132, 49.8],
      [1190, 53, 1192, 127, 50.7],
      [1214, 47, 1208, 124, 51.6],
    ];
  const slice = (P, step) => {
    const o = [];
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[i],
        b = P[i + 1],
        n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
      for (let j = 0; j < n; j++)
        o.push(
          [0, 1, 2, 3, 4]
            .map((k) => lerp(a[k], b[k], j / n))
            .concat([0, 1, 4].map((k) => lerp(a[k], b[k], (j + 1) / n))),
        );
    }
    return o;
  };
  const near = slice(NEAR, 4),
    far = slice(FAR, 4);
  const blank = (rail, hy, hh, low) => {
    const c = document.createElement('canvas'),
      W = LOOP + 200,
      h = 200;
    c.width = W;
    c.height = h;
    const x = c.getContext('2d');
    x.fillStyle = '#2f2622';
    x.fillRect(0, 0, W, h);
    const tone = ['#b58d6e', '#a27c60', '#c09a7b'];
    for (let i = 0; i < 4; i++) {
      const a = i * FW + 12,
        w = FW - 24,
        t = rail * h,
        b = low ? h * 0.76 : h,
        k = x.createLinearGradient(a, 0, a + w, 0),
        q = tone[i % 3];
      k.addColorStop(0, q);
      k.addColorStop(0.3, '#cfab8b');
      k.addColorStop(0.42, q);
      k.addColorStop(1, '#8d6c55');
      x.fillStyle = k;
      x.fillRect(a, t, w, b - t);
    }
    x.fillStyle = '#e6dad0';
    for (let i = 0; i * PT < W; i++) {
      box(x, i * PT + 13, (hy - hh / 2) * h, 23, hh * h, 4);
      x.fill();
      if (low) {
        box(x, i * PT + 13, 0.815 * h, 23, 0.125 * h, 4);
        x.fill();
      }
    }
    return c;
  };
  const run = (g, f, P, t, off, x0, x1, stops) => {
    const C = g.canvas;
    if (!C._o) {
      C._o = document.createElement('canvas');
      C._o.width = C.width;
      C._o.height = C.height;
    }
    const o = C._o.getContext('2d'),
      h = t.height;
    o.setTransform(1, 0, 0, 1, 0, 0);
    o.globalCompositeOperation = 'source-over';
    const R = [1080, 0, 380, 400].map((v) => Math.round(v * f));
    o.clearRect(...R);
    for (const [px, py, qx, qy, s, nx, ny, ns] of P) {
      const w = (ns - s) * PT,
        u = (((s * PT + off) % LOOP) + LOOP) % LOOP,
        a = (nx - px) / w,
        b = (ny - py) / w;
      o.setTransform(a * f, b * f, ((qx - px) / h) * f, ((qy - py) / h) * f, px * f, py * f);
      const z = w + Math.min(5, 1.2 / Math.max(Math.hypot(a, b), 0.08));
      o.drawImage(t, u, 0, z, h, 0, 0, z, h);
    }
    o.setTransform(f, 0, 0, f, 0, 0);
    o.globalCompositeOperation = 'source-atop';
    const k = o.createLinearGradient(x0, 0, x1, 0);
    stops.forEach(([p, e]) => k.addColorStop(p, 'rgba(34,24,20,' + e + ')'));
    o.fillStyle = k;
    o.fillRect(x0 - 40, 0, x1 - x0 + 80, 420);
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.drawImage(C._o, ...R, ...R);
  };
  const loop = (g, f, off, T) => {
    run(g, f, far, T[1], off, 1120, 1216, [
      [0, 0.55],
      [0.28, 0.16],
      [0.62, 0.06],
      [1, 0.6],
    ]);
    run(g, f, near, T[0], off, 1096, 1440, [
      [0, 0.62],
      [0.1, 0.3],
      [0.2, 0.06],
      [0.32, 0.05],
      [0.52, 0.42],
      [0.7, 0.74],
      [1, 0.84],
    ]);
    g.setTransform(f, 0, 0, f, 0, 0);
    g.beginPath();
    NEAR.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
    g.lineWidth = 1.6;
    g.lineJoin = 'round';
    g.strokeStyle = 'rgba(176,160,150,.7)';
    g.stroke();
  };
  const draw = (g, t, off, disc, T) => {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, g.canvas.width, g.canvas.height);
    const f = g.canvas.width / 1536;
    if (disc) {
      g.setTransform(AX[0] * f, AX[1] * f, AX[2] * f, AX[3] * f, AX[4] * f, AX[5] * f);
      g.rotate(off * 0.0034);
      g.drawImage(disc, -0.841, -0.841, 1.682, 1.682);
    }
    loop(g, f, off, T);
    for (const [px, py, qx, qy, s, nx, ny, ns] of cut) {
      const w = (ns - s) * PT,
        u = (((s * PT + off) % LOOP) + LOOP) % LOOP,
        a = (nx - px) / w,
        b = (ny - py) / w;
      g.setTransform(a * f, b * f, ((qx - px) / H) * f, ((qy - py) / H) * f, px * f, py * f);
      const z = w + Math.min(4, 1 / Math.max(a, 0.08));
      g.drawImage(t, u, 0, z, H, 0, 0, z, H);
      const e = Math.max(0, 1 - (px - 91) / 60, 1 - (1437 - px) / 46);
      if (e > 0) {
        g.fillStyle = 'rgba(30,22,18,' + (e * 0.55).toFixed(3) + ')';
        g.fillRect(0, 0, w, H);
      }
    }
    g.setTransform(1, 0, 0, 1, 0, 0);
  };
  return (c, playing, note) => {
    const g = c.getContext('2d'),
      all = [...c.querySelectorAll('img')];
    let raf = 0,
      aim = null,
      hold = 0,
      fr = -1,
      off = 0,
      last = 0,
      tex = null,
      T = null,
      dead = false,
      mq = null;
    try {
      mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    } catch (e) {}
    const MID = 17.4 * PT,
      mark = () => {
        const i = ((Math.floor((MID + off) / FW) % 3) + 3) % 3;
        if (i !== fr) {
          fr = i;
          if (note) note(i);
        }
      };
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      if (!tex || now - last < 30) return;
      const dt = Math.min(80, now - last);
      last = now;
      if (aim !== null) {
        const q = mq && mq.matches;
        off = q || Math.abs(aim - off) < 0.6 ? aim : off + (aim - off) * Math.min(1, dt * 0.0062);
        if (off === aim) {
          aim = null;
          hold = now + 2600;
        }
      } else {
        mark();
        if (!playing() || (mq && mq.matches) || now < hold) return;
        off += dt * 0.06;
      }
      mark();
      draw(g, tex, off, all[3], T);
    };
    Promise.all(
      all.map((m) =>
        m.complete && m.naturalWidth
          ? 0
          : new Promise((ok, no) => {
              m.addEventListener('load', ok, { once: true });
              m.addEventListener('error', no, { once: true });
            }),
      ),
    )
      .then(() => {
        if (dead) return;
        tex = strip(all);
        T = [blank(0.31, 0.155, 0.15, true), blank(0.45, 0.27, 0.32, false)];
        draw(g, tex, off, all[3], T);
      })
      .catch(() => {});
    raf = requestAnimationFrame(tick);
    const stop = () => {
      dead = true;
      cancelAnimationFrame(raf);
    };
    stop.step = (d) => {
      const b = aim === null ? off : aim;
      aim = (Math.round((MID + b) / FW - 0.5) + d + 0.5) * FW - MID;
    };
    return stop;
  };
})();

export default FILM;
