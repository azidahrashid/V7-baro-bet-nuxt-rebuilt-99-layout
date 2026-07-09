<template>
  <div class="home-runtime">
    <section class="main-hero" aria-label="Mini game banner">
      <div class="hero-text-block">
        <h1>미니게임</h1>
        <p class="hero-en">MINIGAME</p>
        <p class="hero-sub">메이저 게임사 실시간 라이브&amp;그래픽 영상 제공</p>
        <p class="hero-sub hero-sub--second">빠른결과처리 다양한 종류의 게임 제공</p>
      </div>

      <div class="mini-visual" aria-hidden="true">
        <div class="neon-line neon-line--a"></div>
        <div class="neon-line neon-line--b"></div>
        <div class="lotto-ball">1</div>
        <div class="dice-card"><b></b><b></b><b></b><b></b></div>
        <div class="coin-stack"><span></span><span></span><span></span></div>
        <div class="slot-machine"><strong>777</strong><span></span></div>
        <div class="model-silhouette model-silhouette--back"></div>
        <div class="model-silhouette model-silhouette--front"></div>
      </div>
    </section>

    <section class="mid-row">
      <article class="stadium-banner">
        <div>
          <img src="~/assets/images/barobet-logo.svg" alt="BaroBet" />
          <h2>SPORTS &amp; CASINO</h2>
          <strong>온라인 최고의 회사</strong>
          <p>회원님을 위한 다양한 이벤트가 준비되어 있습니다</p>
        </div>
      </article>

      <article class="recommend-panel">
        <p class="small-blue">You may Like</p>
        <div class="recommend-icons">
          <NuxtLink v-for="item in recommend" :key="item.to" :to="item.to">
            <i>{{ item.icon }}</i><span>{{ item.label }}</span>
          </NuxtLink>
        </div>
        <h3>WELCOME TO BARO.BET</h3>
        <p>
          세계 BARO.BET는 고객님께 언제나 다양한 카지노와 스포츠,<br />
          빠른충전+환전과 쾌적한 서비스를 제공하려 합니다.<br />
          신뢰의 토대와 최상의 서비스로 보답하겠습니다.
        </p>
      </article>
    </section>

    <section class="match-row">
      <article class="upcoming-panel">
        <h2>Upcoming</h2>
        <ul>
          <li v-for="match in upcoming" :key="match.time + match.name">
            <time>{{ match.time }}</time>
            <span>{{ match.sport }}</span>
            <b>{{ match.flag }}</b>
            <p>{{ match.name }}</p>
          </li>
        </ul>
      </article>

      <article class="schedule-panel">
        <div class="schedule-list">
          <p v-for="item in notes" :key="item">{{ item }}</p>
        </div>
      </article>

      <section class="live-panel" aria-label="Live matches">
        <h2>Live Matches</h2>
        <div class="live-card-grid">
          <article v-for="card in liveCards" :key="card.title" class="live-card">
            <span class="live-badge">Live</span>
            <div class="live-visuals">
              <b :class="`flag flag--${card.left}`"></b>
              <em>VS</em>
              <b :class="`flag flag--${card.right}`"></b>
            </div>
            <strong>{{ card.title }}</strong>
            <p>{{ card.league }}</p>
            <div class="score-row"><span>{{ card.home }}</span><i>{{ card.homeScore }}</i></div>
            <div class="score-row"><span>{{ card.away }}</span><i>{{ card.awayScore }}</i></div>
            <button type="button" @click="openLogin">배팅상세보기</button>
          </article>
        </div>
      </section>
    </section>
  </div>
</template>

<script setup lang="ts">
const { openLogin } = useDemoUi()
const recommend = [
  { label: 'Sports', icon: '⚽', to: '/sports/prematch' },
  { label: 'Live', icon: '◷', to: '/sports/live' },
  { label: 'Esports', icon: '🎮', to: '/esports' },
  { label: 'Casino', icon: '♢', to: '/casino' },
  { label: 'Minigame', icon: '▣', to: '/games/ntry' }
]
const upcoming = [
  { time: '07/10 08:30', sport: '축구', flag: '🇰🇷', name: 'UEFA 챔피언스리그' },
  { time: '07/10 05:30', sport: '축구', flag: '🇺🇾', name: '파라과이 프리메라 B' },
  { time: '07/10 07:20', sport: '축구', flag: '🇺🇸', name: 'USL 리그 투' },
  { time: '07/10 05:00', sport: '축구', flag: '🇺🇸', name: 'USL 리그 투' },
  { time: '07/10 05:00', sport: '축구', flag: '🇺🇸', name: 'USL 리그 투' },
  { time: '07/10 06:00', sport: '축구', flag: '🇧🇷', name: '브라질 프로축구' },
  { time: '07/10 10:30', sport: '축구', flag: '🇨🇷', name: '코스타리카 컵' },
  { time: '07/10 10:30', sport: '축구', flag: '🇨🇷', name: '클럽 친선경기' }
]
const notes = [
  'Club Deportivo Cuenca Juniors vs LDU 프로메테오',
  '웨스트버지니아 킹스 vs West Virginia United',
  'New England FC vs Albany Rush',
  'Midwest United FC vs Union FC Macomb',
  'CA 나시오날 포토시 vs 클럽 더 스트롱기스트',
  '클럽 아틀라스 과달라하라 vs 아메리카 FC 칼리'
]
const liveCards = [
  { title: '후반전', league: '축구 / 월드컵', left: 'fr', right: 'ma', home: '프랑스', away: '모로코', homeScore: 0, awayScore: 0 },
  { title: '4쿼터', league: '농구 / NBA 섬머리그', left: 'pel', right: 'min', home: '뉴올리언스 펠리컨스', away: '미네소타 팀버울브스', homeScore: 71, awayScore: 74 },
  { title: '2쿼터', league: '농구 / NBA 섬머리그', left: 'atl', right: 'sas', home: '애틀랜타 호크스', away: '샌안토니오 스퍼스', homeScore: 41, awayScore: 30 },
  { title: '3세트', league: '배드민턴 / ATP Challenger Newport', left: 'shirt-r', right: 'shirt-b', home: '마나리노, 아드리안', away: '라카토리아우, 알렉스', homeScore: 1, awayScore: 1 },
  { title: '2세트', league: '테니스 / ATP Challenger Newport', left: 'shirt-r', right: 'shirt-b', home: '도미니크, 티엠너', away: '프롬, 에담', homeScore: 1, awayScore: 3 }
]
</script>
