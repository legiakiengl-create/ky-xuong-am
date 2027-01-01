// Vẽ khuông nhạc bằng VexFlow; trả về vị trí nốt để đặt con trỏ và đường giọng hát.
(function (G) {
  const { T } = G, V = Vex.Flow, DUR = { 72: ['w', 1], 48: ['w', 0], 42: ['h', 2], 36: ['h', 1], 24: ['h', 0], 21: ['q', 2], 18: ['q', 1], 12: ['q', 0], 9: ['8', 1], 6: ['8', 0], 4.5: ['16', 1], 4: ['8', 0], 3: ['16', 0], 2: ['16', 0], 1.5: ['32', 0], .75: ['64', 0] };
  const COL = { dung: 'var(--good)', lech: 'var(--warn)', sai: 'var(--bad)', mat: 'var(--mute)', caodo: 'var(--bad)', tiettau: 'var(--warn)', chinhta: 'var(--warn)', thieu: 'var(--bad)', thua: 'var(--bad)', sel: 'var(--hot)' };
  const KEY = n => 'cdefgab'[n.l] + ({ '-2': 'bb', '-1': 'b', 0: 'n', 1: '#', 2: '##' })[n.a] + '/' + n.o;
  // chia ô nhịp; nốt tràn vạch bị đánh dấu over
  function toBars(ev, M, bars) { const B = []; let cur = [], s = 0; ev.forEach((e, i) => { if (s >= M) { B.push(cur); cur = []; s = 0; } cur.push({ ...e, i, over: s + e.d > M }); s += e.d; }); if (cur.length) B.push(cur); while (B.length < bars) B.push([]); return B; }
  // o: {st:{i:trạng thái}, st2, marks:{i:chữ}, marks2, sel, voice, onNote(voice,i), rhythm, so: in số phách dưới nốt, giá trị là độ dài một phách, names: tên từng dòng nhạc, nums: đánh số ô nhịp kể từ số này, free: không ghi số chỉ nhịp}; e.c = mảng nốt của hợp âm
  function draw(box, p, o = {}) {
    box.classList.add('score'); const W = Math.max(o.plain ? 120 : o.rhythm ? 220 : 280, box.clientWidth); box.textContent = ''; // đo bề ngang trước khi xóa, không thì trang ngắn đi một thoáng và bị kéo tụt
    const M = T.METERS[p.meter].bar, voices = p.ev2 ? [p.ev, p.ev2] : [p.ev], VB = voices.map(v => toBars(v, M, p.bars)), n = Math.max(...VB.map(b => b.length));
    // phần tiết tấu chia bề ngang ô nhịp theo đúng thời gian: phách nào cũng rộng như nhau, nốt dài thì khoảng trống dài
    const hep = d => (d < 2 ? 14 : d < 3 ? 16 : d < 4 ? 18 : d < 5 ? 19 : d < 9 ? 24 : 27) / d;
    const dai = x => o.plain ? x.reduce((s, e) => s + e.d, 0) || M : M; // hình rời (plain) thì trải đều theo độ dài của chính nó
    const need = []; for (let b = 0; b < n; b++) need.push(Math.max(...VB.map(v => { const x = v[b] || []; if (o.rhythm) return Math.max(64, 26 + dai(x) * Math.max(o.so ? 20 / o.so : 0, ...x.map(e => hep(e.d)))); return Math.max(64, 26 + x.reduce((s, e) => s + (e.d <= 4 ? 25 : e.d <= 9 ? 31 : 37) + (!e.r && e.n.a !== T.sigAcc(p.sig, e.n.l) ? 9 : 0), 0)); })));
    const head = o.plain ? 2 : o.rhythm ? 40 : 52 + Math.abs(p.sig) * 11, headT = o.plain || o.free ? 0 : 24, sys = []; let c = [], sw = head + headT;
    // màn hình hẹp mà ô nhịp dày nốt (12/8, bốn nhóm móc kép) thì thu nhỏ khuông nhạc thêm một chút cho nốt khỏi chồng nhau
    const k = W < 560 ? Math.max(.66, Math.min(.84, W / (head + (voices.length > 1 ? 18 : 6) + .92 * Math.max(...need)))) : 1, w = W / k;
    for (let b = 0; b < n; b++) { if (c.length && (sw + need[b] > w - (voices.length > 1 ? 18 : 6) || c.length >= 4)) { sys.push(c); c = []; sw = head; } c.push(b); sw += need[b]; } if (c.length) sys.push(c);
    const gapV = o.names ? 100 : 84, low = o.marks && !o.rhythm && voices.length < 2 ? Math.max(0, ...p.ev.filter(e => !e.r).map(e => ((p.clef === 'fa' ? 18 : 30) - T.dia(e.n)) * 5 - 9)) : 0, /* nốt thấp dưới khuông: chừa chỗ cho chữ bên dưới */ sh = o.rhythm ? (o.plain ? 84 : o.so && o.marks ? 110 : 92) : voices.length > 1 ? (o.names ? 228 : 206) : 114 + low, geo = [], H = sys.length * sh + (o.rhythm && !o.plain ? 6 : 14);
    const R = new V.Renderer(box, V.Renderer.Backends.SVG); R.resize(W, H * k); const x = R.getContext(); x.scale(k, k); x.setFillStyle('currentColor'); x.setStrokeStyle('currentColor');
    const clef = vi => vi ? p.clef2 || 'fa' : p.clef; const pos = voices.map(() => []), rows = [], moc = [], S = { fillStyle: 'currentColor', strokeStyle: 'currentColor' };
    sys.forEach((bs, si) => {
      const h = head + (si ? 0 : headT), tot = bs.reduce((s, b) => s + need[b], 0), room = w - 4 - h - (voices.length > 1 ? 10 : 0), f = si === sys.length - 1 && sys.length > 1 ? Math.min(room / tot, 1.5) : room / tot, deu = tot * f / bs.length, rong = b => o.rhythm && bs.every(q => need[q] <= deu + .5) ? deu : need[b] * f; let X = voices.length > 1 ? 11 : 1; const top = si * sh + (o.rhythm ? (o.plain ? -14 : -4) : 4), row = { staves: [] }; let cuoi = -99; // mép phải của chữ vừa in dưới nốt
      bs.forEach((b, bi) => {
        let lw = 0; const bw = rong(b) + (bi ? 0 : h), stv = voices.map((_, vi) => {
          const s = new V.Stave(X, top + vi * gapV, bw); s.setStyle({ fillStyle: 'var(--staff)', strokeStyle: 'var(--staff)' });
          if (o.rhythm) s.setConfigForLines([0, 0, 1, 0, 0].map(v => ({ visible: !!v })));
          if (!bi) { if (o.rhythm) { if (!o.plain) s.addClef('percussion'); } else s.addClef(clef(vi) === 'fa' ? 'bass' : 'treble').addKeySignature(T.VEXKEY[p.sig]); if (!si && !o.plain && !o.free) s.addTimeSignature(p.meter); }
          if (o.plain) s.setBegBarType(V.Barline.type.NONE); s.setEndBarType(o.plain ? V.Barline.type.NONE : b === n - 1 ? V.Barline.type.END : V.Barline.type.SINGLE); s.setContext(x).draw(); if (!row.staves[vi]) row.staves[vi] = s; if (!bi && o.names && o.names[vi]) { x.save(); x.setFont('"Baloo 2", sans-serif', 13, '700'); x.setFillStyle('currentColor'); x.fillText(o.names[vi], X + 1, s.getYForLine(-2.1)); if (!vi) lw = X + 10 + x.measureText(o.names[vi]).width; x.restore(); } return s;
        });
        if (voices.length > 1) { const nx = Math.max(...stv.map(s => s.getNoteStartX())); stv.forEach(s => s.setNoteStartX(nx)); if (!bi) new V.StaveConnector(stv[0], stv[1]).setType(V.StaveConnector.type.BRACKET).setContext(x).draw(); new V.StaveConnector(stv[0], stv[1]).setType(V.StaveConnector.type.SINGLE_LEFT).setContext(x).draw(); }
        const x0 = bi ? X : stv[0].getNoteStartX(); if (o.nums) { x.save(); x.setFont('"Baloo 2", sans-serif', 11, '700'); x.setFillStyle('var(--mute)'); x.fillText(String(o.nums + b), bi ? X + 5 : Math.max(x0 + 4, lw), stv[0].getYForLine(-2.1)); x.restore(); }
        const vs = [], after = [];
        voices.forEach((_, vi) => {
          const evs = VB[vi][b] || []; if (!evs.length) { vs.push(null); return; }
          const st = (vi ? o.st2 : o.st) || {}, ns = evs.map(e => {
            if (e.x) return new V.GhostNote({ duration: (DUR[e.d] || ['q'])[0], dots: (DUR[e.d] || [0, 0])[1] });
            const whole = e.r && e.d === M && M !== 48, [d, dots] = whole ? ['w', 0] : DUR[e.d] || ['q', 0], fa = !o.rhythm && clef(vi) === 'fa';
            const s = new V.StaveNote({ clef: fa ? 'bass' : 'treble', keys: [e.r ? (d === 'w' && !o.rhythm ? (fa ? 'f/3' : 'd/5') : fa ? 'd/3' : 'b/4') : o.rhythm ? 'b/4' : KEY(e.n), ...(e.c ? e.c.slice(1).map(KEY) : [])], duration: d + (e.r ? 'r' : ''), dots, ...(whole ? { duration_override: new V.Fraction(e.d * V.RESOLUTION / 48, 1) } : {}), auto_stem: !o.rhythm, stem_direction: 1 });
            for (let q = 0; q < dots; q++) V.Dot.buildAndAttach([s], { all: true });
            const cl = e.over ? COL.sai : o.sel === e.i && (o.voice || 0) === vi ? COL.sel : COL[st[e.i]]; if (cl && st[e.i] !== 'dung' || e.over || o.sel === e.i && (o.voice || 0) === vi) s.setStyle({ fillStyle: cl, strokeStyle: cl }); else if (cl) s.setStyle({ fillStyle: cl, strokeStyle: cl }); else s.setStyle(S);
            return s;
          });
          const v = new V.Voice({ num_beats: 4, beat_value: 4 }).setMode(V.Voice.Mode.SOFT), tup = []; for (let i = 0; i < evs.length; i++) if ((evs[i].d === 4 || evs[i].d === 2) && evs[i + 2] && evs[i + 1].d === evs[i].d && evs[i + 2].d === evs[i].d) { tup.push(new V.Tuplet(ns.slice(i, i + 3), { num_notes: 3, notes_occupied: 2 })); i += 2; }
          // nốt nối từ ô nhịp trước (cùng dòng): dấu hóa theo dấu nối sang nên không in lại
          const e0 = evs[0], pe = bi && !e0.r && voices[vi][e0.i - 1], keep = pe && pe.tie && !pe.r && pe.n.a === e0.n.a && T.dia(pe.n) === T.dia(e0.n) ? ns.slice(1) : ns;
          if (!o.rhythm && keep.length) V.Accidental.applyAccidentals([keep === ns ? v.addTickables(ns) : new V.Voice({ num_beats: 4, beat_value: 4 }).setMode(V.Voice.Mode.SOFT).addTickables(keep)], T.VEXKEY[p.sig]);
          if (!v.getTickables().length) v.addTickables(ns);
          // sau nốt nối đó, nốt cùng chỗ trở lại theo hóa biểu thì nhắc dấu cho khỏi nhầm
          if (keep !== ns) { const own = T.sigAcc(p.sig, e0.n.l), j = e0.n.a === own ? -1 : evs.findIndex((e, q) => q && !e.r && T.dia(e.n) === T.dia(e0.n)); if (j > 0 && evs[j].n.a === own) ns[j].addModifier(new V.Accidental({ '-2': 'bb', '-1': 'b', 0: 'n', 1: '#', 2: '##' }[own]), 0); }
          // nối đuôi theo phách: 3/8 và 6/8 theo nhóm ba móc đơn, nhịp khác theo nốt đen; dấu lặng và nốt từ đen trở lên ngắt nhóm
          const G1 = /8$/.test(p.meter) ? 18 : 12, beams = []; let q0 = 0, gr = -1, rn = []; const end = () => { if (rn.length > 1) beams.push(new V.Beam(rn, !o.rhythm)); rn = []; };
          evs.forEach((e, j) => { const g = Math.floor(q0 / G1); if (e.r || e.d >= 12 || g !== gr) end(); gr = g; if (!e.r && e.d < 12 && !e.over) rn.push(ns[j]); q0 += e.d; }); end();
          vs.push(v); after.push({ v, ns, evs, vi, beams, tup });
        });
        const real = vs.filter(Boolean); if (real.length) { const s0 = stv[0], iw = s0.getNoteEndX() - s0.getNoteStartX() - 12; new V.Formatter().joinVoices(real.length > 1 ? [real[0]] : real).format(real, Math.max(30, iw)); if (o.rhythm) { const r0 = Math.max(30, iw); after.forEach(a => { let t = 0; const D = dai(a.evs); a.evs.forEach((e, j) => { a.ns[j].getTickContext().setX(t / D * r0); t += e.d; }); }); if (after[0]) moc.push({ b, si, r0 }); } }
        after.forEach(a => {
          a.v.draw(x, stv[a.vi]); a.beams.forEach(bm => bm.setStyle(S).setContext(x).draw()); a.tup.forEach(t => t.setContext(x).draw());
          a.evs.forEach((e, j) => {
            const nt = a.ns[j], nx = (nt.getNoteHeadBeginX ? nt.getNoteHeadBeginX() : nt.getAbsoluteX()) + 6; pos[a.vi][e.i] = { x: nx * k, sys: si, t: b * M + (e.t === undefined ? 0 : e.t % M), d: e.d, y: e.x ? 0 : nt.getYs()[0] * k, nt: e.x ? null : nt };
            const mk = a.vi === (o.mv || 0) ? o.marks : a.vi ? o.marks2 : null, m = mk && mk[e.i]; if (m) { x.save(); x.setFont('Be Vietnam Pro, sans-serif', 12, '600'); const mw = x.measureText(m).width, tx0 = Math.max(bi && !o.rhythm ? X + 5 : 2, Math.min(nx - mw / 2, w - mw - 3)), tx = o.rhythm ? Math.max(tx0, cuoi + 5) : tx0, low = Math.max(...a.ns.filter((_, q) => !a.evs[q].r).map(q => q.getYs()[0])), y = o.rhythm ? stv[a.vi].getYForLine(o.so ? 6.9 : 4.5) : Math.max(stv[a.vi].getYForLine(6.4), low + 15); x.setFillStyle(COL[((a.vi ? o.st2 : o.st) || {})[e.i]] || 'currentColor'); /* nốt dày: nhích chữ sang phải cho khỏi dính nhau, không đủ chỗ thì để màu nốt nói thay */ if (tx - tx0 < 13) { x.fillText(m, tx, y + (o.rhythm ? 0 : 6)); cuoi = tx + mw; } x.restore(); }
            if (o.onNote) { const el = nt.getSVGElement && nt.getSVGElement(); if (el) { el.style.cursor = 'pointer'; el.addEventListener('click', () => o.onNote(a.vi, e.i)); } }
          });
        });
        geo.push({ b, x: x0 * k, w: (X + bw - x0) * k, y: stv[0].getYForLine(-1.7) * k, h: (stv[stv.length - 1].getYForLine(6.1) - stv[0].getYForLine(-1.7)) * k }); X += bw;
      });
      row.y0 = top * k; row.h = sh * k; row.x1 = X * k; rows.push(row);
    });
    voices.forEach((ev, vi) => ev.forEach((e, i) => { // dấu nối trường độ
      const a = pos[vi][i], b = pos[vi][i + 1]; if (!e.tie || !a || !b || !a.nt || !b.nt) return; const tie = (f, l) => new V.StaveTie({ first_note: f, last_note: l, first_indices: [0], last_indices: [0] }).setContext(x).draw();
      if (a.sys === b.sys) tie(a.nt, b.nt); else { tie(a.nt, null); tie(null, b.nt); }
    }));
    const ov = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); ov.setAttribute('class', 'ov'); ov.setAttribute('width', W); ov.setAttribute('height', H * k); box.appendChild(ov); const un = ov.cloneNode(); un.setAttribute('class', 'ov un'); box.prepend(un); // lớp dưới nốt nhạc để tô nền ô nhịp
    const P = pos[0].filter(Boolean), total = p.bars * M;
    // con trỏ đi qua từng phách đúng chỗ, kể cả lúc nốt còn ngân
    if (o.rhythm) { const u = o.so || 12, co = new Set(P.map(a => a.t)); moc.forEach(({ b, si, r0 }) => { const x0 = P.find(a => a.t === b * M).x; for (let t = 0; t < M; t += u) if (!co.has(b * M + t)) P.push({ x: x0 + t / M * r0 * k, sys: si, t: b * M + t }); }); P.sort((a, c) => a.t - c.t); }
    const at = t => { let i = P.length - 1; while (i > 0 && P[i].t > t) i--; const a = P[i], b = P[i + 1]; if (!a) return { x: 0, sys: 0 }; const end = b && b.sys === a.sys ? b.x : o.rhythm ? rows[a.sys].x1 - 6 * k : Math.min(rows[a.sys].x1 - 4, a.x + 60), t1 = b ? b.t : total; return { x: a.x + (end - a.x) * Math.max(0, Math.min(1, (t - a.t) / (t1 - a.t || 1))), sys: a.sys }; };
    // số phách dưới nốt: số đậm và dấu chấm là chỗ gõ, số nhạt là phách chỉ có máy đếm
    const so = [], el = (ten, lop, tt, cha) => { const e = document.createElementNS(ov.namespaceURI, ten); e.setAttribute('class', lop); for (const a in tt) e.setAttribute(a, tt[a]); (cha || ov).appendChild(e); return e; }, yL = (si, l) => rows[si].staves[0].getYForLine(l) * k;
    if (o.so) {
      const go = new Set(T.sound(p.ev).map(e => e.t)); for (let t = 0; t < total; t += o.so) { const a = at(t), e = el('text', 'so' + (go.has(t) ? ' go' : ''), { x: a.x.toFixed(1), y: (yL(a.sys, 4) + 10).toFixed(1) }); e.textContent = String(t % M / o.so + 1); so.push(e); }
      go.forEach(t => { if (t % o.so) { const a = at(t); el('circle', 'cham', { cx: a.x.toFixed(1), cy: (yL(a.sys, 4) + 5).toFixed(1), r: 2.6 }); } });
    }
    // cao độ thực -> tung độ, nội suy theo bậc của giọng
    const D = [], base = p.clef === 'fa' ? 16 : 28; for (let d = base - 8; d < base + 20; d++) D.push([T.midi(T.fromDia(d, p.sig)), d]);
    const yM = (m, si, vi) => { let i = 0; while (i < D.length - 2 && D[i + 1][0] <= m) i++; const d = D[i][1] + Math.max(-1, Math.min(2, (m - D[i][0]) / (D[i + 1][0] - D[i][0]))), low = p.clef === 'fa' ? 18 : 30, s = rows[si].staves[vi || 0]; return s.getYForLine(4 - (d - low) / 2) * k; };
    return {
      pos, bars: geo, rows: rows.map(r => [r.y0, r.y0 + r.h]), // mép trên, mép dưới từng dòng nhạc
      // sáng số phách thứ i kể từ đầu bài (-1: tắt); quầng sau đầu nốt thứ i; vòng rỗng ở chỗ gõ thừa
      phach(i) { const c = ov.querySelector('.so.on'); if (c) c.classList.remove('on'); if (so[i]) so[i].classList.add('on'); },
      quang(i, lop) { un.querySelectorAll('.quang.hot').forEach(e => e.remove()); const a = pos[0][i]; if (a) el('circle', 'quang ' + lop, { cx: a.x.toFixed(1), cy: a.y.toFixed(1), r: (15 * k).toFixed(1) }, un); },
      thua(t) { if (t < 0 || t >= total) return; const a = at(t); el('circle', 'thua', { cx: a.x.toFixed(1), cy: yL(a.sys, 2).toFixed(1), r: 6 }); },
      // tô nền các ô nhịp: {số ô: 'good' | 'bad' | 'hot'}
      tint(m) { un.textContent = ''; geo.forEach(g => { if (!m[g.b]) return; const r = document.createElementNS(ov.namespaceURI, 'rect'); r.setAttribute('class', 'tint ' + m[g.b]); ['x', 'y'].forEach(a => r.setAttribute(a, g[a] + (a === 'x' ? 2 : 0))); r.setAttribute('width', Math.max(4, g.w - 4)); r.setAttribute('height', g.h); r.setAttribute('rx', 8); un.append(r); }); },
      cursor(t) { let c = ov.querySelector('.cur'); if (t === null) { if (c) c.remove(); return; } if (!c) { c = document.createElementNS(ov.namespaceURI, 'rect'); c.setAttribute('class', 'cur'); c.setAttribute('width', 3); c.setAttribute('rx', 1.5); ov.appendChild(c); } const a = at(t), r = rows[a.sys]; c.setAttribute('x', a.x - 1.5); c.setAttribute('y', r.staves[0].getYForLine(-1) * k); c.setAttribute('height', (r.staves[r.staves.length - 1].getYForLine(o.rhythm ? 3 : 5) - r.staves[0].getYForLine(-1)) * k); return r.y0; },
      voice(fr, vi) { ov.querySelectorAll('.vx').forEach(e => e.remove()); this.trace(fr, vi); },
      // vẽ thêm một đoạn đường giọng, không đụng tới phần đã vẽ
      trace(fr, vi) { let d = '', prev = null; fr.forEach(f => { if (f.m === null || f.k < 0 || f.k >= total) { prev = null; return; } const a = at(f.k), y = yM(f.m, a.sys, vi); d += (prev && prev.sys === a.sys && Math.abs(prev.m - f.m) < 1.2 ? 'L' : 'M') + a.x.toFixed(1) + ' ' + y.toFixed(1); prev = { sys: a.sys, m: f.m }; }); if (d) { const e = document.createElementNS(ov.namespaceURI, 'path'); e.setAttribute('class', 'vx'); e.setAttribute('d', d); ov.appendChild(e); } }
    };
  }
  G.Score2 = { draw, toBars };
})(window);
