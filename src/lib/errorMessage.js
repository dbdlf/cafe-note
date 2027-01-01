const DEFAULT_MESSAGE = '요청에 실패했습니다. 다시 시도하세요.'

const MESSAGES = {
  'not-found': '기록을 찾을 수 없습니다. 이미 삭제되었을 수 있습니다.',
  'permission-denied': '권한이 없습니다. 본인이 쓴 기록만 바꿀 수 있습니다.',
  unauthenticated: '로그인이 필요합니다. 다시 로그인하세요.',
  'resource-exhausted': '오늘 사용량을 모두 썼습니다. 나중에 다시 시도하세요.',
  'auth/invalid-credential': '이메일 또는 비밀번호가 맞지 않습니다.',
  'auth/email-already-in-use': '이미 가입된 이메일입니다. 로그인하세요.',
  'auth/invalid-email': '이메일 형식이 올바르지 않습니다.',
  'auth/weak-password': '더 긴 비밀번호를 입력하세요.',
  'auth/too-many-requests': '시도가 너무 많습니다. 잠시 뒤 다시 시도하세요.',
  'auth/operation-not-allowed': 'Firebase 콘솔에서 이메일/비밀번호 로그인을 켜야 합니다.',
}

/** Firebase 에러 코드를 사용자가 읽을 수 있는 한국어로 바꾼다. */
export function errorMessage(error) {
  return MESSAGES[error?.code] ?? DEFAULT_MESSAGE
}
