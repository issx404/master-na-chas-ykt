<template>
  <div class="service-detail">
    <!-- Хлебные крошки -->
    <div class="bg-gray-50 border-b">
      <div class="container-custom">
        <nav class="py-4" aria-label="Хлебные крошки">
          <ol class="flex items-center space-x-2 text-sm">
            <li>
              <router-link
                to="/"
                class="text-gray-500 hover:text-orange transition-colors"
              >
                Главная
              </router-link>
            </li>
            <li class="flex items-center">
              <svg
                class="w-4 h-4 text-gray-400 mx-1"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fill-rule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clip-rule="evenodd"
                />
              </svg>
            </li>
            <li>
              <router-link
                to="/services"
                class="text-gray-500 hover:text-orange transition-colors"
              >
                Услуги
              </router-link>
            </li>
            <li class="flex items-center">
              <svg
                class="w-4 h-4 text-gray-400 mx-1"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fill-rule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clip-rule="evenodd"
                />
              </svg>
            </li>
            <li class="text-gray-900 font-medium truncate">
              {{ service?.title || "Загрузка..." }}
            </li>
          </ol>
        </nav>
      </div>
    </div>

    <!-- Основной контент -->
    <div v-if="loading" class="container-custom py-20">
      <div class="flex justify-center">
        <div
          class="animate-spin rounded-full h-12 w-12 border-b-2 border-orange"
        ></div>
      </div>
      <p class="text-center mt-4 text-gray-600">Загрузка услуги...</p>
    </div>

    <!-- Услуга не найдена -->
    <div v-else-if="!service" class="container-custom py-20">
      <div class="max-w-md mx-auto text-center">
        <div class="w-24 h-24 mx-auto mb-6 text-gray-300">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1"
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h2 class="text-3xl font-bold text-gray-900 mb-4">Услуга не найдена</h2>
        <p class="text-gray-600 mb-8">
          К сожалению, запрашиваемая услуга не существует или была удалена.
        </p>
        <router-link to="/services" class="btn btn-primary px-8">
          Вернуться к услугам
        </router-link>
      </div>
    </div>

    <!-- Детальная информация об услуге -->
    <div v-else class="container-custom py-10">
      <!-- Заголовок услуги -->
      <div class="text-center mb-12">
        <div
          class="inline-flex items-center px-4 py-2 rounded-full bg-orange/10 text-orange text-sm font-semibold mb-4"
        >
          <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z"
              clip-rule="evenodd"
            />
          </svg>
          Популярная услуга
        </div>
        <h1
          class="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
        >
          {{ service.title }}
        </h1>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          {{ service.description }}
        </p>
      </div>

      <!-- Основная информация -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        <!-- Изображение услуги -->
        <div class="relative group">
          <div
            class="aspect-w-16 aspect-h-12 rounded-2xl overflow-hidden shadow-2xl"
          >
            <img
              :src="getImageUrl(service.image_url)"
              :alt="service.title"
              class="w-full h-96 object-cover transition-transform duration-700 group-hover:scale-105"
              @error="handleImageError"
            />
          </div>
          <div
            class="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl"
          >
            <div class="text-center">
              <div
                class="text-3xl md:text-4xl font-bold text-gradient-orange mb-1"
              >
                от {{ service.main_price }} ₽
              </div>
              <div class="text-sm text-gray-500">минимальная стоимость</div>
            </div>
          </div>
        </div>

        <!-- Детали услуги -->
        <div class="space-y-8">
          <!-- Преимущества -->
          <div>
            <h3 class="text-2xl font-bold text-gray-900 mb-6">
              Почему выбирают нас
              <span class="text-gradient-orange">для этой услуги</span>
            </h3>
            <div class="space-y-4">
              <div
                v-for="(benefit, index) in getServiceBenefits(service.title)"
                :key="index"
                class="flex items-start space-x-4 p-4 rounded-xl bg-gradient-to-r from-orange/5 to-transparent hover:from-orange/10 transition-all"
              >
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
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900 mb-1">
                    {{ benefit.title }}
                  </h4>
                  <p class="text-gray-600 text-sm">{{ benefit.description }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Статистика -->
          <div class="grid grid-cols-2 gap-4">
            <div class="bg-gray-50 rounded-xl p-4 text-center">
              <div class="text-2xl font-bold text-orange mb-1">30+</div>
              <div class="text-sm text-gray-600">довольных клиентов</div>
            </div>
            <div class="bg-gray-50 rounded-xl p-4 text-center">
              <div class="text-2xl font-bold text-orange mb-1">1 год</div>
              <div class="text-sm text-gray-600">гарантия на работу</div>
            </div>
          </div>

          <!-- Кнопка заказа -->
          <div class="pt-4">
            <button
              @click="scrollToOrderForm"
              class="btn btn-primary w-full text-lg py-4 group relative overflow-hidden"
            >
              <span
                class="relative z-10 flex items-center justify-center space-x-3"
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
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
                <span>Заказать услугу</span>
              </span>
              <div
                class="absolute inset-0 bg-gradient-to-r from-orange to-orange-dark transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"
              ></div>
            </button>
          </div>
        </div>
      </div>

      <!-- Детализированный прайс-лист -->
      <div v-if="relatedPrices.length > 0" class="mb-20">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Подробный прайс-лист
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            Прозрачное ценообразование без скрытых платежей
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="price in relatedPrices"
            :key="price.id"
            class="card group hover-lift p-6"
          >
            <div class="flex items-start justify-between mb-4">
              <h3 class="text-lg font-bold text-gray-900">{{ price.title }}</h3>
              <div class="badge badge-orange text-lg font-bold">
                {{ price.price }} ₽
              </div>
            </div>
            <p class="text-gray-600 mb-6">{{ price.description }}</p>
            <button
              @click="scrollToOrderForm"
              class="btn btn-outline w-full border-orange text-orange hover:bg-orange hover:text-white"
            >
              Заказать услугу
            </button>
          </div>
        </div>
      </div>

      <!-- Дополнительная информация -->
      <div
        class="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 md:p-12 mb-20"
      >
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 class="text-3xl font-bold text-gray-900 mb-6">
              Как мы работаем
            </h3>
            <div class="space-y-6">
              <div
                v-for="(step, index) in workflowSteps"
                :key="index"
                class="flex items-start space-x-4"
              >
                <div
                  class="w-12 h-12 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-md"
                >
                  <span class="text-2xl font-bold text-orange">{{
                    index + 1
                  }}</span>
                </div>
                <div>
                  <h4 class="text-lg font-semibold text-gray-900 mb-2">
                    {{ step.title }}
                  </h4>
                  <p class="text-gray-600">{{ step.description }}</p>
                </div>
              </div>
            </div>
          </div>
          <div class="relative">
            <div class="bg-white rounded-2xl p-6 shadow-xl">
              <div class="flex items-center space-x-3 mb-6">
                <div
                  class="w-12 h-12 bg-orange/10 rounded-xl flex items-center justify-center"
                >
                  <svg
                    class="w-6 h-6 text-orange"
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
                <div>
                  <h4 class="text-xl font-bold text-gray-900">
                    Нужна консультация?
                  </h4>
                  <p class="text-gray-600">Позвоните нам прямо сейчас</p>
                </div>
              </div>
              <a
                :href="`tel:+79142305507`"
                class="btn btn-primary w-full text-lg py-4 mb-4"
              >
                +7‒914‒230‒55-07
              </a>
              <p class="text-center text-gray-500 text-sm">
                Звонок бесплатный • Работаем с 8:00 до 22:00
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Форма заказа услуги -->
      <ApplicationForm
        ref="orderFormRef"
        :title="`Заказать услугу: ${service.title}`"
        :description="`Заполните форму для заказа услуги «${service.title}». Мы перезвоним вам в течение 15 минут.`"
        :preselected-service="service.title"
        :show-service-select="false"
        :comment-placeholder="`Опишите вашу задачу для услуги «${service.title}»...`"
        section-id="order-service-form"
        @success="handleOrderSuccess"
      />

      <!-- Кнопка возврата -->
      <!-- Кнопка возврата -->
      <div class="text-center pt-12">
        <router-link
          to="/services"
          class="inline-flex items-center space-x-2 px-8 py-3 bg-white/50 backdrop-blur-sm border border-white/20 text-gray-800 hover:text-gray-900 hover:bg-white/80 hover:shadow-lg rounded-xl transition-all duration-300 group"
        >
          <svg
            class="w-5 h-5 transform group-hover:-translate-x-1 transition-transform"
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
          <span class="font-medium">Вернуться ко всем услугам</span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, computed } from "vue";
