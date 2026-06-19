<template>
  <div>
    <h1>Project Detail</h1>
    <p>Project ID: {{ id }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  id: string
}>()
</script>