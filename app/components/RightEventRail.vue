<template>
  <aside class="right-rail" aria-label="event and account rail">
    <div class="rail-auth-bar">
      <button type="button" @click="openLogin">로그인</button>
      <button type="button" @click="openRegister">회원가입</button>
      <button type="button">EN</button>
    </div>

    <div class="event-stack">
      <NuxtLink v-for="event in events" :key="event.title" :to="event.to" class="event-banner" :class="`event-banner--${event.variant}`">
        <span>{{ event.en }}</span>
        <strong>{{ event.title }}</strong>
        <em>{{ event.figure }}</em>
        <i></i>
      </NuxtLink>
    </div>
    <NuxtLink class="event-more" to="/event">더보기</NuxtLink>
  </aside>
</template>

<script setup lang="ts">
const { openLogin, openRegister } = useDemoUi()
const events = [
  { title: '월드컵 이벤트', en: 'WORLD EVENT', figure: '26', to: '/event', variant: 'world' },
  { title: '신규 50% 이벤트', en: 'NEW 50% EVENT', figure: '50%', to: '/event', variant: 'new' },
  { title: '추천인 이벤트', en: 'RECOMMENDER EVENT', figure: '🤝', to: '/event', variant: 'recommend' },
  { title: '올인 이벤트', en: 'ALLKILL EVENT', figure: '🎁', to: '/event', variant: 'allin' },
  { title: '미션 이벤트', en: 'MISSION EVENT', figure: '★', to: '/event', variant: 'mission' }
]
</script>
