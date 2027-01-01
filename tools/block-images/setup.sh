#!/usr/bin/env bash
# 블록을 그리는 데 필요한 엔진, 언어 파일, 글꼴을 .cache/ 에 내려받는다. (약 500MB)
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p .cache && cd .cache

# 오프라인 엔트리 앱의 언어 파일. 앱 번역이 바뀌면 app/ 을 지우고 다시 실행한다.
[ -d app ] || git clone -q --depth 1 --filter=blob:none --sparse -b 2.1.x_uz https://github.com/JeongJun-Lee/entry-offline app
git -C app sparse-checkout set src/renderer/resources/lang

# 앱이 쓰는 엔진과, 앱에 없는 블록(날씨, 재난문자 등)을 그릴 공식 엔진
[ -d offline ] || git clone -q --depth 1 -b dist/offline_v2.1.13 https://github.com/JeongJun-Lee/entryjs offline
if [ ! -d official ]; then
  npm pack --silent @entrylabs/entry@4.0.26 >/dev/null
  mkdir official && tar xzf entrylabs-entry-4.0.26.tgz -C official --strip-components=1 && rm entrylabs-entry-4.0.26.tgz
fi

[ -f package.json ] || echo '{"private":true}' > package.json
npm i --silent --no-audit --no-fund --ignore-scripts \
  jquery@1.9.1 jquery-ui-dist@1.12.1 lodash@4.17.21 velocity-animate@1.2.3 codemirror@5.65 \
  easeljs@1 preloadjs@1 soundjs@1 react@16 react-dom@16 @entrylabs/tool@2.0.11 @fontsource/noto-sans@6.0.2
