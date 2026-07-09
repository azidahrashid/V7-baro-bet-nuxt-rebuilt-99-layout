<template>
  <div>
    <RouteHero
      eyebrow="GUIDE"
      title="이용안내"
      description="GitHub Pages 배포와 개발 테스트를 위한 안전한 정적 안내 페이지입니다."
    />
    <section class="content-section guide-grid">
      <article>
        <h2>Frontend only</h2>
        <p>로그인, 회원가입, 베팅, 결제, 지갑, 입출금 로직은 구현하지 않았습니다.</p>
      </article>
      <article>
        <h2>Local assets</h2>
        <p>차단될 수 있는 외부 이미지는 사용하지 않고, 로컬 SVG와 CSS 그래픽으로 대체했습니다.</p>
      </article>
      <article>
        <h2>Static ready</h2>
        <p>Nuxt 정적 빌드와 GitHub Pages baseURL 환경변수를 고려했습니다.</p>
      </article>
    </section>
  </div>
</template>
