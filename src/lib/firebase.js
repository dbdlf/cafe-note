import { initializeApp } from 'firebase/app'
import { connectAuthEmulator, getAuth } from 'firebase/auth'
// lite 버전은 요청마다 서버에 바로 물어보고, 실패하면 바로 에러를 던진다.
// (기본 버전은 오프라인일 때 쓰기 요청이 끝나지 않고 기다려서 "실패"를 화면에 보여 줄 수 없다.)
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore/lite'

// `npm run dev:emulator`처럼 --mode emulator로 켰을 때만 내 컴퓨터의 에뮬레이터를 쓴다.
const useEmulator = import.meta.env.MODE === 'emulator'

const config = useEmulator
  ? { apiKey: 'demo', authDomain: 'localhost', projectId: 'demo-cafe-note', appId: 'demo' }
  : {
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID,
    }

// 환경변수가 빠지면 흰 화면 대신 안내를 보여 주려고 main.jsx에서 이 값을 확인한다.
export const isFirebaseConfigured = Object.values(config).every(Boolean)

const app = isFirebaseConfigured ? initializeApp(config) : null
export const auth = app && getAuth(app)
export const db = app && getFirestore(app)

if (useEmulator) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
  connectFirestoreEmulator(db, '127.0.0.1', 8080)
}
