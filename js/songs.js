// Bài chép từ "Đọc âm nhạc – Quyển 1" (Nguyễn Minh Khôi, Nhạc viện TP.HCM). Đợt chép sau nằm trong songs2.js.
// Ký hiệu kiểu ABC, đơn vị = móc đơn: C D E F G A B = quãng tám 1, c d e = quãng tám 2, dấu phẩy = thấp hơn một quãng tám.
// z = dấu lặng, x = phần trống của nhịp lấy đà, (3 = chùm ba, ^ thăng, ^^ thăng kép, _ giáng, __ giáng kép, = bình, / = móc kép, // = móc tam, /// = móc tư, - dấu nối trường độ (dấu hóa theo sang nốt được nối).
(function (G) {
  const { T } = G;
  const TP = { an: ['Thong thả (Andante)', 72], anti: ['Vừa phải (Andantino)', 76], mo: ['Vừa phải (Moderato)', 84], al: ['Hơi nhanh (Allegretto)', 96], alg: ['Nhanh, sôi nổi (Allegro)', 112], alm: ['Nhanh vừa (Allegro moderato)', 104], ad: ['Chậm (Adagio)', 60], ch: ['Chậm rãi, khoan thai (Andante)', 66], cb: ['Linh hoạt (con brio)', 104], cm: ['Nhịp nhàng, hoạt bát (con moto)', 96], do: ['Đau thương (Doloroso)', 72], gi: ['Vui thú (Giocoso)', 92], tr: ['Bình tĩnh (Tranquillo)', 72], me: ['Theo nhịp vũ minuetto (Tempo di minuetto)', 96], va: ['Theo nhịp valse (Tempo di valse)', 112], vi: ['Nhanh, hoạt bát (Vivo)', 120], ma: ['Nhịp hành khúc (Tempo di marcia)', 100], mz: ['Theo nhịp mazurka (Tempo di mazurka)', 112], no: ['', 88] };
  const TX = { 52: 'Thong thả (Andante con moto)', 64: 'Nhanh, hài hước (Allegro scherzando)', 72: 'Nhanh vui (Allegro)', 95: 'Hơi nhanh, sôi nổi (Allegretto)', 96: 'Nhanh, vui (Allegro)', 112: 'Nhanh, vui (Allegro)', 145: 'Nhanh vừa (Allegretto)', 168: 'Hơi nhanh, vui (Allegretto)', 236: 'Hơi nhanh, linh hoạt (Allegretto)', 253: 'Nhanh, vui (Allegro)', 169: 'Nhanh, vui nhộn (Allegro)', 171: 'Thong thả, khoan thai (Andante)', 173: 'Nhanh, vui (Allegro)', 179: 'Nhanh vừa (Allegretto moderato)', 180: 'Chậm (Largo)', 182: 'Nhanh, vui (Allegro)', 186: 'Nhanh (Allegro)', 187: 'Nhanh, vui (Allegro)', 190: 'Vừa phải, dí dỏm (Moderato aria buffa)', 197: 'Chậm rãi (Adagio)', 199: 'Chậm rãi (Adagio)', 200: 'Vừa phải, vui (Moderato)', 201: 'Nhộn nhịp, sôi nổi (Allegretto)', 202: 'Chậm, buồn (Grave)', 203: 'Vừa phải, duyên dáng (Moderato cantabile)', 206: 'Vừa phải, tình tứ (Moderato espressivo)', 207: 'Nhanh (Allegro)', 208: 'Nhanh (Allegro)', 213: 'Nhanh, hoạt bát (Vivo)', 217: 'Nhanh (Allegro)', 218: 'Chậm, tình cảm (Grave)', 221: 'Vừa phải, trữ tình (Moderato espressivo)', 222: 'Nhịp vừa (Moderato)', 223: 'Hơi nhanh, vui hoạt (Allegretto)', 226: 'Chậm, thầm kín (Lento espressivo)', 228: 'Nhanh (Allegro)', 229: 'Nhanh (Allegro)', 231: 'Vừa phải, nhịp valse (Moderato tempo valse)', 240: 'Nhanh (Allegro)', 244: 'Hơi nhanh, vui thú (Moderato giocoso)', 248: 'Vừa phải, vui, duyên dáng (Moderato con grazioso)', 256: 'Nhanh (Allegro)', 259: 'Hơi nhanh, vui (Allegretto)', 260: 'Nhanh, vui (Allegro)', 267: 'Chậm vừa (Lento)', 270: 'Chậm (Lento)', 271: 'Khoan thai (Andante)', 275: 'Chậm rãi (Largo)', 281: 'Không vội vàng (Allegro assai)', 285: 'Thôn vũ (Musette)', 287: 'Hơi nhanh, linh hoạt (Allegretto)', 296: 'Nhanh, vui (Allegro)', 300: 'Hơi chậm, êm đềm (Lento dolcezza)', 301: 'Nhịp vừa (Moderato)', 303: 'Nhanh (Allegro)', 312: 'Chậm, thong thả (Largo)', 317: 'Nhanh (Allegro)', 318: 'Vừa phải (Moderato assai)', 321: 'Vừa phải (Andante)', 325: 'Nhanh (Allegro)', 333: 'Hơi nhanh, dí dỏm (Allegretto)', 335: 'Hơi chậm, trữ tình (Adagio)', 338: 'Nhanh (Allegro)', 307: 'Hơi nhanh, nhí nhảnh (Allegretto)', 309: 'Hơi nhanh, duyên dáng (Allegretto grazioso)' };
  const R = [
    // số, cấp, hóa biểu, thể, nhịp, tốc độ, tác giả, tên, bè 1, bè 2, khóa
    [11, 2, 0, 'maj', '2/4', 'mo', 'Dân ca Ucraine', '', 'G2GG|GEF2|EEDD|C2E2|GGGG|GEF2|EEDD|C2C2'],
    [12, 2, 0, 'maj', '2/4', 'an', 'Dân ca Nga', '', 'GGGG|AGFE|DEFG|CCC2|GGGG|AGFE|DEFG|CCC2'],
    [14, 2, 0, 'maj', '2/4', 'mo', 'Dân ca Ucraine', '', 'EFG2|EFG2|GAGF|EDC2|GAGF|EFG2|GAGF|EDC2'],
    [15, 2, 0, 'maj', '2/4', 'alg', 'Dân ca Ucraine', '', 'FEDC|G2G2|FEDC|G2G2|FAAF|EGGE|DEFD|C2C2|FAAF|EGGE|DEFD|C2C2'],
    [16, 2, 0, 'maj', '2/4', 'alg', 'Dân ca Nga', '', 'x2GG|F2EE|DDGG|E2GG|F2EE|DDGG|C2GG|F2EE|DDGG|E2GG|F2EE|DDGG|C2x2'],
    [17, 2, 0, 'maj', '2/4', 'mo', 'Dân ca Belaroussie', '', 'c2c2|c2G2|AAG2|c2c2|c2G2|AAG2|AAAF|E2DD|CCF2|AAAF|E2DD|CCC2'],
    [18, 2, 0, 'maj', '2/4', 'mo', 'Dân ca Nga', '', 'x2CE|G2cB|A2GA|GFED|C2CE|G2cB|A2GA|GFED|C2x2'],
    [19, 2, 0, 'maj', '2/4', 'mo', 'Dân ca Nga', '', 'x2G2|A2GG|D2G2|E2GG|AAGG|D2G2|E2GG|F2EE|D2GG|E2GG|F2EE|DDGG|C2x2'],
    [20, 2, 0, 'maj', '2/4', 'alg', 'W. A. Mozart (1756–1791)', 'Thème-Variation', 'C2C2|G2G2|A2A2|G4|F2F2|E2E2|D2DE|C4|G2G2|F2F2|E2E2|D2D2|G2G2|F2F2|E2E2|D2D2|C2C2|G2G2|A2A2|G4|F2F2|E2E2|D2DE|C4'],
    [21, 2, 0, 'maj', '2/4', 'mo', 'Dân ca Tiệp Khắc', '', 'G2AG|GFED|EFG2|G2AG|GFED|EDC2|G2AG|GFED|EFG2|G2AG|GFED|EDC2'],
    [22, 2, 0, 'maj', '2/4', 'mo', 'Dân ca Nga', '', 'G2cB|ABcA|GAGF|EDC2|EGEG|FEDF|EDC2|EGEG|FEDF|EDC2'],
    [30, 2, 0, 'maj', '2/4', 'mo', 'Dân ca Nga', '', 'E2EF|E2DE|C2GF|E2DA|G2E2|G2G2|D2E2|C2GF|EFD2|C4'],
    [31, 2, 0, 'maj', '2/4', 'alm', 'Dân ca Hungarie', '', 'G2FA|G2z2|G2FA|G2z2|GAGF|EDEF|E2D2|C4'],
    [32, 2, 0, 'maj', '2/4', 'mo', 'Dân ca Ucraine', '', 'CDEF|G2G2|AAAA|G2z2|AAAA|G2z2|F2F2|EEE2|DDDD|CEG2|F2F2|EEE2|DDDD|CCC2'],
    [33, 2, 0, 'maj', '2/4', 'al', 'Henry Lemoine (1786–1854)', '', 'G4|A2c2|d4|c2z2|G4|A2F2|E4|D2z2|G4|A2c2|d4|c2z2|A4|F2D2|D4|C2z2', null, null, 92],
    [34, 2, 0, 'maj', '2/4', 'al', 'Dân ca Nga', '', 'c2G2|A2GF|E2D2|C2z2|c2G2|A2GF|EGD2|C2z2|EFG2|GAGF|EFG2|GAGF|E2DD|CDEF|G2AB|c2z2'],
    [35, 2, 0, 'maj', '2/4', 'al', 'Dân ca Tiệp Khắc', '', 'CDEF|G2A2|G2z2|cGAG|F2E2|D2z2|EFGA|G2FE|DEFG|F2ED|CDEF|E2D2|C2z2|CDEF|E2D2|C2z2'],
    [36, 2, 0, 'maj', '2/4', 'an', 'Henry Lemoine (1786–1854)', '', 'G2A2|B2c2|B2A2|G2z2|F2Ez|F2Ez|AGFE|D2z2|G2A2|B2c2|B2A2|G2z2|F2Ez|F2Ez|AFED|CzGc|B2Gd|c2Gc|B2Gd|c2z2', null, null, 70],
    [43, 3, 0, 'maj', '2/4', 'alg', 'Dân ca Ucraine', '', 'C2EF|G3E|AAAc|G4|CCEF|G3E|AAAc|G4|GGFF|EEDD|GGFF|EEDD|EEFD|C4'],
    [44, 3, 0, 'maj', '2/4', 'mo', 'Dân ca Tiệp Khắc', '', 'C2E2|G3F|E2D2|C2z2|G2A2|B3c|B2A2|G2z2|G2A2|B3c|BBA2|G2z2|E2G2|G3F|E2D2|C2z2'],
    [45, 3, 0, 'maj', '2/4', 'mo', 'Dân ca Ucraine', '', 'E3F|G2GF|E2G2|D2D2|E3F|G2GF|E2c2|A2c2|G2c2|A2GF|E2GE|D2G2|E2EC|D2G2|C4'],
    [52, 4, 0, 'maj', '3/4', 'an', 'Theodore Oesten (1813–1870)', 'Giấc mơ của búp bê', 'G4F2|E4F2|G6|E2z2z2|G4F2|E4F2|G6|E2z2z2|A4A2|c4A2|G4z2|z6|F4F2|F4G2|E4z2|z6|A4A2|c4A2|G4z2|z6|D4D2|D4E2|C4z2|C4C2|C4z2'],
    [64, 5, 1, 'maj', '2/4', 'alg', 'M. P. Moussorgsky (1839–1881)', '', 'GGEE|DDE2|GGEE|DDE2|DGFD|EGFz|DGFD|EGFz|G2A2|EFDz|G2A2|EFDz|EGB2|EED2|EGB2|E2D2'],
    [65, 5, 1, 'maj', '2/4', 'al', 'Dân ca Ba Lan', 'Cô gái Ba Lan', 'GGDB|G2D2|GGFE|D2z2|GGDB|G2D2|GGFE|D2z2|GABB|B2c2|AAAA|A2B2|GGAA|G4'],
    [66, 5, 1, 'maj', '2/4', 'al', 'Dân ca Hongarie', '', 'GFED|GFED|GGAA|B2B2|GFED|GFED|GGAA|G2G2|BABc|B2A2|BABc|B2A2|GFED|GFED|FGAA|G2G2'],
    [71, 5, 1, 'maj', '3/4', 'an', 'Dân ca Tiệp Khắc', '', 'G2G2G2|G4D2|B2B2B2|B4G2|d2d2d2|d2c2B2|c2c2c2|c2B2A2|B2B2B2|B4B2|A2A2A2|G4G2'],
    [72, 5, 1, 'maj', '3/4', 'alg', 'Dân ca Đức', 'Vui ngày mùa', 'x4D2|G2G2B2|A2A2c2|F2F2A2|G4D2|G2G2B2|A2A2c2|F2F2A2|G4d2|A2A2d2|B2B2d2|c2c2B2|A4D2|G2GABc|d2B2G2|c2A2F2|G4x2'],
    [73, 5, 1, 'maj', '3/4', 'mo', 'Dân ca Ý', '', 'x4dc|B2c2dc|B2A2GA|B2A2GF|G2G2dc|B2c2dc|B2A2GA|B2A2GF|G2G2x2'],
    [82, 6, 0, 'maj', '4/4', 'mo', 'Henry Lemoine (1786–1854)', '', 'G4G2c2|c4A2c2|c4G2c2|B2A2G2z2|G4G2c2|c4A2c2|c4E2D2|D4C2z2'],
    [83, 6, 0, 'maj', '4/4', 'mo', 'Henry Lemoine (1786–1854)', '', 'c2BAG2G2|G2E2z4|c2BAG2G2|G2E2z4|A2cAG2z2|A2cAG2z2|A2GFE2FD|C2E2C2z2'],
    [84, 6, 0, 'maj', '4/4', 'mo', 'L. V. Beethoven (1770–1827)', '', 'x6G2|E3GFEDC|E2G2A3c|G3AGEDC|E2D2C2CD|E3GFEDC|E2G2A3c|G3AGFED|E2D2C2x2'],
    [85, 6, 0, 'maj', '4/4', 'mo', 'W. A. Mozart (1756–1791)', '', 'x6G2|C3DE2C2|G3AG2F2|FEDCCDB,C|D3ED2G2|C2CDE2C2|G2GAG2F2|E2CDE2D2|C4z2x2'],
    [86, 6, 0, 'maj', '4/4', 'mo', 'Vincenzo Bellini (1801–1835)', '', 'E3EF2E2|D3ED2z2|D2CDE2D2|C3B,C2z2|E3EG2FE|DEFGA2Bc|C2DEG2FD|D4C2z2'],
    [91, 6, 0, 'maj', '4/4', 'mo', 'M. Glinka (1804–1857)', '', 'x6G2|G3GFGA2|GFG2E2DD|G3GDEF2|C2E2D3G|G3GFGA2|GFG2E2DD|G3GDEF2|E2D2C2x2'],
    [92, 6, 0, 'maj', '4/4', 'mo', 'Dân ca Anh', '', 'C2CDE2EF|G2AGE4|G2FED4|F2EDC4|C2CDE2EF|G2AGE4|G2FED4|F2EDC2x2'],
    [93, 6, 0, 'maj', '4/4', 'mo', 'Joseph Haydn (1732–1809)', '', 'E3FE2E2|F4E4|D4C4|D3EFDEC|E4DB,CD|E3FE2E2|F4E4|D4C4|D3EC2B,2|D4C2z2'],
    [94, 6, 0, 'maj', '4/4', 'anti', 'Antonin Dvorak (1841–1904)', '', 'E3GG4|E3DC4|D3EG3E|D8|E3GG4|E3DC4|D3ED3C|C8'],
    [95, 6, 0, 'maj', '4/4', 'al', 'Dân ca Bungarie', 'Hai bè', 'G2c2B2A2|G2A2G2F2|E4F4|G4z4|G2c2B2A2|G2A2G2F2|E4D4|C4z4|E4F4|G4z4|E4F4|G4z4|G2c2B2A2|G2A2G2F2|E4D4|C4z4|z8', 'z8|G2c2B2A2|G2A2G2F2|E4F4|G4z4|G2c2B2A2|G2A2G2F2|E4D4|C4z4|E4F4|G4z4|E4F4|E4z4|G2c2B2A2|G2A2G2F2|E4D4|C4z4'],
    [96, 6, 0, 'maj', '4/4', 'alg', 'Dân ca Ba Lan', 'Hai bè', 'c2G2d2A2|c2G2B4|c2c2B4|A2A2B4|z8|z2G2c2G2|B2A2B4|c2G2c2z2', 'z8|z4C2F2|E2E2G4|F2E2D4|E2C2D2F2|E2z2z4|C2F2D4|C2D2E2z2'],
    [99, 7, 0, 'min', '2/4', 'mo', 'Dân ca Belaroussie', '', 'EEAc|B2A2|BcBB|A2A2|B2AA|B2AA|BcB2|A2A2|B2AA|B2AA|BcB2|A2A2'],
    [105, 7, 0, 'min', '4/4', 'mo', 'Dân ca Ucraine', '', 'A,2A2A2GF|EDA2D2DF|G2G2G2A2|E4GFED|E2EFE2F2|EDE2A,2A2|GFEDC2B,2|A,4A,2z2'],
    [107, 7, 0, 'min', '4/4', 'mo', 'Dân ca Belaroussie', '', 'CCB,EA,3B,|CCB,EA,3B,|EEFFE2DD|CB,B,EA,4|CCB,EA,3B,|CCB,EA,3B,|EEFFE2DD|CB,B,EA,4'],
    [109, 7, 0, 'min', '4/4', 'al', 'Robert Schumann (1810–1856)', 'Romance', 'x6E2|F3AE2A2|c3BA2E2|F3AE2Ac|e6E2|F3AE2A2|c3BA2E2|F3AE2Ac|e6e2|A3Ae2e2|A3Ae2c2|B4E2A2|c3BA2E2|F3AEAAc|c3BA2e2|A3Ae2e2|A3Ae2c2|B4E2A2|c3BA2E2|F3AEAAc|c3BA2x2'],
    [111, 8, 0, 'min', '2/4', 'mo', 'Dân ca Nga', '', 'E2A2|E4|DEFD|E4|A2E2|c2BA|^GABG|A4|E2A2|E4|DEFD|E4|A2E2|c2BA|^GABG|A4'],
    [112, 8, 0, 'min', '2/4', 'alg', 'Dân ca Nga', '', 'x2AB|cAB^G|A2AB|cAB^G|A2c2|B^GEG|A2Bc|BBcB|E2cB|A2x2'],
    [118, 8, 0, 'min', '4/4', 'anti', 'Albert Lavignac (1846–1916)', '', 'A4c4|B4E2z2|B4d4|c4A2z2|F6E2|D6C2|B,4A,2A2|A4^G2z2|A4c4|B4E2z2|B4d4|c4B2A2|d6B2|c4B2A2|A4^G4|A4z4'],
    [125, 9, 0, 'min', '4/4', 'ch', 'Dân ca Belaroussie', '', 'E2^F^GA3E|AAGFE4|EcBA^G2EE|EcB2A4|E2^F^GA3E|AAGFE4|EcBA^G2EE|EcB2A4'],
    [128, 10, 0, 'maj', '2/4', 'mo', 'Dân ca Nam Bộ', 'Lý con sáo Gò Công', 'x2G2|G2G2|GcBd|c4|d3e|d2cB|G2G2|GccB|c4|d3e|d2B2|c2d2|G2z2|G2D2|G2D2|D2Ac|G2z2|G2D2|G2D2|D2Ac|G4', null, null, 80],
    [129, 10, 0, 'maj', '2/4', 'an', 'Joseph Haydn (1732–1809)', '', 'CCEE|GGE2|FFDD|B,B,G,2|CCEE|GGE2|cc^FF|G3z|F2E2|DDDF|AGFE|DDDz|EEGG|cce2|ddcB|cccz'],
    [130, 10, 0, 'maj', '2/4', 'al', 'Dân ca Ý', 'Bài ca mài kéo', 'x3G|ccBA|BBzG|BBAA|GEzG|AAGG|FDzG|GGFF|E2zG|ccBA|BBzG|BBAA|GEzG|AAGG|FDzG|GGAB|c2zx'],
    [143, 10, 0, 'maj', '4/4', 'mo', 'Johannes Brahms (1833–1897)', '', 'x6G,2|C4B,2C2|A,4G,2C2|D2EDE2C2|D4D2G,2|C4B,2C2|A,4G,2C2|D2EFE2C2|D4C2x2'],
    [144, 10, 0, 'maj', '4/4', 'mo', 'Dân ca Tây Ban Nha', 'Con bướm xinh', 'G2E2E4|F2D2D4|C2D2E2F2|G2G2G4|G2E2E2E2|F2D2D2D2|C2E2G2G2|E2E2E4|D2D2D2D2|D2E2F4|E2E2E2E2|E2F2G4|G2E2E2E2|F2D2D2D2|C2E2G2G2|E2E2E4'],
    [145, 10, 0, 'maj', '3/8', 'al', 'Dân ca Ba Lan', '', 'CEF|G2G|AcA|G2G|AcA|G2G|FFF|EEE|DDD|G2G|FFF|EEE|DDD|C2C'],
    [146, 10, 0, 'maj', '3/8', 'anti', 'Henry Lemoine (1786–1854)', '', 'c3|BAG|c3|BAG|cBA|GAF|E3|D2z|c3|BAG|c3|BAG|cBA|GFD|D3|C3'],
    [148, 10, 0, 'maj', '3/8', 'mo', 'K. Czerny (1791–1857)', 'Études op. 599', 'C/D/E/F/G|E/F/G/A/B/c/|AAA|G3|C/D/E/F/G|E/F/G/A/B/c/|G/A/G/F/E/D/|C3|D/G/B/G/B|E/G/c/G/c|BBB|c3|D/G/B/G/B|E/G/c/G/c|B/A/G/F/E/D/|C3', null, null, 60],
    [150, 10, 0, 'maj', '3/8', 'an', 'Gustave Carulli (1801–1876)', '', 'E2F|G2c|BcA|G2z|B2c|d2c|GFE|Dzz|E2F|G2c|BcA|G2z|ABA|d2c|BcA|G2z|dc/B/A/G/|cGE|FE/F/G/F/|Ezz|dc/B/A/G/|cGE|GA/G/F/E/|D2C'],
    [167, 10, 0, 'min', '3/8', 'mo', 'Dân ca Nga', 'Đau đầu', 'cBA|Be^G|A2B|cBA|Be^G|A3|B2^G|E2^G|A2c|B2^G|E2^G|A3'],
    [168, 11, 1, 'maj', '2/4', 'al', 'Dân ca Nam Bộ', 'Bắc kim thang', 'z2BA|G3/D/GA/G/|EzEG|D3/D/DG|EzBB|D3/E/DE|BzBB|B3/B/EE/G/|AzAA|A3/B/BE/G/|DzGD|EE/G/DB|GDG2', null, null, 80],
    [185, 11, 1, 'maj', '3/8', 'mo', 'William Smallwood (1831–1897)', '', 'd3/e/d|BAG|B2e|d2z|dAB|cEF|G3|B2z|d3/e/d|BAG|B2e|d2z|dAB|cEF|G2B|G2z|c2B|Aed|d2G|B2z|c2B|Aed|d3|B2z|d3/e/d|BAG|B2e|d2z|dAB|cEF|G2B|G2z'],
    [188, 11, 1, 'maj', '3/8', 'mo', 'Dân ca Belaroussie', 'Khóa Fa', 'D,G,G,|G,2G,|F,A,A,|A,2D,|D,A,A,|A,G,A,|G,A,B,|G,2G,|CCC|CB,A,|G,G,B,|B,A,G,|F,E,D,|A,2A,|D,E,F,|G,2G,', null, 'fa'],
    [210, 11, 1, 'min', '3/4', 'mo', 'Dân ca Ba Lan', 'Dòng sông Vistyne', 'EGB2B2|cBA2GF|EGE4|EGE4|EGB2B2|cBA2GF|EGE4|EGE4|B,^DF2D2|EGB2G2|FBB4|FBB4|B,^DF2D2|EGB2G2|FGE4|FGE4'],
    [211, 11, 1, 'min', '2/4', 'ad', 'Daniel Steibelt (1765–1823)', '', 'x3G|GBGE|E^DzA|AcBA|AGzB|Beed|dccB|B^AeA|B3A|GBGE|E^DzA|AcBA|AGzB|Beed|dcBA|GzFz|E2zx'],
    [230, 12, -1, 'maj', '2/4', 'mo', 'Jean Joseph Rodolphe (1730–1812)', '', 'F2(3FAG|F2z2|A2(3AcB|A2z2|c2(3cde|(3fed(3cBA|(3GAB(3AGF|E2(3CDE|F3/F/(3GFE|F2(3CDE|F3/F/(3GFE|F2z2', null, null, 72],
    [232, 12, -1, 'maj', '3/4', 'mo', 'Dân ca Mỹ', 'Down in the Valley, hai bè', 'C2F2G2|A6|F6|A2c2c2|E6-|E6|C2E2G2|c6-|c6|B2A2G2|F6-|F6', 'z6|F2A2c2|F2A2c2|F6|G2B2c2|G2B2c2|z6|E2B2c2|E2B2c2|E6|F2A2c2|F2A2c2'],
    [236, 12, -1, 'maj', '3/8', 'al', 'Dân ca Chi Lê', '', 'FCF|AFA|ccd|c2B|Azz|FCF|AFA|ccd|c2B|Azz|ccd|GGG|BBc|FFF|GGB|A2G|Fzz'],
    [252, 13, -1, 'maj', '3/4', 'mo', 'A. Borodin (1833–1887)', 'Trích opéra Hoàng tử Igor', 'z2F2F2|GAGFD2|G4D2|G4D2|G2A2FA|G2F2G2|A2F2F2|GAGFD2|G4D2|G4D2|G2A2FA|c2AcG2|F4z2|A2c2A2|G3AF2|A2c2A2|G3AF2|A2c2A2|BAGAB2|B2G2B2|A2c2A2|G4F2|G4F2|A2c2A2|G4F2|F4F2|G6|F4z2'],
    [253, 13, -1, 'maj', '3/4', 'alg', 'K. Czerny (1791–1857)', 'Études op. 599', 'C2C2C2|C4F2|A2A2A2|A4F2|c3ccc|B3BBB|A3cBA|G2z2z2|G2G2G2|G4B2|A2A2A2|A4c2|B3eee|f3AAA|B3EEE|F2z2z2'],
    [278, 13, -1, 'min', '3/4', 'an', 'J. S. Bach (1685–1750)', 'Aria', 'D2D2D2|G3A/B/A2|G2FEA2|F2EFD2|F2F2F2|A3B/c/F2|G2E4|F6|G2G2G2|G4E2|A2GFED|^C6|A,2^C2E2|G3A/B/A2|F2D2^C2|D6'],
    [306, 14, 2, 'maj', '2/4', 'an', 'K. Czerny (1791–1857)', '', 'D3C|E3D|G3G|GFED|C3D|E3D|AGGF|F2Ez|E2EF|GA2G|FBA^G|A2z2|zDDD|EE=FF|^FAGE|D2z2'],
    [307, 14, 2, 'maj', '3/4', 'al', 'F. Chopin (1810–1849)', 'Bữa tiệc vui', 'FED3E|FGA3B|ABA2d2|e6|GBGG/F/E2|FAFF/E/D2|EFG2B2|A6|GBGG/F/E2|FAFF/E/D2|EBA3C|D6'],
    [309, 14, 2, 'maj', '3/4', 'al', 'Edvard Grieg (1843–1907)', 'Menuet No. 2', 'ECD2F2|E2E4|DCD2F2|A6|BAB2d2|BAB2d2|BAB2c2|d6|DCD2F2|E2E4|DCD2F2|A6|BAB2d2|BAB2d2|BAB2c2|d6'],
    [311, 14, 2, 'maj', '3/4', 'mo', 'Stephen Foster (1826–1864)', 'Giấc mơ đẹp', '(3dcdA2F2|(3E^DEB4|(3AcB(3BAG(3GFE|F6|(3dcdA2F2|(3E^DEB4|(3AcB(3BAG(3GFE|D6|(3AGEC2B2|(3BAFD4|(3dcdB2e3/d/|(3cdBA4|(3dcdA2F2|(3E^DEB4|(3AcB(3BAG(3GFE|F6|(3Bcdd2AF|(3GFED2d2', null, null, 72]
  ];
  function parse(abc, sig) {
    const ev = [], bars = []; let t = 0, q = null; // q: nốt liền trước, để dấu hóa theo dấu nối sang ô nhịp sau
    abc.split('|').forEach(b => {
      const acc = {}, t0 = t; let tr = 0; const re = /(\(3)?(\^\^|__|[\^_=])?([A-Ga-gzx])([,']*)(\d*)(\/{0,3})(-?)/g; let m, used = 0;
      while ((m = re.exec(b))) {
        used += m[0].length; if (m[1]) tr = 3; let d = (m[5] ? +m[5] : 1) * 6 / 2 ** m[6].length; const e = { t };
        if (tr) { d = d * 2 / 3; tr--; e.trip = true; }
        e.d = d;
        if (m[3] === 'z' || m[3] === 'x') { e.r = true; if (m[3] === 'x') e.x = true; }
        else { const up = m[3] === m[3].toUpperCase(), l = 'CDEFGAB'.indexOf(m[3].toUpperCase()), o = (up ? 4 : 5) - (m[4].match(/,/g) || []).length + (m[4].match(/'/g) || []).length, k = l + ':' + o; if (m[2]) acc[k] = { '^^': 2, '^': 1, '=': 0, _: -1, __: -2 }[m[2]]; e.n = { l, a: k in acc ? acc[k] : q && q.tie && q.n.l === l && q.n.o === o ? q.n.a : T.sigAcc(sig, l), o }; }
        if (m[7]) e.tie = true; ev.push(e); q = e.r ? null : e; t += d;
      }
      if (used !== b.length) throw new Error('Không đọc được: ' + b); bars.push(t - t0);
    });
    return { ev, bars };
  }
  // hàng: số, cấp, hóa biểu, thể, nhịp, tốc độ (khóa trong TP, có thể kèm số ♩=, hoặc [chữ, số]), tác giả, tên, bè 1, bè 2, khóa, ♩=
  function make(r) {
    const a = parse(r[8], r[2]), b = r[9] ? parse(r[9], r[2]) : null, ma = String(r[0]).match(/^(A|D\d-)?(\d+)(\w?)$/), bk = !ma[1] ? 'B' : ma[1][0] === 'A' ? 'A' : ma[1].slice(0, 2), so = +ma[2]; let tx = '', q = 76, fix = false;
    if (Array.isArray(r[5])) [tx, q] = r[5]; else if (r[5]) { const m = r[5].match(/^([a-z]+)(\d*)$/), t = TP[m[1]]; if (!t) throw new Error('Thiếu tốc độ ' + r[5]); tx = TX[r[0]] || t[0]; q = t[1]; if (m[2]) { q = +m[2]; fix = true; tx += ', ♩ = ' + q; } }
    return { no: r[0], num: ma[3] ? so + ma[3] : so, ord: so, book: bk, level: r[1], sig: r[2], mode: r[3], meter: r[4], tempo: tx, bpm: r[11] || (!fix && /8$/.test(r[4]) ? Math.round(q * .8) : q), author: r[6], title: r[7], ev: a.ev, ev2: b && b.ev, clef: r[10] || 'sol', clef2: 'sol', bars: a.bars.length, sums: a.bars.concat(b ? b.bars : []), seed: { A: 9000, B: 0, D1: 21000, D2: 22000, D3: 23000 }[bk] + so, song: true };
  }
  G.BOOK = { B: 'Đọc âm nhạc, Quyển 1', A: 'Giáo trình Xướng âm', D1: 'Solfège des Solfèges, Tập 1', D2: 'Solfège des Solfèges, Tập 2', D3: 'Solfège des Solfèges, Tập 3' };
  const RANK = Object.keys(G.BOOK), sort = () => G.SONGS.sort((x, y) => x.level - y.level || !!x.tr - !!y.tr || RANK.indexOf(x.book) - RANK.indexOf(y.book) || x.ord - y.ord || (x.num < y.num ? -1 : 1));
  G.SONGS = R.map(make);
  G.addSongs = rows => { G.SONGS.push(...rows.map(make)); sort(); };
  // bài dịch giọng: [số bài gốc, chặng, hóa biểu mới, số bậc xê dịch]; bài gốc 7 dấu khác biệt thì nốt nằm nguyên chỗ trên khuông (xê dịch 0)
  G.addShift = rows => {
    const by = new Map(G.SONGS.map(s => [String(s.no), s]));
    rows.forEach(([no, level, sig, d = 0]) => { const s = by.get(String(no)), mv = ev => ev && ev.map(e => e.r ? { ...e } : { ...e, n: T.shift(e.n, s.sig, sig, d) }); G.SONGS.push({ ...s, no: s.no + 'k' + (sig < 0 ? 'f' : 's') + Math.abs(sig), level, sig, ev: mv(s.ev), ev2: mv(s.ev2), tr: s.no, d, seed: s.seed + 40000 + (sig + 7) * 3000 }); });
    sort();
  };
  G.DICT = []; // bài ghi âm in sẵn trong giáo trình
  G.addDict = rows => rows.forEach(([no, level, mode, meter, name, abc]) => { const a = parse(abc, 0); G.DICT.push({ no, level, mode, meter, name, sig: 0, clef: 'sol', bpm: 72, ev: a.ev, sums: a.bars, bars: a.bars.length, seed: 'G' + no }); });
  // Bài tập tiết tấu số 1–12 (13–17 nằm trong songs2.js) của Giáo trình Xướng âm (Trần Tiến Dũng)
  const rhy = ([no, meter, s]) => { const a = parse(s, 0); a.ev.forEach(e => { if (!e.r) e.n = { l: 6, a: 0, o: 4 }; }); return { no, meter, ev: a.ev, sums: a.bars, bars: a.bars.length, sig: 0, mode: 'maj', clef: 'sol', bpm: 72, seed: no }; };
  G.addRhy = rows => G.RHY.push(...rows.map(rhy));
  G.RHY = [[1, '2/4', 'C4|C2C2|C2C2|C4|C2C2|C4'], [2, '2/4', 'C2C2|C2C2|C4|C2C2|C4|C2C2'], [3, '2/4', 'C2CC|CCCC|C2CC|C4'], [4, '2/4', 'CCCC|CCC2|C2CC|CCC2'], [5, '4/4', 'CCCCC2C2|CCC2CCC2|C2CCC2CC|C2CCC4'], [6, '4/4', 'CCC2C2CC|C2CCC2CC|CCCCC2z2'], [7, '3/4', 'C2C2C2|CCCCC2|C2C2CC|C2C2C2'], [8, '3/4', 'C2CCCC|C2CCC2|C2CCCC|C2CCC2'], [9, '3/4', 'z2C2CC|C2CCCC|C2z2CC|CCz2C2'], [10, '2/4', 'CCC2|C3C|C2CC|C2Cz'], [11, '3/8', 'CCC|C2C|C2C|CCC|C2C|CC2'], [12, '3/8', 'C2z|C2C|CCz|CCC|zCz|Czz']].map(rhy);
  G.parseABC = parse;
})(typeof window !== 'undefined' ? window : globalThis);
