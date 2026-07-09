type AuthMode = 'login' | 'register'

export function useDemoUi() {
  const authMode = useState<AuthMode | null>('baro-auth-mode', () => null)

  function openLogin() {
    authMode.value = 'login'
  }

  function openRegister() {
    authMode.value = 'register'
  }

  function closeAuth() {
    authMode.value = null
  }

  return {
    authMode,
    openLogin,
    openRegister,
    closeAuth
  }
}
