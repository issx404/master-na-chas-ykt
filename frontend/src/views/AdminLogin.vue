<template>
  <div
    class="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4"
  >
    <!-- Фоновые декоративные элементы -->
    <div class="absolute inset-0 overflow-hidden">
      <div
        class="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-orange/5 to-orange-dark/5 rounded-full blur-3xl"
      ></div>
      <div
        class="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-orange/5 to-orange-dark/5 rounded-full blur-3xl"
      ></div>
      <div
        class="absolute top-1/2 left-1/4 w-60 h-60 bg-gradient-to-r from-orange/3 to-orange-dark/3 rounded-full blur-3xl"
      ></div>
    </div>

    <div class="relative w-full max-w-md">
      <!-- Анимированная карточка -->
      <transition
        appear
        enter-active-class="transition-all duration-700 ease-out"
        enter-from-class="opacity-0 scale-95 -translate-y-8"
        enter-to-class="opacity-100 scale-100 translate-y-0"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div class="card-glass shadow-2xl rounded-3xl p-8 md:p-10">
          <!-- Заголовок с логотипом -->
          <div class="text-center mb-8">
            <div
              class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange to-orange-dark rounded-2xl mb-6"
            >
              <svg
                class="w-8 h-8 text-white"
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
            </div>
            <h1
              class="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-2"
            >
              Админ-панель
            </h1>
            <p class="text-gray-500">Войдите для управления контентом</p>
          </div>

          <!-- Форма входа -->
          <form @submit.prevent="handleLogin" class="space-y-6">
            <!-- Поле логина -->
            <div class="space-y-2">
              <label class="block text-sm font-medium text-gray-700">
                Логин
              </label>
              <div class="relative">
                <div
                  class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none"
                >
                  <svg
                    class="h-5 w-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <input
                  v-model="username"
                  type="text"
                  required
                  placeholder="Введите логин"
                  class="pl-10 w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange/20 focus:border-orange transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  :class="{
                    'border-red-300 focus:border-red-500 focus:ring-red-500/20':
                      error,
                  }"
                  :disabled="loading"
                />
              </div>
            </div>

            <!-- Поле пароля -->
            <div class="space-y-2">
              <label class="block text-sm font-medium text-gray-700">
                Пароль
              </label>
              <div class="relative">
                <div
                  class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none"
                >
                  <svg
                    class="h-5 w-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <input
                  v-model="password"
                  :type="showPassword ? 'text' : 'password'"
                  required
                  placeholder="Введите пароль"
                  class="pl-10 pr-12 w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange/20 focus:border-orange transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  :class="{
                    'border-red-300 focus:border-red-500 focus:ring-red-500/20':
                      error,
                  }"
                  :disabled="loading"
                />
                <button
                  type="button"
                  @click="showPassword = !showPassword"
                  class="absolute inset-y-0 right-0 flex items-center pr-3"
                  :disabled="loading"
                >
                  <svg
                    v-if="!showPassword"
                    class="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                  <svg
                    v-else
                    class="h-5 w-5 text-gray-400 hover:text-gray-600 transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L6.59 6.59m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 015 12c-1.274 4.057-5.064 7-9.542 7"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <!-- Сообщение об ошибке -->
            <transition
              enter-active-class="transition-all duration-300 ease-out"
              enter-from-class="opacity-0 transform -translate-y-2"
              enter-to-class="opacity-100 transform translate-y-0"
              leave-active-class="transition-all duration-200 ease-in"
              leave-from-class="opacity-100"
              leave-to-class="opacity-0"
            >
              <div
                v-if="error"
                class="p-4 bg-red-50 border border-red-200 rounded-xl"
              >
                <div class="flex items-center">
                  <svg
                    class="w-5 h-5 text-red-500 mr-3 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  <span class="text-red-700 text-sm">{{ error }}</span>
                </div>
              </div>
            </transition>

            <!-- Кнопка входа -->
            <button
              type="submit"
              :disabled="loading"
              class="w-full px-6 py-4 bg-gradient-to-r from-orange to-orange-dark text-white font-medium rounded-xl hover:shadow-lg hover:shadow-orange/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
            >
              <span
                class="relative z-10 flex items-center justify-center space-x-3"
              >
                <svg
                  v-if="!loading"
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
                <svg
                  v-if="loading"
                  class="animate-spin h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    class="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    stroke-width="4"
                  ></circle>
                  <path
                    class="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                <span class="font-medium">{{
                  loading ? "Вход..." : "Войти в панель"
                }}</span>
              </span>
              <div
                v-if="!loading"
                class="absolute inset-0 bg-gradient-to-r from-orange-dark to-orange transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"
              ></div>
            </button>
          </form>

          <!-- Дополнительная информация -->
          <div class="mt-8 pt-6 border-t border-gray-200">
            <div class="text-center">
              <p class="text-sm text-gray-500">
                Для доступа к панели используйте административные данные
              </p>
              <div class="mt-4 flex items-center justify-center space-x-6">
                <div class="flex items-center space-x-2">
                  <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span class="text-xs text-gray-600"
                    >Защищённое соединение</span
                  >
                </div>
                <div class="flex items-center space-x-2">
                  <div class="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span class="text-xs text-gray-600"
                    >Только для администраторов</span
                  >
                </div>
              </div>
            </div>
          </div>
        </div>
      </transition>

      <!-- Кнопка возврата на главную -->
      <div class="mt-8 text-center">
        <router-link
          to="/"
          class="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 transition-colors group"
        >
          <svg
            class="w-4 h-4 mr-2 transform group-hover:-translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Вернуться на главную
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const router = useRouter();
const auth = useAuthStore();

const username = ref("");
const password = ref("");
const loading = ref(false);
const error = ref("");
const showPassword = ref(false);

const handleLogin = async () => {
  // Валидация
  if (!username.value.trim() || !password.value.trim()) {
    error.value = "Заполните все поля";
    return;
  }

  loading.value = true;
  error.value = "";

  try {
    const result = await auth.login(username.value, password.value);

    if (result.success) {
      // Анимация успешного входа перед переходом
      await new Promise((resolve) => setTimeout(resolve, 300));
      router.push("/admin");
    } else {
      error.value = result.error || "Неверный логин или пароль";
    }
  } catch (err) {
    console.error("Ошибка входа:", err);
    error.value = "Ошибка соединения с сервером";
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.card-glass {
  @apply bg-white/80 backdrop-blur-sm border border-white/20;
}

/* Убираем стили inline для правильной работы Tailwind */
</style>
