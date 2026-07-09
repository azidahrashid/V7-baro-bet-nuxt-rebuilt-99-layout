<template>
  <section class="category-strip" aria-label="Main game categories">
    <NuxtLink v-for="category in categories" :key="category.to" :to="category.to" class="category-card">
      <span class="category-icon">{{ category.icon }}</span>
      <strong>{{ category.label }}</strong>
      <small>{{ category.description }}</small>
    </NuxtLink>
  </section>
</template>

<script setup lang="ts">
const categories = [
  { label: '스포츠', description: 'Prematch board', to: '/sports/prematch', icon: '⚽' },
  { label: '실시간', description: 'Live style route', to: '/sports/live', icon: '▶' },
  { label: '카지노', description: 'Lobby layout', to: '/casino', icon: '◆' },
  { label: '슬롯', description: 'Game grid', to: '/slot', icon: '777' },
  { label: '미니게임', description: 'Ntry route', to: '/games/ntry', icon: '★' },
  { label: '가상게임', description: 'Virtual games', to: '/games/bet365virtual', icon: 'VR' }
]
</script>
