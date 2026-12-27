import { CRAFTS } from '../src/render.mjs';
import { kit } from '../src/kit.mjs';

const $ = (id) => document.getElementById(id);
const WORDS = {
  en: { star: 'Star on GitHub', h1: 'Your year of commits, made by hand', lead: 'Type your GitHub name. Your contribution graph comes back knitted, tiled, stitched and woven.', label: 'GitHub name', go: 'Make mine', put: 'Put it on your profile', s1: 'Add the workflow', s1b: 'Open it on GitHub, filled in', s2: 'Paste this into your README', copy: 'Copy', copied: 'Copied', share: 'Copy a link to this page', save: 'Save the picture', pick: 'Pick a craft', foot: 'Your name is sent to GitHub and to github-contributions-api.jogruber.de, a public service that reads public contribution counts, and to nobody else. The pictures are drawn in your browser.',
    s1t: (u) => `It goes in your profile repository, ${u}/${u}, and redraws the picture once a day.`, s0t: (u) => `Your profile README lives in a public repository with your own name, ${u}/${u}, and there is none yet. Create it with a README, then come back and press "Check again".`, s0b: 'Create the repository', again: 'Check again',
    busy: (u) => `Reading ${u}'s year...`, none: (u) => `There is no GitHub user called "${u}". Check the spelling.`, bad: 'A GitHub name has only letters, digits and single hyphens.', down: 'The contribution counts could not be read just now. Try again in a minute.', blank: (u) => `${u} has no public contributions in the last year, so this is the bare material.`, alt: (u, c) => `${u}'s year of commits: ${c}`, world: 'Nine crafts, one year', worldAbout: 'One year shared between nine crafts. The needle rests on today, and gold marks a comeback after a long rest.', flowers: 'Each month blooms with the plant it has on the hanafuda cards.', day: 'The hanafuda field in daylight.' },
  ja: { star: 'スターを付ける', h1: '1年分のコミットを、手仕事に', lead: 'GitHubの名前を入れると、あなたの草が編み物やタイル、刺繍、織物になって返ってきます。', label: 'GitHubの名前', go: '作ってみる', put: 'プロフィールに置く', s1: 'ワークフローを追加する', s1b: '入力済みの画面をGitHubで開く', s2: 'READMEに貼る', copy: 'コピー', copied: 'コピーしました', share: 'このページのリンクをコピー', save: '画像を保存', pick: '手仕事を選ぶ', foot: '名前の送り先は、GitHubと、公開の活動数を読み取る公開サービス github-contributions-api.jogruber.de だけです。絵はあなたのブラウザの中で描いています。',
    s1t: (u) => `プロフィール用リポジトリ ${u}/${u} に入り、1日1回描き直します。`, s0t: (u) => `プロフィールのREADMEは、自分と同じ名前の公開リポジトリ ${u}/${u} に置きます。まだ無いので、README付きで作ってから「もう一度確認」を押してください。`, s0b: 'リポジトリを作る', again: 'もう一度確認',
    busy: (u) => `${u} さんの1年を読み込んでいます…`, none: (u) => `「${u}」というGitHubユーザーは見つかりません。つづりを確認してください。`, bad: 'GitHubの名前に使えるのは、英数字とハイフンだけです。', down: '今は活動数を読み取れません。1分ほどおいて試してください。', blank: (u) => `${u} さんはこの1年に公開の活動がないため、素材のままの状態です。`, alt: (u, c) => `${u} さんの1年分のコミット：${c}`, world: '9つの手仕事で1年', worldAbout: '1年を9つの手仕事で分け合います。針は今日のマスで止まり、長い休みから戻った日は金で繕います。', flowers: '花札と同じ、月ごとの花が咲きます。', day: '昼の花札の庭です。' },
};
const PLACE = { Norway: 'ノルウェー', Netherlands: 'オランダ', 'Tamil Nadu, India': 'インド・タミルナードゥ', Mexico: 'メキシコ', Japan: '日本', Scotland: 'スコットランド', Morocco: 'モロッコ', Ukraine: 'ウクライナ', Korea: '韓国', Taiwan: '台湾', 'United States': 'アメリカ', China: '中国', 'Portugal and Brazil': 'ポルトガル・ブラジル' };
const NAME = { knitting: 'セルブ編み', delft: 'デルフトタイル', kolam: 'シック・コーラム', 'papel-picado': 'パペル・ピカド', sashiko: '刺し子', tartan: 'タータン', zellige: 'ゼリージュ', 'cross-stitch': 'クロスステッチ', jogakbo: 'チョガッポ', ironwork: '鉄窓花', quilt: 'パッチワークキルト', papercut: '窓花（切り紙）', calcada: 'カルサーダ（石畳）' };

