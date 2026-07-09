<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div v-if="authMode" class="modal-backdrop" role="presentation" @click.self="closeAuth">
        <section class="auth-modal" role="dialog" aria-modal="true" :aria-labelledby="`${authMode}-title`">
          <button class="modal-close" type="button" aria-label="Close modal" @click="closeAuth">×</button>

          <div class="auth-modal__brand">
            <img src="~/assets/images/barobet-mark.svg" alt="" />
            <p>BAROBET</p>
          </div>

          <div class="auth-tabs" role="tablist" aria-label="Demo auth mode">
            <button :class="{ active: authMode === 'login' }" type="button" @click="authMode = 'login'">로그인</button>
            <button :class="{ active: authMode === 'register' }" type="button" @click="authMode = 'register'">신규회원가입</button>
          </div>

          <form v-if="authMode === 'login'" class="auth-form" @submit.prevent="submitLogin">
            <h2 id="login-title">로그인</h2>
            <p class="auth-copy">프론트엔드 검증용 데모입니다. 원본 서버, 세션, 지갑, 베팅 API는 연결하지 않았습니다.</p>
            <label>
              아이디
              <input v-model="loginForm.username" autocomplete="username" placeholder="아이디" />
            </label>
            <label>
              비밀번호
              <input v-model="loginForm.password" type="password" autocomplete="current-password" placeholder="비밀번호" />
            </label>
            <button class="btn btn-register btn-full" type="submit">로그인</button>
          </form>

          <form v-else class="auth-form" @submit.prevent="submitRegister">
            <h2 id="register-title">신규회원가입</h2>
            <p class="auth-copy">가입 화면은 데모 검증만 수행합니다. 실제 계정 생성은 포함하지 않았습니다.</p>
            <label>
              아이디
              <input v-model="registerForm.username" autocomplete="username" placeholder="영문/숫자 3자 이상" />
            </label>
            <label>
              비밀번호
              <input v-model="registerForm.password" type="password" autocomplete="new-password" placeholder="6자 이상" />
            </label>
            <label>
              비밀번호 확인
              <input v-model="registerForm.passwordConfirm" type="password" autocomplete="new-password" placeholder="비밀번호 재입력" />
            </label>
            <label>
              연락처
              <input v-model="registerForm.phone" inputmode="tel" placeholder="010-0000-0000" />
            </label>
            <label>
              추천코드
              <input v-model="registerForm.referral" placeholder="선택 입력" />
            </label>
            <button class="btn btn-register btn-full" type="submit">가입신청</button>
          </form>

          <p v-if="message" class="form-message" :class="{ ok: message.includes('완료') }">{{ message }}</p>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const { authMode, closeAuth } = useDemoUi()
const { validateLogin, validateRegister } = useStubAuth()
const message = ref('')

const loginForm = reactive({ username: '', password: '' })
const registerForm = reactive({ username: '', password: '', passwordConfirm: '', phone: '', referral: '' })

watch(authMode, () => {
  message.value = ''
})

function submitLogin() {
  message.value = validateLogin(loginForm)
}

function submitRegister() {
  message.value = validateRegister(registerForm)
}
</script>
