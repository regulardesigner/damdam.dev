<template>
  <div>
    <header>
      <Navigation />
    </header>

    <article v-if="article">
      <h1 class="article-title">
        {{ article.title }}
        <small v-if="article.category" class="category">{{ article.category }}</small>
      </h1>

      <ContentRenderer :value="article" class="typeset" />

      <small v-if="article.publication_date">Published: {{ publicationDate(article.publication_date) }}</small>

      <PrevNextArticle :prev="surround?.[0]" :next="surround?.[1]" />
    </article>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'blog',
})

const route = useRoute()
const slug = computed(() => String(route.params.slug))

const { data } = await useAsyncData(() => `blog-${slug.value}`, async () => {
  const article = await queryCollection('articles').path(`/articles/${slug.value}`).first()
  const surround = await queryCollectionItemSurroundings('articles', `/articles/${slug.value}`, {
    fields: ['title', 'path'],
  })
  return { article, surround }
})

const article = computed(() => data.value?.article)
const surround = computed(() => data.value?.surround)

if (!article.value) {
  throw createError({ statusCode: 404, statusMessage: 'Article not found' })
}

useHead({
  link: [
    {
      rel: 'canonical',
      href: `https://www.damdam.dev${route.path}`,
    },
  ],
})

function publicationDate(date) {
  const publicationDate = new Date(date)
  if (Number.isNaN(publicationDate.getTime())) return String(date)
  return new Intl.DateTimeFormat('en-US').format(publicationDate)
}
</script>

<style>
.article-title {
  border: 4px solid white;
  padding: 1.4rem;
  margin-bottom: 2rem;
  border-image:   linear-gradient(45deg, #f8546b 25%, #ffdb60 50%, #00a093 100%) 100;
}

.category {
  font-size: 1.4rem;
  background-color: #f0f0f0;
  color: #262a36;
  padding: .4rem;
  border-radius: 0.4rem;
}

.fluid-image {
  width: 100%;
  height: auto;
}
</style>
