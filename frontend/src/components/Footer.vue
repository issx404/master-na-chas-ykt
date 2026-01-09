<template>
  <footer class="bg-gray-900 text-white pt-12 pb-6 mt-auto">
    <div class="container-custom">
      <!-- Основное содержимое футера -->
      <div
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-10"
      >
        <!-- Блок о компании -->
        <div class="space-y-4">
          <div class="flex items-center space-x-3">
            <div>
              <h3 class="text-xl font-bold text-white">Мастер на час</h3>
              <p class="text-orange text-sm">Якутск</p>
            </div>
          </div>
          <p class="text-gray-300 leading-relaxed">
            Качественные бытовые услуги с гарантией. Работаем быстро,
            профессионально и с заботой о клиентах.
          </p>
          <div class="flex space-x-3 pt-2">
            <a
              v-if="contacts.telegram"
              :href="contacts.telegram"
              target="_blank"
              class="w-10 h-10 bg-gray-800 hover:bg-blue-500 rounded-full flex items-center justify-center transition-colors group"
              aria-label="Telegram"
            >
              <svg
                width="70px"
                height="70px"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M24 12C24 18.6274 18.6274 24 12 24C5.37258 24 0 18.6274 0 12C0 5.37258 5.37258 0 12 0C18.6274 0 24 5.37258 24 12ZM12.43 8.85893C11.2629 9.3444 8.93015 10.3492 5.43191 11.8733C4.86385 12.0992 4.56628 12.3202 4.53919 12.5363C4.4934 12.9015 4.95073 13.0453 5.57349 13.2411C5.6582 13.2678 5.74598 13.2954 5.83596 13.3246C6.44866 13.5238 7.27284 13.7568 7.70131 13.766C8.08996 13.7744 8.52375 13.6142 9.00266 13.2853C12.2712 11.079 13.9584 9.96381 14.0643 9.93977C14.1391 9.92281 14.2426 9.90148 14.3128 9.96385C14.3829 10.0262 14.3761 10.1443 14.3686 10.176C14.3233 10.3691 12.5281 12.0381 11.5991 12.9018C11.3095 13.171 11.1041 13.362 11.0621 13.4056C10.968 13.5034 10.8721 13.5958 10.78 13.6846C10.2108 14.2333 9.78393 14.6448 10.8036 15.3168C11.2937 15.6397 11.6858 15.9067 12.077 16.1731C12.5042 16.4641 12.9303 16.7543 13.4816 17.1157C13.6221 17.2078 13.7562 17.3034 13.8869 17.3965C14.3841 17.751 14.8308 18.0694 15.3826 18.0186C15.7033 17.9891 16.0345 17.6876 16.2027 16.7884C16.6002 14.6632 17.3816 10.0585 17.5622 8.16098C17.5781 7.99473 17.5582 7.78197 17.5422 7.68858C17.5262 7.59518 17.4928 7.46211 17.3714 7.3636C17.2276 7.24694 17.0057 7.22234 16.9064 7.22408C16.455 7.23204 15.7626 7.47282 12.43 8.85893Z"
                    fill="#ffffff"
                  ></path>
                </g>
              </svg>
            </a>
            <a
              v-if="contacts.whatsapp"
              :href="contacts.whatsapp"
              target="_blank"
              class="w-10 h-10 bg-gray-800 hover:bg-green-500 rounded-full flex items-center justify-center transition-colors group"
              aria-label="WhatsApp"
            >
              <svg
                fill="#ffffff"
                width="70px"
                height="70px"
                viewBox="0 0 32 32"
                version="1.1"
                xmlns="http://www.w3.org/2000/svg"
                stroke="#ffffff"
              >
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  <title>whatsapp</title>
                  <path
                    d="M26.576 5.363c-2.69-2.69-6.406-4.354-10.511-4.354-8.209 0-14.865 6.655-14.865 14.865 0 2.732 0.737 5.291 2.022 7.491l-0.038-0.070-2.109 7.702 7.879-2.067c2.051 1.139 4.498 1.809 7.102 1.809h0.006c8.209-0.003 14.862-6.659 14.862-14.868 0-4.103-1.662-7.817-4.349-10.507l0 0zM16.062 28.228h-0.005c-0 0-0.001 0-0.001 0-2.319 0-4.489-0.64-6.342-1.753l0.056 0.031-0.451-0.267-4.675 1.227 1.247-4.559-0.294-0.467c-1.185-1.862-1.889-4.131-1.889-6.565 0-6.822 5.531-12.353 12.353-12.353s12.353 5.531 12.353 12.353c0 6.822-5.53 12.353-12.353 12.353h-0zM22.838 18.977c-0.371-0.186-2.197-1.083-2.537-1.208-0.341-0.124-0.589-0.185-0.837 0.187-0.246 0.371-0.958 1.207-1.175 1.455-0.216 0.249-0.434 0.279-0.805 0.094-1.15-0.466-2.138-1.087-2.997-1.852l0.010 0.009c-0.799-0.74-1.484-1.587-2.037-2.521l-0.028-0.052c-0.216-0.371-0.023-0.572 0.162-0.757 0.167-0.166 0.372-0.434 0.557-0.65 0.146-0.179 0.271-0.384 0.366-0.604l0.006-0.017c0.043-0.087 0.068-0.188 0.068-0.296 0-0.131-0.037-0.253-0.101-0.357l0.002 0.003c-0.094-0.186-0.836-2.014-1.145-2.758-0.302-0.724-0.609-0.625-0.836-0.637-0.216-0.010-0.464-0.012-0.712-0.012-0.395 0.010-0.746 0.188-0.988 0.463l-0.001 0.002c-0.802 0.761-1.3 1.834-1.3 3.023 0 0.026 0 0.053 0.001 0.079l-0-0.004c0.131 1.467 0.681 2.784 1.527 3.857l-0.012-0.015c1.604 2.379 3.742 4.282 6.251 5.564l0.094 0.043c0.548 0.248 1.25 0.513 1.968 0.74l0.149 0.041c0.442 0.14 0.951 0.221 1.479 0.221 0.303 0 0.601-0.027 0.889-0.078l-0.031 0.004c1.069-0.223 1.956-0.868 2.497-1.749l0.009-0.017c0.165-0.366 0.261-0.793 0.261-1.242 0-0.185-0.016-0.366-0.047-0.542l0.003 0.019c-0.092-0.155-0.34-0.247-0.712-0.434z"
                  ></path>
                </g>
              </svg>
            </a>
          </div>
        </div>

        <!-- Контакты -->
        <div class="space-y-5">
          <h4 class="text-lg font-semibold text-white relative pb-2">
            <span
              class="bg-gradient-to-r from-orange to-orange-dark bg-clip-text text-transparent"
            >
              Контакты
            </span>
            <div
              class="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-orange to-orange-dark"
            ></div>
          </h4>

          <div class="space-y-4">
            <div v-if="contacts.phone" class="flex items-start space-x-3 group">
              <div
                class="w-9 h-9 bg-orange/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-orange/20 transition-colors"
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
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <div>
                <a
                  :href="`tel:${contacts.phone.replace(/[^0-9+]/g, '')}`"
                  class="text-lg font-medium text-white hover:text-orange transition-colors block"
                >
                  {{ contacts.phone }}
                </a>
                <p class="text-gray-400 text-sm mt-1">Позвоните нам</p>
              </div>
            </div>

            <div
              v-if="contacts.address"
              class="flex items-start space-x-3 group"
            >
              <div
                class="w-9 h-9 bg-orange/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-orange/20 transition-colors"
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
              <div>
                <p class="text-gray-300">{{ contacts.address }}</p>
                <a
                  v-if="contacts.map_url"
                  :href="contacts.map_url"
                  target="_blank"
                  class="text-orange hover:text-orange-light text-sm inline-flex items-center mt-1 transition-colors"
                >
                  <span>Посмотреть на карте</span>
                  <svg
                    class="w-4 h-4 ml-1"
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
        </div>

        <!-- Услуги -->
        <div class="space-y-5">
          <h4 class="text-lg font-semibold text-white relative pb-2">
            <span
              class="bg-gradient-to-r from-orange to-orange-dark bg-clip-text text-transparent"
            >
              Услуги
            </span>
            <div
              class="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-orange to-orange-dark"
            ></div>
          </h4>

          <div class="space-y-3">
            <router-link
              to="/services"
              class="flex items-center space-x-3 group p-2 rounded-lg hover:bg-gray-800 transition-colors"
              @click="scrollToTop"
            >
              <div
                class="w-2 h-2 bg-orange rounded-full group-hover:scale-125 transition-transform"
              ></div>
              <span
                class="text-gray-300 group-hover:text-white transition-colors"
                >Все услуги</span
              >
            </router-link>

            <router-link
              to="/contact"
              class="flex items-center space-x-3 group p-2 rounded-lg hover:bg-gray-800 transition-colors"
              @click="scrollToTop"
            >
              <div
                class="w-2 h-2 bg-orange rounded-full group-hover:scale-125 transition-transform"
              ></div>
              <span
                class="text-gray-300 group-hover:text-white transition-colors"
                >О нас</span
              >
            </router-link>

            <!-- <div
              class="flex items-center space-x-3 group p-2 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <div
                class="w-2 h-2 bg-orange rounded-full group-hover:scale-125 transition-transform"
              ></div>
              <span
                class="text-gray-300 group-hover:text-white transition-colors"
                >Вызов мастера</span
              >
            </div>

            <div
              class="flex items-center space-x-3 group p-2 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <div
                class="w-2 h-2 bg-orange rounded-full group-hover:scale-125 transition-transform"
              ></div>
              <span
                class="text-gray-300 group-hover:text-white transition-colors"
                >Консультация</span
              >
            </div> -->
          </div>
        </div>

        <!-- Быстрые ссылки -->
        <div class="space-y-5">
          <h4 class="text-lg font-semibold text-white relative pb-2">
            <span
              class="bg-gradient-to-r from-orange to-orange-dark bg-clip-text text-transparent"
            >
              Быстрые ссылки
            </span>
            <div
              class="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-orange to-orange-dark"
            ></div>
          </h4>

          <div class="space-y-3">
            <router-link
              to="/"
              class="flex items-center space-x-3 group p-2 rounded-lg hover:bg-gray-800 transition-colors"
              @click="scrollToTop"
            >
              <svg
                class="w-5 h-5 text-gray-400 group-hover:text-orange transition-colors"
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
              <span
                class="text-gray-300 group-hover:text-white transition-colors"
                >Главная</span
              >
            </router-link>

            <router-link
              to="/services"
              class="flex items-center space-x-3 group p-2 rounded-lg hover:bg-gray-800 transition-colors"
              @click="scrollToTop"
            >
              <svg
                class="w-5 h-5 text-gray-400 group-hover:text-orange transition-colors"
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
              <span
                class="text-gray-300 group-hover:text-white transition-colors"
                >Услуги</span
              >
            </router-link>

            <router-link
              to="/contact"
              class="flex items-center space-x-3 group p-2 rounded-lg hover:bg-gray-800 transition-colors"
              @click="scrollToTop"
            >
              <svg
                class="w-5 h-5 text-gray-400 group-hover:text-orange transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              <span
                class="text-gray-300 group-hover:text-white transition-colors"
                >Контакты</span
              >
            </router-link>

            <router-link
              to="/admin/login"
              class="flex items-center space-x-3 group p-2 rounded-lg hover:bg-gray-800 transition-colors"
              @click="scrollToTop"
            >
              <svg
                class="w-5 h-5 text-gray-400 group-hover:text-orange transition-colors"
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
              <span
                class="text-gray-300 group-hover:text-white transition-colors"
                >Вход для админа</span
              >
            </router-link>
          </div>
        </div>
      </div>

      <!-- Разделитель -->
      <div class="border-t border-gray-800 my-8"></div>

      <!-- Нижняя часть футера -->
      <div
        class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
      >
        <!-- Копирайт -->
        <div class="text-gray-400 text-sm text-center md:text-left">
          <p>© {{ currentYear }} Мастер на час. Все права защищены.</p>
          <p class="mt-1">Бытовые услуги в Якутске и пригороде</p>
        </div>

        <!-- Дополнительные ссылки -->
        <!-- <div class="flex items-center space-x-6">
          <router-link
            to="/privacy"
            class="text-gray-400 hover:text-orange text-sm transition-colors"
            @click="scrollToTop"
          >
            Политика конфиденциальности
          </router-link>
          <router-link
            to="/terms"
            class="text-gray-400 hover:text-orange text-sm transition-colors"
            @click="scrollToTop"
          >
            Условия использования
          </router-link>
        </div> -->

        <!-- Кнопка "Наверх" -->
        <button
          @click="scrollToTop"
          class="w-10 h-10 bg-gray-800 hover:bg-orange rounded-full flex items-center justify-center transition-colors group"
          aria-label="Наверх"
        >
          <svg
            class="w-5 h-5 text-gray-400 group-hover:text-white transition-colors"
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
    </div>
  </footer>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { contactsAPI } from "@/services/api";

const contacts = ref({
  phone: "",
  telegram: "",
  whatsapp: "",
  address: "",
  map_url: "",
});

const currentYear = new Date().getFullYear();

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

onMounted(async () => {
  try {
    const data = await contactsAPI.get();
    if (data && data.length > 0) {
      contacts.value = data[0];
    }
  } catch (error) {
    console.error("Ошибка загрузки контактов:", error);
    // Заглушка для разработки
    contacts.value = {
      phone: "+7‒914‒230‒55-07",
      telegram: "https://t.me/+79142305507",
      whatsapp: "https://wa.me/79142305507",
      address: "Гимеин м-н, 9-й бокс, Сайсарский округ, Якутск, 677010",
      map_url: "https://2gis.ru/yakutsk/firm/70000001096894140",
    };
  }
});
</script>

<style scoped>
/* Все стили теперь в Tailwind */
</style>
