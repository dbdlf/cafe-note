import { PageHeader } from '../components/layout/PageHeader'
import { LinkButton } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'

export function NotFoundPage() {
  return (
    <>
      <PageHeader title="페이지를 찾을 수 없습니다" />
      <EmptyState message="주소가 바뀌었거나 없는 페이지입니다." action={<LinkButton to="/">홈으로</LinkButton>} />
    </>
  )
}
