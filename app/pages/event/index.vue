<template>
  <div>
    <RouteHero
      eyebrow="EVENT"
      title="이벤트"
      description="이벤트 배너, 공지, 프로모션 카드 영역입니다. 실제 쿠폰/지급 시스템은 연결하지 않았습니다."
    />
    <section class="content-section event-list">
      <article v-for="event in events" :key="event.title" class="event-card">
        <span>{{ event.badge }}</span>
        <h2>{{ event.title }}</h2>
        <p>{{ event.description }}</p>
        <button class="btn btn-card" type="button" @click="openLogin">상세보기</button>
      </article>
    </section>
  </div>
</template>

<script setup lang="ts">
const { openLogin } = useDemoUi()
const events = [
  { badge: 'WELCOME', title: '신규회원가입 이벤트', description: '정적 프로모션 카드입니다.' },
  { badge: 'DAILY', title: '출석 이벤트', description: '데모 화면에서만 표시됩니다.' },
  { badge: 'NOTICE', title: '안전 이용 안내', description: '프론트엔드 테스트용 콘텐츠입니다.' }
]
</script>
