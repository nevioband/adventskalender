
// ====== HIER ANPASSEN ======
const NAME = 'Schatz';
const YEAR = 2026;
// 24 Türchen: e = Emoji, t = Titel, x = Text. Reihenfolge = Tag 1 bis 24.
const C = [
  { e: '🍫', t: 'Erste Türrli', x: 'Mir probiere zäme Rezept für Shakes' },
  { e: '🏃', t: 'Zit dusse', x: 'E Winter Spaziergang' },
  { e: '⛸️', t: 'Wär isch Elsa? Du bisch mini Is-Königin und ou die einzigi Is-Königin!', x: 'Guetschin für go Schlöfle' },
  { e: '💆', t: 'Massage-Guetschin', x: 'E Massage nur für di' },
  { e: '📸', t: 'Erinnerig', x: 'Üses schönste Bild vo dem Jahr', img: 'img/JokerHarley.jpeg' },
  { e: '🎅', t: 'Nikolaus-Check', x: 'Dr Nikolaus muess prüefe, ob du das Jahr brav gsi bisch. Heb dr Finger 3 Sekunde ufe Scanner:', mini: 'scan',
    result: '✅ Resultat: 90 % brav, 10 % frech (das chani chum glaube 😄). Dr Nikolaus isch beeindruckt!\n\nDer Nikolaus bringt heut nur Süßes, doch du bist mein größtes Glück. Ich danke dir für jeden Tag und geb dir gern ein Stück zurück.' },
  { e: '🎟️', t: 'Rubbellos', x: 'Rubble das Los frei und lueg, was du gwunne hesch:', mini: 'scratch', secret: '🤗 Gutschein: 1 Umarmig wenn du wetsch oder se bruchsch' },
  { e: '💌', t: 'Öffne wenn…', x: 'Tipp uf e Charte, wies dir grad so geit:', mini: 'reveal', items: [
    { b: '💭 …du mi vermissisch', t: 'Dänk dra: ig dänke au gad a di. Schrib mir oder lueg dir üses Foto a.' },
    { b: '🌧️ …du e schlächte Tag hesch', t: 'Das geit verbi. Du bisch stärcher, als du dänksch – und ig bi für di da.' },
    { b: '😂 …du lache muesch', t: 'Dänk a die Momente, wo mir beidi nümme hei chönne ufhöre lache. Schrib mir, a weli Moment du denkt hesch! Ig ha a das Video vo Jason sim Fuess müesse dänke hahah' },
    { b: '🌙 …du nid chasch schlafe', t: 'Mach d Auge zue, dänk a öppis Schöns vo üs. Guet Nacht, mi Schatz ❤️' }
  ] },
  { e: '❓', t: 'Wie guet kennsch du mi?', x: '', mini: 'quiz',
    qs: [
      { q: 'Wele Berich vo IT interessiert mi am meiste?', a: ['Game Engineer', 'Data Scientist', 'Cyber-Security Specialist'], ok: 2 },
      { q: 'Wele Töff würdi jetzt momentan am eherste nä?', a: ['KTM EXC 300', 'KTM EXC 450', 'KTM EXC 500'], ok: 0 },
      { q: 'Weles Outo würdi am eherste nä?', a: ['Nissan Skyline GTR R34', 'BMW M3 F80', 'Porsche 992 GT3 RS'], ok: 1 },
      { q: 'Weles Game zocki momentan am meischte?', a: ['Rocket League', 'Brawl Stars', 'Hogwarts Legacy'], ok: 1 }
    ],
    res: ['Hm, das müesse mir no üebe 😅', 'Nid schlächt, du kennsch mi scho guet!', 'Top richtig – du kennsch mi am beschte! 🏆'] },
  { e: '🎬', t: 'Filmabend', x: 'Mir luege am Wuchenänd zäme e Film. Du suechsch ihn us, ig kümmere mi um Snacks. 🍿' },
  { e: '🎡', t: 'Glücksrad', x: 'Drei am Rad – aber du chasch nume einisch dräie! Was usechunnt, mache mir bim nächschte Träffe.', mini: 'wheel',
    items: [
      { l: '🔭 Stärne', t: 'Stärne luege mit Decki' },
      { l: '🍪 Guetzli', t: 'Zäme Guetzli bache' },
      { l: '🎄 Märit', t: 'Wiehnachtsmärit mit heissem Punsch' },
      { l: '🎲 Spieleabe', t: 'Spieleabe uf was du lust hesch' },
      { l: '🍫 Schoggi', t: 'Heissi Schoggi und Film, Spieleabe oder was du lust hesch' },
      { l: '🍝 Znacht', t: 'Zäme Znacht choche' }
    ] },
  { e: '🍪', t: 'Guetzli-Zit', x: 'Gutschein: Mir backe zäme Guetzli, bi dir oder bi mir. Ig mache s Chaos, du machsch’s schön.' },
  { e: '🎄', t: 'Wiehnachtsmärit', x: 'Gutschein: Mir göi zäme uf e Märit, luege d’Liechter a und teile e heisse Punsch.' },
  { e: '🎧', t: 'Üsi Playlist', x: 'Ig ha e Playlist für di gmacht. Mach se uf und lueg, wele Song dir am meischte gfallt.', link: { u: 'https://open.spotify.com/playlist/5EsalUglKabA0bYD6pzwOc?si=8cd8a14e39d14f59', l: 'Playlist öffne 🎧' } },
  { e: '🎬', t: 'Emoji-Rätsel', x: '', mini: 'quiz',
    qs: [
      { q: '⛄ ❄️ 👸 – Wele Film isch das?', a: ['Moana', 'Frozen', 'Rapunzel'], ok: 1 },
      { q: '🏠 👦 🧴 😱 – Wele Film isch das?', a: ['Elf', 'Dr Grinch', 'Kevin allein zu Haus'], ok: 2 },
      { q: '💚 😾 🎄 – Wele Film isch das?', a: ['Dr Grinch', 'Dr Polarexpress', 'Santa Clause'], ok: 0 },
      { q: '🦌 🔴 👃 – Wär isch das?', a: ['Bambi', 'Rudolph', 'Dr Nussknacker'], ok: 1 },
      { q: '🚗 ⚡ 🏁 – Wele Film isch das?', a: ['Cars', 'Fast & Furious', 'Gran Turismo'], ok: 0 },
      { q: '👓 ⚡ 🐍 🏰 – Wele Film isch das?', a: ['Der Herr der Ringe', 'Harry Potter', 'Der Hobbit'], ok: 1 }
    ],
    res: ['Hm, vilicht eifach z wenig Wiehnachtsfilm gluegt 😄', 'Nid schlächt!', 'Alles richtig – Wiehnachts-Profi! 🎄'] },
  { e: '👑', t: 'Du bestimmsch', x: 'Gutschein: Bim nächschte Träffe bestimmsch du alles – Programm, Znacht, Musig. Ig säg zu allem Ja.' },
  { e: '🗨️', t: 'Fragecharte', x: 'Am Wuchenend beantworte mir die Froge zäme. Zieh e Charte:', mini: 'reasons', btn: 'Zieh e Charte', btn2: 'Nächschti Charte',
    items: ['Was isch dr schönschti Momänt vo dem Jahr gsi?', 'Wo möchtisch du mal hiireise, wenn Gäld kei Rolle spielt?', 'Was macht di am meischte glücklich?', 'Was wosch du i 5 Jahr erreicht ha?', 'Was isch dini Lieblingserinnerig vo üs?', 'Weli Superchraft hättisch du gärn?', 'Was hesch du als Chind am liebschte gmacht?', 'Was würdsch du mache, wenn du e Tag lang alles dörfsch?', 'Was isch dr beschti Rat, wo dir mal öpper gä het?', 'Was söll i vo dir no lehre?'] },
  { e: '🎨', t: 'Zeichne-Abe', x: 'Hüt Abe zeichne mir zäme online. Gwinner isch, wer weniger schlächt zeichnet. 😄', link: { u: 'https://skribbl.io', l: 'Skribbl.io öffne ✏️' } },
  { e: '🔭', t: 'Stärne luege', x: 'Gutschein: Bim nächschte Träffe luege mir zäme Stärne a wie am Afang.' },
  { e: '📷', t: 'Foto-Spaziergang', x: 'Gutschein: Mir göi zäme spaziere und mache Fotis und Videöli vo üsem Tag. Ig schnide nachhär es Erinnerigsvideo drus.' },
  { e: '💖', t: 'Gründ, wieso dasi di liebe', x: 'Tipp uf e Chnopf – jedes Mal chunnt e neue Grund.', mini: 'reasons',
    items: ['Wöu du mi zum Lache bringsch, au wenn ig grad kei Luscht ha.', 'Wöu ig bi dir ganz ig säuber cha si.', 'Wöu du so schön lachsch.', 'Wöu du immer für mi da bisch.', 'Wöu mir zäme jede Blödsinn chöi mache.', 'Wöu du mi ufstellsch, wenns mir nid guet geit.', 'Wöu du so verständnisvou bisch.', 'Wöu mir über aues chönne rede.', 'Wöu du mi versteisch, ohni dass ig viel muess hin und her erkläre und rechtfertige.', 'Wöu du dini eigeni Meinig hesch.', 'Wöu Zit mit dir immer so churz isch.', 'Wöu es mit dir eifach schön isch.'] },
  { e: '📸', t: 'Fotisammlig', x: 'Üsi schönschte Momänt vo dem Jahr. Wisch dure!', imgs: ['img/EXC1.jpeg', 'img/EXC2.jpeg', 'img/f&f.jpeg', 'img/Meilestei.jpeg', 'img/Schlafe.jpeg', 'img/Töff1.jpeg', 'img/Töff2.jpeg', 'img/TuningWorld.jpeg',] },
  { e: '🎁', t: 'Gutschine', x: 'Wäu e Guetschein us. Aber Achtung: Du chasch nume eine nä!', mini: 'pick', list: ['🎬 Kino- oder Filmabe, vo dir usgsuecht', '🍝 Mir choche zäme', '🚶 E Spaziergang, wo du bestimmsch', '🤗 Umarmig denn wenn du wetsch'] },
  { e: '❤️', t: 'Frohi Wiehnachte!', x: '', mini: 'letter',
    letter: 'Liebs ' + NAME + ',\n\ndas isch es unglaublich Jahr mit dir gsi. Du hesch mi zum Lache bracht, mi ufgstellt und mir zeigt, was wichtig isch. Danke, dass du du bisch.\n\nFrohi Wiehnachte, ig liebe di sehr fest. ❤️',
    gift: 'Mis Gschänk: Mir mache zäme dr schönscht Tag vo dem Dezember. Du bestimmsch, was mir mache. 🎄' }
];
// ===========================
const ORDER = [7, 19, 2, 14, 23, 9, 4, 16, 12, 21, 1, 18, 6, 24, 10, 3, 15, 22, 8, 13, 5, 20, 11, 17];
const $ = id => document.getElementById(id);
const test = location.hash === '#test';

