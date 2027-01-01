import { errorMessage } from '../../lib/errorMessage'

/** 제출이 실패했을 때 폼 안에 보여 주는 문구 */
export function FormError({ error }) {
  if (!error) return null
  return (
    <p className="form-error" role="alert">
      {errorMessage(error)}
    </p>
  )
}
