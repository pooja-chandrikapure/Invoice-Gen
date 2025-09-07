<template>
  <div class="min-h-screen bg-slate-50 text-slate-800">
    <Navbar />
    <main class="max-w-6xl mx-auto p-4">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
</script>

<style>
/* small global styles if needed */
</style>
