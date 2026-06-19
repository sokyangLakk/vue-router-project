<template>
  <nav>
    <router-link to="/">Home</router-link>
    <router-link to="/about">About</router-link>
    <router-link to="/projects">Projects</router-link>
  </nav>

  <router-view/>
</template>
<style>
nav {
  display: flex;
  gap: 30px; 
}

nav a {
  text-decoration: none;
  color: blue;
}
</style>