// Supabase-Verbindung
const SUPABASE_URL = 'https://pevbatriwflgztyqgqyi.supabase.co';
const SUPABASE_KEY = 'sb_publishable_8HrSgWKA8emltfE80O4oww_MK0ARHpS';

async function saveEvent(eventType, door, eventData = {}) {
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/advent_events`, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify({
        event_type: eventType,
        door: door,
        event_data: eventData
      })
    });

    if (!response.ok) {
      console.error('Supabase-Fehler:', response.status, await response.text());
    }
  } catch (error) {
    console.error('Verbindung zu Supabase fehlgeschlagen:', error);
  }
}

async function saveWheelResult(door, selectedAnswer, choiceIndex) {
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/advent_events`, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify({
        event_type: 'wheel_result',
        door: door,
        event_data: {
          selected_answer: selectedAnswer,
          choice_index: choiceIndex
        }
      })
    });

    if (!response.ok) {
      console.error('Supabase-Fehler Glücksrad:', await response.text());
    }
  } catch (error) {
    console.error('Verbindung zu Supabase fehlgeschlagen:', error);
  }
}

async function saveDoorOpen(door, title) {
  return saveEvent('door_opened', door, { title: title });
}

let seen = [];
try { seen = JSON.parse(localStorage.getItem('adv' + YEAR) || '[]') } catch (e) { }

