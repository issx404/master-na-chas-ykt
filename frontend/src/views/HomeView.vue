<template>
  <div class="home">
    <!-- Hero Section - Современный дизайн -->
    <section
      class="relative overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 text-white"
    >
      <!-- Фоновые элементы -->
      <div class="absolute inset-0">
        <div
          class="absolute top-0 right-0 w-64 h-64 bg-orange/10 rounded-full blur-3xl"
        ></div>
        <div
          class="absolute bottom-0 left-0 w-96 h-96 bg-orange/5 rounded-full blur-3xl"
        ></div>
      </div>

      <div class="relative container-custom py-24 md:py-32">
        <div class="max-w-4xl mx-auto text-center animate-fade-in">
          <!-- Бейдж -->
          <div
            class="inline-flex items-center px-4 py-2 rounded-full bg-orange/10 text-orange text-sm font-semibold mb-6"
          >
            <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path
                fill-rule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clip-rule="evenodd"
              />
            </svg>
            <span>Более 500 довольных клиентов в Якутске</span>
          </div>

          <!-- Заголовок с градиентом -->
          <h1
            class="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          >
            <span class="block">Мастер на час</span>
            <span class="text-gradient-orange">в Якутске</span>
          </h1>

          <!-- Описание -->
          <p
            class="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Качественные бытовые услуги: профессиональный ремонт, установка
            техники и решение любых домашних задач
          </p>

          <!-- Кнопки действий -->
          <div class="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <router-link
              to="/services"
              class="btn btn-primary text-lg px-8 py-4 group relative overflow-hidden"
            >
              <span
                class="relative z-10 flex items-center justify-center space-x-2"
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
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                  />
                </svg>
                <span>Наши услуги</span>
              </span>
              <div
                class="absolute inset-0 bg-gradient-to-r from-orange to-orange-dark transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"
              ></div>
            </router-link>

            <router-link
              to="/contact"
              class="btn btn-white text-lg px-8 py-4 group relative overflow-hidden"
            >
              <span
                class="relative z-10 flex items-center justify-center space-x-2"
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
                <span>Заказать выезд</span>
              </span>
              <div
                class="absolute inset-0 bg-gradient-to-r from-gray-100 to-gray-200 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"
              ></div>
            </router-link>
          </div>

          <!-- Преимущества -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div
              class="bg-white/5 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/10 transition-all duration-300 hover-lift"
            >
              <div
                class="w-12 h-12 bg-orange/10 rounded-lg flex items-center justify-center mx-auto mb-3"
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
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 class="font-semibold mb-1">Выезд за 60 минут</h3>
              <p class="text-gray-400 text-sm">Работаем без выходных</p>
            </div>

            <div
              class="bg-white/5 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/10 transition-all duration-300 hover-lift"
            >
              <div
                class="w-12 h-12 bg-orange/10 rounded-lg flex items-center justify-center mx-auto mb-3"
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
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 class="font-semibold mb-1">Гарантия 1 год</h3>
              <p class="text-gray-400 text-sm">На все виды работ</p>
            </div>

            <div
              class="bg-white/5 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-white/10 transition-all duration-300 hover-lift"
            >
              <div
                class="w-12 h-12 bg-orange/10 rounded-lg flex items-center justify-center mx-auto mb-3"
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
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <h3 class="font-semibold mb-1">Безопасно</h3>
              <p class="text-gray-400 text-sm">Официальный договор</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Декоративная волна -->
      <!-- <div class="absolute bottom-0 left-0 right-0">
        <svg
          class="w-full h-16 text-white"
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

    <!-- Услуги -->
    <section class="py-20 bg-gray-50">
      <div class="container-custom">
        <div class="text-center mb-16">
          <div
            class="inline-flex items-center px-4 py-2 rounded-full bg-orange/10 text-orange text-sm font-semibold mb-4"
          >
            Наши услуги
          </div>
          <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Что мы делаем
            <span class="text-gradient-orange">для вас</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            Полный спектр бытовых услуг от профессиональных мастеров
          </p>
        </div>

        <!-- Карточки услуг -->
        <div v-if="loadingServices" class="flex justify-center py-20">
          <div
            class="animate-spin rounded-full h-12 w-12 border-b-2 border-orange"
          ></div>
        </div>

        <div
          v-else
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <div
            v-for="service in services"
            :key="service.id"
            class="card group hover-scale overflow-hidden"
          >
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
              <div class="absolute top-4 right-4">
                <span class="badge badge-orange bg-white/90 backdrop-blur-sm">
                  от {{ service.main_price }} ₽
                </span>
              </div>
            </div>

            <div class="p-6">
              <h3
                class="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange transition-colors"
              >
                {{ service.title }}
              </h3>
              <p class="text-gray-600 mb-4 line-clamp-2">
                {{ service.description }}
              </p>

              <div class="flex items-center justify-between mt-6">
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

                <button
                  @click="scrollToApplication(service.title)"
                  class="btn btn-primary text-sm px-4 py-2"
                >
                  Заказать
                </button>
              </div>
            </div>
          </div>
        </div>

        <div
          v-if="services.length === 0 && !loadingServices"
          class="text-center py-12"
        >
          <div class="w-24 h-24 mx-auto mb-6 text-gray-300">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1"
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
              />
            </svg>
          </div>
          <h3 class="text-xl font-semibold text-gray-700 mb-2">
            Услуги временно недоступны
          </h3>
          <p class="text-gray-500">Попробуйте обновить страницу позже</p>
        </div>

        <div class="text-center mt-12">
          <router-link
            to="/services"
            class="btn btn-outline border-orange text-orange hover:bg-orange hover:text-white px-8"
          >
            <span class="flex items-center space-x-2">
              <span>Все услуги</span>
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
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </span>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Форма заявки -->
    <ApplicationForm
      title="Оставить заявку"
      description="Заполните форму и мы перезвоним вам в течение 15 минут"
      :show-service-select="true"
      @success="handleFormSuccess"
    />

    <!-- Отзывы -->
    <section class="py-20 bg-white">
      <div class="container-custom">
        <div class="text-center mb-16">
          <div
            class="inline-flex items-center px-4 py-2 rounded-full bg-orange/10 text-orange text-sm font-semibold mb-4"
          >
            Отзывы клиентов
          </div>
          <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Что говорят
            <span class="text-gradient-orange">наши клиенты</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            Более 500 довольных клиентов доверили нам свои дома
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="card hover-lift p-8">
            <div class="flex items-center mb-6">
              <div class="flex -space-x-2">
                <div
                  class="w-10 h-10 rounded-full bg-gradient-to-br from-orange to-orange-dark"
                ></div>
                <div
                  class="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600"
                ></div>
              </div>
              <div class="ml-4">
                <div class="flex text-orange mb-1">
                  <svg
                    v-for="i in 5"
                    :key="i"
                    class="w-4 h-4 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path
                      d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                    />
                  </svg>
                </div>
                <h4 class="font-semibold text-gray-900">саина васильева</h4>
              </div>
            </div>
            <p class="text-gray-600 italic mb-6">
              Хороший парень👍🏻Выручил перед Новым годом 🙌🏻
            </p>
            <div class="text-sm text-gray-500">31.12.2025</div>
          </div>

          <div class="card hover-lift p-8">
            <div class="flex items-center mb-6">
              <div class="flex -space-x-2">
                <div
                  class="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-green-600"
                ></div>
                <div
                  class="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-600"
                ></div>
              </div>
              <div class="ml-4">
                <div class="flex text-orange mb-1">
                  <svg
                    v-for="i in 5"
                    :key="i"
                    class="w-4 h-4 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path
                      d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                    />
                  </svg>
                </div>
                <h4 class="font-semibold text-gray-900">Надежда Неустроева</h4>
              </div>
            </div>
            <p class="text-gray-600 italic mb-6">
              Хочу оставить отзыв о сборщиках мебели Евгении и Егора. Они очень
              хорошие специалисты! Быстро и качественно собрали мой кухонный
              гарнитур. Всё сделали четко и ясно, видно, что у них большой опыт.
              Рекомендую их всем!
            </p>
            <div class="text-sm text-gray-500">29.12.2025</div>
          </div>

          <div class="card hover-lift p-8">
            <div class="flex items-center mb-6">
              <div class="flex -space-x-2">
                <div
                  class="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-pink-600"
                ></div>
                <div
                  class="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-600"
                ></div>
              </div>
              <div class="ml-4">
                <div class="flex text-orange mb-1">
                  <svg
                    v-for="i in 5"
                    :key="i"
                    class="w-4 h-4 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path
                      d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                    />
                  </svg>
                </div>
                <h4 class="font-semibold text-gray-900">Алкивиад Данилов</h4>
              </div>
            </div>
            <p class="text-gray-600 italic mb-6">
              Отличная работа!!! Евгению большое спасибо, МАХТАЛ!!!!!! Мне
              повезло с мастером на все руки. Сделал все, мебель, сантехнику,
              электрику, мелкие работы. Все подсказал, более того сделал все,
              что я не знал. Вы, большой МОЛОДЕЦ!!! Огромное спасибо!!!
            </p>
            <div class="text-sm text-gray-500">29.12.2025</div>
          </div>
        </div>

        <div class="text-center mt-12">
          <a
            href="https://2gis.ru/yakutsk/firm/70000001096894140/tab/reviews?m=129.676543%2C62.010113%2F16"
            target="_blank"
            class="btn btn-primary px-8"
            rel="noopener
            noreferrer"
          >
            <span class="flex items-center space-x-2">
              <span>Посмотреть все отзывы в 2ГИС</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { servicesAPI, applicationsAPI } from "@/services/api";
