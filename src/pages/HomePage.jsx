import { CafeList } from '../components/cafe/CafeList'
import { AsyncView } from '../components/ui/AsyncView'
import { LinkButton } from '../components/ui/Button'
import { useCafes } from '../hooks/useCafes'

const RECENT_COUNT = 3

export function HomePage() {
  const cafes = useCafes()

  return (
    <>
      <title>카페 수첩</title>
      <section className="intro">
        <h1>다녀온 카페를 적어 두세요</h1>
        <p>이름, 동네, 별점, 한 줄 기록을 남기고 다른 사람의 기록도 둘러볼 수 있습니다.</p>
        <div className="actions">
          <LinkButton to="/cafes/new">기록하기</LinkButton>
          <LinkButton to="/cafes" variant="secondary">
            목록 보기
          </LinkButton>
        </div>
      </section>

      <h2 className="section-title">최근 기록</h2>
      <AsyncView query={cafes}>{(data) => <CafeList cafes={data.slice(0, RECENT_COUNT)} />}</AsyncView>
    </>
  )
}
