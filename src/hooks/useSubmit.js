import { useState } from 'react'

/**
 * 저장·삭제·로그인처럼 "눌렀을 때 한 번 보내는 요청"의 진행 중·실패 상태를 관리한다.
 * submit은 성공하면 true, 실패하면 false를 돌려준다.
 */
export function useSubmit(action) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState(null)

  async function submit(...args) {
    setIsSubmitting(true)
    setError(null)
    try {
      await action(...args)
      return true
    } catch (caught) {
      setError(caught)
      return false
    } finally {
      setIsSubmitting(false)
    }
  }

  return { isSubmitting, error, submit, clearError: () => setError(null) }
}
