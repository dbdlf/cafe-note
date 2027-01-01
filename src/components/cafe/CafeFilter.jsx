import { CATEGORIES } from '../../lib/categories'
import { Input, Select } from '../ui/Field'

const CATEGORY_OPTIONS = [{ value: 'all', label: '전체' }, ...CATEGORIES]

const SORT_OPTIONS = [
  { value: 'recent', label: '최신순' },
  { value: 'rating', label: '별점 높은 순' },
  { value: 'name', label: '이름순' },
]

/** 값은 부모(목록 페이지)가 가진다. 여기서는 바뀐 칸만 알려 준다. */
export function CafeFilter({ filter, onChange }) {
  const handleChange = (event) => onChange({ [event.target.name]: event.target.value })

  return (
    <div className="filter" role="search">
      <Input
        label="검색"
        type="search"
        name="keyword"
        placeholder="이름, 동네, 내용"
        value={filter.keyword}
        onChange={handleChange}
      />
      <Select label="분류" name="category" options={CATEGORY_OPTIONS} value={filter.category} onChange={handleChange} />
      <Select label="정렬" name="sort" options={SORT_OPTIONS} value={filter.sort} onChange={handleChange} />
    </div>
  )
}
