<template>
  <nav
    class="sticky top-0 z-50 bg-white shadow-md backdrop-blur-sm bg-white/95"
  >
    <div class="container-custom">
      <!-- Основная навигация -->
      <div class="flex items-center justify-between py-4">
        <!-- Логотип -->
        <!-- Логотип - минималистичный вариант -->
        <router-link to="/" class="flex items-center space-x-3 group">
          <!-- Логотип с плавным поворотом при наведении -->
          <div class="relative">
            <div
              class="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-orange to-orange-dark rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:rotate-3 transition-all duration-300"
            >
              <img
                src="@/assets/mnc-logo.svg"
                alt="Логотип"
                class="w-6 h-6 md:w-7 md:h-7 filter brightness-0 invert"
              />
            </div>
          </div>

          <!-- Текстовый блок -->
          <div class="flex flex-col">
            <div class="flex items-baseline space-x-1">
              <span
                class="text-xl md:text-2xl font-bold text-gray-900 group-hover:text-orange transition-colors duration-300"
              >
                Мастер
              </span>
              <span
                class="text-xl md:text-2xl font-bold bg-gradient-to-r from-orange to-orange-dark bg-clip-text text-transparent"
              >
                на час
              </span>
            </div>
            <div class="flex items-center space-x-1">
              <div class="w-1.5 h-1.5 bg-orange rounded-full"></div>
              <span class="text-xs md:text-sm text-gray-600">
                Служба бытового сервиса
              </span>
            </div>
          </div>
        </router-link>

        <!-- Десктопная навигация -->
        <div class="hidden md:flex items-center space-x-8">
          <router-link
            to="/"
            class="text-gray-700 hover:text-orange transition-colors duration-300 font-medium relative group"
            :class="{ 'text-orange': $route.path === '/' }"
          >
            Главная
            <span
              class="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange group-hover:w-full transition-all duration-300"
              :class="{ 'w-full': $route.path === '/' }"
            ></span>
          </router-link>

          <router-link
            to="/services"
            class="text-gray-700 hover:text-orange transition-colors duration-300 font-medium relative group"
            :class="{ 'text-orange': $route.path.startsWith('/services') }"
          >
            Услуги
            <span
              class="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange group-hover:w-full transition-all duration-300"
              :class="{ 'w-full': $route.path.startsWith('/services') }"
            ></span>
          </router-link>

          <router-link
            to="/contact"
            class="text-gray-700 hover:text-orange transition-colors duration-300 font-medium relative group"
            :class="{ 'text-orange': $route.path === '/contact' }"
          >
            Контакты
            <span
              class="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange group-hover:w-full transition-all duration-300"
              :class="{ 'w-full': $route.path === '/contact' }"
            ></span>
          </router-link>

          <!-- Админ секция -->
          <div
            v-if="auth.state.isAuthenticated"
            class="flex items-center space-x-4"
          >
            <router-link
              to="/admin"
              class="btn btn-primary flex items-center space-x-2"
            >
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span>Админ-панель</span>
            </router-link>

            <button
              @click="handleLogout"
              class="btn btn-outline flex items-center space-x-2"
            >
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
              <span>Выйти</span>
            </button>
          </div>

          <router-link
            v-else
            to="/admin/login"
            class="btn btn-primary flex items-center space-x-2"
          >
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
              />
            </svg>
            <span>Вход</span>
          </router-link>
        </div>

        <!-- Кнопка мобильного меню -->
        <button
          @click="toggleMenu"
          class="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
          aria-label="Меню"
        >
          <svg
            class="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            :class="{ hidden: isMenuOpen, block: !isMenuOpen }"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
          <svg
            class="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            :class="{ block: isMenuOpen, hidden: !isMenuOpen }"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <!-- Мобильное меню -->
      <transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 -translate-y-4"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-4"
      >
        <div
          v-if="isMenuOpen"
          class="md:hidden py-4 border-t border-gray-200 animate-slide-up"
        >
          <div class="flex flex-col space-y-3">
            <router-link
              to="/"
              @click="closeMenu"
              class="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              :class="{ 'bg-orange/10 text-orange': $route.path === '/' }"
            >
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              <span class="font-medium">Главная</span>
            </router-link>

            <router-link
              to="/services"
              @click="closeMenu"
              class="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              :class="{
                'bg-orange/10 text-orange': $route.path.startsWith('/services'),
              }"
            >
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
              <span class="font-medium">Услуги</span>
            </router-link>

            <router-link
              to="/contact"
              @click="closeMenu"
              class="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              :class="{
                'bg-orange/10 text-orange': $route.path === '/contact',
              }"
            >
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <span class="font-medium">Контакты</span>
            </router-link>

            <!-- Админ секция (мобильная) -->
            <div
              v-if="auth.state.isAuthenticated"
              class="pt-4 border-t border-gray-200"
            >
              <router-link
                to="/admin"
                @click="closeMenu"
                class="btn btn-primary w-full mb-3 flex items-center justify-center space-x-2"
              >
                <svg
                  class="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>Админ-панель</span>
              </router-link>

              <button
                @click="handleLogout"
                class="btn btn-outline w-full flex items-center justify-center space-x-2"
              >
                <svg
                  class="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
                <span>Выйти</span>
              </button>
            </div>

            <router-link
              v-else
              to="/admin/login"
              @click="closeMenu"
              class="btn btn-primary w-full flex items-center justify-center space-x-2"
            >
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                />
              </svg>
              <span>Вход в админку</span>
            </router-link>
          </div>
        </div>
      </transition>
    </div>
  </nav>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const router = useRouter();
const auth = useAuthStore();
const isMenuOpen = ref(false);

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const closeMenu = () => {
  isMenuOpen.value = false;
};

const handleLogout = async () => {
  await auth.logout();
  router.push("/");
  closeMenu();
};
</script>

<style scoped>
/* Все стили теперь в Tailwind */
</style>
