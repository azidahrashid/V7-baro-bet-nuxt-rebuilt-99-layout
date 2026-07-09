<template>
  <div>
    <RouteHero
      eyebrow="PAGE"
      :title="pageTitle"
      description="연결되지 않은 메뉴도 빈 화면이 되지 않도록 공통 정적 페이지 레이아웃을 제공합니다."
    />
    <section class="content-section mypage-panel">
      <strong>준비중인 페이지입니다.</strong>
      <p>요청 경로: {{ route.path }}</p>
      <NuxtLink class="btn btn-register" to="/">홈으로 이동</NuxtLink>
    </section>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const pageTitle = computed(() => String(route.params.slug || '준비중').replaceAll(',', ' / '))
</script>
