import { useNavigate, useParams } from 'react-router'
import { CafeForm } from '../components/cafe/CafeForm'
import { PageHeader } from '../components/layout/PageHeader'
import { AsyncView } from '../components/ui/AsyncView'
import { ErrorState } from '../components/ui/ErrorState'
import { useAuth } from '../hooks/useAuth'
import { useCafe } from '../hooks/useCafe'
import { useToast } from '../hooks/useToast'
import { updateCafe } from '../lib/cafes'

export function CafeEditPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const cafe = useCafe(id)
  const navigate = useNavigate()
  const showToast = useToast()

  async function handleSave(values) {
    await updateCafe(id, values)
    showToast('기록을 수정했습니다.')
    navigate(`/cafes/${id}`, { replace: true, viewTransition: true })
  }

  return (
    <>
      <PageHeader title="기록 수정" />
      <AsyncView query={cafe}>
        {(data) =>
          // 주소를 직접 쳐서 들어온 경우. 서버(firestore.rules)도 같은 조건으로 막는다.
          data.ownerId === user.uid ? (
            <CafeForm key={id} initialValues={data} submitLabel="수정" onSave={handleSave} />
          ) : (
            <ErrorState error={{ code: 'permission-denied' }} />
          )
        }
      </AsyncView>
    </>
  )
}