import { useRoute } from "vue-router";
import { servicesAPI, pricesAPI } from "@/services/api";
import ApplicationForm from "@/components/ApplicationForm.vue";

const route = useRoute();
const service = ref(null);
const prices = ref([]);
const loading = ref(true);
const orderFormRef = ref();

const getImageUrl = (imagePath) => {
  if (!imagePath) return "/uploads/default-service.jpg";
  return imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
};

const handleImageError = (event) => {
  event.target.src =
    "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80";
};

const loadData = async () => {
  loading.value = true;
  try {
    service.value = await servicesAPI.getByUrl(route.params.url);
    prices.value = await pricesAPI.getAll();
  } catch (error) {
    console.error("Ошибка загрузки данных:", error);
  } finally {
    loading.value = false;
  }
};

const relatedPrices = computed(() => {
  if (!service.value || !prices.value.length) return [];
  return prices.value.filter((price) => price.service_id === service.value.id);
});

// Преимущества для разных услуг
const getServiceBenefits = (serviceTitle) => {
  const benefits = {
    "Установка техники": [
      {
        title: "Профессиональный монтаж",
        description: "Все работы выполняют сертифицированные мастера",
      },
      {
        title: "Гарантия на установку",
        description: "1 год гарантии на все работы",
      },
      {
        title: "Бесплатная консультация",
        description: "Поможем выбрать оптимальное место установки",
      },
    ],
    Сантехника: [
      {
        title: "Современное оборудование",
        description: "Используем профессиональный инструмент",
      },
      {
        title: "Чистая работа",
        description: "После нас не нужно делать уборку",
      },
      { title: "Экстренный вызов", description: "Выезд в течение 60 минут" },
    ],
    Электрика: [
      { title: "Безопасность", description: "Строгое соблюдение ПУЭ и ПТЭЭП" },
      {
        title: "Качественные материалы",
        description: "Используем только сертифицированные компоненты",
      },
      {
        title: "Аккуратный монтаж",
        description: "Все провода укладываем в кабель-каналы",
      },
    ],
    "Сборка мебели": [
      {
        title: "Без повреждений",
        description: "Собираем мебель без царапин и сколов",
      },
      {
        title: "Проверка комплектности",
        description: "Проверим все детали перед сборкой",
      },
      {
        title: "Регулировка фурнитуры",
        description: "Настроим все механизмы для плавной работы",
      },
    ],
    "Мелкий бытовой ремонт": [
      {
        title: "Многозадачность",
        description: "Решаем несколько задач за один визит",
      },
      {
        title: "Экономия времени",
        description: "Не нужно искать разных специалистов",
      },
      {
        title: "Фиксированная цена",
        description: "Стоимость согласовываем до начала работ",
      },
    ],
  };

  return (
    benefits[serviceTitle] || [
      {
        title: "Профессиональные мастера",
        description: "Все работы выполняют опытные специалисты",
      },
      {
        title: "Качественные материалы",
        description: "Используем только проверенные компоненты",
      },
      {
        title: "Гарантия на работу",
        description: "1 год гарантии на все виды работ",
      },
    ]
  );
};

