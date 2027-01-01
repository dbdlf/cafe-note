import { useCallback, useMemo, useState } from 'react'
import { CafeFilter } from '../components/cafe/CafeFilter'
import { CafeList } from '../components/cafe/CafeList'
import { PageHeader } from '../components/layout/PageHeader'
import { AsyncView } from '../components/ui/AsyncView'
import { Button, LinkButton } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { useCafes } from '../hooks/useCafes'
import { DEFAULT_FILTER, filterCafes } from '../lib/filterCafes'

export function CafeListPage() {
  const cafes = useCafes()
  const [filter, setFilter] = useState(DEFAULT_FILTER)

  const handleFilterChange = useCallback((change) => setFilter((previous) => ({ ...previous, ...change })), [])

  // 걸러진 목록은 cafes와 filter로 계산되는 값이라 state로 두지 않는다.
  const visibleCafes = useMemo(() => filterCafes(cafes.data ?? [], filter), [cafes.data, filter])

  return (
    <>
      <PageHeader title="카페 목록">
        <LinkButton to="/cafes/new">기록하기</LinkButton>
      </PageHeader>
      <AsyncView query={cafes}>
        {() => (
          <>
            <CafeFilter filter={filter} onChange={handleFilterChange} />
            <p className="muted" role="status">
              {visibleCafes.length}곳
            </p>
            {visibleCafes.length > 0 ? (
              <CafeList cafes={visibleCafes} />
            ) : (
              <EmptyState
                message="조건에 맞는 카페가 없습니다."
                action={
                  <Button variant="secondary" onClick={() => setFilter(DEFAULT_FILTER)}>
                    조건 지우기
                  </Button>
                }
              />
            )}
          </>
        )}
      </AsyncView>
    </>
  )
}