function state(n) {
  const d = new Date(), y = d.getFullYear(), m = d.getMonth(), t = d.getDate();
  if (test) return 'open';
  if (y > YEAR) return 'open';
  if (y < YEAR || m < 11) return 'locked';
  return t === n ? 'today' : t > n ? 'open' : 'locked';
}

function toast(s) {
  const t = $('toast');
  t.textContent = s;
  t.classList.add('show');
  clearTimeout(toast.h);
  toast.h = setTimeout(() => t.classList.remove('show'), 2400);
}

function render() {
  $('grid').innerHTML = ORDER.map(n => {
    const s = state(n), o = seen.includes(n);
    return `<div class="door ${s === 'locked' ? 'locked' : ''} ${s === 'today' ? 'today' : ''} ${o ? 'opened' : ''}"><button data-n="${n}" aria-label="Türchen ${n}${o ? ' (schon geöffnet)' : ''}">${o ? `<span class="emo">${C[n - 1].e}</span><span class="tag">${n}</span>` : `<span class="num">${n}</span>`}</button></div>`;
  }).join('');
}

const mem = {};

function load(k) {
  if (test) return mem[k] ?? null;
  try { return localStorage.getItem('adv' + YEAR + k) } catch (e) { return null }
}

function save(k, v) {
  mem[k] = v;
  if (!test) {
    try { localStorage.setItem('adv' + YEAR + k, v) } catch (e) { }
  }
}

