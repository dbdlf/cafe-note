import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
} from 'firebase/auth'
import { auth } from './firebase'

// Firebase의 User 객체는 내부 값이 바뀌어도 참조가 그대로라 React가 변화를 모른다.
// 필요한 값만 새 객체로 옮겨서 state에 넣는다.
function toUser(firebaseUser) {
  if (!firebaseUser) return null
  return {
    uid: firebaseUser.uid,
    email: firebaseUser.email,
    nickname: firebaseUser.displayName || '이름 없음',
  }
}

export function watchUser(onChange) {
  return onAuthStateChanged(auth, (firebaseUser) => onChange(toUser(firebaseUser)))
}

export async function signUp({ email, password, nickname }) {
  const { user } = await createUserWithEmailAndPassword(auth, email.trim(), password)
  await updateProfile(user, { displayName: nickname.trim() })
  return toUser(user)
}

export async function signIn({ email, password }) {
  const { user } = await signInWithEmailAndPassword(auth, email.trim(), password)
  return toUser(user)
}

export function signOut() {
  return firebaseSignOut(auth)
}
