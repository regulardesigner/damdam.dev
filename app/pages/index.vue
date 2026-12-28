<template>
  <div>
    <article class="presentation">
      <h1>Hi, I'm&nbsp;Damien ✌️</h1>
      <h2 class="mb-1">Product Builder</h2>
      <p class="mb-3 italic stroke">ex Nextory, Youboox, Webibli, Augment, S4M, Mediaconnect, backflip, Epcom</p>
      <p class="text-current mb-2">Welcome to my little corner of the web!</p>
      <p class="text-current mb-2">I will publish here my projects and thoughts on product development and web technologies in the AI era.</p>
      <small>©{{ currentYearDate }} Damien Tailhades - Crafting websites since 1997. 😅 <a href="http://disable.social/@dams" target="_blank" aria-label="Want to contact me? You can find me on mastodon. The link will redirect you on Mastodon by open a new window in your browser.">Want to contact me?</a></small>
    </article>
  </div>
</template>

<script>
export default {
  head() {
    return {
      link: [
        {
          rel: 'canonical',
          href: `https://www.damdam.dev${this.$route.path}`
        }
      ]
    }
  },

  computed: {
    currentYearDate() {
      return new Date().getFullYear()
    }
  },
}
</script>
