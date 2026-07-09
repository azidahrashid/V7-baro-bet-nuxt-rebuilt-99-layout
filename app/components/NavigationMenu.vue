<template>
  <nav :class="['main-nav', { 'main-nav--mobile': mobile }]" aria-label="Main navigation">
    <NuxtLink
      v-for="item in items"
      :key="item.to"
      :to="item.to"
      class="nav-link"
      :class="{ 'is-highlight': item.highlight }"
      @click="$emit('navigate')"
    >
      <span class="nav-icon">{{ item.icon }}</span>
      <span>{{ item.label }}</span>
    </NuxtLink>
  </nav>
</template>

<script setup lang="ts">
defineProps<{ mobile?: boolean }>()
defineEmits<{ navigate: [] }>()

const items = [
  { label: '스포츠', to: '/sports/prematch', icon: '⚽', highlight: true },
  { label: '실시간', to: '/sports/live', icon: 'LIVE' },
  { label: '카지노', to: '/casino', icon: '◆' },
  { label: '슬롯', to: '/slot', icon: '777' },
  { label: '미니게임', to: '/games/ntry', icon: '★' },
  { label: '가상게임', to: '/games/bet365virtual', icon: 'VR' },
  { label: '이벤트', to: '/event', icon: 'EV' }
]
</script>
