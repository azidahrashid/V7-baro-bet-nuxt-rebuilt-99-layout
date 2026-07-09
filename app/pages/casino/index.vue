<template>
  <div>
    <RouteHero
      eyebrow="CASINO"
      title="라이브 카지노"
      description="원본과 유사한 어두운 로비형 카드 구조를 재현했습니다. 모든 카드 선택은 로그인 데모 모달로 연결됩니다."
    />
    <section class="content-section provider-grid">
      <button v-for="provider in providers" :key="provider" class="provider-card" type="button" @click="openLogin">
        <span>LIVE</span>
        <strong>{{ provider }}</strong>
        <small>입장하기</small>
      </button>
    </section>
  </div>
</template>

<script setup lang="ts">
const { openLogin } = useDemoUi()
const providers = ['Evolution', 'Pragmatic Play', 'Asia Gaming', 'Dream Gaming', 'Sexy Baccarat', 'Hotel Casino']
</script>
