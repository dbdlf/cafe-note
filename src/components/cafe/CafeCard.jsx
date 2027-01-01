import { memo } from 'react'
import { Link } from 'react-router'
import { categoryLabel } from '../../lib/categories'
import { Stars } from '../ui/Stars'

/** 카드의 내용만 그린다. 목록과 폼의 미리보기가 같이 쓴다. */
export function CafeSummary({ cafe }) {
  return (
    <>
      <span className="tag">{categoryLabel(cafe.category)}</span>
      <h3>{cafe.name || '카페 이름'}</h3>
      <p className="muted">{cafe.area || '동네'}</p>
      <Stars rating={cafe.rating} />
      <p className="card__memo">{cafe.memo || '기록할 내용'}</p>
    </>
  )
}

/**
 * 누르면 상세로 가는 카드.
 * 검색어를 한 글자 칠 때마다 목록 페이지가 다시 그려지지만,
 * cafe가 그대로인 카드는 memo 덕분에 다시 그리지 않는다.
 */
export const CafeCard = memo(function CafeCard({ cafe }) {
  return (
    <Link to={`/cafes/${cafe.id}`} className="card card--link" viewTransition>
      <CafeSummary cafe={cafe} />
    </Link>
  )
})
