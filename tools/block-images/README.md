# 언어별 블록 이미지 만들기

엔트리 블록 엔진으로 위키의 블록 이미지를 우즈벡어(`uz`), 카라칼팍어(`kaa`), 러시아어(`ru`)로 그립니다.
블록 문구는 오프라인 엔트리 앱(`entry-offline`의 `2.1.x_uz` 브랜치)의 언어 파일에서 그대로 가져옵니다.
확장 카테고리 블록은 오프라인 앱의 한국어 화면에만 나오므로 그리지 않습니다.
결과는 `source/<언어>/user/images/`에 한국어 이미지와 같은 이름으로 저장되고, 만들지 않은 이미지는 위키에서 한국어 이미지로 보입니다.

## 실행

Node.js 18 이상과 [Playwright](https://playwright.dev)(Chromium)가 필요합니다.

```bash
cd tools/block-images
./setup.sh                                  # 처음 한 번. 엔진과 언어 파일을 .cache/ 에 내려받음
node generate.js                            # 세 언어 모두
node generate.js --lang uz                  # 한 언어만
node generate.js --only block-motion        # 이름이 이렇게 시작하는 이미지만
node generate.js --lang ko --all --out /tmp/check   # 한국어로 그려 원본과 비교
```

앱 번역이 바뀌면(예: 우즈벡어 개정 표기) `.cache/app`을 지우고 `./setup.sh`와 `node generate.js`를 다시 실행하면 됩니다.
실행 결과와 블록별 문구는 `.cache/report.json`에 남습니다.

## 파일

| 파일 | 내용 |
| --- | --- |
| `blocks.json` | 이미지마다 그릴 블록, 목록 칸에서 고를 값, 배율, 엔진 |
| `names.json` | 작품마다 달라지는 이름(변수, 신호, 오브젝트 등)의 예시 |
| `pending.json` | 앱에 번역이 없거나 다른 언어가 섞여, 문구 검토가 끝날 때까지 만들지 않는 블록 |
| `overrides.json` | 앱 문구 대신 쓸 문구. 여기에 적으면 `pending.json`에 있어도 만듦 |

`overrides.json`은 이렇게 적습니다. `%1`, `%2`는 입력 칸과 아이콘 자리입니다.

```json
{ "ru": { "set_variable": "Установить %1 равным %2 %3" } }
```

다음 블록은 자동으로 건너뛰고 이유를 출력합니다.

- 그린 결과에 한국어, 러시아어(러시아어판 제외), 번역되지 않은 영어가 섞인 블록
- 앱 문구의 입력 칸 표시가 깨진 블록(예: `% 1`)
