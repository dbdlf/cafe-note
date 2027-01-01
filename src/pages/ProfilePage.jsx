import { CafeList } from '../components/cafe/CafeList'
import { PageHeader } from '../components/layout/PageHeader'
import { AsyncView } from '../components/ui/AsyncView'
import { Button, LinkButton } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { FormError } from '../components/ui/FormError'
import { useAuth } from '../hooks/useAuth'
import { useCafes } from '../hooks/useCafes'
import { useSubmit } from '../hooks/useSubmit'

function averageRating(cafes) {
  const total = cafes.reduce((sum, cafe) => sum + cafe.rating, 0)
  return (total / cafes.length).toFixed(1)
}

export function ProfilePage() {
  const { user, signOut } = useAuth()
  const cafes = useCafes(user.uid)
  const { isSubmitting, error, submit } = useSubmit(signOut)

  return (
    <>
      <PageHeader title={`${user.nickname}의 기록`} description={user.email}>
        <Button variant="secondary" onClick={() => submit()} isLoading={isSubmitting}>
          로그아웃
        </Button>
      </PageHeader>
      <FormError error={error} />
      <AsyncView
        query={cafes}
        empty={
          <EmptyState
            message="아직 남긴 기록이 없습니다."
            action={<LinkButton to="/cafes/new">첫 기록 남기기</LinkButton>}
          />
        }
      >
        {(data) => (
          <>
            <p className="muted">
              {data.length}곳 · 평균 별점 {averageRating(data)}
            </p>
            <CafeList cafes={data} />
          </>
        )}
      </AsyncView>
    </>
  )
}
