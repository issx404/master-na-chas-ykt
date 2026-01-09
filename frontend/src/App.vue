<template>
  <div id="app" class="min-h-screen flex flex-col">
    <!-- Навигация -->
    <NavBar />

    <!-- Основной контент -->
    <main class="flex-grow">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- Футер -->
    <Footer />

    <!-- Кнопка "Наверх" -->
    <button
      v-if="showScrollToTop"
      @click="scrollToTop"
      class="fixed bottom-6 right-6 z-50 p-3 bg-orange text-white rounded-full shadow-lg hover:bg-orange-dark transition-all duration-300 hover:scale-110"
      aria-label="Наверх"
    >
      <svg
        class="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M5 10l7-7m0 0l7 7m-7-7v18"
        />
      </svg>
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import NavBar from "@/components/NavBar.vue";
import Footer from "@/components/Footer.vue";

const showScrollToTop = ref(false);

const handleScroll = () => {
  showScrollToTop.value = window.scrollY > 300;
};

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style>
/* Анимации для переходов между страницами */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* CSS переменные для JavaScript если нужны */
:root {
  --orange: #ff6b35;
  --orange-light: #ff8b5c;
  --orange-dark: #e55a2b;
}

/* Глобальные стили, которые сложно сделать через Tailwind */
.hero-gradient {
  background: linear-gradient(
    135deg,
    rgba(255, 107, 53, 0.1) 0%,
    rgba(229, 90, 43, 0.05) 100%
  );
}

/* Кастомные стили для выделения */
::selection {
  @apply bg-orange/30 text-gray-900;
}

::-moz-selection {
  @apply bg-orange/30 text-gray-900;
}
</style>
