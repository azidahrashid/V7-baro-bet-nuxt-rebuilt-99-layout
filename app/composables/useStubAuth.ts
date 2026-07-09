export interface DemoCredentials {
  username: string
  password: string
  passwordConfirm?: string
  phone?: string
  referral?: string
}

export function useStubAuth() {
  const demoUser = useState('baro-demo-user', () => '')

  function validateLogin(payload: DemoCredentials) {
    if (!payload.username.trim()) return '아이디를 입력해주세요.'
    if (!payload.password) return '비밀번호를 입력해주세요.'
    if (payload.password.length < 4) return '비밀번호는 4자 이상 입력해주세요.'
    demoUser.value = payload.username.trim()
    return '데모 로그인 확인 완료. 실제 서버 요청은 실행되지 않습니다.'
  }

  function validateRegister(payload: DemoCredentials) {
    if (!payload.username.trim()) return '아이디를 입력해주세요.'
    if (payload.username.trim().length < 3) return '아이디는 3자 이상 입력해주세요.'
    if (!payload.password || payload.password.length < 6) return '비밀번호는 6자 이상 입력해주세요.'
    if (payload.password !== payload.passwordConfirm) return '비밀번호 확인이 일치하지 않습니다.'
    if (!payload.phone?.trim()) return '연락처를 입력해주세요.'
    return '데모 회원가입 검증 완료. 계정 생성/API 요청은 포함하지 않았습니다.'
  }

  return {
    demoUser,
    validateLogin,
    validateRegister
  }
}