const ABOUT = { knitting: '1日が編み目9つ。忙しい日ほど模様が詰まり、休んだ日は無地になります。', delft: '花、チューリップ、船、風車の順に、忙しい日ほど絵が豪華になります。', kolam: '米の粉で点のまわりに線を描きます。続けた日どうしは線がつながり、どの線も必ず輪に閉じます。', 'papel-picado': '1か月が1枚の旗。活動した日は、光の通る穴になります。', sashiko: '藍の布に白い木綿糸。忙しい日ほど、同じマスに何度も針を通します。', tartan: '縦糸は月、横糸は日で色が決まります。どの氏族のものでもない、あなただけの格子です。', zellige: '釉薬をかけた焼き物を星形に割って並べます。休んだ日は素焼きのままです。', 'cross-stitch': '赤と黒の糸。休んだ日は麻布のまま残ります。', jogakbo: '同じペースの日は1枚の布につながり、リズムが変わったところにだけ縫い目が入ります。', ironwork: '町の職人が曲げた窓の飾り格子。休んだ日は格子だけが残ります。', quilt: '昔から伝わる4種類のブロックを、忙しさで使い分けます。', papercut: '格子窓に貼る赤い切り紙。休んだ日は、まだ何も貼っていない窓です。', calcada: '1日が石9つ。忙しい日ほど黒い石が増えます。' };

const url = new URL(location.href);
let lang = url.searchParams.get('lang') ?? (navigator.language?.startsWith('ja') ? 'ja' : 'en'), user = '', days = null, branch = 'main', picked = url.searchParams.get('craft') ?? 'world', files = {}, blobs = [];
if (!WORDS[lang]) lang = 'en';
const w = () => WORDS[lang];
const LIST = [{ id: 'world' }, ...CRAFTS, { id: 'hanafuda' }, { id: 'hanafuda-day' }];
if (!LIST.some((c) => c.id === picked)) picked = 'world';
const info = (c) => {
  if (c.id === 'world') return [w().world, '', w().worldAbout];
  if (c.id === 'hanafuda') return [lang === 'ja' ? '花札の庭' : 'Hanafuda flowers', 'Japan', w().flowers];
  if (c.id === 'hanafuda-day') return [lang === 'ja' ? '花札の庭（昼）' : 'Hanafuda by day', 'Japan', w().day];
  return [lang === 'ja' ? NAME[c.id] : c.name, c.place, lang === 'ja' ? ABOUT[c.id] : c.about];
};
const place = (p) => (lang === 'ja' ? PLACE[p] ?? p : p);
const blob = (svg) => { const u = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })); blobs.push(u); return u; };
const still = (svg) => svg.replace('</style>', '*{animation:none!important}</style>');

