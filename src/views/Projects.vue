<template>
  <div>
    <h1>Projects</h1>
    <ul>
      <li v-for="p in projects" :key="p.id">
        <router-link to="`/projects${p.id}`">
          {{ p.name }}
        </router-link>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
type Project = {
  id: number;
  name: string;
};

const projects: Project[] = [
  { id: 1, name: "Portfolio Website" },
  { id: 2, name: "Todo App" },
  { id: 3, name: "Blog System" },
];
</script>

<style lang="scss" scoped>
</style>