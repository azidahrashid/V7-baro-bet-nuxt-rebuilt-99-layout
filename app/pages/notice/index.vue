<template>
  <div>
    <RouteHero
      eyebrow="NOTICE"
      title="공지사항"
      description="원본 사이트의 공지 메뉴에 대응하는 정적 리스트 화면입니다."
    />
    <section class="content-section board-list">
      <NuxtLink v-for="notice in notices" :key="notice.title" to="/notice" class="board-row">
        <span>{{ notice.type }}</span>
        <strong>{{ notice.title }}</strong>
        <small>{{ notice.date }}</small>
      </NuxtLink>
    </section>
  </div>
</template>

<script setup lang="ts">
const notices = [
  { type: '공지', title: '프론트엔드 데모 이용 안내', date: '2026-07-10' },
  { type: '안내', title: '실제 계정·결제·베팅 기능 미포함', date: '2026-07-10' },
  { type: '점검', title: '정적 배포 환경 호환성 확인', date: '2026-07-10' }
]
</script>
