import { useContext } from 'react'
import { ToastContext } from '../contexts/ToastContext'

/** showToast('저장했습니다.') 형태로 부르는 함수 */
export function useToast() {
  return useContext(ToastContext)
}
