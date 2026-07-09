<template>
  <section class="sports-layout">
    <aside class="league-panel">
      <div class="panel-heading">
        <strong>리그별 정렬</strong>
        <span>10</span>
      </div>
      <button v-for="league in leagues" :key="league" type="button" class="league-item" @click="openLogin">
        <span>{{ league }}</span>
        <small>0</small>
      </button>
    </aside>

    <section class="match-panel">
      <div class="match-panel-head">
        <div>
          <p class="eyebrow">SPORTS PREMATCH</p>
          <h2>승무패</h2>
        </div>
        <div class="match-tabs" role="tablist" aria-label="Sports board tabs">
          <button class="active" type="button">전체</button>
          <button type="button" @click="openLogin">인기</button>
          <button type="button" @click="openLogin">마감임박</button>
        </div>
      </div>

      <div class="match-toolbar">
        <span>Loading...</span>
        <label>
          <select aria-label="Rows per page">
            <option>10 개 씩 표시</option>
            <option>20 개 씩 표시</option>
          </select>
        </label>
      </div>

      <div class="empty-state">
        <div class="empty-icon">!</div>
        <strong>데이터가 없습니다.</strong>
        <span>개발용 정적 화면입니다. 실제 경기/배당 데이터는 연결하지 않았습니다.</span>
      </div>

      <div class="pagination-row">
        <button type="button" disabled>‹</button>
        <strong>1</strong>
        <button type="button" disabled>›</button>
      </div>
    </section>

    <BettingStub />
  </section>
</template>

<script setup lang="ts">
const { openLogin } = useDemoUi()
const leagues = ['K리그', '프리미어리그', '라리가', '분데스리가', '세리에 A', '챔피언스리그', 'NBA', 'MLB']
</script>
