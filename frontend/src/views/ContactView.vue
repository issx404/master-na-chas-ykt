<template>
  <div class="min-h-screen bg-gradient-to-b from-white to-gray-50">
    <!-- Hero секция -->
    <section class="relative py-16 md:py-20 overflow-hidden">
      <div class="container-custom relative z-10">
        <div class="max-w-4xl mx-auto text-center">
          <!-- Декоративные элементы -->
          <div class="absolute -top-10 -right-10 w-40 h-40">
            <div
              class="absolute inset-0 bg-gradient-to-br from-orange/10 to-orange-dark/10 rounded-full blur-3xl"
            ></div>
          </div>
          <div class="absolute -bottom-10 -left-10 w-60 h-60">
            <div
              class="absolute inset-0 bg-gradient-to-br from-orange/5 to-orange-dark/5 rounded-full blur-3xl"
            ></div>
          </div>

          <!-- Заголовок -->
          <div class="mb-10">
            <div
              class="w-20 h-20 bg-gradient-to-br from-orange to-orange-dark rounded-2xl flex items-center justify-center mx-auto mb-6"
            >
              <svg
                class="w-10 h-10 text-white"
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
            </div>
            <h1
              class="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
            >
              Свяжитесь с нами
            </h1>
            <p class="text-xl text-gray-600 max-w-2xl mx-auto">
              Мы всегда на связи и готовы помочь с любыми вопросами по ремонту и
              обслуживанию
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Основной контент -->
    <div class="container-custom">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <!-- Контактная информация -->
        <div class="space-y-12">
          <!-- Информация о контактах -->
          <div v-if="loading" class="space-y-8">
            <!-- Скелетон для загрузки -->
            <div
              v-for="i in 5"
              :key="i"
              class="h-24 bg-gray-200 rounded-xl animate-pulse"
            ></div>
          </div>

          <div v-else-if="contacts.length > 0" class="space-y-8">
            <!-- Телефон -->
            <div class="card-glass p-6 hover:shadow-xl transition-shadow">
              <div class="flex items-start space-x-4">
                <div
                  class="w-12 h-12 bg-gradient-to-br from-orange to-orange-dark rounded-xl flex items-center justify-center flex-shrink-0"
                >
                  <svg
                    class="w-6 h-6 text-white"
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
                </div>
                <div class="flex-1">
                  <h3 class="text-lg font-semibold text-gray-900 mb-2">
                    Телефон
                  </h3>
                  <a
                    :href="`tel:${formatPhone(contacts[0].phone)}`"
                    class="block text-2xl font-bold text-gray-800 hover:text-orange transition-colors mb-3"
                  >
                    {{ contacts[0].phone }}
                  </a>
                  <p class="text-gray-600 text-sm">
                    Звоните в любое рабочее время
                  </p>
                </div>
              </div>
            </div>

            <!-- Мессенджеры -->
            <div class="card-glass p-6 hover:shadow-xl transition-shadow">
              <div class="flex items-start space-x-4">
                <div
                  class="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center flex-shrink-0"
                >
                  <svg
                    class="w-6 h-6 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-1.102 0-1.996.894-1.996 1.996s.894 1.996 1.996 1.996 1.996-.894 1.996-1.996-.894-1.996-1.996-1.996zm-8.564 0c-1.102 0-1.996.894-1.996 1.996s.894 1.996 1.996 1.996 1.996-.894 1.996-1.996-.894-1.996-1.996-1.996zm8.564 7.838c-3.406 0-6.162-2.756-6.162-6.162 0-3.406 2.756-6.162 6.162-6.162s6.162 2.756 6.162 6.162c0 3.406-2.756 6.162-6.162 6.162z"
                    />
                  </svg>
                </div>
                <div class="flex-1">
                  <h3 class="text-lg font-semibold text-gray-900 mb-4">
                    Мессенджеры
                  </h3>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <a
                      :href="contacts[0].telegram"
                      target="_blank"
                      class="flex items-center space-x-3 p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors group"
                    >
                      <!-- <svg
                        class="w-6 h-6 text-blue-500"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-1.102 0-1.996.894-1.996 1.996s.894 1.996 1.996 1.996 1.996-.894 1.996-1.996-.894-1.996-1.996-1.996z"
                        />
                      </svg> -->
                      <span
                        class="font-medium text-gray-700 group-hover:text-blue-600"
                      >
                        Telegram
                      </span>
                    </a>
                    <a
                      :href="contacts[0].whatsapp"
                      target="_blank"
                      class="flex items-center space-x-3 p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors group"
                    >
                      <!-- <svg
                        class="w-6 h-6 text-green-500"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-1.102 0-1.996.894-1.996 1.996s.894 1.996 1.996 1.996 1.996-.894 1.996-1.996-.894-1.996-1.996-1.996z"
                        />
                      </svg> -->
                      <span
                        class="font-medium text-gray-700 group-hover:text-green-600"
                      >
                        WhatsApp
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <!-- Адрес -->
            <div class="card-glass p-6 hover:shadow-xl transition-shadow">
              <div class="flex items-start space-x-4">
                <div
                  class="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0"
                >
                  <svg
                    class="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div class="flex-1">
                  <h3 class="text-lg font-semibold text-gray-900 mb-2">
                    Адрес мастерской
                  </h3>
                  <p class="text-gray-800 text-lg mb-3">
                    {{ contacts[0].address }}
                  </p>
                  <a
                    :href="contacts[0].map_url"
                    target="_blank"
                    class="inline-flex items-center text-orange hover:text-orange-dark font-medium group"
                  >
                    <span>Открыть на карте</span>
                    <svg
                      class="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <!-- Время работы -->
            <div class="card-glass p-6 hover:shadow-xl transition-shadow">
              <div class="flex items-start space-x-4">
                <div
                  class="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center flex-shrink-0"
                >
                  <svg
                    class="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div class="flex-1">
                  <h3 class="text-lg font-semibold text-gray-900 mb-4">
                    Режим работы
                  </h3>
                  <div class="space-y-3">
                    <div class="flex justify-between items-center">
                      <span class="text-gray-600">Понедельник - Пятница</span>
                      <span class="font-semibold text-gray-900"
                        >8:00 - 20:00</span
                      >
                    </div>
                    <div class="flex justify-between items-center">
                      <span class="text-gray-600">Суббота</span>
                      <span class="font-semibold text-gray-900"
                        >9:00 - 18:00</span
                      >
                    </div>
                    <div class="flex justify-between items-center">
                      <span class="text-gray-600">Воскресенье</span>
                      <span class="font-semibold text-gray-900"
                        >9:00 - 16:00</span
                      >
                    </div>
                    <div class="pt-3 border-t border-gray-200">
                      <p class="text-sm text-gray-500">
                        * Выезд мастера в удобное для вас время
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Информация о компании -->
          <div class="card-glass p-8">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">
              Почему выбирают нас?
            </h3>
            <div class="space-y-6">
              <div class="flex items-start space-x-4">
                <div
                  class="w-10 h-10 bg-orange/10 rounded-lg flex items-center justify-center flex-shrink-0"
                >
                  <svg
                    class="w-5 h-5 text-orange"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900 mb-1">
                    Гарантия качества
                  </h4>
                  <p class="text-gray-600">
                    На все работы предоставляется гарантия до 2 лет
                  </p>
                </div>
              </div>
              <div class="flex items-start space-x-4">
                <div
                  class="w-10 h-10 bg-orange/10 rounded-lg flex items-center justify-center flex-shrink-0"
                >
                  <svg
                    class="w-5 h-5 text-orange"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900 mb-1">
                    Быстрый выезд
                  </h4>
                  <p class="text-gray-600">
                    Мастер приедет в течение 1-2 часов после заявки
                  </p>
                </div>
              </div>
              <div class="flex items-start space-x-4">
                <div
                  class="w-10 h-10 bg-orange/10 rounded-lg flex items-center justify-center flex-shrink-0"
                >
                  <svg
                    class="w-5 h-5 text-orange"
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
                <div>
                  <h4 class="font-semibold text-gray-900 mb-1">
                    Профессиональные мастера
                  </h4>
                  <p class="text-gray-600">
                    Все специалисты с опытом работы от 5 лет
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Форма заявки -->
        <div>
          <ApplicationForm
            :title="'Оставить заявку на выезд мастера'"
            :description="'Заполните форму и мастер приедет в удобное для вас время. Консультация и диагностика - бесплатно!'"
            :button-text="'Вызвать мастера'"
            :button-loading-text="'Отправка заявки...'"
            :comment-placeholder="'Опишите проблему, укажите особенности помещения или другую важную информацию...'"
            :show-service-select="true"
            :preselected-service="''"
            :default-service="'Другое'"
            :section-id="'contact-application-form'"
            @success="onApplicationSuccess"
            @error="onApplicationError"
          />
        </div>
      </div>
    </div>

    <!-- FAQ секция -->
    <section class="py-16 md:py-20">
      <div class="container-custom">
        <div class="max-w-3xl mx-auto">
          <div class="text-center mb-12">
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Часто задаваемые вопросы
            </h2>
            <p class="text-gray-600">
              Ответы на самые популярные вопросы от наших клиентов
            </p>
          </div>

          <div class="space-y-4">
            <div
              v-for="(faq, index) in faqs"
              :key="index"
              class="card-glass p-6"
            >
              <button
                @click="toggleFAQ(index)"
                class="flex justify-between items-center w-full text-left"
              >
                <h3 class="text-lg font-semibold text-gray-900">
                  {{ faq.question }}
                </h3>
                <svg
                  class="w-5 h-5 text-gray-500 transform transition-transform"
                  :class="{ 'rotate-180': faq.open }"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <transition
                enter-active-class="transition-all duration-300 ease-out"
                enter-from-class="opacity-0 max-h-0"
                enter-to-class="opacity-100 max-h-96"
                leave-active-class="transition-all duration-200 ease-in"
                leave-from-class="opacity-100 max-h-96"
                leave-to-class="opacity-0 max-h-0"
              >
                <div v-if="faq.open" class="mt-4 pt-4 border-t border-gray-200">
                  <p class="text-gray-600">{{ faq.answer }}</p>
                </div>
              </transition>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { contactsAPI } from "@/services/api";
