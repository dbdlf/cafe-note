export const NICKNAME_LIMIT = 20

/** 로그인·가입 폼 검증. 닉네임은 가입할 때만 확인한다. */
export function validateAccount({ email, password, nickname }, isSignUp) {
  const errors = {}
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) errors.email = '이메일 형식으로 입력하세요.'
  if (password.length < 6) errors.password = '비밀번호를 6자 이상 입력하세요.'
  if (isSignUp) {
    const length = nickname.trim().length
    if (length === 0) errors.nickname = '닉네임을 입력하세요.'
    else if (length > NICKNAME_LIMIT) errors.nickname = `${NICKNAME_LIMIT}자 이하로 입력하세요.`
  }
  return errors
}
