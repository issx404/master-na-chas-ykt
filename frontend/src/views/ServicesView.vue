<template>
  <div class="services-page">
    <!-- Hero секция -->
    <section
      class="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white overflow-hidden"
    >
      <!-- Фоновые элементы -->
      <div class="absolute inset-0">
        <div
          class="absolute top-0 left-0 w-96 h-96 bg-orange/5 rounded-full blur-3xl"
        ></div>
        <div
          class="absolute bottom-0 right-0 w-64 h-64 bg-orange/10 rounded-full blur-3xl"
        ></div>
      </div>

      <div class="relative container-custom py-20 md:py-28">
        <div class="max-w-4xl mx-auto text-center animate-fade-in">
          <div
            class="inline-flex items-center px-4 py-2 rounded-full bg-orange/10 text-orange text-sm font-semibold mb-6"
          >
            <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path
                fill-rule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clip-rule="evenodd"
              />
            </svg>
            Большое разнообразие видов услуг
          </div>

          <h1
            class="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          >
            <span class="block">Мастер на час</span>
            <span class="text-gradient-orange">Наши услуги</span>
          </h1>

          <p
            class="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Полный спектр профессиональных бытовых услуг для вашего дома и офиса
          </p>

          <!-- Фильтры категорий -->
          <div class="flex flex-wrap justify-center gap-3 mb-8">
            <button
              v-for="category in serviceCategories"
              :key="category.id"
              @click="filterByCategory(category.id)"
              :class="[
                'px-4 py-2 rounded-full text-sm font-medium transition-all duration-300',
                activeCategory === category.id
                  ? 'bg-orange text-white shadow-lg'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20',
              ]"
            >
              {{ category.name }}
            </button>
          </div>

          <!-- Статистика -->
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            <div class="bg-white/5 backdrop-blur-sm rounded-xl p-4 text-center">
              <div class="text-2xl md:text-3xl font-bold text-white mb-1">
                {{ services.length }}
              </div>
              <div class="text-gray-400 text-sm">Видов услуг</div>
            </div>
            <div class="bg-white/5 backdrop-blur-sm rounded-xl p-4 text-center">
              <div class="text-2xl md:text-3xl font-bold text-white mb-1">
                60+
              </div>
              <div class="text-gray-400 text-sm">
                Довольных клиентов в месяц
              </div>
            </div>
            <div class="bg-white/5 backdrop-blur-sm rounded-xl p-4 text-center">
              <div class="text-2xl md:text-3xl font-bold text-white mb-1">
                1 год
              </div>
              <div class="text-gray-400 text-sm">Гарантия на работы</div>
            </div>
            <div class="bg-white/5 backdrop-blur-sm rounded-xl p-4 text-center">
              <div class="text-2xl md:text-3xl font-bold text-white mb-1">
                24/7
              </div>
              <div class="text-gray-400 text-sm">Принимаем заявки</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Декоративная волна -->
      <!-- <div class="absolute bottom-0 left-0 right-0">
        <svg
          class="w-full h-12 text-white"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            opacity=".25"
            fill="currentColor"
          />
          <path
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35,6.36,119.13-6.25,32-10.63,60.58-28.69,89-45.68,23-13.58,46.36-27.3,68-43.93,18-13.86,34-30,50-46.29V0Z"
            opacity=".5"
            fill="currentColor"
          />
          <path
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
            fill="currentColor"
          />
        </svg>
      </div> -->
    </section>

    <!-- Секция услуг -->
    <section class="py-16 md:py-24 bg-white">
      <div class="container-custom">
        <!-- Заголовок -->
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Все услуги
            <span class="text-gradient-orange">в одном месте</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            Выберите нужную услугу для просмотра подробной информации
          </p>
        </div>

        <!-- Загрузка -->
        <div v-if="loading" class="flex justify-center py-20">
          <div
            class="animate-spin rounded-full h-12 w-12 border-b-2 border-orange"
          ></div>
        </div>

        <!-- Пустое состояние -->
        <div v-else-if="services.length === 0" class="text-center py-20">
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
          <h3 class="text-2xl font-bold text-gray-900 mb-2">
            Услуги временно недоступны
          </h3>
          <p class="text-gray-600">Попробуйте обновить страницу позже</p>
        </div>

        <!-- Сетка услуг -->
        <div
          v-else
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <div
            v-for="service in filteredServices"
            :key="service.id"
            class="card group hover-scale overflow-hidden"
          >
            <!-- Изображение услуги -->
            <div class="relative overflow-hidden">
              <div
                class="h-48 bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse"
                v-if="!service.image_url"
              ></div>
              <img
                :src="getImageUrl(service.image_url)"
                :alt="service.title"
                class="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                @error="handleImageError"
              />
              <!-- Бейдж цены -->
              <div class="absolute top-4 right-4">
                <span
                  class="badge badge-orange bg-white/90 backdrop-blur-sm shadow-lg"
                >
                  от {{ service.main_price }} ₽
                </span>
              </div>
              <!-- Бейдж категории -->
              <div class="absolute top-4 left-4">
                <span
                  class="badge bg-gray-900/80 backdrop-blur-sm text-white text-xs"
                >
                  {{ getServiceCategory(service.title) }}
                </span>
              </div>
            </div>

            <!-- Контент карточки -->
            <div class="p-6">
              <div class="flex items-start justify-between mb-4">
                <h3
                  class="text-xl font-bold text-gray-900 group-hover:text-orange transition-colors"
                >
                  {{ service.title }}
                </h3>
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
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
              </div>

              <p class="text-gray-600 mb-6 line-clamp-3">
                {{ service.description }}
              </p>

              <!-- Особенности -->
              <div class="flex flex-wrap gap-2 mb-6">
                <span
                  v-for="(feature, index) in getServiceFeatures(service.title)"
                  :key="index"
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange/10 text-orange"
                >
                  <svg
                    class="w-3 h-3 mr-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  {{ feature }}
                </span>
              </div>

              <!-- Кнопка "Подробнее" -->
              <div
                class="flex items-center justify-end pt-4 border-t border-gray-100"
              >
                <router-link
                  :to="`/services/${service.url}`"
                  class="text-orange hover:text-orange-dark font-semibold inline-flex items-center group/link"
                >
                  <span>Подробнее</span>
                  <svg
                    class="w-4 h-4 ml-2 transform group-hover/link:translate-x-1 transition-transform"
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
                </router-link>
              </div>
            </div>
          </div>
        </div>

        <!-- Кнопка "Показать все" -->
        <div
          v-if="
            activeCategory !== 'all' &&
            filteredServices.length < services.length
          "
          class="text-center mt-12"
        >
          <button
            @click="resetFilter"
            class="btn btn-outline border-gray-300 text-gray-700 hover:bg-gray-100 px-8"
          >
            Показать все услуги ({{ services.length }})
          </button>
        </div>
      </div>
    </section>

    <!-- Детальный прайс-лист -->
    <section
      v-if="prices.length > 0"
      class="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white"
    >
      <div class="container-custom">
        <div class="text-center mb-16">
          <div
            class="inline-flex items-center px-4 py-2 rounded-full bg-orange/10 text-orange text-sm font-semibold mb-4"
          >
            Прозрачные цены
          </div>
          <h2 class="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Подробный прайс-лист
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            Фиксированные цены без скрытых платежей и комиссий
          </p>
        </div>

        <!-- Таблица прайсов -->
        <div class="card overflow-hidden">
          <!-- Заголовок таблицы -->
          <div class="bg-gradient-to-r from-orange to-orange-dark px-6 py-4">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div class="text-white font-semibold">Услуга</div>
              <div class="text-white font-semibold">Описание</div>
              <div class="text-white font-semibold text-right">Цена</div>
            </div>
          </div>

          <!-- Строки таблицы -->
          <div class="divide-y divide-gray-100">
            <div
              v-for="price in prices"
              :key="price.id"
              class="px-6 py-4 hover:bg-gray-50 transition-colors cursor-pointer group"
            >
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <!-- Название услуги -->
                <div class="flex items-center">
                  <div
                    class="w-8 h-8 bg-orange/10 rounded-lg flex items-center justify-center mr-3 group-hover:bg-orange/20 transition-colors"
                  >
                    <svg
                      class="w-4 h-4 text-orange"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      />
                    </svg>
                  </div>
                  <div>
                    <div
                      class="font-medium text-gray-900 group-hover:text-orange transition-colors"
                    >
                      {{ price.title }}
                    </div>
                    <div class="text-sm text-gray-500">
                      {{ getServiceNameById(price.service_id) }}
                    </div>
                  </div>
                </div>

                <!-- Описание -->
                <div class="text-gray-600">
                  {{ price.description || "Без описания" }}
                </div>

                <!-- Цена -->
                <div class="text-right">
                  <div class="text-2xl font-bold text-gradient-orange">
                    {{ price.price }} ₽
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Примечание -->
        <div class="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div class="flex items-start">
            <svg
              class="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fill-rule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clip-rule="evenodd"
              />
            </svg>
            <div class="text-blue-700 text-sm">
              <strong>Важно:</strong> Указанные цены являются ориентировочными.
              Точная стоимость определяется мастером после оценки объема работ
              на месте. Выезд мастера для оценки - бесплатно!
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA секция -->
    <section
      class="py-16 md:py-24 bg-gradient-to-r from-gray-900 to-gray-800 text-white"
    >
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <h2 class="text-3xl md:text-5xl font-bold mb-6">
            Не нашли нужную услугу?
            <span class="text-gradient-orange">Мы поможем!</span>
          </h2>
          <p class="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Перейдите на страницу конкретной услуги для получения детальной
            информации и контактов
          </p>
          <div class="flex justify-center">
            <router-link
              to="/contact"
              class="btn btn-primary text-lg px-8 py-4"
            >
              <span class="flex items-center justify-center space-x-2">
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
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <span>Контакты</span>
              </span>
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { servicesAPI, pricesAPI } from "@/services/api";

