// All artwork is drawn on a square grid, then cached as an image.
const C = { night:'#1f0a14', wine:'#32111f', plum:'#4a1c2e', madder:'#b8162f', faience:'#4fe3d0', sand:'#fff1ea', dust:'#d9b3b5', ochre:'#f0a63c' };
const cache = {};
function grid(key, w, h, fn) {
  if (cache[key]) return cache[key];
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d');
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const f = fn(i, j); if (f) { x.fillStyle = f; x.fillRect(i, j, 1, 1); } }
  return cache[key] = c.toDataURL();
}
// Sadu band: nested diamonds between toothed borders
function sadu(a, b, c, d) {
  return grid('s' + a + b + c + d, 16, 24, (x, y) => {
    if (y < 1 || y > 22) return c;
    if (y < 4 || y > 19) { const t = y < 4 ? y : 23 - y; return (x + 8) % 4 < 4 - t ? d : b; }
    const r = Math.abs(x - 7.5) + Math.abs(y - 11.5);
    return r < 2 ? c : r < 4 ? a : r < 6 ? d : r < 8 ? b : a;
  });
}
const maps = {
  cup: ['..#########..','###ooooooo###','#.#owooooo#.#','#.#owooooo#.#','.##owooooo##.','...#ooooo#...','....#ooo#....','.....#o#.....','.....#o#.....','....#ooo#....','...#######...'],
  rl: ['.....######....','....#kk##kk#...','...##kk##kk##..','.#############.','##o#########w##','###############','.##kkk###kkk##.','...kwk...kwk...','...kkk...kkk...'],
  tk: ['...#d##d##...','..##d##d##d..','.###d##d##d#.','.###d##d##d#.','.###########.','dddddd######.','######d#####.','######d#####.','.#####d####..','..#########..','...wwwwwww...','...wwwwwww...'],
  pubg: ['....#####....','..##w###w##..','.##ww###ww##.','###ww###ww###','###ww###ww###','#..#..#..#..#','.#..#.#.#..#.','..#..###..#..','...#.###.#...','....ooooo....','....okkko....','....ooooo....','....okkko....','....ooooo....']
};
function sprite(k, main = C.sand) {
  if (k === 'val') return grid('val' + main, 15, 15, (x, y) => {
    const dx = x - 7, dy = y - 7, r = Math.hypot(dx, dy);
    if ((!dx || !dy) && r > 2) return main;
    if (r < 1) return C.faience;
    return r > 4.4 && r < 5.7 ? main : 0;
  });
  if (k === 'fc') return grid('fc' + main, 15, 15, (x, y) => {
    const dx = x - 7, dy = y - 7, r = Math.hypot(dx, dy);
    if (r > 7.3) return 0;
    if (r < 2.3) return C.night;
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 5; if (Math.hypot(dx - 6.7 * Math.cos(a), dy - 6.7 * Math.sin(a)) < 1.9) return C.night; }
    return dx + dy > 6 ? C.dust : main;
  });
  const m = maps[k], p = { '#': main, o: C.ochre, w: k === 'pubg' ? C.madder : k === 'tk' ? C.faience : '#ffffff', k: C.night, d: C.dust };
  return grid(k + main, m[0].length, m.length, (x, y) => p[m[y][x]]);
}
// Crest: a mirrored 7x7 weave seeded by the team name
function crest(name) {
  let h = 7; for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const pal = [[C.madder, C.sand, C.ochre], ['#0f6f66', C.faience, C.sand], ['#2c46b8', C.sand, C.faience], [C.ochre, C.night, C.madder], [C.sand, C.madder, C.night], ['#7b2d4e', C.ochre, C.sand]][h % 6];
  return grid('c' + name, 9, 9, (x, y) => {
    const i = x > 4 ? 8 - x : x, v = (Math.imul(h ^ (i * 73 + y * 151), 2654435761) >>> 28);
    if (!x || !y || x > 7 || y > 7) return pal[0];
    return x === 4 && y === 4 ? pal[2] : v < 7 ? pal[1] : v < 9 ? pal[2] : pal[0];
  });
}