function el(t, cls, txt) {
  const n = document.createElement(t);
  if (cls) n.className = cls;
  if (txt != null) n.textContent = txt;
  return n;
}

const MINI = {
  scratch(c, box) {
    const w = el('div', 'scr'), u = el('div', 'under', c.secret), cv = el('canvas');
    cv.width = 340; cv.height = 150; w.append(u, cv); box.append(w);
    const g = cv.getContext('2d');
    g.fillStyle = '#b9b9c4'; g.fillRect(0, 0, 340, 150);
    g.fillStyle = '#fffa'; g.font = '700 22px Nunito, sans-serif';
    g.textAlign = 'center'; g.fillText('Rubbel mich ✨', 170, 82);
    g.globalCompositeOperation = 'destination-out';
    let down = false;
    const pt = e => {
      const r = cv.getBoundingClientRect();
      g.beginPath();
      g.arc((e.clientX - r.left) * 340 / r.width, (e.clientY - r.top) * 150 / r.height, 20, 0, 7);
      g.fill();
    };
    cv.onpointerdown = e => { down = true; cv.setPointerCapture(e.pointerId); pt(e) };
    cv.onpointermove = e => down && pt(e);
    cv.onpointerup = () => down = false;
  },

  quiz(c, box) {
    let i = 0, s = 0;
    const q = el('div');
    const door = C.indexOf(c) + 1;
    box.append(q);

    const show = () => {
      q.innerHTML = '';

      if (i >= c.qs.length) {
        q.append(
          el('p', 'big', s + ' / ' + c.qs.length),
          el('p', null, c.res[Math.min(c.res.length - 1, Math.floor(s / c.qs.length * c.res.length))])
        );
        return;
      }

      const questionIndex = i;
      const question = c.qs[questionIndex];
      q.append(el('p', 'big', question.q));

      question.a.forEach((answer, answerIndex) => {
        const b = el('button', 'opt', answer);

        b.onclick = () => {
          const isCorrect = answerIndex === question.ok;

          saveQuizAnswer(
            door,
            questionIndex,
            question.q,
            answer,
            question.a[question.ok],
            isCorrect
          );

          if (isCorrect) s++;
          i++;
          show();
        };

        q.append(b);
      });
    };

    show();
  },

  reveal(c, box) {
    const row = el('div', 'row'), out = el('div');
    c.items.forEach(it => {
      const b = el('button', 'opt', it.b);
      b.onclick = () => {
        if (b.dataset.d) return;
        b.dataset.d = 1;
        b.classList.add('seen');
        out.append(el('div', 'rv', it.t));
      };
      row.append(b);
    });
    box.append(row, out);
  },

  reasons(c, box) {
    let i = 0;
    const p = el('p', 'big', c.start || '💖');
    const b = el('button', 'btn', c.btn || 'Gib mer e Grund');
    b.onclick = () => {
      p.textContent = (i % c.items.length + 1) + '/' + c.items.length + ': ' + c.items[i % c.items.length];
      i++;
      b.textContent = c.btn2 || 'Nomal e Grund';
    };
    box.append(p, b);
  },

pick(c, box) {
  const msg = el('p', 'big'), ul = el('ul', 'gut');
  const door = C.indexOf(c) + 1;

  const draw = ch => {
    ul.innerHTML = '';

    c.list.forEach((t, i) => {
      const l = el('li', ch != null ? (i === +ch ? 'chosen' : 'dim') : null, t);

      if (ch == null) l.onclick = () => {
        if (confirm('Dä Gutschein wähle? Du chasch nume eine näh!')) {
          save('p23', i);

          // Gewählte Gutschein-Antwort in Supabase speichern
          saveEvent('gift_choice', door, {
            selected_answer: c.list[i],
            choice_index: i
          });

          draw(i);
        }
      };

      ul.append(l);
    });

    msg.textContent = ch != null
      ? 'Du hesch gwählt: ' + c.list[ch] + ' ✅'
      : 'Wähl guet us, s geit nume eimol!';
  };

  const sv = load('p23');
  draw(sv != null ? +sv : null);
  box.append(msg, ul);
},
  wheel(c, box) {
    const n = c.items.length, seg = 2 * Math.PI / n;
    const wrap = el('div', 'wh'), cv = el('canvas'), out = el('p', 'big');
    const btn = el('button', 'btn', 'Dräi! (nur einisch)');
    cv.width = cv.height = 320;
    wrap.append(el('div', 'pin', '▼'), cv);
    box.append(wrap, out, btn);

    const g = cv.getContext('2d');
    const cols = ['#c8283c', '#f6d27a', '#2f6b46', '#8f1428', '#e9b949', '#1d4a30'];
    let ang = 0;

    const draw = () => {
      g.clearRect(0, 0, 320, 320);
      g.save();
      g.translate(160, 160);
      g.rotate(ang);

      for (let i = 0; i < n; i++) {
        const a0 = i * seg;
        g.beginPath();
        g.moveTo(0, 0);
        g.arc(0, 0, 150, a0, a0 + seg);
        g.closePath();
        g.fillStyle = cols[i % cols.length];
        g.fill();
        g.strokeStyle = '#fff8ea';
        g.lineWidth = 3;
        g.stroke();

        g.save();
        g.rotate(a0 + seg / 2);
        g.textAlign = 'right';
        g.fillStyle = (i % cols.length === 1 || i % cols.length === 4) ? '#3a1520' : '#fff8ea';
        g.font = '700 15px Nunito, sans-serif';
        g.fillText(c.items[i].l, 138, 5);
        g.restore();
      }

      g.restore();
      g.beginPath();
      g.arc(160, 160, 16, 0, 7);
      g.fillStyle = '#fff8ea';
      g.fill();
      g.lineWidth = 3;
      g.strokeStyle = '#8f1428';
      g.stroke();
    };

    const done = t => {
      out.textContent = '🎉 ' + c.items[t].t;
      btn.hidden = true;
    };

    const sv = load('w11');
    if (sv != null) {
      ang = -Math.PI / 2 - (+sv + .5) * seg;
      draw();
      done(+sv);
    } else draw();

    btn.onclick = () => {
      btn.disabled = true;
      const t = Math.floor(Math.random() * n);
      const base = -Math.PI / 2 - (t + .5) * seg + (Math.random() - .5) * .7 * seg;
      const end = base + 2 * Math.PI * (Math.ceil((ang - base) / (2 * Math.PI)) + 5);
      const a0 = ang, t0 = performance.now(), D = 5200;

      (function f(now) {
        const p = Math.min(1, (now - t0) / D);
        ang = a0 + (end - a0) * (1 - Math.pow(1 - p, 4));
        draw();

        if (p < 1) requestAnimationFrame(f);
        else {
save('w11', t);
saveWheelResult(11, c.items[t].t, t);
done(t);
        }
      })(t0);
    };
  },

  scan(c, box) {
    const pad = el('div', 'scan', '👆'), bar = el('div', 'bar');
    const fill = el('i'), out = el('p', 'big');
    bar.append(fill);
    out.style.whiteSpace = 'pre-line';
    box.append(pad, bar, out);
    let t = null, p = 0;

    const reset = () => {
      pad.classList.remove('on');
      if (p < 100) {
        clearInterval(t);
        p = 0;
        fill.style.width = '0';
      }
    };

    pad.onpointerdown = () => {
      if (p >= 100) return;
      pad.classList.add('on');
      clearInterval(t);
      t = setInterval(() => {
        p += 2;
        fill.style.width = p + '%';
        if (p >= 100) {
          clearInterval(t);
          pad.classList.remove('on');
          out.textContent = c.result;
        }
      }, 50);
    };

    pad.onpointerup = pad.onpointerleave = pad.onpointercancel = reset;
    pad.oncontextmenu = e => e.preventDefault();
  },

  letter(c, box) {
    const p = el('p', 'let'), b = el('button', 'btn', '🎁 Mis Gschänk');
    const out = el('p', 'big');
    b.hidden = true;
    let i = 0;

    const t = setInterval(() => {
      if (!p.isConnected) return clearInterval(t);
      p.textContent = c.letter.slice(0, ++i);
      if (i >= c.letter.length) {
        clearInterval(t);
        b.hidden = false;
      }
    }, 38);

    p.onclick = () => { i = c.letter.length - 1 };
    b.onclick = () => {
      out.textContent = c.gift;
      b.hidden = true;
    };
    box.append(p, b, out);
  }
};

