<template>
  <div>
    <Navigation />
    <ul class="articles-list">
      <li v-for="article in articles" :key="article.path" class="article">
        <NuxtLink class="article-link" :to="article.path.replace('/articles', '/blog')">
          <h2 class="title">{{ article.title }}</h2>
          <p class="description">&#10149; {{ article.description }}</p>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'blog',
})

const route = useRoute()

const { data: articles } = await useAsyncData('blog-list', () =>
  queryCollection('articles')
    .select('title', 'description', 'path', 'publication_date')
    .order('publication_date', 'DESC')
    .all()
)

useHead({
  link: [
    {
      rel: 'canonical',
      href: `https://www.damdam.dev${route.path}`,
    },
  ],
})
</script>

<style>
.articles-list {
  padding: 0;
}

.article {
  list-style: none;
  padding-left: 0;
}

.article-link {
  padding-bottom: 2rem;
  display: block;
  text-decoration: none;
  transition: all 250ms;
}

.article-link:hover .title {
  text-decoration: underline;
}

.description {
  font-size: 1.6rem;
}

@media (hover: none) and (pointer: coarse) {
  .article-link,
  .article-link:hover,
  .article-link:focus {
    background-color: rgba(255,255,255, .05);
    border-radius: 1.8rem;
    padding: .6rem 2rem 2rem 2rem;
    margin-bottom: 2rem;
  }
}
</style>
