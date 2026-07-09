<template>
  <div>
    <RouteHero
      eyebrow="MINI GAME"
      title="엔트리 미니게임"
      description="NTRY 미니게임 공개 경로를 위한 프론트엔드-only 화면입니다. 실제 게임 결과/API는 포함하지 않았습니다."
    />
    <section class="content-section mini-game-board">
      <div class="mini-game-card" v-for="item in items" :key="item.title">
        <span>{{ item.badge }}</span>
        <h2>{{ item.title }}</h2>
        <p>데이터가 없습니다.</p>
        <button class="btn btn-card" type="button" @click="openLogin">참여하기</button>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { openLogin } = useDemoUi()
const items = [
  { title: '파워볼', badge: 'PB' },
  { title: '사다리', badge: 'LD' },
  { title: '키노', badge: 'KN' },
  { title: '스피드', badge: 'SP' }
]
</script>