function fillExtras(c) {
  const mb = $('mb');
  mb.innerHTML = '';

  if (c.imgs) {
    const g = el('div', 'gal');
    c.imgs.forEach(src => {
      const im = el('img');
      im.src = src;
      im.alt = '';
      g.append(im);
    });
    mb.append(g);
  }

  if (c.video) {
    const v = el('video');
    v.src = c.video;
    v.controls = true;
    v.playsInline = true;
    v.preload = 'metadata';
    mb.append(v);
  }

  if (c.audio) {
    const a = el('audio');
    a.src = c.audio;
    a.controls = true;
    a.preload = 'none';
    mb.append(a);
  }

  if (c.link) {
    const a = el('a', 'btn', c.link.l);
    a.href = c.link.u;
    a.target = '_blank';
    a.rel = 'noopener';
    mb.append(a);
  }

  if (c.mini && MINI[c.mini]) MINI[c.mini](c, mb);
}

function closeM() {
  $('modal').classList.remove('show');
  $('mb').innerHTML = '';
}

$('grid').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;

  const n = +b.dataset.n, s = state(n);

  if (s === 'locked') {
    b.parentNode.classList.add('shake');
    setTimeout(() => b.parentNode.classList.remove('shake'), 400);
    toast('Psst, noch nicht! Türchen ' + n + ' öffnet sich am ' + n + '. Dezember 🎄');
    return;
  }

  const c = C[n - 1];

  // Türchen in Supabase speichern
  saveDoorOpen(n, c.t);

  $('me').textContent = c.e;
  $('mt').textContent = c.t;
  $('mx').textContent = c.x;

  const mi = $('mi');
  if (c.img) {
    mi.src = c.img;
    mi.hidden = false;
  } else {
    mi.hidden = true;
    mi.removeAttribute('src');
  }

  fillExtras(c);
  $('modal').classList.add('show');

  if (!seen.includes(n)) {
    seen.push(n);
    if (!test) {
      try { localStorage.setItem('adv' + YEAR, JSON.stringify(seen)) } catch (e) { }
    }
    render();
  }
});

