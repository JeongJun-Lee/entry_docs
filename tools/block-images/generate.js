'use strict';

/*
 * 위키의 블록 이미지를 언어별로 그린다. 사용법은 README.md 참고.
 *   node generate.js [--lang uz,kaa,ru] [--only block-motion] [--all] [--out 폴더]
 */
const fs = require('fs');
const path = require('path');
const http = require('http');
const { chromium } = require('playwright');

const CACHE = path.join(__dirname, '.cache');
const SOURCE = path.join(__dirname, '../../source');
const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
const blocks = readJson(path.join(__dirname, 'blocks.json'));
const names = readJson(path.join(__dirname, 'names.json'));
const pending = readJson(path.join(__dirname, 'pending.json'));
const overrides = readJson(path.join(__dirname, 'overrides.json'));

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i < 0 ? fallback : process.argv[i + 1];
};
const langs = arg('lang', 'uz,kaa,ru').split(',');
const only = arg('only', '');
const out = arg('out', '');
const all = process.argv.includes('--all');

function langScript(engine, lang) {
  const base = fs.readFileSync(path.join(CACHE, engine, 'extern/lang/ko.js'), 'utf8');
  if (lang === 'ko') return base;
  const app = readJson(path.join(CACHE, 'app/src/renderer/resources/lang', `${lang}.json`));
  return `${base}
;(function merge(a, b) {
  for (const k in b) {
    if (b[k] && typeof b[k] === 'object' && a[k] && typeof a[k] === 'object') merge(a[k], b[k]);
    else a[k] = b[k];
  }
})(Lang, ${JSON.stringify(app)});`;
}

function fontCss() {
  const ranges = { latin: 'U+0000-00FF,U+2000-206F,U+2190-2193', 'latin-ext': 'U+0100-02BA,U+1E00-1E9F', cyrillic: 'U+0301,U+0400-045F,U+2116' };
  return [400, 700].flatMap((weight) => Object.entries(ranges).map(([subset, range]) =>
    `@font-face{font-family:NanumGothic;font-weight:${weight};src:url(/node_modules/@fontsource/noto-sans/files/noto-sans-${subset}-${weight}-normal.woff2);unicode-range:${range}}`)).join('');
}

const MIME = { '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/page.html') {
    res.setHeader('content-type', 'text/html');
    return res.end(fs.readFileSync(path.join(__dirname, 'page.html'), 'utf8').replace('/*FONTS*/', fontCss()));
  }
  if (url.pathname === '/lang.js') {
    res.setHeader('content-type', 'text/javascript');
    return res.end(langScript(url.searchParams.get('engine'), url.searchParams.get('lang')));
  }
  const file = path.join(CACHE, path.normalize(decodeURIComponent(url.pathname)));
  if (!file.startsWith(CACHE) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader('content-type', MIME[path.extname(file)] || 'application/octet-stream');
  fs.createReadStream(file).pipe(res);
});

async function openEngine(browser, engine, lang) {
  const page = await browser.newPage({ viewport: { width: 1800, height: 700 } });
  const origin = `http://localhost:${server.address().port}`;
  // 엔진은 이미지를 http://entry-js/ 에서 찾는다
  await page.route(/^https?:\/\/(?!localhost)/, (route) => {
    const url = new URL(route.request().url());
    const file = path.join(CACHE, engine, decodeURIComponent(url.pathname));
    return url.hostname === 'entry-js' && fs.existsSync(file) ? route.fulfill({ path: file }) : route.abort();
  });
  await page.goto(`${origin}/page.html?engine=${engine}&lang=${lang}`);
  await page.evaluate(async (engine) => {
    await Promise.all(['400', '700'].map((w) => document.fonts.load(`${w} 12px NanumGothic`, 'aşЖó')));
    Entry.creationChangedEvent = new Entry.Event(window);
    Entry.init(document.getElementById('workspace'), { type: 'workspace', libDir: '/', entryDir: engine, defaultDir: '/', textCodingEnable: false });
    Entry.loadProject();
  }, engine);
  await page.waitForTimeout(700);
  return page;
}

