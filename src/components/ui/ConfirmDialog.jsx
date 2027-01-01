import { useEffect, useRef } from 'react'
import { Button } from './Button'
import { FormError } from './FormError'

/** 되돌릴 수 없는 일을 하기 전에 한 번 더 묻는다. 열고 닫는 상태는 부모가 가진다. */
export function ConfirmDialog({ isOpen, title, message, confirmLabel, isLoading, error, onConfirm, onClose }) {
  const dialogRef = useRef(null)

  // <dialog>는 showModal()로 열어야 배경이 막히고 포커스가 안에 머문다.
  useEffect(() => {
    const dialog = dialogRef.current
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  function handleCancel(event) {
    // Esc로 브라우저가 직접 닫으면 부모의 isOpen과 어긋나므로 막고 부모에게 맡긴다.
    event.preventDefault()
    if (!isLoading) onClose()
  }

  return (
    <dialog ref={dialogRef} className="dialog" aria-label={title} onCancel={handleCancel}>
      <h2>{title}</h2>
      <p>{message}</p>
      <FormError error={error} />
      <div className="actions">
        <Button variant="secondary" onClick={onClose} disabled={isLoading}>
          취소
        </Button>
        <Button variant="danger" onClick={onConfirm} isLoading={isLoading}>
          {confirmLabel}
        </Button>
      </div>
    </dialog>
  )
}
