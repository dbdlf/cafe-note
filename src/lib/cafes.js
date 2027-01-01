// 핵심 데이터(카페 기록)의 CRUD. Firestore를 부르는 코드는 이 파일에만 둔다.
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore/lite'
import { db } from './firebase'

const COLLECTION = 'cafes'

function toCafe(snapshot) {
  const data = snapshot.data()
  return {
    ...data,
    id: snapshot.id,
    createdAt: data.createdAt.toDate(),
    updatedAt: data.updatedAt.toDate(),
  }
}

function toFields(values) {
  return {
    name: values.name.trim(),
    area: values.area.trim(),
    category: values.category,
    rating: values.rating,
    memo: values.memo.trim(),
  }
}

export async function fetchCafes() {
  const snapshot = await getDocs(query(collection(db, COLLECTION), orderBy('createdAt', 'desc')))
  return snapshot.docs.map(toCafe)
}

export async function fetchCafesByOwner(ownerId) {
  // where와 orderBy를 같이 쓰면 복합 색인을 따로 만들어야 해서, 정렬은 받은 뒤에 한다.
  const snapshot = await getDocs(query(collection(db, COLLECTION), where('ownerId', '==', ownerId)))
  return snapshot.docs.map(toCafe).sort((a, b) => b.createdAt - a.createdAt)
}

export async function fetchCafe(id) {
  const snapshot = await getDoc(doc(db, COLLECTION, id))
  if (!snapshot.exists()) {
    throw Object.assign(new Error('cafe not found'), { code: 'not-found' })
  }
  return toCafe(snapshot)
}

export async function createCafe(values, user) {
  const created = await addDoc(collection(db, COLLECTION), {
    ...toFields(values),
    ownerId: user.uid,
    ownerName: user.nickname,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
  return created.id
}

export async function updateCafe(id, values) {
  await updateDoc(doc(db, COLLECTION, id), { ...toFields(values), updatedAt: serverTimestamp() })
}

export async function deleteCafe(id) {
  await deleteDoc(doc(db, COLLECTION, id))
}
