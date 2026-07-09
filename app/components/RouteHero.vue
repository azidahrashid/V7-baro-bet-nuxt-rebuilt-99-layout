<template>
  <section class="route-hero">
    <p class="eyebrow">{{ eyebrow }}</p>
    <h1>{{ title }}</h1>
    <p>{{ description }}</p>
    <div class="route-hero-actions">
      <NuxtLink class="btn btn-register" to="/">홈으로</NuxtLink>
      <button class="btn btn-login" type="button" @click="openLogin">로그인</button>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  eyebrow: string
  title: string
  description: string
}>()
const { openLogin } = useDemoUi()
</script>