// 브라우저 안에서 실행된다. 블록 하나를 만들어 #stage 에 옮겨 그리고 크기와 글자를 돌려준다.
async function drawBlock({ type, params, scale, names, template }) {
  const schema = Entry.block[type];
  if (!schema) return null;
  const restore = [];
  const swap = (object, key, value) => { const old = object[key]; restore.push(() => { object[key] = old; }); object[key] = value; };
  const name = (token) => names[token.replace(/\s/g, '')] || token;

  // 목록 칸 하나를 채운다. 값(value)이 있으면 그 값을 고르고, 작품마다 다른 목록이면 예시 이름을 보여 준다.
  const fill = (owner, index, values, token) => {
    const field = owner.params[index];
    if (/^Dropdown/.test(field.type)) {
      if (token.value !== undefined) { values[index] = token.value; return; }
      swap(owner.params, index, { ...field, type: 'Dropdown', options: [[name(token.text), 'sample']], value: 'sample', menuName: undefined });
      values[index] = 'sample';
    } else if (field.type === 'Keyboard') values[index] = String(token.text.toUpperCase().charCodeAt(0));
    else if (field.type === 'TextDynamic') swap(owner.params, index, { type: 'Text', text: name(token.text), color: '#fff' });
  };

  try {
    if (template) swap(schema, 'template', template);
    const def = schema.def ? JSON.parse(JSON.stringify(schema.def)) : {};
    def.type = type;
    def.params = def.params || [];
    for (const [index, token] of Object.entries(params)) {
      if (schema.params[index].type !== 'Block') { fill(schema, index, def.params, token); continue; }
      const inner = def.params[index];
      if (!inner || !Entry.block[inner.type]) continue;
      if (token.number !== undefined) inner.params = [token.number];
      else { inner.params = inner.params || []; fill(Entry.block[inner.type], token.index || 0, inner.params, token); }
    }
    const code = Entry.playground.object.script;
    code.clear();
    const block = code.createThread([{ ...def, x: 100, y: 100 }]).getFirstBlock();
    await new Promise((r) => setTimeout(r, 120));

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', 1800);
    svg.setAttribute('height', 700);
    const boardSvg = Entry.playground.mainWorkspace.board.svg;
    svg.setAttribute('class', boardSvg.getAttribute('class') || '');
    const defs = boardSvg.querySelector('defs');
    if (defs) svg.append(defs.cloneNode(true));
    const group = block.view.svgGroup.cloneNode(true);
    group.setAttribute('transform', `translate(60,80) scale(${scale})`);
    svg.append(group);
    document.getElementById('stage').replaceChildren(svg);
    await Promise.all([...svg.querySelectorAll('image')].map((image) => {
      const href = image.getAttribute('href') || image.getAttributeNS('http://www.w3.org/1999/xlink', 'href');
      if (!href) return null;
      const probe = new Image();
      probe.src = href;
      return probe.decode().catch(() => {});
    }));
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const box = group.getBoundingClientRect();
    const parts = [...group.querySelectorAll('text')].map((t) => t.textContent.trim()).filter(Boolean);
    return { x: box.x, y: box.y, width: box.width, height: box.height, parts, text: parts.join(' ') };
  } finally {
    restore.reverse().forEach((undo) => undo());
  }
}

const squeeze = (text) => text.replace(/\s/g, '');
const appLang = (lang) => readJson(path.join(CACHE, 'app/src/renderer/resources/lang', `${lang}.json`));
const words = (text) => text.match(/[A-Za-z]{2,}/g) || [];
// 어느 언어에서나 그대로 쓰는 말
const SAME = new Set(['Adam', 'HEX', 'Nanum', 'Gothic', 'Entry', 'Hello', 'ff', 'SGD', 'RMSprop', 'means']);

// 다른 언어가 섞인 블록은 만들지 않는다
function foreign(lang, parts, english) {
  const text = parts.join(' ');
  if (/[가-힣]/.test(text)) return '한국어';
  if (lang !== 'ru' && /[А-Яа-яЁё]/.test(text)) return '러시아어';
  if (lang === 'ru' && words(text).some((word) => !SAME.has(word))) return '영어';
  if (lang !== 'ru' && parts.some((part) => english.includes(part))) return '영어';
  return '';
}

