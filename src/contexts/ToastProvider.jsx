import { useCallback, useEffect, useState } from 'react'
import { ToastContext } from './ToastContext'

const VISIBLE_MS = 3000

/** 저장·삭제 성공 알림. 화면이 바뀐 뒤에도 보여야 해서 페이지가 아니라 전역에 둔다. */
export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)

  // Context에는 함수만 넣는다. 알림이 떴다 사라져도 showToast는 그대로라 다른 화면은 다시 그려지지 않는다.
  const showToast = useCallback((message) => setToast({ message }), [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), VISIBLE_MS)
    return () => clearTimeout(timer)
  }, [toast])

  return (
    <ToastContext value={showToast}>
      {children}
      <div className="toast-area" role="status">
        {toast && <p className="toast">{toast.message}</p>}
      </div>
    </ToastContext>
  )
}
