<template>
  <section class="relative flex flex-col items-center justify-center text-center py-20 px-6 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white">
    
    <!-- Decorative background blur circles -->
    <div class="absolute top-10 left-10 w-40 h-40 bg-white opacity-20 rounded-full blur-3xl"></div>
    <div class="absolute bottom-10 right-10 w-52 h-52 bg-indigo-400 opacity-30 rounded-full blur-3xl"></div>

    <!-- Heading -->
    <h2 class="text-5xl md:text-6xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-pink-300 to-white animate-pulse">
      Create invoices in minutes
    </h2>

    <!-- Description -->
    <p class="text-lg md:text-xl max-w-2xl text-gray-100 mb-8">
      A lightweight, responsive invoice generator built with 
      <span class="font-semibold">Vue 3 + Pinia</span>. 
      Save time and stay organized effortlessly.
    </p>

    <!-- Buttons -->
    <div class="mt-4 flex space-x-6">
      <RouterLink 
        to="/create" 
        class="bg-white text-indigo-600 font-medium px-6 py-3 rounded-xl shadow-lg hover:scale-105 hover:shadow-xl transition-transform duration-300"
      >
        🚀 Get Started
      </RouterLink>
      <RouterLink 
        to="/history" 
        class="border-2 border-white text-white font-medium px-6 py-3 rounded-xl hover:bg-white hover:text-indigo-600 transition-all duration-300"
      >
        📜 View History
      </RouterLink>
    </div>
  </section>
</template>
