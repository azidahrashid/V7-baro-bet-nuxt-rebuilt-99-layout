<template>
  <div>
    <RouteHero
      eyebrow="CUSTOMER CENTER"
      title="고객센터"
      description="문의/상담 화면 레이아웃입니다. 메시지는 서버로 전송되지 않습니다."
    />
    <section class="content-section support-layout">
      <form class="support-form" @submit.prevent="submitted = true">
        <label>문의유형<input placeholder="일반 문의" /></label>
        <label>제목<input placeholder="제목을 입력해주세요" /></label>
        <label>내용<textarea placeholder="내용을 입력해주세요" /></label>
        <button class="btn btn-register" type="submit">문의하기</button>
        <p v-if="submitted" class="form-message ok">데모 문의가 확인되었습니다. 실제 전송은 없습니다.</p>
      </form>
      <aside class="support-side">
        <strong>24시 고객센터</strong>
        <p>정적 페이지에서 상담 영역의 시각 구조만 제공합니다.</p>
      </aside>
    </section>
  </div>
</template>

<script setup lang="ts">
const submitted = ref(false)
</script>
