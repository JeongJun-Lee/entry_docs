'use strict';

/*
 * 첫 화면(/)과 사용자 위키(/user/) 다국어 지원 헬퍼.
 * 번역 문서는 source/<언어 코드>/user/ 에 한국어 원문과 같은 파일 이름으로 둔다.
 * 언어 목록은 themes/vue/_config.yml 의 languages, 화면 문구는 themes/vue/languages/<언어 코드>.yml 에 있다.
 */
const fs = require('fs');
const path = require('path');

const SECTION = 'user/';
const HOME = 'index.html';

const languages = () => hexo.theme.config.languages || [];
const defaultLang = () => languages()[0].code;
const findPage = (pagePath) => hexo.locals.get('pages').findOne({ path: pagePath });

function langOf(pagePath) {
  const first = pagePath.split('/')[0];
  return languages().some(({ code }) => code === first && code !== defaultLang()) ? first : defaultLang();
}

// 언어 코드를 뗀 경로 = 한국어 원문의 경로
function basePath(pagePath) {
  const lang = langOf(pagePath);
  return lang === defaultLang() ? pagePath : pagePath.slice(lang.length + 1);
}

// 사이드바와 이전/다음 링크에 쓰는 문서 목록. 순서는 한국어 원문을 따른다.
function docsInOrder(type) {
  return (hexo.theme.config.sidebar_categories || []).flatMap((category) => hexo.locals.get('pages')
    .find({ type, category })
    .sort('order date source')
    .filter(({ path: pagePath }) => langOf(pagePath) === defaultLang())
    .toArray());
}

// 첫 화면은 문서가 아니라 아래 generator 가 만든다. 위키 첫 페이지가 번역된 언어에만 있다.
function homeOf(lang) {
  if (lang === defaultLang()) return { path: HOME };
  return findPage(`${lang}/${SECTION}index.html`) && { path: `${lang}/${HOME}` };
}

// 한국어 첫 화면(/)은 hexo-generator-index 가 만들고, 여기서는 /<언어 코드>/ 를 만든다
hexo.extend.generator.register('localized-home', () => languages()
  .filter(({ code }) => code !== defaultLang() && homeOf(code))
  .map(({ code }) => ({ path: homeOf(code).path, layout: ['index'], data: {} })));

function translation(pagePath, lang) {
  const base = basePath(pagePath);
  if (base === HOME) return homeOf(lang);
  return findPage(lang === defaultLang() ? base : `${lang}/${base}`);
}

hexo.extend.helper.register('pageLang', langOf);
hexo.extend.helper.register('defaultLang', defaultLang);
hexo.extend.helper.register('translation', translation);
hexo.extend.helper.register('isHome', (pagePath) => basePath(pagePath) === HOME);

hexo.extend.helper.register('docsInOrder', docsInOrder);

// 사이드바 순서로 앞뒤 문서. 읽던 언어가 바뀌지 않도록 그 언어로 번역되지 않은 문서는 건너뛴다.
hexo.extend.helper.register('adjacentDocs', (page) => {
  const docs = docsInOrder(page.type).map((doc) => translation(doc.path, langOf(page.path))).filter(Boolean);
  const index = docs.findIndex((doc) => doc.path === page.path);
  return index < 0 ? {} : { prev: docs[index - 1], next: docs[index + 1] };
});

// 해당 언어의 사이트 첫 화면
hexo.extend.helper.register('siteHome', function (lang) {
  const home = homeOf(lang) || homeOf(defaultLang());
  return this.url_for(`/${home.path.replace(/index\.html$/, '')}`);
});

// 해당 언어의 위키 첫 페이지. 아직 번역되지 않았으면 한국어 첫 페이지로 보낸다.
hexo.extend.helper.register('wikiHome', function (lang) {
  const home = translation(`${SECTION}index.html`, lang) ? lang : defaultLang();
  return this.url_for(`${home === defaultLang() ? '' : `/${home}`}/${SECTION}`);
});

