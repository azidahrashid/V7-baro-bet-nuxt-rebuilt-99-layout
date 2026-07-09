<template>
  <div>
    <RouteHero
      eyebrow="VIRTUAL GAME"
      title="BET365 가상게임"
      description="가상게임 메뉴의 카드형 진입 화면입니다. 공급사/계정/세션 연동은 제외했습니다."
    />
    <section class="content-section provider-grid">
      <button v-for="item in items" :key="item" class="provider-card provider-card--virtual" type="button" @click="openLogin">
        <span>VR</span>
        <strong>{{ item }}</strong>
        <small>Loading...</small>
      </button>
    </section>
  </div>
</template>

<script setup lang="ts">
const { openLogin } = useDemoUi()
const items = ['Virtual Soccer', 'Virtual Horse', 'Virtual Greyhound', 'Virtual Basketball', 'Virtual Tennis', 'Virtual Racing']
</script>
