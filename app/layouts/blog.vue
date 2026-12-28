<template>
  <div class="blog">
    <slot />
  </div>
</template>

<style>
.blog {
  padding: 1.4rem 2rem;
}

@media (min-width: 768px) {
  .blog {
    max-width: 768px;
    margin: 0 auto;
    padding: 2rem 4rem;
  }
}
</style>
