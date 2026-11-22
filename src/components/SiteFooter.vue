<template>
  <footer class="footer" id="contact">
    <h2 class="title">Contact Me</h2>
    <p class="email">
      email: <a href="mailto:madori452@gmail.com">madori452@gmail.com</a>
    </p>
    <p class="copy">2026 © Design by Tracy</p>
  </footer>
</template>

<style scoped>
.footer {
  min-height: 222px;
  padding: 42px 20px;
  background: var(--c-footer);
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.title {
  font-family: var(--font-en);
  font-size: 28px;
  line-height: 1.25;
}

.email {
  margin-top: 18px;
  font-size: 20px;
  line-height: 1.5;
}

.email a:hover {
  text-decoration: underline;
}

.copy {
  margin-top: 22px;
  font-weight: 700;
  font-size: 14px;
}
</style>
