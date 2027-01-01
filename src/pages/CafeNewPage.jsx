import { useNavigate } from 'react-router'
import { CafeForm } from '../components/cafe/CafeForm'
import { PageHeader } from '../components/layout/PageHeader'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../hooks/useToast'
import { createCafe } from '../lib/cafes'
import { EMPTY_CAFE } from '../lib/validateCafe'

export function CafeNewPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const showToast = useToast()

  async function handleSave(values) {
    const id = await createCafe(values, user)
    showToast('기록을 저장했습니다.')
    navigate(`/cafes/${id}`, { replace: true, viewTransition: true })
  }

  return (
    <>
      <PageHeader title="기록하기" />
      <CafeForm initialValues={EMPTY_CAFE} submitLabel="저장" onSave={handleSave} />
    </>
  )
}