const services = ref([]);
const prices = ref([]);
const loading = ref(true);
const activeCategory = ref("all");

// Категории услуг
const serviceCategories = [
  { id: "all", name: "Все услуги" },
  { id: "technique", name: "Установка техники" },
  { id: "plumbing", name: "Сантехника" },
  { id: "electric", name: "Электрика" },
  { id: "furniture", name: "Сборка мебели" },
  { id: "repair", name: "Ремонт" },
];

const getImageUrl = (imagePath) => {
  if (!imagePath) return "/uploads/default-service.jpg";
  return imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
};

const handleImageError = (event) => {
  event.target.src =
    "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80";
};

// Определение категории по названию услуги
const getServiceCategory = (title) => {
  const lowerTitle = title.toLowerCase();
  if (
    lowerTitle.includes("техник") ||
    lowerTitle.includes("стирал") ||
    lowerTitle.includes("посудомой")
  ) {
    return "Установка техники";
  } else if (
    lowerTitle.includes("сантех") ||
    lowerTitle.includes("водопровод") ||
    lowerTitle.includes("унитаз")
  ) {
    return "Сантехника";
  } else if (
    lowerTitle.includes("электр") ||
    lowerTitle.includes("розетк") ||
    lowerTitle.includes("проводк")
  ) {
    return "Электрика";
  } else if (
    lowerTitle.includes("мебел") ||
    lowerTitle.includes("шкаф") ||
    lowerTitle.includes("сборк")
  ) {
    return "Сборка мебели";
  } else if (
    lowerTitle.includes("ремонт") ||
    lowerTitle.includes("установк") ||
    lowerTitle.includes("монтаж")
  ) {
    return "Ремонт";
  }
  return "Общие услуги";
};