// 언어 메뉴 항목. 첫 화면과 위키 밖이면 빈 배열. 이 문서의 번역이 없는 언어는 그 언어의 첫 페이지로 연결한다.
hexo.extend.helper.register('languageLinks', function (pagePath) {
  const base = basePath(pagePath);
  if (base !== HOME && !base.startsWith(SECTION)) return [];
  return languages().map(({ code, label }) => {
    const page = translation(pagePath, code);
    const target = page || translation(`${SECTION}index.html`, code);
    return target && {
      code,
      label,
      url: this.url_for(`/${target.path.replace(/index\.html$/, '')}`),
      fullUrl: this.full_url_for(target.path.replace(/index\.html$/, '')),
      translated: !!page,
      current: code === langOf(pagePath),
    };
  }).filter(Boolean);
});

// 카테고리 이름은 문서에서 한국어 그대로 쓰고(정렬 기준), 보여 줄 때만 번역한다
hexo.extend.helper.register('categoryLabel', function (category) {
  // 기본 언어 파일에는 category 가 없어, 그대로 찾으면 다른 언어의 번역이 나온다
  if (langOf(this.page.path) === defaultLang()) return category;
  const key = `category.${category}`;
  const label = this.__(key);
  return label === key ? category : label;
});

// Pagefind 가 지원하지 않는 언어의 검색창 문구(언어 파일의 pagefind). 없으면 null.
hexo.extend.helper.register('pagefindStrings', function () {
  const prefix = 'pagefind.';
  const strings = Object.entries(hexo.theme.i18n.get([langOf(this.page.path)]))
    .filter(([key]) => key.startsWith(prefix))
    .map(([key, value]) => [key.slice(prefix.length), value]);
  return strings.length ? Object.fromEntries(strings) : null;
});

/*
 * 본문의 /로 시작하는 링크와 이미지에 사이트 경로(_config.yml 의 root)를 붙인다.
 * GitHub Pages 기본 주소처럼 하위 경로(/entry_docs/)에 게시해도 링크가 깨지지 않게 한다.
 */
function withRoot(html) {
  const { root } = hexo.config;
  if (root === '/') return html;
  return html.replace(/(<(?:a|img|source|video|iframe)\b[^>]*?\s(?:href|src)=")(\/(?!\/)[^"]*)"/g,
    (match, before, url) => (url.startsWith(root) ? match : `${before}${root}${url.slice(1)}"`));
}

/*
 * 번역 문서의 본문에서
 * - images/ 는 같은 언어 폴더에 그 이미지가 있으면 그것을, 없으면 한국어 원문의 이미지를 가리키게 하고
 * - 위키 문서 링크는 번역이 있으면 번역 문서로, 없으면 한국어 원문으로 연결한다.
 */
hexo.extend.helper.register('localizedContent', function (page) {
  const lang = langOf(page.path);
  if (lang === defaultLang()) return withRoot(page.content);

  const siteUrl = hexo.config.url.replace(/\/$/, '');
  return withRoot(page.content
    .replace(/(<img[^>]*?\ssrc=")(images\/[^"]+)"/g, (match, before, src) => {
      const local = `${lang}/${SECTION}${src}`;
      const exists = fs.existsSync(path.join(hexo.source_dir, decodeURI(local)));
      return `${before}${this.url_for(`/${exists ? local : SECTION + src}`)}"`;
    })
    .replace(/(<a[^>]*?\shref=")([^"#]+)(#[^"]*)?"/g, (match, before, href, hash = '') => {
      const local = href.startsWith(siteUrl) ? href.slice(siteUrl.length) : href;
      const found = local.match(/^(?:\/user\/)?([\w-]+\.html)$/) || (local === '/user/' && [local, 'index.html']);
      if (!found) return match;
      const target = translation(SECTION + found[1], lang) || { path: SECTION + found[1] };
      return `${before}${this.url_for(target.path)}${hash}"`;
    }));
});
