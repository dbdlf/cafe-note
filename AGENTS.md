# AGENTS.md: cafe-note

다녀온 동네 카페를 기록하는 React SPA(과제). 화면은 React, 데이터와 로그인은 Firebase(Firestore, Auth)를 쓴다.
JavaScript로 쓴다. 상태 관리·폼·UI 라이브러리를 새로 넣지 않는다(React로 직접 해 보는 것이 과제의 목적이다).

## 명령

| 할 일 | 명령 (Windows·macOS·Linux 같음) |
|---|---|
| 설치 | `npm ci` |
| 실행 (실제 Firebase, `.env` 필요) | `npm run dev` |
| 실행 (내 컴퓨터의 에뮬레이터, 계정 불필요, Java 25 이상) | `npm run emulators`와 `npm run dev:emulator`를 터미널 두 개에서 |
| 린트 · 시험 · 빌드 | `npm run lint` · `npm test` · `npm run build` |
| CRUD·보안 규칙 시험 (Java 25 이상) | `npm run test:emulator` |

커밋 전 검사는 `.claude/checks.json`에 적혀 있다. 명령을 바꾸면 두 곳을 같이 고친다.

## 코드 규칙

- `pages/`는 라우트 단위 화면(데이터·이동), `components/`는 받은 prop만 그리는 부품, `hooks/`는 상태 로직, `lib/`는 React 없는 함수다.
- Firestore는 `lib/cafes.js`, 로그인은 `lib/auth.js`만 부른다. 컴포넌트에서 `firebase/*`를 import하지 않는다.
- Firestore는 `firebase/firestore/lite`를 쓴다. 기본 버전은 오프라인에서 쓰기가 끝나지 않아 실패를 보여 줄 수 없다.
- 데이터를 불러오는 화면은 `useAsyncData` + `AsyncView`를 쓴다. 로딩·에러·빈 상태를 페이지에서 따로 만들지 않는다.
- 계산할 수 있는 값(걸러진 목록, 폼 에러, 로딩 여부)은 state로 두지 않는다.
- 카페 칸·글자 수·분류를 바꾸면 `lib/validateCafe.js`, `lib/categories.js`, `firestore.rules`를 같이 고치고 `npm run test:emulator`를 돌린다.
- 에러 문구는 `lib/errorMessage.js`에 모은다.

## 작업 규칙

- 변경할 때마다 무엇을 왜 바꿨는지 한국어로 쉽게 설명한다. 요청받은 범위만 작게 고친다.
- "확인했다"는 실제로 돌려 본 것만 쓰고, 못 돌린 것은 못 돌렸다고 쓴다.
- 환경변수 값은 `.env`에만 둔다. `.env.example`에는 이름과 형식만 적는다.
- 파일은 UTF-8, 줄 끝은 LF. 실행·배포 방법이나 환경변수를 바꾸면 README도 같이 고친다.

## Git

- 커밋·푸시·PR은 사람이 말했을 때만 한다. 새 작업은 main 최신에서 `타입/영어-kebab` 브랜치를 딴다.
- 커밋 제목은 `타입(범위): 한국어 설명`. 타입은 `feat` `fix` `docs` `refactor` `test` `chore`.
- `git add`는 파일을 골라서 한다. 강제 푸시, `git reset --hard`, `git clean -f`는 하지 않는다.