function show() {
  const c = LIST.find((x) => x.id === picked), [name, where, about] = info(c), g = $('graph'), svg = files[picked];
  g.src = svg ? blob(svg) : `gallery/${picked}-graph.svg`;
  const [, vw, vh] = (svg ?? '').match(/viewBox="0 0 (\d+) (\d+)"/) ?? [0, 1000, picked === 'world' ? 292 : picked.startsWith('hana') ? 400 : 272]; g.width = vw; g.height = vh;
  g.alt = w().alt(user || 'octocat', name);
  $('about').textContent = [picked === 'world' ? '' : `${name}${where ? (lang === 'ja' ? `（${place(where)}）` : `, ${place(where)}.`) : ''}`, about].filter(Boolean).join(' ');
  for (const b of $('crafts').children) b.setAttribute('aria-pressed', b.dataset.id === picked);
  $('use').hidden = !user;
  if (!user) return;
  const flow = `name: commitfolk\non:\n  schedule: [{ cron: "17 3 * * *" }]\n  workflow_dispatch:\n  push: { paths: [.github/workflows/commitfolk.yml] }\npermissions:\n  contents: write\njobs:\n  make:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: adabana-saki/commitfolk@v1\n        with:\n          craft: ${picked}\n`;
  $('s1t').textContent = branch ? w().s1t(user) : w().s0t(user);
  $('add').textContent = branch ? w().s1b : w().s0b; $('again').hidden = !!branch; $('again').textContent = w().again;
  $('add').href = !branch ? `https://github.com/new?name=${user}` : `https://github.com/${user}/${user}/new/${encodeURIComponent(branch)}?filename=.github/workflows/commitfolk.yml&value=${encodeURIComponent(flow)}`;
  $('code').textContent = `[![My year of commits, made by hand](https://raw.githubusercontent.com/${user}/${user}/commitfolk/${picked}-graph.svg)](https://github.com/adabana-saki/commitfolk)`;
  $('save').href = svg ? blob(svg) : g.src; $('save').download = `${user}-${picked}.svg`;
}
function cards() {
  $('crafts').replaceChildren(...LIST.map((c) => {
    const [name, where] = info(c), b = document.createElement('button'), img = new Image(), s = document.createElement('span');
    b.type = 'button'; b.dataset.id = c.id; img.loading = 'lazy'; img.alt = ''; img.src = files[c.id] ? blob(still(files[c.id])) : `gallery/${c.id}-graph.svg`;
    s.textContent = name; if (where) { const m = document.createElement('small'); m.textContent = '  ' + place(where); s.append(m); }
    b.append(img, s); b.onclick = () => { picked = c.id; link(); show(); $('graph').scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); };
    return b;
  }));
}
function link() { const u = new URL(location.pathname, location.origin); if (user) u.searchParams.set('user', user); if (picked !== 'world') u.searchParams.set('craft', picked); history.replaceState(null, '', u); return u.href; }
function words() {
  document.documentElement.lang = lang;
  for (const e of document.querySelectorAll('[data-t]')) e.textContent = w()[e.dataset.t];
  $('lang').textContent = lang === 'ja' ? 'English' : '日本語'; $('lang').lang = lang === 'ja' ? 'en' : 'ja';
}
function fresh() { const old = blobs; blobs = []; cards(); show(); setTimeout(() => old.forEach((u) => URL.revokeObjectURL(u)), 4000); }

/** The default branch of the profile repository, or null when there is no such repository. */
async function profile(name) {
  try { const r = await fetch(`https://api.github.com/repos/${name}/${name}`); return r.status === 404 ? null : r.ok ? (await r.json()).default_branch : 'main'; } catch { return 'main'; }
}
async function make(name) {
  name = name.trim().replace(/^@|^(https?:\/\/)?(www\.)?github\.com\//gi, '').replace(/\/.*$/, '');
  $('user').value = name;
  if (!/^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i.test(name)) { $('note').textContent = w().bad; return; }
  const go = document.querySelector('#ask button'); go.disabled = true; $('note').textContent = w().busy(name);
  try {
    const [res, found] = await Promise.all([fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(name)}?y=last`), profile(name)]);
    if (res.status === 404) { $('note').textContent = w().none(name); return; }
    if (!res.ok) throw new Error(res.status);
    days = (await res.json()).contributions.map((d) => ({ date: d.date, count: d.count }));
    if (!days.length) throw new Error('empty');
    user = name; branch = found; files = Object.fromEntries(LIST.map((c) => [c.id, kit(days, c.id)[`${c.id}-graph.svg`]]));
    $('note').textContent = days.some((d) => d.count) ? '' : w().blank(name); link(); fresh();
  } catch { $('note').textContent = w().down; } finally { go.disabled = false; }
}
const copy = async (b, text) => { try { await navigator.clipboard.writeText(text); } catch { return; } const t = b.dataset.t; b.textContent = w().copied; setTimeout(() => { b.textContent = w()[t]; }, 1600); };

$('again').onclick = async () => { branch = await profile(user); show(); };
$('ask').onsubmit = (e) => { e.preventDefault(); make($('user').value); };
$('lang').onclick = () => { lang = lang === 'ja' ? 'en' : 'ja'; words(); fresh(); };
$('copy').onclick = (e) => copy(e.currentTarget, $('code').textContent);
$('share').onclick = (e) => copy(e.currentTarget, link());
words(); cards(); show();
if (url.searchParams.get('user')) make(url.searchParams.get('user'));
