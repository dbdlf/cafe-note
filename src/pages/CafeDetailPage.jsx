import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { PageHeader } from '../components/layout/PageHeader'
import { AsyncView } from '../components/ui/AsyncView'
import { Button, LinkButton } from '../components/ui/Button'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import { Stars } from '../components/ui/Stars'
import { useAuth } from '../hooks/useAuth'
import { useCafe } from '../hooks/useCafe'
import { useSubmit } from '../hooks/useSubmit'
import { useToast } from '../hooks/useToast'
import { deleteCafe } from '../lib/cafes'
import { categoryLabel } from '../lib/categories'
import { formatDate } from '../lib/formatDate'

export function CafeDetailPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const cafe = useCafe(id)
  const navigate = useNavigate()
  const showToast = useToast()
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const removal = useSubmit(deleteCafe)

  async function handleDelete() {
    if (await removal.submit(id)) {
      showToast('기록을 삭제했습니다.')
      navigate('/cafes', { replace: true, viewTransition: true })
    }
  }

  function closeConfirm() {
    setIsConfirmOpen(false)
    removal.clearError()
  }

  return (
    <AsyncView query={cafe}>
      {(data) => (
        <article>
          <PageHeader title={data.name} description={`${data.area} · ${categoryLabel(data.category)}`}>
            {user?.uid === data.ownerId && (
              <div className="actions">
                <LinkButton to={`/cafes/${id}/edit`} variant="secondary">
                  수정
                </LinkButton>
                <Button variant="danger" onClick={() => setIsConfirmOpen(true)}>
                  삭제
                </Button>
              </div>
            )}
          </PageHeader>
          <div className="panel">
            <Stars rating={data.rating} />
            <p className="memo">{data.memo}</p>
            <p className="muted">
              {data.ownerName} · {formatDate(data.createdAt)}
            </p>
          </div>
          <p>
            <LinkButton to="/cafes" variant="text">
              목록으로
            </LinkButton>
          </p>
          <ConfirmDialog
            isOpen={isConfirmOpen}
            title="기록을 삭제할까요?"
            message={`"${data.name}" 기록은 삭제하면 되돌릴 수 없습니다.`}
            confirmLabel="삭제"
            isLoading={removal.isSubmitting}
            error={removal.error}
            onConfirm={handleDelete}
            onClose={closeConfirm}
          />
        </article>
      )}
    </AsyncView>
  )
}
