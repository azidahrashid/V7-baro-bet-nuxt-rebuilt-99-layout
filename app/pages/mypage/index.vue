<template>
  <div>
    <RouteHero
      eyebrow="MY PAGE"
      title="마이페이지"
      description="회원 전용 메뉴 클릭 시 깨진 페이지가 보이지 않도록 구성한 데모 라우트입니다."
    />
    <section class="content-section mypage-panel">
      <strong>로그인이 필요한 메뉴입니다.</strong>
      <p>실제 회원정보는 저장하거나 조회하지 않습니다.</p>
      <button class="btn btn-register" type="button" @click="openLogin">로그인</button>
    </section>
  </div>
</template>

<script setup lang="ts">
const { openLogin } = useDemoUi()
</script>
