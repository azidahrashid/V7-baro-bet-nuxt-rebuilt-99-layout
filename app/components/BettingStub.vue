<template>
  <aside class="betting-stub" aria-labelledby="betting-slip-title">
    <div class="panel-heading">
      <strong id="betting-slip-title">베팅슬립</strong>
      <span>0건</span>
    </div>
    <div class="slip-empty">베팅카트가 비어있습니다.</div>
    <dl class="slip-summary">
      <div>
        <dt>전체 베팅금액</dt>
        <dd>0</dd>
      </div>
      <div>
        <dt>예상 당첨금액</dt>
        <dd>0</dd>
      </div>
      <div>
        <dt>배당률</dt>
        <dd>0.00</dd>
      </div>
    </dl>
    <button class="btn btn-card btn-full" type="button" @click="openLogin">베팅하기</button>
    <button class="btn btn-login btn-full" type="button">모두비우기</button>
  </aside>
</template>

<script setup lang="ts">
const { openLogin } = useDemoUi()
</script>
