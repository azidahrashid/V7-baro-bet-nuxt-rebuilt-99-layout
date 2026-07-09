<template>
  <div>
    <RouteHero
      eyebrow="LIVE SPORTS"
      title="실시간 스포츠"
      description="실시간 메뉴를 위한 정적 레이아웃입니다. 실제 경기, 배당, API 스트림은 연결하지 않았습니다."
    />
    <section class="content-section route-card-grid">
      <article v-for="item in items" :key="item" class="status-card">
        <strong>{{ item }}</strong>
        <span>Loading...</span>
        <p>데이터가 없습니다.</p>
      </article>
    </section>
  </div>
</template>

<script setup lang="ts">
const items = ['축구', '농구', '야구', '아이스하키']
</script>
