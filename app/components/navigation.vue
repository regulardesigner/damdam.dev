<template>
  <nav class="navigation">
    <h1 class="navigation__head-title">damdam.dev</h1><ThemesCheckbox />

    <ul class="navigation-list">
      <li class="navigation-item"><NuxtLink class="navigation-link home-link" to="/">home</NuxtLink></li>
      <li class="navigation-item"><NuxtLink class="navigation-link home-link" to="/blog">articles</NuxtLink></li>
      <li class="navigation-item"><NuxtLink class="navigation-link home-link" to="/notes">notes</NuxtLink></li>
      <li class="navigation-item"><NuxtLink class="navigation-link home-link" to="/how-i-read-it">how I read it</NuxtLink></li>
      <li class="navigation-item"><NuxtLink class="navigation-link home-link" to="/timeline">timeline</NuxtLink></li>
    </ul>
  </nav>
</template>

<style scoped>
.navigation {
  margin: 2rem 0 4rem 0;
}

.navigation__head-title {
  display: inline-block;
  font-size: 2rem;
}

.navigation-list {
  margin-bottom: 1rem;
}

.navigation-item {
  display: inline-block;
  padding: 0 .4rem;
  font-variation-settings: "BNCE" -100, "INFM" 100, "SPAC" 0;
}

.navigation-item:first-child {
  padding-left: 0;
}

.navigation-item:last-child {
  padding-right: 0;
}
</style>