// Этапы работы
const workflowSteps = [
  {
    title: "Заявка или звонок",
    description: "Вы оставляете заявку на сайте или звоните нам по телефону",
  },
  {
    title: "Консультация мастера",
    description: "Наш специалист уточняет детали и согласовывает время выезда",
  },
  {
    title: "Выезд и оценка",
    description:
      "Мастер приезжает, оценивает объем работ и называет точную стоимость",
  },
  {
    title: "Выполнение работы",
    description:
      "После согласования цены мастер приступает к выполнению задачи",
  },
  {
    title: "Прием работы",
    description: "Вы проверяете качество работы и оплачиваете услугу",
  },
  {
    title: "Гарантия",
    description: "Предоставляем гарантию 1 год на все выполненные работы",
  },
];

const scrollToOrderForm = () => {
  if (orderFormRef.value) {
    orderFormRef.value.scrollToForm();
  }
};

const orderSpecificPrice = (price) => {
  if (orderFormRef.value) {
    // Устанавливаем комментарий с выбранной позицией прайса
    orderFormRef.value.form.commentary = `Хочу заказать: ${price.title}. ${price.description}`;
    orderFormRef.value.form.service_title = service.value.title;
    orderFormRef.value.scrollToForm();
  }
};

const handleOrderSuccess = (formData) => {
  console.log("Услуга заказана:", formData);
  // Можно добавить аналитику или уведомление
};

onMounted(() => {
  loadData();
});

watch(
  () => route.params.url,
  () => {
    loadData();
  }
);
</script>

<style scoped>
.aspect-w-16 {
  position: relative;
  padding-bottom: 75%; /* 16:12 = 75% */
}

.aspect-w-16 > * {
  position: absolute;
  height: 100%;
  width: 100%;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
}
</style>
