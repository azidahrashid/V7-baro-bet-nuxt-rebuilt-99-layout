<template>
  <div>
    <RouteHero
      eyebrow="SLOT"
      title="슬롯 게임"
      description="슬롯 카테고리 필터와 게임 썸네일 그리드를 정적 프론트엔드로 구성했습니다."
    />
    <section class="content-section">
      <div class="slot-filter">
        <button v-for="filter in filters" :key="filter" type="button" :class="{ active: filter === '전체' }" @click="openLogin">{{ filter }}</button>
      </div>
      <div class="slot-grid">
        <button v-for="game in games" :key="game" type="button" class="slot-card" @click="openLogin">
          <span>777</span>
          <strong>{{ game }}</strong>
          <small>PLAY</small>
        </button>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { openLogin } = useDemoUi()
const filters = ['전체', '인기게임', '신규게임', '잭팟', '추천']
const games = ['Golden Crown', 'Dragon Spin', 'Lucky Bar', 'Neon Fruits', 'Royal Wheel', 'Magic Gems', 'Wild Seven', 'Gold Rush']
</script>
