import { Link, NavLink } from 'react-router'
import { useAuth } from '../../hooks/useAuth'

const MENU = [
  { to: '/', label: '홈', end: true },
  { to: '/cafes', label: '카페 목록', end: true },
  { to: '/cafes/new', label: '기록하기' },
]

export function Header() {
  const { user, isLoading } = useAuth()

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="logo" viewTransition>
          카페 수첩
        </Link>
        <nav aria-label="주요 메뉴">
          {MENU.map(({ label, ...link }) => (
            <NavLink key={link.to} {...link} viewTransition>
              {label}
            </NavLink>
          ))}
          {!isLoading && (
            <NavLink to={user ? '/profile' : '/login'} viewTransition>
              {user ? '내 기록' : '로그인'}
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  )
}
