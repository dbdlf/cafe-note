import { EmptyState } from './EmptyState'
import { ErrorState } from './ErrorState'
import { Loading } from './Loading'

/**
 * useAsyncData의 결과(query)를 로딩 → 에러 → 빈 상태 → 내용 중 하나로 그린다.
 * 데이터를 불러오는 모든 화면이 이 컴포넌트를 거치므로 상태 처리가 똑같다.
 */
export function AsyncView({ query, empty = <EmptyState />, children }) {
  if (query.isLoading) return <Loading />
  if (query.error) return <ErrorState error={query.error} onRetry={query.reload} />
  if (Array.isArray(query.data) && query.data.length === 0) return empty
  return <div className="fade-in">{children(query.data)}</div>
}
