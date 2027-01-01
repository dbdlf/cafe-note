import { useEffect, useMemo, useState } from 'react'
import * as authApi from '../lib/auth'
import { AuthContext } from './AuthContext'

/** 로그인 사용자를 전역 상태로 들고 있는다. 헤더·보호 라우트·상세 화면이 같이 쓴다. */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  // 새로고침 직후에는 로그인했는지 아직 모른다. 그동안 로그인 화면으로 쫓아내지 않으려고 구분한다.
  const [isLoading, setIsLoading] = useState(true)

  useEffect(
    () =>
      authApi.watchUser((nextUser) => {
        setUser(nextUser)
        setIsLoading(false)
      }),
    [],
  )

  // 값 객체를 메모해서, 사용자가 그대로면 이 Context를 쓰는 컴포넌트가 다시 그려지지 않게 한다.
  const value = useMemo(
    () => ({
      user,
      isLoading,
      signUp: async (account) => setUser(await authApi.signUp(account)),
      signIn: authApi.signIn,
      signOut: authApi.signOut,
    }),
    [user, isLoading],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
