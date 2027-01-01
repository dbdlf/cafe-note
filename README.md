# 카페 수첩

다녀온 동네 카페를 기록하고 둘러보는 React SPA입니다.

- 소스 코드: https://github.com/dbdlf/cafe-note
- 배포 주소: https://cafe-note-iota.vercel.app

![카페 목록 화면](docs/list.jpg)

## 1. 개요

카페 이름, 동네, 분류, 별점, 기록을 남기는 서비스입니다. 핵심 데이터는 **카페 기록 한 종류**이고, 로그인하면 등록·수정·삭제를, 로그인하지 않아도 조회를 할 수 있습니다.

| 영역 | 사용 기술 |
|---|---|
| 화면 | React 19, React Router 8, 순수 CSS (JavaScript) |
| 백엔드 | Firebase Authentication(이메일/비밀번호), Cloud Firestore |
| 빌드·시험 | Vite 8, ESLint, Vitest, Testing Library, Firebase 에뮬레이터 |

## 2. 실행 방법

준비물: Node.js 22.22.2 이상(24 권장). 명령은 Windows(PowerShell)와 macOS/Linux가 같고, 다른 곳만 따로 적었습니다.

```
git clone https://github.com/dbdlf/cafe-note.git
cd cafe-note
npm ci
```

### 방법 A. Firebase 계정 없이 바로 보기

Java 25 이상이 필요합니다. 터미널 두 개에서 하나씩 켠 뒤 http://localhost:5173 을 엽니다.

```
npm run emulators
```

```
npm run dev:emulator
```

데이터와 계정은 내 컴퓨터의 에뮬레이터에만 생기고, 에뮬레이터를 끄면 사라집니다.

### 방법 B. 실제 Firebase에 연결하기

