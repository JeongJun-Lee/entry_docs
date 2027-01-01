![README](source/images/entrybot_wiki.png)

[엔트리 위키](https://docs.playentry.org)를 바탕으로 수정하고 번역한 비공식 사본입니다.

## 게시하기

`master`에 병합하면 GitHub Actions가 사이트를 빌드해 GitHub Pages에 올립니다. 저장소 Settings > Pages의 Source가 **GitHub Actions**여야 합니다.

사이트 주소는 Pages 설정에서 가져옵니다. Custom domain을 추가하거나 바꾼 뒤에는 Actions 탭의 **Pages** 워크플로에서 **Run workflow**를 눌러 다시 배포하세요.

## 사용자 위키 번역하기

사용자 위키(`/user/`)는 여러 언어를 지원합니다. 한국어 원문은 `source/user/`에, 번역은 `source/<언어 코드>/user/`에 있습니다.

**문서 번역하기**

1. `source/user/`의 문서를 같은 파일 이름으로 `source/<언어 코드>/user/`에 복사해 번역합니다.
2. 머리말(front matter)에서는 `title`과 `description`만 번역합니다. `category`는 한국어 그대로 둡니다.
3. 이미지 경로(`images/...`)는 바꾸지 않습니다. 기본으로 한국어 이미지가 나오고, `source/<언어 코드>/user/images/`에 같은 이름의 이미지를 넣으면 그 이미지로 바뀝니다.

번역하지 않은 문서는 사이드바에 `KO` 표시와 함께 나오고 한국어 원문으로 연결됩니다.

우즈벡어는 2026년 개정 라틴 표기(Ö, Ğ, Ş, Ç)를, 카라칼팍어는 2016년 라틴 표기(Á, Ǵ, Ń, Ó, Ú, Sh, Ch)를 씁니다.

**언어 추가하기**

1. `themes/vue/_config.yml`의 `languages`와 `search.suggestions`에 언어를 추가합니다.
2. `themes/vue/languages/ru.yml`을 `<언어 코드>.yml`로 복사해 번역합니다. Pagefind가 지원하지 않는 언어라면 `uz.yml`처럼 `pagefind` 항목도 넣습니다.
3. `source/<언어 코드>/user/index.md`를 만듭니다. 첫 페이지가 있어야 언어 메뉴에 나타나고, 사이트 첫 화면(`/<언어 코드>/`)도 만들어집니다. 첫 화면 문구는 언어 파일의 `home`에 있습니다.