$('mc').onclick = closeM;
$('modal').onclick = e => {
  if (e.target === $('modal')) closeM();
};

$('title').textContent = 'Für di, mi ' + NAME + ' ❤️';

const d = new Date();
$('sub').textContent = (d.getFullYear() === YEAR && d.getMonth() === 11 && d.getDate() <= 24)
  ? 'Heute ist der ' + d.getDate() + '. Dezember – das leuchtende Türchen wartet auf dich.'
  : 'Vom 1. bis 24. Dezember wartet jeden Tag eine Überraschung auf dich.';

if (test) $('testbar').innerHTML = '<div class="test">Testmodus: alle Türchen offen</div>';

render();

// Schnee
const cv = $('snow'), x = cv.getContext('2d');
let W, H, F = [];

function size() {
  W = cv.width = innerWidth;
  H = cv.height = innerHeight;
}

size();
addEventListener('resize', size);

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  for (let i = 0; i < 70; i++) {
    F.push({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 2.5 + .8,
      s: Math.random() * .8 + .3,
      d: Math.random() * 6
    });
  }

  (function tick() {
    x.clearRect(0, 0, W, H);
    x.fillStyle = '#fff';

    F.forEach(f => {
      f.y += f.s;
      f.d += .01;
      f.x += Math.sin(f.d) * .4;

      if (f.y > H) {
        f.y = -5;
        f.x = Math.random() * W;
      }

      x.globalAlpha = .4 + f.r / 5;
      x.beginPath();
      x.arc(f.x, f.y, f.r, 0, 7);
      x.fill();
    });

    requestAnimationFrame(tick);
  })();
}
