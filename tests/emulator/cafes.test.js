// @vitest-environment node
// 진짜 Firestore·Auth 에뮬레이터에 앱이 쓰는 함수 그대로 요청한다. (npm run test:emulator)
import { doc, setDoc, serverTimestamp, updateDoc } from 'firebase/firestore/lite'
import { beforeAll, describe, expect, it } from 'vitest'
import { signIn, signOut, signUp } from '../../src/lib/auth'
import * as api from '../../src/lib/cafes'
import { db } from '../../src/lib/firebase'

const values = { name: ' 모퉁이 커피 ', area: '연남동', category: 'coffee', rating: 5, memo: '라떼가 좋다' }
const stamp = Date.now()
const account = (name) => ({ email: `${name}-${stamp}@example.com`, password: 'test-only-pw', nickname: name })
const denied = { code: 'permission-denied' }

let alice
beforeAll(async () => {
  await signUp(account('bob'))
  alice = await signUp(account('alice'))
})

it('가입하면 닉네임이 저장된다', () => expect(alice.nickname).toBe('alice'))

it('등록 → 목록·상세 조회 → 수정 → 삭제', async () => {
  const id = await api.createCafe(values, alice)
  expect((await api.fetchCafes()).map((cafe) => cafe.id)).toContain(id)
  expect((await api.fetchCafesByOwner(alice.uid)).map((cafe) => cafe.id)).toContain(id)
  expect(await api.fetchCafe(id)).toMatchObject({ name: '모퉁이 커피', ownerName: 'alice', createdAt: expect.any(Date) })

  await api.updateCafe(id, { ...values, name: '새 이름', rating: 3 })
  expect(await api.fetchCafe(id)).toMatchObject({ name: '새 이름', rating: 3, ownerId: alice.uid })

  await api.deleteCafe(id)
  await expect(api.fetchCafe(id)).rejects.toMatchObject({ code: 'not-found' })
})

describe('보안 규칙', () => {
  it('서버도 잘못된 값을 거절한다', async () => {
    await expect(api.createCafe({ ...values, rating: 9 }, alice)).rejects.toMatchObject(denied)
    await expect(api.createCafe({ ...values, name: '  ' }, alice)).rejects.toMatchObject(denied)
    await expect(api.createCafe({ ...values, memo: '가'.repeat(501) }, alice)).rejects.toMatchObject(denied)
    await expect(api.createCafe({ ...values, category: 'etc' }, alice)).rejects.toMatchObject(denied)
  })

  it('남의 이름으로 쓰거나 주인을 바꿀 수 없다', async () => {
    await expect(api.createCafe(values, { ...alice, uid: 'someone' })).rejects.toMatchObject(denied)
    const id = await api.createCafe(values, alice)
    await expect(
      updateDoc(doc(db, 'cafes', id), { ownerId: 'someone', updatedAt: serverTimestamp() }),
    ).rejects.toMatchObject(denied)
  })

  it('cafes가 아닌 곳에는 쓸 수 없다', async () => {
    await expect(setDoc(doc(db, 'other', 'x'), { a: 1 })).rejects.toMatchObject(denied)
  })

  it('다른 사람과 로그인하지 않은 사람은 읽기만 된다', async () => {
    const id = await api.createCafe(values, alice)

    await signOut()
    expect((await api.fetchCafe(id)).id).toBe(id)
    await expect(api.createCafe(values, alice)).rejects.toMatchObject(denied)
    await expect(api.deleteCafe(id)).rejects.toMatchObject(denied)

    const { email, password } = account('bob')
    await signIn({ email, password })
    await expect(api.updateCafe(id, values)).rejects.toMatchObject(denied)
    await expect(api.deleteCafe(id)).rejects.toMatchObject(denied)
    expect((await api.fetchCafe(id)).id).toBe(id)
  })
})
