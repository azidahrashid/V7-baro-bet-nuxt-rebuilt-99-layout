<template>
  <section class="content-section">
    <SectionTitle
      eyebrow="GAME CATEGORY"
      title="게임 섹션"
      description="원본의 카드형 게임 메뉴와 어두운 패널, 골드 보더, 둥근 모서리 구조를 Nuxt 컴포넌트로 정리했습니다."
    />

    <div class="game-lobby-grid">
      <article v-for="game in games" :key="game.title" class="game-lobby-card">
        <div class="game-lobby-art" :class="`game-lobby-art--${game.variant}`">
          <span>{{ game.badge }}</span>
        </div>
        <div class="game-lobby-body">
          <p>{{ game.category }}</p>
          <h3>{{ game.title }}</h3>
          <span>{{ game.copy }}</span>
          <button class="btn btn-card" type="button" @click="game.action === 'login' ? openLogin() : navigateTo(game.to)">
            바로가기
          </button>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
const { openLogin } = useDemoUi()
const games = [
  { title: '스포츠 프리매치', category: 'SPORTS', copy: '리그별 정렬 · 승무패 · 데이터 없음 상태', to: '/sports/prematch', badge: '1X2', variant: 'sport', action: 'route' },
  { title: '라이브 카지노', category: 'CASINO', copy: '공급사 연동 없이 로비형 카드 재현', to: '/casino', badge: 'LIVE', variant: 'casino', action: 'login' },
  { title: '슬롯 게임', category: 'SLOT', copy: '그리드형 게임 썸네일과 카테고리 필터', to: '/slot', badge: '777', variant: 'slot', action: 'login' },
  { title: 'BET365 가상게임', category: 'VIRTUAL', copy: '정적 라우트와 준비중 상태 패널', to: '/games/bet365virtual', badge: 'VR', variant: 'virtual', action: 'route' },
  { title: '엔트리 미니게임', category: 'MINI', copy: '데이터가 없습니다 상태를 포함한 미니게임 화면', to: '/games/ntry', badge: 'N', variant: 'mini', action: 'route' },
  { title: '이벤트', category: 'EVENT', copy: '프로모션 배너 및 공지형 카드', to: '/event', badge: 'EV', variant: 'event', action: 'route' }
]
</script>