// 앱에서 아직 번역되지 않아 영어 그대로 남은 문구
function englishOnly(ko, app) {
  const en = appLang('en');
  return ['Blocks', 'template'].flatMap((section) => Object.keys(en[section] || {})
    .filter((key) => typeof en[section][key] === 'string' && en[section][key] === app[section][key] && en[section][key] !== ko[section][key])
    .map((key) => en[section][key].trim()).filter((text) => /^[A-Za-z][A-Za-z ,'?().-]{2,}$/.test(text) && !SAME.has(text)));
}

// 앱의 목록 문구를 한국어로 찾아 쓰기 위한 표. 예: '마우스 포인터' -> 앱의 번역
function appNames(ko, app) {
  const table = {};
  for (const section of ['Blocks', 'template', 'Workspace', 'AiLearning', 'video_body_coord_params']) {
    for (const key in ko[section]) {
      const text = ko[section][key];
      const translated = (app[section] || {})[key];
      if (typeof text === 'string' && typeof translated === 'string' && !(squeeze(text) in table)) table[squeeze(text)] = translated;
    }
  }
  return table;
}

async function run(browser, lang) {
  const engines = {};
  const report = { lang, made: [], pending: [], foreign: [], typo: [], failed: [], texts: {} };
  const ko = appLang('ko');
  const app = appLang(lang);
  const sample = { ...appNames(ko, app), ...Object.fromEntries(Object.entries(names[lang] || {}).map(([k, v]) => [squeeze(k), v])) };
  const english = lang === 'ko' ? [] : englishOnly(ko, app);
  for (const { image, type, params = {}, scale, engine = 'offline' } of blocks) {
    if (only && !image.startsWith(only)) continue;
    const template = (overrides[lang] || {})[type];
    if (!all && !template && (pending[lang] || []).includes(type)) { report.pending.push(image); continue; }
    // 앱 문구의 입력 칸 표시가 깨진 블록. 예: "к% 1 по% 2"
    if (!all && !template && /%\s+\d/.test(app.template[type])) { report.typo.push(`${image}: ${app.template[type]}`); continue; }
    const page = engines[engine] = engines[engine] || await openEngine(browser, engine, lang);
    let box;
    try { box = await page.evaluate(drawBlock, { type, params, scale, names: sample, template }); } catch (e) { report.failed.push(`${image}: ${e.message.split('\n')[0]}`); continue; }
    if (!box || !box.width) { report.failed.push(`${image}: ${type} 블록이 엔진에 없음`); continue; }
    report.texts[image] = box.text;
    const other = lang === 'ko' ? '' : foreign(lang, box.parts, english);
    if (!all && other) { report.foreign.push(`${image} (${other}): ${box.text}`); continue; }
    const file = path.join(out ? path.join(out, lang) : path.join(SOURCE, lang, 'user/images'), image);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const x = Math.floor(box.x) - 1;
    const y = Math.floor(box.y) - 1;
    await page.screenshot({ path: file, omitBackground: true, clip: { x, y, width: Math.ceil(box.x + box.width) + 1 - x, height: Math.ceil(box.y + box.height) + 1 - y } });
    report.made.push(image);
  }
  return report;
}

(async () => {
  await new Promise((r) => server.listen(0, r));
  const browser = await chromium.launch();
  const reports = await Promise.all(langs.map((lang) => run(browser, lang)));
  await browser.close();
  server.close();
  reports.forEach((r) => {
    console.log(`${r.lang}: ${r.made.length}개 만듦, 문구 검토 대기 ${r.pending.length}개, 다른 언어가 섞여 제외 ${r.foreign.length}개, 앱 문구 오타 ${r.typo.length}개, 실패 ${r.failed.length}개`);
    [...r.foreign, ...r.typo, ...r.failed].forEach((line) => console.log(`  - ${line}`));
  });
  fs.writeFileSync(path.join(CACHE, 'report.json'), JSON.stringify(reports, null, 2));
})();