import ApplicationForm from "@/components/ApplicationForm.vue";

const contacts = ref([]);
const loading = ref(false);
const faqs = ref([
  {
    question: "Сколько времени занимает выезд мастера?",
    answer:
      "Обычно мастер приезжает в течение 1-2 часов после заявки. Время зависит от загруженности и вашего местоположения в Якутске.",
    open: false,
  },
  {
    question: "Работаете ли вы в выходные дни?",
    answer:
      "Да, мы работаем 7 дней в неделю. В субботу с 9:00 до 18:00, в воскресенье с 9:00 до 16:00.",
    open: false,
  },
  {
    question: "Предоставляете ли вы гарантию на работу?",
    answer:
      "Да, на все виды работ мы предоставляем гарантию от 6 месяцев до 2 лет в зависимости от типа услуги.",
    open: false,
  },
  {
    question: "Можно ли оплатить картой?",
    answer:
      "Да, мы принимаем оплату наличными, банковской картой и переводом на расчетный счет.",
    open: false,
  },
  {
    question: "Что делать, если нужна срочная помощь?",
    answer:
      "Звоните нам по телефону +7‒914‒230‒55-07 - мы найдем возможность выехать к вам в максимально короткие сроки.",
    open: false,
  },
]);

onMounted(async () => {
  loading.value = true;
  try {
    contacts.value = await contactsAPI.get();
  } catch (error) {
    console.error("Ошибка загрузки контактов:", error);
  } finally {
    loading.value = false;
  }
});

const formatPhone = (phone) => {
  return phone.replace(/[^\d+]/g, "");
};

const toggleFAQ = (index) => {
  faqs.value[index].open = !faqs.value[index].open;
};

const onApplicationSuccess = () => {
  console.log("Заявка успешно отправлена с ContactView");
};

const onApplicationError = (error) => {
  console.error("Ошибка отправки заявки:", error);
};
</script>

<style scoped>
/* Дополнительные стили */
.card-glass {
  @apply bg-white/50 backdrop-blur-sm border border-white/20 shadow-lg rounded-2xl;
}

.container-custom {
  @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
}

/* Анимации */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