// Фильтрация услуг по категории
const filteredServices = computed(() => {
  if (activeCategory.value === "all") {
    return services.value;
  }

  return services.value.filter((service) => {
    const category = getServiceCategory(service.title).toLowerCase();
    const activeCat = serviceCategories
      .find((cat) => cat.id === activeCategory.value)
      ?.name.toLowerCase();
    return (
      category.includes(activeCat) ||
      service.title.toLowerCase().includes(activeCat)
    );
  });
});

// Фильтр по категории
const filterByCategory = (categoryId) => {
  activeCategory.value = categoryId;

  // Прокрутка к услугам после фильтрации
  setTimeout(() => {
    const servicesSection = document.querySelector(".grid.grid-cols-1");
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, 100);
};

// Сброс фильтра
const resetFilter = () => {
  activeCategory.value = "all";
};

// Получение названия услуги по ID
const getServiceNameById = (serviceId) => {
  const service = services.value.find((s) => s.id === serviceId);
  return service ? service.title : "Неизвестная услуга";
};

// Особенности для разных услуг
const getServiceFeatures = (title) => {
  const features = {
    "Установка техники": [
      "Гарантия 1 год",
      "Профессиональный монтаж",
      "Настройка оборудования",
    ],
    Сантехника: ["Без протечек", "Чистая работа", "Современные материалы"],
    Электрика: [
      "Безопасность",
      "Сертифицированные материалы",
      "Аккуратный монтаж",
    ],
    "Сборка мебели": [
      "Без повреждений",
      "Проверка комплектности",
      "Регулировка фурнитуры",
    ],
    "Мелкий бытовой ремонт": [
      "Многозадачность",
      "Экономия времени",
      "Фиксированная цена",
    ],
  };

  for (const [key, value] of Object.entries(features)) {
    if (title.toLowerCase().includes(key.toLowerCase())) {
      return value;
    }
  }

  return [
    "Профессиональные мастера",
    "Качественные материалы",
    "Гарантия на работу",
  ];
};

// Загрузка данных
onMounted(async () => {
  try {
    services.value = await servicesAPI.getAll();
    prices.value = await pricesAPI.getAll();
  } catch (error) {
    console.error("Ошибка загрузки данных:", error);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