[3. 환경변수](#3-환경변수와-firebase-준비)를 마친 뒤 실행합니다.

```
npm run dev
```

### 시험

| 명령 | 확인하는 것 |
|---|---|
| `npm run lint` | 코드 규칙 |
| `npm test` | 계산 함수, 훅, 화면 흐름 (Firebase는 가짜로 대체) |
| `npm run test:emulator` | 실제 Firestore·Auth 에뮬레이터로 CRUD와 보안 규칙 (Java 25 이상) |
| `npm run build` | 배포용 빌드 |

## 3. 환경변수와 Firebase 준비

1. [Firebase 콘솔](https://console.firebase.google.com)에서 프로젝트를 만듭니다.
2. **Authentication > 로그인 방법**에서 `이메일/비밀번호`를 켭니다.
3. **Firestore Database**를 만들고, **규칙** 탭에 [firestore.rules](firestore.rules) 내용을 붙여 넣어 게시합니다.
4. **프로젝트 설정 > 내 앱**에서 웹 앱을 추가하고, 나온 값을 `.env`에 적습니다.

Windows (PowerShell)

```powershell
Copy-Item .env.example .env
```

macOS / Linux

```bash
cp .env.example .env
```

| 이름 | 설명 | 형식 |
|---|---|---|
| `VITE_FIREBASE_API_KEY` | 웹 앱 설정의 `apiKey` | `AIza...` |
| `VITE_FIREBASE_AUTH_DOMAIN` | `authDomain` | `프로젝트ID.firebaseapp.com` |
| `VITE_FIREBASE_PROJECT_ID` | `projectId` | `프로젝트ID` |
| `VITE_FIREBASE_APP_ID` | `appId` | `1:숫자:web:문자` |

`.env`는 `.gitignore`에 들어 있어 저장소에 올라가지 않습니다. 다만 `VITE_`로 시작하는 값은 빌드하면 브라우저로 내려갑니다. Firebase 웹 키는 프로젝트를 구분하는 값이라 공개돼도 되지만, 그래서 **데이터를 지키는 것은 키가 아니라 `firestore.rules`** 입니다.

## 4. 기능

| 주소 | 화면 | 로그인 |
|---|---|---|
| `/` | 소개와 최근 기록 3곳 | |
| `/login` | 로그인·회원가입 | |
| `/cafes` | 목록. 검색, 분류, 정렬 | |
| `/cafes/:id` | 상세. 내 기록이면 수정·삭제 버튼 | |
| `/cafes/new` | 등록 폼과 미리보기 | 필요 |
| `/cafes/:id/edit` | 수정 폼 (본인 기록만) | 필요 |
| `/profile` | 내 기록, 평균 별점, 로그아웃 | 필요 |
| 그 밖의 주소 | Not Found | |

화면이 스르륵 바뀌는 효과는 브라우저의 View Transitions API입니다. 지원하지 않는 브라우저에서는 효과 없이 바로 바뀌고, 운영체제에서 "동작 줄이기"를 켜면 꺼집니다.

![등록 폼과 미리보기](docs/form.jpg)

## 5. 구조와 동작 원리

```
src/
├─ main.jsx          시작점. 전역 상태(알림, 로그인)와 라우터를 감싼다
├─ routes.jsx        주소와 페이지를 잇는 표
├─ pages/            라우트 단위 화면. 데이터를 부르고 어디로 갈지 정한다
├─ components/
│  ├─ ui/            어디서나 쓰는 부품 (Button, Input, AsyncView, ConfirmDialog …)
│  ├─ cafe/          카페 데이터를 그리는 부품 (CafeCard, CafeList, CafeFilter, CafeForm)
│  └─ layout/        헤더, 공통 틀, 보호 라우트
├─ hooks/            상태 로직 (useCafes, useCafe, useAsyncData, useForm, useSubmit …)
├─ contexts/         전역 상태 (로그인 사용자, 알림)
└─ lib/              React 없는 함수 (Firestore CRUD, 로그인, 검증, 필터, 에러 문구)
tests/unit/          계산·훅·화면 흐름 시험
tests/emulator/      에뮬레이터로 하는 CRUD·보안 규칙 시험
firestore.rules      서버 쪽 권한과 값 검사
```

### 컴포넌트를 나눈 기준

1. **하는 일이 다르면 나눈다.** 페이지는 "무엇을 불러오고 저장 뒤 어디로 갈지", 부품은 "받은 값을 어떻게 그릴지"만 압니다. 그래서 `CafeForm` 하나를 등록과 수정이 같이 씁니다.
2. **두 곳 이상에서 같은 모양이면 뺀다.** 목록 카드와 폼 미리보기는 같은 `CafeSummary`입니다.
3. **상태 처리는 한 곳에서 한다.** 데이터를 부르는 화면은 모두 `AsyncView`를 거쳐 로딩 → 에러 → 빈 상태 → 내용 중 하나를 그립니다.

### props와 state, 상태를 둔 곳

`props`는 부모가 내려 준 읽기 전용 값이고, `state`는 컴포넌트가 직접 들고 있다가 바꾸면 다시 그려지는 값입니다. 상태는 **그 값을 쓰는 컴포넌트들의 가장 가까운 공통 부모**에 두었습니다.

| 상태 | 둔 곳 | 이유 |
|---|---|---|
| 검색어·분류·정렬 | `CafeListPage` | `CafeFilter`(입력)와 `CafeList`(결과)가 같이 쓴다. 값은 props로 내려가고, 바뀐 내용은 `onChange`로 올라온다 |
| 폼 입력값 | `CafeForm` (`useForm`) | 입력 칸과 미리보기가 같이 쓴다. 폼 밖에서는 필요 없다 |
| 목록·상세 데이터 | 각 페이지 (`useCafes`, `useCafe`) | 화면에 들어올 때 새로 가져온다 |
| 로그인 사용자, 알림 | Context | 헤더, 보호 라우트, 상세, 프로필이 모두 쓴다 |

걸러진 목록이나 폼 에러처럼 **다른 상태로 계산할 수 있는 값은 state로 두지 않았습니다.** 두 값이 어긋날 일이 없습니다.

### useEffect와 데이터 요청

`useEffect`는 화면을 그린 **뒤에** 실행되고, 의존성 배열의 값이 바뀌면 다시 실행됩니다. [useAsyncData](src/hooks/useAsyncData.js)의 의존성은 두 개입니다.

- `load`: 요청 함수. `useCafe(id)`가 `useCallback(…, [id])`로 만들기 때문에 `id`가 바뀔 때만 새 함수가 되고, 그때만 다시 요청합니다.
- `attempt`: "다시 시도"를 누른 횟수. 1 늘리면 같은 요청을 다시 보냅니다.

화면을 떠나거나 `id`가 바뀌면 정리 함수가 `ignore = true`로 바꿔서, 늦게 도착한 옛 응답이 새 화면을 덮어쓰지 못합니다.

### 한 기능이 이어지는 길: 기록 등록

```
/cafes/new 접속 → ProtectedRoute가 로그인 확인 → CafeNewPage → CafeForm
  입력(이벤트)   → useForm의 values 변경(상태) → 입력 칸과 미리보기가 다시 그려짐
  저장(이벤트)   → 검증 통과 → useSubmit의 isSubmitting = true → 버튼이 "저장 중…"으로 잠김
  Firestore 성공 → 전역 알림 표시 + /cafes/새id 로 이동 → CafeDetailPage가 새 데이터를 불러옴
  Firestore 실패 → error 상태 → 폼 안에 에러 문구, 입력한 내용은 그대로
```

### 그 밖의 선택

| 선택 | 이유 |
|---|---|
| `firebase/firestore/lite` | 기본 버전은 오프라인일 때 쓰기가 끝나지 않고 기다려 "저장 실패"를 보여 줄 수 없다. lite는 바로 실패하고 크기도 작다. 대신 실시간 구독은 없다 |
| `React.memo`(CafeCard) + `useMemo`(걸러진 목록) | 검색어를 한 글자 칠 때마다 페이지가 다시 그려지지만, 그대로인 카드는 다시 그리지 않는다. 시험으로 확인한다 |
| Context 값 고정 (`useMemo`, `useCallback`) | 알림이 떴다 사라질 때 다른 화면까지 다시 그려지지 않는다 |
| 검증을 화면과 서버 두 곳에서 | 화면 검증은 안내용이고, 주소창이나 도구로 직접 보내는 요청은 `firestore.rules`가 막는다 |

### 데이터 형식

Firestore `cafes/{자동 id}`

```json
{
  "name": "모퉁이 커피",
  "area": "연남동",
  "category": "work | talk | dessert | coffee",
  "rating": 5,
  "memo": "창가 자리가 넓고 콘센트가 많다.",
  "ownerId": "글쓴이 uid",
  "ownerName": "닉네임",
  "createdAt": "서버 시각",
  "updatedAt": "서버 시각"
}
```

기록과 닉네임은 누구나 볼 수 있습니다. 이메일은 기록에 저장하지 않습니다.

## 6. 배포

Vercel 기준입니다. [vercel.json](vercel.json)이 모든 주소를 `index.html`로 보내서 `/cafes/123`에서 새로고침해도 404가 나지 않습니다.

1. [3번](#3-환경변수와-firebase-준비)대로 Firebase를 준비합니다.
2. Vercel에서 이 저장소를 Import합니다. 빌드 설정은 그대로 둡니다.
3. **Environment Variables**에 `VITE_FIREBASE_…` 4개를 넣고 Deploy합니다. 값은 빌드할 때 들어가므로, 나중에 고치면 다시 배포해야 합니다.
4. 배포된 주소에서 가입 → 등록 → 목록·상세 → 수정 → 삭제를 확인합니다.

## 7. 오류 처리와 알려진 제약

| 상황 | 동작 |
|---|---|
| 조회 실패 | "요청에 실패했습니다. 다시 시도하세요."와 다시 시도 버튼 |
| 저장·삭제·로그인 실패 | 폼이나 확인 창 안에 이유를 보여 주고, 입력한 내용은 남긴다 |
| 필수 칸이 비었을 때 | 저장하지 않고 칸 아래에 에러, 첫 번째 문제 칸으로 포커스 이동 |
| 없는 기록 | "기록을 찾을 수 없습니다." |
| 남의 기록 수정 주소로 접근 | 화면과 서버 규칙이 모두 막는다 |
| 환경변수 누락 | 흰 화면 대신 설정 안내 |

![조회 실패 화면](docs/error.jpg)

- 목록은 전체를 한 번에 가져와 브라우저에서 거릅니다. 기록이 수천 개가 되면 페이지 나누기가 필요합니다.
- 검색 조건은 주소에 남지 않아, 상세에 갔다 오면 처음으로 돌아갑니다.
- 이메일 인증과 비밀번호 찾기는 없습니다.

## 8. 요구사항 대응

| 요구사항 | 구현 위치 |
|---|---|
| 5개 이상 라우트, 목록·상세, Not Found | [routes.jsx](src/routes.jsx) |
| 공통 레이아웃과 내비게이션 | [Layout](src/components/layout/Layout.jsx), [Header](src/components/layout/Header.jsx) |
| pages / components / hooks·lib 분리 | `src/` |
| 재사용 컴포넌트 8개 이상 | `components/ui`, `components/cafe` (Button, Input, TextArea, Select, Stars, StarsInput, Loading, EmptyState, ErrorState, AsyncView, ConfirmDialog, CafeCard, CafeList, CafeFilter, CafeForm) |
| 로딩·에러·빈 상태 통일 | [AsyncView](src/components/ui/AsyncView.jsx) |
| 커스텀 훅 | [useCafes](src/hooks/useCafes.js), [useCafe](src/hooks/useCafe.js) 등 |
| 원격 데이터 CRUD | [lib/cafes.js](src/lib/cafes.js) |
| 폼 검증, 에러, 제출 중 상태 | [CafeForm](src/components/cafe/CafeForm.jsx), [useForm](src/hooks/useForm.js), [useSubmit](src/hooks/useSubmit.js) |
| 상태 → 렌더링 3곳 이상 | 필터 → 목록, 입력 → 미리보기, 저장 → 버튼 잠김·알림, 로그인 → 헤더 메뉴 |
| 배포 | https://cafe-note-iota.vercel.app (Vercel, [vercel.json](vercel.json)) |
| 보너스: 전역 상태 | [AuthProvider](src/contexts/AuthProvider.jsx), [ToastProvider](src/contexts/ToastProvider.jsx) |
| 보너스: 메모이제이션 | [CafeCard](src/components/cafe/CafeCard.jsx)(`memo`), [CafeListPage](src/pages/CafeListPage.jsx)(`useMemo`, `useCallback`) |
| 보너스: 인증과 보호 라우트 | [lib/auth.js](src/lib/auth.js), [ProtectedRoute](src/components/layout/ProtectedRoute.jsx) |

## 9. 트러블슈팅

| 문제 | 해결 |
|---|---|
| "Firebase 환경변수가 없습니다" | `.env`의 4개 값을 채우고 개발 서버를 다시 켠다. 배포판이면 Vercel에 넣고 다시 배포한다 |
| "권한이 없습니다"가 내 기록에도 나온다 | Firestore 규칙 탭에 `firestore.rules`를 게시했는지 확인한다 |
| "이메일/비밀번호 로그인을 켜야 합니다" | Authentication > 로그인 방법에서 켠다 |
| 에뮬레이터가 안 켜진다 | `java -version`이 25 이상인지, 8080·9099 포트를 다른 프로그램이 쓰는지 확인한다 |
