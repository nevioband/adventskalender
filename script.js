// ====== HIER ANPASSEN ======
const NAME = 'Schatz';
const YEAR = 2026;
// 24 Türchen: e = Emoji, t = Titel, x = Text. Reihenfolge = Tag 1 bis 24.
const C = [
  { e: '🍫', t: 'Los geht’s!', x: 'Mir probiere zäme Rezepte für Shakes' },
  { e: '🏃', t: 'Post für dich', x: 'E Winter Spaziergang' },
  { e: '⛸️', t: 'Unsere Playlist', x: 'Guetschin für go Schlöfle' },
  { e: '💆', t: 'Massage-Gutschein', x: 'E Massage nur für di' },
  { e: '📸', t: 'Erinnerung', x: 'Üses schönste Bild vo dem Jahr', img: 'img/JokerHarley.jpeg' },
  { e: '🎅', t: 'Nikolaus!', x: 'Heute ist Nikolaus. Schau mal vor deiner Tür oder in deinem Stiefel nach. Ich hab da was versteckt.' },
  { e: '🎬', t: 'Filmabend', x: 'Du suchst den Film aus, ich besorge Snacks und Decken. Kein Meckern bei Kitsch-Weihnachtsfilmen. Versprochen.' },
  { e: '✨', t: 'Kompliment-Tag', x: 'Heute sage ich dir jede Stunde ein Kompliment. Du wirst es nicht mehr hören können. Pech gehabt.' },
  { e: '🍪', t: 'Guetzli-Zeit', x: 'Wir backen heute zusammen Weihnachtsguetzli. Ich mache Chaos, du machst es schön.' },
  { e: '🧽', t: 'Haushalts-Gutschein', x: 'Heute übernehme ich alles, was du im Haushalt nicht machen willst. Du darfst nur Zuschauen und Lob verteilen.' },
  { e: '🌟', t: 'Lichterspaziergang', x: 'Warm anziehen, wir schauen uns heute Abend die schönsten Weihnachtslichter an. Danach gibt’s was Warmes.' },
  { e: '🗝️', t: 'Schatzsuche', x: 'Heute gibt’s eine kleine Schnitzeljagd. Erster Hinweis: Dort, wo du morgens deinen Kaffee oder Tee holst.' },
  { e: '🧀', t: 'Fondue-Abend', x: 'Heute wird gefonduet. Wer sein Brot im Käse verliert, muss einen Kuss abgeben.' },
  { e: '🍬', t: 'Lieblingssnack', x: 'Heute gibt’s deine Lieblingssüssigkeit. Du findest sie dort, wo du sie am wenigsten erwartest.' },
  { e: '☕', t: 'Frühstück', x: 'Frühstück gibt’s heute am Bett oder am Tisch – du entscheidest. Ich mache alles, du isst nur.' },
  { e: '🎲', t: 'Spieleabend', x: 'Wir spielen heute Abend dein Lieblingsspiel. Ich verspreche, dir nicht absichtlich zu verlieren. Vielleicht.' },
  { e: '🎄', t: 'Weihnachtsmarkt-Date', x: 'Wir gehen zusammen auf den Weihnachtsmarkt. Glühwein und Zuckerwatte gehen auf mich.' },
  { e: '👑', t: 'Du bestimmst', x: 'Heute entscheidest du alles: Essen, Programm, Musik. Ich sage zu allem Ja.' },
  { e: '💕', t: 'Mein Lieblingssong', x: 'Ein Lied, das mich an dich erinnert. Hör es dir an und denk an uns.' },
  { e: '♨️', t: 'Wellness-Tag', x: 'Wir gönnen uns eine Auszeit: Therme, Sauna oder Heimwellness mit Gesichtsmaske. Wähle aus.' },
  { e: '🕯️', t: 'Kerzenabend', x: 'Heute ist die längste Nacht des Jahres. Perfekt für Kerzen, Tee und ein langes Gespräch.' },
  { e: '📸', t: 'Fotisammlig', x: '' },
  { e: '🍝', t: 'Dein Lieblingsessen', x: 'Ich koche dir heute dein absolutes Lieblingsessen. Ohne Hilfe. Mit Küchenchaos.' },
  { e: '❤️', t: 'Frohe Weihnachten!', x: 'Das grösste Geschenk bist du. Aber ich hab da trotzdem noch etwas für dich. Komm zum Weihnachtsbaum!' }
];
// ===========================
const ORDER = [7, 19, 2, 14, 23, 9, 4, 16, 12, 21, 1, 18, 6, 24, 10, 3, 15, 22, 8, 13, 5, 20, 11, 17];
const $ = id => document.getElementById(id);
const test = location.hash === '#test';
let seen = []; try { seen = JSON.parse(localStorage.getItem('adv' + YEAR) || '[]') } catch (e) { }
function state(n) {
  const d = new Date(), y = d.getFullYear(), m = d.getMonth(), t = d.getDate();
  if (test) return 'open';
  if (y > YEAR) return 'open';
  if (y < YEAR || m < 11) return 'locked';
  return t === n ? 'today' : t > n ? 'open' : 'locked';
}
function toast(s) { const t = $('toast'); t.textContent = s; t.classList.add('show'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('show'), 2400) }
function render() {
  $('grid').innerHTML = ORDER.map(n => {
    const s = state(n), o = seen.includes(n);
    return `<div class="door ${s === 'locked' ? 'locked' : ''} ${s === 'today' ? 'today' : ''} ${o ? 'opened' : ''}"><button data-n="${n}" aria-label="Türchen ${n}${o ? ' (schon geöffnet)' : ''}">${o ? `<span class="emo">${C[n - 1].e}</span><span class="tag">${n}</span>` : `<span class="num">${n}</span>`}</button></div>`;
  }).join('');
}
$('grid').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const n = +b.dataset.n, s = state(n);
  if (s === 'locked') {
    b.parentNode.classList.add('shake'); setTimeout(() => b.parentNode.classList.remove('shake'), 400);
    toast('Psst, noch nicht! Türchen ' + n + ' öffnet sich am ' + n + '. Dezember 🎄'); return;
  }
  const c = C[n - 1]; $('me').textContent = c.e; $('mt').textContent = c.t; $('mx').textContent = c.x;
  const mi = $('mi');
  if (c.img) { mi.src = c.img; mi.hidden = false } else { mi.hidden = true; mi.removeAttribute('src') }
  $('modal').classList.add('show');
  if (!seen.includes(n)) { seen.push(n); if (!test) { try { localStorage.setItem('adv' + YEAR, JSON.stringify(seen)) } catch (e) { } } render() }
});
$('mc').onclick = () => $('modal').classList.remove('show');
$('modal').onclick = e => { if (e.target === $('modal')) $('modal').classList.remove('show') };
$('title').textContent = 'Für di, mi ' + NAME + ' ❤️';
const d = new Date();
$('sub').textContent = (d.getFullYear() === YEAR && d.getMonth() === 11 && d.getDate() <= 24) ? 'Heute ist der ' + d.getDate() + '. Dezember – das leuchtende Türchen wartet auf dich.' : 'Vom 1. bis 24. Dezember wartet jeden Tag eine Überraschung auf dich.';
if (test) $('testbar').innerHTML = '<div class="test">Testmodus: alle Türchen offen</div>';
render();
// Schnee
const cv = $('snow'), x = cv.getContext('2d'); let W, H, F = [];
function size() { W = cv.width = innerWidth; H = cv.height = innerHeight }
size(); addEventListener('resize', size);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  for (let i = 0; i < 70; i++)F.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2.5 + .8, s: Math.random() * .8 + .3, d: Math.random() * 6 });
  (function tick() {
    x.clearRect(0, 0, W, H); x.fillStyle = '#fff';
    F.forEach(f => {
      f.y += f.s; f.d += .01; f.x += Math.sin(f.d) * .4; if (f.y > H) { f.y = -5; f.x = Math.random() * W }
      x.globalAlpha = .4 + f.r / 5; x.beginPath(); x.arc(f.x, f.y, f.r, 0, 7); x.fill()
    });
    requestAnimationFrame(tick)
  })();
}
