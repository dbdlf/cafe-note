// 글자 수 제한은 firestore.rules와 같은 값이어야 한다.
export const LIMITS = { name: 40, area: 20, memo: 500 }

export const EMPTY_CAFE = { name: '', area: '', category: 'work', rating: 0, memo: '' }

const REQUIRED_TEXT = {
  name: '카페 이름을 입력하세요.',
  area: '동네를 입력하세요.',
  memo: '기록할 내용을 입력하세요.',
}

/** 문제가 있는 칸만 { 칸 이름: 에러 문구 }로 돌려준다. 빈 객체면 통과. */
export function validateCafe(values) {
  const errors = {}
  for (const [field, message] of Object.entries(REQUIRED_TEXT)) {
    const length = values[field].trim().length
    if (length === 0) errors[field] = message
    else if (length > LIMITS[field]) errors[field] = `${LIMITS[field]}자 이하로 입력하세요.`
  }
  if (values.rating < 1) errors.rating = '별점을 선택하세요.'
  return errors
}
