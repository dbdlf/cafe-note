import { Link } from 'react-router'

function classNames(variant) {
  return `button button--${variant}`
}

/** isLoading이면 눌리지 않고, 라벨이 loadingLabel로 바뀐다. */
export function Button({
  variant = 'primary',
  type = 'button',
  isLoading = false,
  loadingLabel = '처리 중…',
  disabled = false,
  children,
  ...rest
}) {
  return (
    <button type={type} className={classNames(variant)} disabled={disabled || isLoading} aria-busy={isLoading} {...rest}>
      {isLoading && <span className="spinner spinner--small" aria-hidden="true" />}
      {isLoading ? loadingLabel : children}
    </button>
  )
}

/** 생김새는 버튼, 하는 일은 화면 이동 */
export function LinkButton({ variant = 'primary', children, ...rest }) {
  return (
    <Link className={classNames(variant)} viewTransition {...rest}>
      {children}
    </Link>
  )
}
