<template>
  <div>
    <Navigation />
    <ul>
      <li v-for="note in notes" :key="note.path" class="note-list">
        <NuxtLink class="note-link" :to="note.path">
          <h2 class="title">{{ note.title }}</h2>
          <p class="description">&#10149; {{ note.description }}</p>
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

const { data: notes } = await useAsyncData('notes-list', () =>
  queryCollection('notes')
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
.note-link {
  padding-bottom: 2rem;
  display: block;
  text-decoration: none;
  transition: all 250ms;
}

.description {
  /* font-size: 1.6rem; */
}
</style>
