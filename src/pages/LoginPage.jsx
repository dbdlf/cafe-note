import { useState } from 'react'
import { Navigate, useLocation } from 'react-router'
import { PageHeader } from '../components/layout/PageHeader'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Field'
import { FormError } from '../components/ui/FormError'
import { Loading } from '../components/ui/Loading'
import { useAuth } from '../hooks/useAuth'
import { useForm } from '../hooks/useForm'
import { useSubmit } from '../hooks/useSubmit'
import { useToast } from '../hooks/useToast'
import { validateAccount } from '../lib/validateAccount'

const EMPTY_ACCOUNT = { email: '', password: '', nickname: '' }

export function LoginPage() {
  const { user, isLoading, signIn, signUp } = useAuth()
  const location = useLocation()
  const showToast = useToast()
  const [isSignUp, setIsSignUp] = useState(false)
  const { register, handleSubmit } = useForm(EMPTY_ACCOUNT, (values) => validateAccount(values, isSignUp))
  const { isSubmitting, error, submit, clearError } = useSubmit(async (account) => {
    await (isSignUp ? signUp(account) : signIn(account))
    showToast(isSignUp ? '가입했습니다.' : '로그인했습니다.')
  })

  const title = isSignUp ? '회원가입' : '로그인'

  if (isLoading) return <Loading label="로그인 상태를 확인하는 중입니다…" />
  // 로그인에 성공하면 전역 상태의 user가 바뀌고, 그 렌더링에서 원래 가려던 곳으로 보낸다.
  if (user && !isSubmitting) return <Navigate to={location.state?.from ?? '/cafes'} replace />

  function toggleMode() {
    setIsSignUp((previous) => !previous)
    clearError()
  }

  return (
    <div className="narrow">
      <PageHeader title={title} description="기록을 남기려면 로그인이 필요합니다. 둘러보기는 그냥 할 수 있습니다." />
      <form className="panel" onSubmit={handleSubmit(submit)} noValidate>
        {isSignUp && (
          <Input
            label="닉네임"
            hint="기록에 글쓴이로 공개됩니다."
            autoComplete="nickname"
            {...register('nickname')}
          />
        )}
        <Input label="이메일" type="email" autoComplete="email" {...register('email')} />
        <Input
          label="비밀번호"
          type="password"
          autoComplete={isSignUp ? 'new-password' : 'current-password'}
          {...register('password')}
        />
        <FormError error={error} />
        <Button type="submit" isLoading={isSubmitting}>
          {title}
        </Button>
        <Button variant="text" onClick={toggleMode} disabled={isSubmitting}>
          {isSignUp ? '이미 계정이 있습니다' : '처음이라면 회원가입'}
        </Button>
      </form>
    </div>
  )
}
