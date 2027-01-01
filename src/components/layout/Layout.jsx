import { Outlet, ScrollRestoration } from 'react-router'
import { Header } from './Header'

/** 모든 페이지가 같이 쓰는 틀. Outlet 자리에 지금 주소의 페이지가 들어간다. */
export function Layout() {
  return (
    <>
      <Header />
      <main className="page">
        <Outlet />
      </main>
      <ScrollRestoration />
    </>
  )
}
