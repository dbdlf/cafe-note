// value는 DB에 저장되는 값이라 firestore.rules의 목록과 같아야 한다.
export const CATEGORIES = [
  { value: 'work', label: '작업하기 좋은' },
  { value: 'talk', label: '대화하기 좋은' },
  { value: 'dessert', label: '디저트 맛집' },
  { value: 'coffee', label: '커피 맛집' },
]

export function categoryLabel(value) {
  return CATEGORIES.find((category) => category.value === value)?.label ?? '분류 없음'
}
