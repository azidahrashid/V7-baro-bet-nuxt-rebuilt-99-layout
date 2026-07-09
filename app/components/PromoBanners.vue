<template>
  <section class="promo-grid" aria-label="Promotional banners">
    <NuxtLink v-for="banner in banners" :key="banner.title" :to="banner.to" class="promo-banner">
      <span>{{ banner.eyebrow }}</span>
      <strong>{{ banner.title }}</strong>
      <small>{{ banner.description }}</small>
    </NuxtLink>
  </section>
</template>

<script setup lang="ts">
const banners = [
  { eyebrow: 'EVENT', title: '신규회원가입 이벤트', description: '정적 이벤트 페이지로 이동', to: '/event' },
  { eyebrow: 'GUIDE', title: '이용안내', description: '데모 안내 및 제한사항', to: '/guide' },
  { eyebrow: 'SUPPORT', title: '24시 고객센터', description: '문의 화면 레이아웃 확인', to: '/support' }
]
</script>
