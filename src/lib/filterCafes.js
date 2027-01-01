export const DEFAULT_FILTER = { keyword: '', category: 'all', sort: 'recent' }

const SORTERS = {
  recent: (a, b) => b.createdAt - a.createdAt,
  rating: (a, b) => b.rating - a.rating || b.createdAt - a.createdAt,
  name: (a, b) => a.name.localeCompare(b.name, 'ko'),
}

/** 검색어·분류·정렬을 적용한 새 배열을 돌려준다. 원본은 바꾸지 않는다. */
export function filterCafes(cafes, { keyword, category, sort }) {
  const word = keyword.trim().toLowerCase()
  return cafes
    .filter((cafe) => category === 'all' || cafe.category === category)
    .filter((cafe) => `${cafe.name} ${cafe.area} ${cafe.memo}`.toLowerCase().includes(word))
    .sort(SORTERS[sort])
}
