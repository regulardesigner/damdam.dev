<template>
  <label id="website-themes">
    <input id="theme-toggle" type="checkbox" :checked="isDarkTheme" @change="toggleTheme">
    {{ isDarkTheme ? 'Dark' : 'Light' }} theme
  </label>
</template>

<script setup>
const isDarkTheme = ref(false)

onMounted(() => {
  isDarkTheme.value = localStorage.getItem('theme') === 'dark'
})

function toggleTheme() {
  isDarkTheme.value = !isDarkTheme.value
  localStorage.setItem('theme', isDarkTheme.value ? 'dark' : 'light')
}
</script>

<style>
#website-themes {
  position: absolute;
  top: 1rem;
  right: 1rem;
  font-size: 1.4rem;
  text-transform: uppercase;
  cursor: pointer;
}

#theme-toggle {
  display: none;
}
</style>
