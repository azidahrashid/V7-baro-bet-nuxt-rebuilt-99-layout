<template>
    <aside class="left-rail" aria-label="BAROBET side navigation">
      <NuxtLink class="side-logo" to="/" aria-label="BAROBET home">
        <img src="~/assets/images/barobet-logo.svg" alt="BaroBet" />
      </NuxtLink>

      <nav class="side-nav">
        <section v-for="group in menuGroups" :key="group.title" class="side-nav-group">
          <h2>{{ group.title }}</h2>
          <NuxtLink v-for="item in group.items" :key="item.to" :to="item.to" class="side-link">
            <i>{{ item.icon }}</i>
            <span>{{ item.label }}</span>
          </NuxtLink>
        </section>
      </nav>

      <section class="telegram-card">
        <p>텔레그램 고객센터</p>
        <strong>@BARO_BET</strong>
        <span>바로벳 공식상담은 가입상담과 문의만 응대합니다.</span>
        <b></b>
      </section>

      <div class="rail-info">
        <button type="button">즐겨찾기</button>
        <p>2026. 7. 10. 오전 5:13:23</p>
      </div>
    </aside>

    <header class="mobile-header">
      <NuxtLink class="mobile-logo" to="/">
        <img src="~/assets/images/barobet-logo.svg" alt="BaroBet" />
      </NuxtLink>
      <div class="mobile-header-actions">
        <button class="mini-auth" type="button" @click="openLogin">로그인</button>
        <button class="hamburger" type="button" :aria-expanded="mobileOpen" aria-controls="mobile-drawer" @click="mobileOpen = !mobileOpen">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>

    <Transition name="drawer-fade">
      <div v-if="mobileOpen" class="mobile-scrim" @click.self="mobileOpen = false">
        <aside id="mobile-drawer" class="mobile-drawer">
          <div class="drawer-top">
            <img src="~/assets/images/barobet-logo.svg" alt="BaroBet" />
            <button type="button" @click="mobileOpen = false">×</button>
          </div>
          <nav class="drawer-nav">
            <template v-for="group in menuGroups" :key="group.title">
              <strong>{{ group.title }}</strong>
              <NuxtLink v-for="item in group.items" :key="item.to" :to="item.to" @click="mobileOpen = false">
                {{ item.label }}
              </NuxtLink>
            </template>
          </nav>
          <div class="drawer-auth">
            <button class="gold-btn" type="button" @click="openLogin">로그인</button>
            <button class="dark-btn" type="button" @click="openRegister">회원가입</button>
          </div>
        </aside>
      </div>
    </Transition>
</template>

<script setup lang="ts">
const { openLogin, openRegister } = useDemoUi()
const mobileOpen = ref(false)

const menuGroups = [
  {
    title: 'SPORTS',
    items: [
      { label: '스포츠', to: '/sports/prematch', icon: '•' },
      { label: '스포츠 라이브', to: '/sports/live', icon: '•' }
    ]
  },
  {
    title: 'E-SPORTS',
    items: [
      { label: 'E-스포츠', to: '/esports', icon: '•' },
      { label: 'E-스포츠 가상게임', to: '/games/bet365virtual', icon: '•' }
    ]
  },
  {
    title: 'Casino',
    items: [{ label: '라이브 카지노', to: '/casino', icon: '•' }]
  },
  {
    title: 'Games',
    items: [
      { label: '미니게임', to: '/games/ntry', icon: '•' },
      { label: '스피드게임', to: '/games/speed', icon: '•' },
      { label: 'BET365 가상스포츠', to: '/games/bet365virtual', icon: '•' }
    ]
  },
  {
    title: 'Board',
    items: [
      { label: '공지사항', to: '/notice', icon: '•' },
      { label: '이벤트', to: '/event', icon: '•' }
    ]
  }
]
</script>
