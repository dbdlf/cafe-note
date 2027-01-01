// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { errorMessage } from '../../src/lib/errorMessage'
import { DEFAULT_FILTER, filterCafes } from '../../src/lib/filterCafes'
import { validateAccount } from '../../src/lib/validateAccount'
import { EMPTY_CAFE, validateCafe } from '../../src/lib/validateCafe'

const cafes = [
  { id: '1', name: '나무', area: '연남동', memo: '라떼', category: 'work', rating: 3, createdAt: new Date(1) },
  { id: '2', name: '가람', area: '망원동', memo: 'Espresso', category: 'coffee', rating: 5, createdAt: new Date(2) },
  { id: '3', name: '다온', area: '연남동', memo: '케이크', category: 'dessert', rating: 3, createdAt: new Date(3) },
]
const ids = (change) => filterCafes(cafes, { ...DEFAULT_FILTER, ...change }).map((cafe) => cafe.id)

describe('filterCafes', () => {
  it('기본은 최신순 전체다', () => expect(ids({})).toEqual(['3', '2', '1']))
  it('이름·동네·내용에서 찾고 대소문자를 가리지 않는다', () => {
    expect(ids({ keyword: ' 연남동 ' })).toEqual(['3', '1'])
    expect(ids({ keyword: 'espresso' })).toEqual(['2'])
  })
  it('분류로 거른다', () => expect(ids({ category: 'dessert' })).toEqual(['3']))
  it('별점이 같으면 최신이 먼저다', () => expect(ids({ sort: 'rating' })).toEqual(['2', '3', '1']))
  it('이름순으로 정렬하고 원본은 그대로 둔다', () => {
    expect(ids({ sort: 'name' })).toEqual(['2', '1', '3'])
    expect(cafes.map((cafe) => cafe.id)).toEqual(['1', '2', '3'])
  })
})

describe('validateCafe', () => {
  const valid = { ...EMPTY_CAFE, name: '나무', area: '연남동', memo: '좋다', rating: 4 }

  it('모두 채우면 통과한다', () => expect(validateCafe(valid)).toEqual({}))
  it('빈 폼은 필수 칸마다 에러가 난다', () => {
    expect(Object.keys(validateCafe(EMPTY_CAFE)).sort()).toEqual(['area', 'memo', 'name', 'rating'])
  })
  it('공백만 있으면 빈 값으로 본다', () => expect(validateCafe({ ...valid, name: '   ' })).toHaveProperty('name'))
  it('글자 수는 40자까지 허용한다', () => {
    expect(validateCafe({ ...valid, name: '가'.repeat(40) })).toEqual({})
    expect(validateCafe({ ...valid, name: '가'.repeat(41) })).toHaveProperty('name')
  })
})

describe('validateAccount', () => {
  it('닉네임은 가입할 때만 확인한다', () => {
    const account = { email: 'a@b.co', password: '123456', nickname: '' }
    expect(validateAccount(account, false)).toEqual({})
    expect(validateAccount(account, true)).toHaveProperty('nickname')
  })
  it('이메일 모양과 비밀번호 길이를 확인한다', () => {
    const errors = validateAccount({ email: 'abc', password: '12345', nickname: '' }, false)
    expect(Object.keys(errors).sort()).toEqual(['email', 'password'])
  })
})

describe('errorMessage', () => {
  it('아는 코드는 이유를, 모르는 에러는 기본 문구를 보여 준다', () => {
    expect(errorMessage({ code: 'auth/invalid-credential' })).toContain('비밀번호')
    expect(errorMessage(new TypeError('fetch failed'))).toBe('요청에 실패했습니다. 다시 시도하세요.')
  })
})
