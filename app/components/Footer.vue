<template>
  <footer class="site-footer">
    <div class="footer-inner">
      <section class="footer-brand">
        <img src="~/assets/images/barobet-logo.svg" alt="BAROBET" />
        <p>BAROBET frontend recreation.</p>
      </section>

      <section class="footer-columns" aria-label="Footer navigation">
        <div>
          <h2>MENU</h2>
          <NuxtLink to="/sports/prematch">스포츠</NuxtLink>
          <NuxtLink to="/casino">카지노</NuxtLink>
          <NuxtLink to="/slot">슬롯</NuxtLink>
        </div>
      </section>

      <section class="footer-disclaimer">
        <p>SA Sportsbook Ltd is full EU B2B 1A licensed betting operator as registered by the Western Cape Gambling and Racing Board.</p>
        <p>Bookmaker licence 10080267-004. Adverts and demo text are used only to reproduce visible frontend spacing.</p>
        <p>All bets including those on casino games and slots are based on fixed odds betting rules.</p>
        <p>Baro BET supports the National Responsible Gambling Programme. National gambling toll-free counselling line: 0800 006 008.</p>
        <p>Gambling involves risk. By entering this demo website, you run this risk at your own choice.</p>
        <p>No persons under the age of 18 years are permitted to gamble.</p>
        <p>Powered by product simulation. No backend, betting, wallet, deposit, withdrawal, or real account function is included.</p>
        <div class="footer-badges" aria-hidden="true">
          <span>18+</span><span>NGB</span><span>ⓘ</span><span>GC</span><span>powered by microbe</span>
        </div>
      </section>
    </div>
  </footer>
</template>
