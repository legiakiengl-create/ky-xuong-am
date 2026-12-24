// Dựng style.css từ src/style.css: đổi light-dark(a,b) thành biến có giá trị sáng và tối, để máy cũ (trước iOS 17.5, Chrome 123) vẫn đúng màu.
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..'); let s = fs.readFileSync(path.join(R, 'src/style.css'), 'utf8');
const vars = new Map(); let out = '', i = 0;
while (true) {
  const k = s.indexOf('light-dark(', i); if (k < 0) { out += s.slice(i); break; } out += s.slice(i, k); let d = 0, j = k + 10, cut = -1; for (; j < s.length; j++) { const c = s[j]; if (c === '(') d++; else if (c === ')') { if (--d === 0) break; } else if (c === ',' && d === 1 && cut < 0) cut = j; }
  const a = s.slice(k + 11, cut).trim(), b = s.slice(cut + 1, j).trim(), key = a + '|' + b; if (!vars.has(key)) vars.set(key, ['--v' + (vars.size + 1), a, b]); out += a === b ? a : 'var(' + vars.get(key)[0] + ')'; i = j + 1;
}
const V = [...vars.values()].filter(([, a, b]) => a !== b), L = V.map(([n, a]) => n + ':' + a).join(';'), D = V.map(([n, , b]) => n + ':' + b).join(';');
// giá trị tối của một biến có thể trỏ tới biến khác (ví dụ var(--c)), nên đặt cả ở những phần tử có màu riêng
const T = V.filter(([, a, b]) => /var\(/.test(a + b)), k = T.length ? { l: T.map(([n, a]) => n + ':' + a).join(';'), d: T.map(([n, , b]) => n + ':' + b).join(';') } : null;
const head = `:root{${L}}@media(prefers-color-scheme:dark){:root:not([data-theme=light]){${D}}${k ? `:root:not([data-theme=light]) [data-k]{${k.d}}` : ''}}:root[data-theme=dark]{${D}}${k ? `[data-k]{${k.l}}:root[data-theme=dark] [data-k]{${k.d}}` : ''}\n`;
fs.writeFileSync(path.join(R, 'style.css'), out.replace(/^(\/\*[^]*?\*\/\n)/, (m) => m + head)); console.log(vars.size, 'cặp màu,', T.length, 'cặp trỏ biến,', out.length + head.length, 'ký tự');
// đóng dấu phiên bản theo nội dung vào index.html, để trình duyệt không trộn tệp cũ còn nhớ với tệp mới
const crypto = require('crypto'), P = path.join(R, 'index.html'), html = fs.readFileSync(P, 'utf8').replace(/(src|href)="((?:js\/[\w-]+\.js)|style\.css)(?:\?v=\w+)?"/g, (m, a, f) => `${a}="${f}?v=${crypto.createHash('sha1').update(fs.readFileSync(path.join(R, f))).digest('hex').slice(0, 8)}"`); fs.writeFileSync(P, html);