import ApplicationForm from "@/components/ApplicationForm.vue";

const services = ref([]);
const loadingServices = ref(true);
const loading = ref(false);
const successMessage = ref("");
const errorMessage = ref("");

const form = ref({
  client: "",
  phone: "",
  address: "",
  service_title: "",
  commentary: "",
});

const getImageUrl = (imagePath) => {
  if (!imagePath) return "/uploads/default-service.jpg";
  return imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
};

const handleImageError = (event) => {
  event.target.src =
    "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80";
};

const scrollToApplication = (serviceTitle = "") => {
  if (serviceTitle) {
    form.value.service_title = serviceTitle;
  }
  const element = document.getElementById("application-form");
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

onMounted(async () => {
  try {
    services.value = await servicesAPI.getAll();
  } catch (error) {
    console.error("Ошибка загрузки услуг:", error);
  } finally {
    loadingServices.value = false;
  }
});

const submitApplication = async () => {
  loading.value = true;
  successMessage.value = "";
  errorMessage.value = "";

  try {
    await applicationsAPI.create(form.value);
    successMessage.value =
      "✅ Заявка успешно отправлена! Мы свяжемся с вами в течение 15 минут.";

    // Очистка формы
    form.value = {
      client: "",
      phone: "",
      address: "",
      service_title: "",
      commentary: "",
    };

    // Автоскрытие успешного сообщения через 5 секунд
    setTimeout(() => {
      successMessage.value = "";
    }, 5000);
  } catch (error) {
    errorMessage.value =
      "❌ Ошибка при отправке заявки. Попробуйте позже или позвоните нам.";
    console.error("Ошибка отправки заявки:", error);
  } finally {
    loading.value = false;
  }
};

const handleFormSuccess = (formData) => {
  console.log("Форма успешно отправлена:", formData);
  // Можно добавить дополнительную логику
};
</script>

<style scoped>
/* Все стили теперь в Tailwind, но можем добавить кастомные */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
