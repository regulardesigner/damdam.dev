<template>
  <div>
    <header>
      <Navigation />
    </header>

    <article v-if="note">
      <h1 class="notes-title">
        {{ note.title }}
        <small v-if="note.category" class="category">{{ note.category }}</small>
      </h1>

      <p v-if="note.description">{{ note.description }}</p>

      <ContentRenderer :value="note" />

      <small v-if="note.publication_date">Published: {{ publicationDate(note.publication_date) }}</small>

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

const { data } = await useAsyncData(() => `note-${slug.value}`, async () => {
  const note = await queryCollection('notes').path(`/notes/${slug.value}`).first()
  const surround = await queryCollectionItemSurroundings('notes', `/notes/${slug.value}`, {
    fields: ['title', 'path'],
  })
  return { note, surround }
})

const note = computed(() => data.value?.note)
const surround = computed(() => data.value?.surround)

if (!note.value) {
  throw createError({ statusCode: 404, statusMessage: 'Note not found' })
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
.notes-title {
  color: #262a36;
  padding: 1.4rem;
  margin-bottom: 2rem;
  background: rgb(255, 255, 183);
  background-color: #e5e5f7;
  background-image:  linear-gradient(rgb(240, 240, 4) 1px, transparent 1px), linear-gradient(to right, rgb(240, 240, 4) 1px, rgb(255, 255, 183) 1px);
  background-size: 14px 14px;
}

.category {
  font-size: 1.4rem;
  background-color: #f0f0f0;
  color: #262a36;
  padding: .4rem;
  border-radius: 0.4rem;
}
</style>
