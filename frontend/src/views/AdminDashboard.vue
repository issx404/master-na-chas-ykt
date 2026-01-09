<template>
  <div class="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
    <!-- Header -->
    <header
      class="sticky top-0 z-40 bg-white/90 backdrop-blur-sm border-b border-gray-200"
    >
      <div class="container-custom">
        <div class="flex items-center justify-between py-4">
          <div class="flex items-center space-x-4">
            <div
              class="w-10 h-10 bg-gradient-to-br from-orange to-orange-dark rounded-xl flex items-center justify-center"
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
            <div>
              <h1 class="text-2xl font-bold text-gray-900">Админ-панель</h1>
              <p class="text-sm text-gray-500">Управление сайтом</p>
            </div>
          </div>

          <div class="flex items-center space-x-6">
            <div class="flex items-center space-x-3">
              <div
                class="w-8 h-8 bg-gradient-to-br from-orange to-orange-dark rounded-full flex items-center justify-center text-white font-semibold"
              >
                {{ auth.state.user?.username?.charAt(0).toUpperCase() }}
              </div>
              <div class="hidden md:block">
                <p class="font-medium text-gray-900">
                  {{ auth.state.user?.username }}
                </p>
                <p class="text-xs text-gray-500">Администратор</p>
              </div>
            </div>
            <button
              @click="handleLogout"
              class="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-orange hover:bg-gray-100 rounded-lg transition-colors"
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
              <span class="hidden md:inline">Выйти</span>
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="container-custom py-8">
      <!-- Если не админ -->
      <div v-if="!auth.isAdmin()" class="text-center py-20">
        <div
          class="w-20 h-20 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center"
        >
          <svg
            class="w-10 h-10 text-red-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L3.332 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
        </div>
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Доступ запрещен</h2>
        <p class="text-gray-600 max-w-md mx-auto mb-8">
          У вас недостаточно прав для доступа к административной панели.
          Обратитесь к главному администратору для получения доступа.
        </p>
        <router-link
          to="/"
          class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange to-orange-dark text-white font-medium rounded-xl hover:shadow-lg transition-all"
        >
          Вернуться на сайт
        </router-link>
      </div>

      <!-- Если админ -->
      <div v-else>
        <!-- Навигация -->
        <div class="mb-8">
          <div class="flex flex-wrap gap-2 md:gap-4">
            <button
              v-for="section in sections"
              :key="section.id"
              @click="activeSection = section.id"
              :class="[
                'flex items-center space-x-2 px-4 py-3 rounded-xl transition-all duration-200',
                activeSection === section.id
                  ? 'bg-gradient-to-r from-orange to-orange-dark text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 hover:shadow-md border border-gray-200',
              ]"
            >
              <component :is="section.icon" class="w-5 h-5" />
              <span class="font-medium">{{ section.name }}</span>
              <span
                v-if="getSectionCount(section.id) > 0"
                class="ml-2 px-2 py-1 text-xs rounded-full bg-white/20"
              >
                {{ getSectionCount(section.id) }}
              </span>
            </button>
          </div>
        </div>

        <!-- Контент секций -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Основной контент -->
          <div class="lg:col-span-2">
            <!-- Услуги -->
            <transition
              enter-active-class="transition-all duration-300 ease-out"
              enter-from-class="opacity-0 transform -translate-y-4"
              enter-to-class="opacity-100 transform translate-y-0"
              leave-active-class="transition-all duration-200 ease-in"
              leave-from-class="opacity-100"
              leave-to-class="opacity-0"
            >
              <div v-if="activeSection === 'services'" class="space-y-8">
                <!-- Заголовок -->
                <div class="flex items-center justify-between">
                  <div>
                    <h2 class="text-2xl font-bold text-gray-900">
                      Управление услугами
                    </h2>
                    <p class="text-gray-500">
                      Добавляйте и редактируйте услуги
                    </p>
                  </div>
                  <button
                    @click="openServiceModal()"
                    class="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-orange to-orange-dark text-white rounded-xl hover:shadow-lg transition-all"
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
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                    <span>Добавить услугу</span>
                  </button>
                </div>

                <!-- Список услуг -->
                <div v-if="loadingServices" class="space-y-4">
                  <div
                    v-for="i in 3"
                    :key="i"
                    class="h-32 bg-gray-200 rounded-xl animate-pulse"
                  ></div>
                </div>

                <div
                  v-else-if="services.length === 0"
                  class="text-center py-12 bg-white rounded-2xl border border-gray-200"
                >
                  <svg
                    class="w-16 h-16 text-gray-300 mx-auto mb-4"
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
                  <h3 class="text-lg font-medium text-gray-900 mb-2">
                    Нет услуг
                  </h3>
                  <p class="text-gray-500 mb-4">
                    Добавьте первую услугу, чтобы начать
                  </p>
                  <button
                    @click="openServiceModal()"
                    class="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-orange to-orange-dark text-white rounded-xl hover:shadow-lg transition-all"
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
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                    <span>Добавить услугу</span>
                  </button>
                </div>

                <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div
                    v-for="service in services"
                    :key="service.id"
                    class="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300"
                  >
                    <div class="relative h-48 overflow-hidden">
                      <img
                        :src="getImageUrl(service.image_url)"
                        :alt="service.title"
                        class="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                      <div class="absolute top-4 right-4">
                        <span
                          class="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-gray-900 shadow-sm"
                        >
                          {{ service.main_price }} ₽
                        </span>
                      </div>
                    </div>
                    <div class="p-6">
                      <h3 class="text-xl font-bold text-gray-900 mb-2">
                        {{ service.title }}
                      </h3>
                      <p class="text-gray-600 mb-4 line-clamp-2">
                        {{ service.description }}
                      </p>
                      <div class="flex items-center justify-between">
                        <div class="text-sm text-gray-500">
                          <div class="font-mono">{{ service.url }}</div>
                          <div>ID: {{ service.id }}</div>
                        </div>
                        <div class="flex items-center space-x-2">
                          <button
                            @click="openServiceModal(service)"
                            class="p-2 text-gray-500 hover:text-orange hover:bg-orange/10 rounded-lg transition-colors"
                            title="Редактировать"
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
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                              />
                            </svg>
                          </button>
                          <button
                            @click="deleteService(service.url)"
                            class="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            title="Удалить"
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
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </transition>

            <!-- Цены -->
            <transition
              enter-active-class="transition-all duration-300 ease-out"
              enter-from-class="opacity-0 transform -translate-y-4"
              enter-to-class="opacity-100 transform translate-y-0"
              leave-active-class="transition-all duration-200 ease-in"
              leave-from-class="opacity-100"
              leave-to-class="opacity-0"
            >
              <div v-if="activeSection === 'prices'" class="space-y-8">
                <!-- Заголовок -->
                <div class="flex items-center justify-between">
                  <div>
                    <h2 class="text-2xl font-bold text-gray-900">
                      Управление ценами
                    </h2>
                    <p class="text-gray-500">
                      Добавляйте и редактируйте позиции цен
                    </p>
                  </div>
                  <button
                    @click="openPriceModal()"
                    class="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-orange to-orange-dark text-white rounded-xl hover:shadow-lg transition-all"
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
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                    <span>Добавить позицию</span>
                  </button>
                </div>

                <!-- Список цен -->
                <div v-if="loadingPrices" class="space-y-4">
                  <div
                    v-for="i in 3"
                    :key="i"
                    class="h-24 bg-gray-200 rounded-xl animate-pulse"
                  ></div>
                </div>

                <div
                  v-else-if="prices.length === 0"
                  class="text-center py-12 bg-white rounded-2xl border border-gray-200"
                >
                  <svg
                    class="w-16 h-16 text-gray-300 mx-auto mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <h3 class="text-lg font-medium text-gray-900 mb-2">
                    Нет позиций
                  </h3>
                  <p class="text-gray-500 mb-4">
                    Добавьте первую позицию прайса
                  </p>
                  <button
                    @click="openPriceModal()"
                    class="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-orange to-orange-dark text-white rounded-xl hover:shadow-lg transition-all"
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
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                    <span>Добавить позицию</span>
                  </button>
                </div>

                <div v-else class="space-y-4">
                  <div
                    v-for="price in prices"
                    :key="price.id"
                    class="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-xl transition-all duration-300"
                  >
                    <div class="flex items-start justify-between">
                      <div class="flex-1">
                        <div class="flex items-center space-x-3 mb-2">
                          <h3 class="text-lg font-bold text-gray-900">
                            {{ price.title }}
                          </h3>
                          <span
                            class="px-3 py-1 bg-orange/10 text-orange rounded-full text-sm font-medium"
                          >
                            {{ price.price }} ₽
                          </span>
                        </div>
                        <p class="text-gray-600 mb-3">
                          {{ price.description }}
                        </p>
                        <div
                          class="flex items-center space-x-4 text-sm text-gray-500"
                        >
                          <span class="flex items-center space-x-1">
                            <svg
                              class="w-4 h-4"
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
                            <span>{{ getServiceName(price.service_id) }}</span>
                          </span>
                          <span class="text-xs text-gray-400"
                            >ID: {{ price.id }}</span
                          >
                        </div>
                      </div>
                      <div class="flex items-center space-x-2 ml-4">
                        <button
                          @click="openPriceModal(price)"
                          class="p-2 text-gray-500 hover:text-orange hover:bg-orange/10 rounded-lg transition-colors"
                          title="Редактировать"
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
                              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                            />
                          </svg>
                        </button>
                        <button
                          @click="deletePrice(price.id)"
                          class="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="Удалить"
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
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </transition>

            <!-- Заявки (без изменений) -->
            <transition
              enter-active-class="transition-all duration-300 ease-out"
              enter-from-class="opacity-0 transform -translate-y-4"
              enter-to-class="opacity-100 transform translate-y-0"
              leave-active-class="transition-all duration-200 ease-in"
              leave-from-class="opacity-100"
              leave-to-class="opacity-0"
            >
              <div v-if="activeSection === 'applications'" class="space-y-8">
                <!-- Заголовок -->
                <div class="flex items-center justify-between">
                  <div>
                    <h2 class="text-2xl font-bold text-gray-900">
                      Заявки от клиентов
                    </h2>
                    <p class="text-gray-500">
                      Управление заявками и их статусами
                    </p>
                  </div>
                  <div class="flex items-center space-x-4">
                    <div class="flex items-center space-x-2">
                      <div class="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span class="text-sm text-gray-600"
                        >Новые ({{ newApplications.length }})</span
                      >
                    </div>
                    <div class="flex items-center space-x-2">
                      <div class="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span class="text-sm text-gray-600"
                        >Выполненные ({{ completedApplications.length }})</span
                      >
                    </div>
                  </div>
                </div>

                <!-- Список заявок -->
                <div v-if="loadingApplications" class="space-y-4">
                  <div
                    v-for="i in 3"
                    :key="i"
                    class="h-32 bg-gray-200 rounded-xl animate-pulse"
                  ></div>
                </div>

                <div
                  v-else-if="applications.length === 0"
                  class="text-center py-12 bg-white rounded-2xl border border-gray-200"
                >
                  <svg
                    class="w-16 h-16 text-gray-300 mx-auto mb-4"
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
                  <h3 class="text-lg font-medium text-gray-900 mb-2">
                    Нет заявок
                  </h3>
                  <p class="text-gray-500">Новые заявки появятся здесь</p>
                </div>

                <div v-else class="space-y-6">
                  <!-- Новые заявки -->
                  <div v-if="newApplications.length > 0" class="space-y-4">
                    <h3
                      class="text-lg font-semibold text-gray-900 flex items-center space-x-2"
                    >
                      <div class="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span>Новые заявки</span>
                    </h3>
                    <div class="grid grid-cols-1 gap-4">
                      <div
                        v-for="app in newApplications"
                        :key="app.id"
                        class="bg-white rounded-2xl border border-blue-100 hover:border-blue-200 p-6 hover:shadow-xl transition-all duration-300"
                      >
                        <div class="flex items-start justify-between mb-4">
                          <div>
                            <div class="flex items-center space-x-3 mb-2">
                              <h4 class="text-lg font-bold text-gray-900">
                                {{ app.client }}
                              </h4>
                              <span
                                class="px-3 py-1 bg-blue-500 text-white rounded-full text-xs font-medium"
                              >
                                #{{ app.id }}
                              </span>
                            </div>
                            <div
                              class="flex items-center space-x-4 text-sm text-gray-500 mb-2"
                            >
                              <a
                                :href="`tel:${app.phone}`"
                                class="flex items-center space-x-1 hover:text-orange transition-colors"
                              >
                                <svg
                                  class="w-4 h-4"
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
                                <span>{{ app.phone }}</span>
                              </a>
                              <span class="flex items-center space-x-1">
                                <svg
                                  class="w-4 h-4"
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
                                <span>{{ app.address }}</span>
                              </span>
                            </div>
                          </div>
                          <span class="text-sm text-gray-500">{{
                            formatDateShort(app.created_at)
                          }}</span>
                        </div>

                        <div class="mb-4">
                          <p class="text-gray-700 mb-2" v-if="app.commentary">
                            {{ app.commentary }}
                          </p>
                          <div
                            v-if="app.service_title"
                            class="inline-flex items-center px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                          >
                            {{ app.service_title }}
                          </div>
                        </div>

                        <div class="flex items-center justify-between">
                          <div class="flex items-center space-x-2">
                            <button
                              @click="markAsCompleted(app.id)"
                              class="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors"
                            >
                              <svg
                                class="w-4 h-4"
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
                              <span>Выполнено</span>
                            </button>
                          </div>
                          <button
                            @click="deleteApplication(app.id)"
                            class="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            title="Удалить"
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
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Выполненные заявки -->
                  <div
                    v-if="completedApplications.length > 0"
                    class="space-y-4"
                  >
                    <h3
                      class="text-lg font-semibold text-gray-900 flex items-center space-x-2"
                    >
                      <div class="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span>Выполненные заявки</span>
                    </h3>
                    <div class="grid grid-cols-1 gap-4">
                      <div
                        v-for="app in completedApplications"
                        :key="app.id"
                        class="bg-white rounded-2xl border border-green-100 hover:border-green-200 p-6 hover:shadow-xl transition-all duration-300"
                      >
                        <div class="flex items-start justify-between mb-4">
                          <div>
                            <div class="flex items-center space-x-3 mb-2">
                              <h4 class="text-lg font-bold text-gray-900">
                                {{ app.client }}
                              </h4>
                              <span
                                class="px-3 py-1 bg-green-500 text-white rounded-full text-xs font-medium"
                              >
                                #{{ app.id }}
                              </span>
                            </div>
                            <div
                              class="flex items-center space-x-4 text-sm text-gray-500 mb-2"
                            >
                              <a
                                :href="`tel:${app.phone}`"
                                class="flex items-center space-x-1 hover:text-orange transition-colors"
                              >
                                <svg
                                  class="w-4 h-4"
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
                                <span>{{ app.phone }}</span>
                              </a>
                              <span class="flex items-center space-x-1">
                                <svg
                                  class="w-4 h-4"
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
                                <span>{{ app.address }}</span>
                              </span>
                            </div>
                          </div>
                          <span class="text-sm text-gray-500">{{
                            formatDateShort(app.created_at)
                          }}</span>
                        </div>

                        <div class="mb-4">
                          <p class="text-gray-700 mb-2" v-if="app.commentary">
                            {{ app.commentary }}
                          </p>
                          <div
                            v-if="app.service_title"
                            class="inline-flex items-center px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                          >
                            {{ app.service_title }}
                          </div>
                        </div>

                        <div class="flex items-center justify-end">
                          <button
                            @click="deleteApplication(app.id)"
                            class="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            title="Удалить"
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
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </transition>

            <!-- Контакты (без изменений) -->
            <transition
              enter-active-class="transition-all duration-300 ease-out"
              enter-from-class="opacity-0 transform -translate-y-4"
              enter-to-class="opacity-100 transform translate-y-0"
              leave-active-class="transition-all duration-200 ease-in"
              leave-from-class="opacity-100"
              leave-to-class="opacity-0"
            >
              <div v-if="activeSection === 'contacts'" class="space-y-8">
                <!-- Заголовок -->
                <div class="flex items-center justify-between">
                  <div>
                    <h2 class="text-2xl font-bold text-gray-900">
                      Контакты компании
                    </h2>
                    <p class="text-gray-500">
                      Управление контактной информацией
                    </p>
                  </div>
                </div>

                <!-- Форма контактов -->
                <div v-if="loadingContacts" class="space-y-4">
                  <div class="h-96 bg-gray-200 rounded-2xl animate-pulse"></div>
                </div>

                <div
                  v-else
                  class="bg-white rounded-2xl border border-gray-200 p-8"
                >
                  <form
                    @submit.prevent="
                      contacts.length > 0 ? updateContact() : addContact()
                    "
                    class="space-y-6"
                  >
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div class="space-y-2">
                        <label class="block text-sm font-medium text-gray-700"
                          >Телефон *</label
                        >
                        <input
                          v-model="contactForm.phone"
                          type="text"
                          placeholder="+7‒914‒230‒55-07"
                          required
                          class="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange/20 focus:border-orange transition-all duration-200"
                        />
                      </div>

                      <div class="space-y-2">
                        <label class="block text-sm font-medium text-gray-700"
                          >Telegram</label
                        >
                        <input
                          v-model="contactForm.telegram"
                          type="url"
                          placeholder="https://t.me/+79142305507"
                          class="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange/20 focus:border-orange transition-all duration-200"
                        />
                      </div>

                      <div class="space-y-2">
                        <label class="block text-sm font-medium text-gray-700"
                          >WhatsApp</label
                        >
                        <input
                          v-model="contactForm.whatsapp"
                          type="url"
                          placeholder="https://wa.me/79142305507"
                          class="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange/20 focus:border-orange transition-all duration-200"
                        />
                      </div>

                      <div class="space-y-2">
                        <label class="block text-sm font-medium text-gray-700"
                          >Ссылка на карту</label
                        >
                        <input
                          v-model="contactForm.map_url"
                          type="url"
                          placeholder="https://2gis.ru/yakutsk/firm/..."
                          class="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange/20 focus:border-orange transition-all duration-200"
                        />
                      </div>
                    </div>

                    <div class="space-y-2">
                      <label class="block text-sm font-medium text-gray-700"
                        >Адрес *</label
                      >
                      <textarea
                        v-model="contactForm.address"
                        placeholder="Гимеин м-н, 9-й бокс, Сайсарский округ, Якутск, 677010"
                        rows="3"
                        required
                        class="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange/20 focus:border-orange transition-all duration-200 resize-none"
                      ></textarea>
                    </div>

                    <div class="pt-6 border-t border-gray-200">
                      <button
                        type="submit"
                        :disabled="updatingContact || addingContact"
                        class="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-orange to-orange-dark text-white font-medium rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <svg
                          v-if="updatingContact || addingContact"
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
                        <svg
                          v-else
                          class="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
                          />
                        </svg>
                        <span>{{
                          contacts.length > 0
                            ? "Обновить контакты"
                            : "Добавить контакты"
                        }}</span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </transition>
          </div>

          <!-- Сайдбар с информацией -->
          <div class="lg:col-span-1">
            <div class="sticky top-24 space-y-8">
              <!-- Статистика -->
              <div class="bg-white rounded-2xl border border-gray-200 p-6">
                <h3 class="text-lg font-bold text-gray-900 mb-6">Статистика</h3>
                <div class="space-y-4">
                  <div class="flex items-center justify-between">
                    <span class="text-gray-600">Всего услуг</span>
                    <span class="font-bold text-gray-900">{{
                      services.length
                    }}</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-gray-600">Позиций в прайсе</span>
                    <span class="font-bold text-gray-900">{{
                      prices.length
                    }}</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-gray-600">Новых заявок</span>
                    <span class="font-bold text-blue-500">{{
                      newApplications.length
                    }}</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-gray-600">Выполненных</span>
                    <span class="font-bold text-green-500">{{
                      completedApplications.length
                    }}</span>
                  </div>
                </div>
              </div>

              <!-- Быстрые действия -->
              <div class="bg-white rounded-2xl border border-gray-200 p-6">
                <h3 class="text-lg font-bold text-gray-900 mb-6">
                  Быстрые действия
                </h3>
                <div class="space-y-3">
                  <button
                    @click="goToChangePassword"
                    class="flex items-center space-x-3 w-full p-3 text-left hover:bg-gray-50 rounded-xl transition-colors"
                  >
                    <div
                      class="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center"
                    >
                      <svg
                        class="w-5 h-5 text-red-500"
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
                      <p class="text-sm font-medium text-gray-900">
                        Сменить пароль
                      </p>
                      <p class="text-xs text-gray-500">
                        Обновить пароль администратора
                      </p>
                    </div>
                  </button>

                  <button
                    @click="openServiceModal()"
                    class="flex items-center space-x-3 w-full p-3 text-left hover:bg-gray-50 rounded-xl transition-colors"
                  >
                    <div
                      class="w-10 h-10 bg-orange/10 rounded-lg flex items-center justify-center"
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
                          d="M12 4v16m8-8H4"
                        />
                      </svg>
                    </div>
                    <div>
                      <p class="font-medium text-gray-900">Добавить услугу</p>
                      <p class="text-sm text-gray-500">Создать новую услугу</p>
                    </div>
                  </button>
                  <button
                    @click="openPriceModal()"
                    class="flex items-center space-x-3 w-full p-3 text-left hover:bg-gray-50 rounded-xl transition-colors"
                  >
                    <div
                      class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center"
                    >
                      <svg
                        class="w-5 h-5 text-blue-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p class="font-medium text-gray-900">Добавить цену</p>
                      <p class="text-sm text-gray-500">
                        Добавить позицию в прайс
                      </p>
                    </div>
                  </button>
                  <button
                    @click="refreshData"
                    class="flex items-center space-x-3 w-full p-3 text-left hover:bg-gray-50 rounded-xl transition-colors"
                  >
                    <div
                      class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center"
                    >
                      <svg
                        class="w-5 h-5 text-green-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                        />
                      </svg>
                    </div>
                    <div>
                      <p class="font-medium text-gray-900">Обновить данные</p>
                      <p class="text-sm text-gray-500">
                        Загрузить свежие данные
                      </p>
                    </div>
                  </button>
                </div>
              </div>

              <!-- Последние заявки -->
              <div
                v-if="applications.length > 0"
                class="bg-white rounded-2xl border border-gray-200 p-6"
              >
                <h3 class="text-lg font-bold text-gray-900 mb-6">
                  Последние заявки
                </h3>
                <div class="space-y-4">
                  <div
                    v-for="app in recentApplications"
                    :key="app.id"
                    class="p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
                    @click="activeSection = 'applications'"
                  >
                    <div class="flex items-center justify-between mb-2">
                      <span class="font-medium text-gray-900">{{
                        app.client
                      }}</span>
                      <span
                        :class="[
                          'px-2 py-1 text-xs rounded-full',
                          app.status === 0
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-green-100 text-green-800',
                        ]"
                      >
                        {{ app.status === 0 ? "Новая" : "Выполнена" }}
                      </span>
                    </div>
                    <p
                      class="text-sm text-gray-600 truncate"
                      v-if="app.service_title"
                    >
                      {{ app.service_title }}
                    </p>
                    <p class="text-xs text-gray-500">
                      {{ formatDateShort(app.created_at) }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Модалки -->
    <!-- Модалка услуги (добавление/редактирование) -->
    <div
      v-if="showServiceModal"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <div
        class="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div class="sticky top-0 bg-white border-b border-gray-200 p-6">
          <div class="flex items-center justify-between">
            <h3 class="text-xl font-bold text-gray-900">
              {{
                editingService
                  ? "Редактирование услуги"
                  : "Добавить новую услугу"
              }}
            </h3>
            <button
              @click="closeServiceModal"
              class="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg
                class="w-5 h-5 text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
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
        </div>

        <div class="p-6">
          <form
            @submit.prevent="editingService ? updateService() : addService()"
            class="space-y-6"
          >
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-2">
                <label class="block text-sm font-medium text-gray-700"
                  >URL (латиницей) *</label
                >
                <input
                  v-model="serviceForm.url"
                  type="text"
                  placeholder="tehnika"
                  required
                  class="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange/20 focus:border-orange transition-all duration-200"
                  :disabled="editingService"
                />
                <p v-if="editingService" class="text-xs text-gray-500">
                  URL нельзя изменить после создания
                </p>
              </div>
              <div class="space-y-2">
                <label class="block text-sm font-medium text-gray-700"
                  >Название услуги *</label
                >
                <input
                  v-model="serviceForm.title"
                  type="text"
                  placeholder="Установка техники"
                  required
                  class="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange/20 focus:border-orange transition-all duration-200"
                />
              </div>
              <div class="space-y-2">
                <label class="block text-sm font-medium text-gray-700"
                  >Цена *</label
                >
                <input
                  v-model="serviceForm.main_price"
                  type="number"
                  placeholder="1994"
                  required
                  class="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange/20 focus:border-orange transition-all duration-200"
                />
              </div>
            </div>

            <div class="space-y-2">
              <label class="block text-sm font-medium text-gray-700"
                >Описание услуги *</label
              >
              <textarea
                v-model="serviceForm.description"
                placeholder="Стиральные машины, посудомойки, духовые шкафы..."
                rows="4"
                required
                class="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange/20 focus:border-orange transition-all duration-200 resize-none"
              ></textarea>
            </div>

            <div class="space-y-2">
              <label class="block text-sm font-medium text-gray-700">
                Изображение
                {{
                  editingService ? "(оставьте пустым, чтобы не менять)" : "*"
                }}
              </label>
              <div
                class="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-orange transition-colors"
              >
                <input
                  type="file"
                  @change="handleImageUpload"
                  accept="image/*"
                  class="hidden"
                  id="service-image"
                  :required="!editingService"
                />
                <label for="service-image" class="cursor-pointer">
                  <div
                    v-if="!imagePreview && !serviceForm.image_url"
                    class="space-y-4"
                  >
                    <svg
                      class="w-12 h-12 text-gray-400 mx-auto"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <div>
                      <p class="font-medium text-gray-900">
                        Загрузите изображение
                      </p>
                      <p class="text-sm text-gray-500">PNG, JPG, JPEG до 5MB</p>
                    </div>
                  </div>
                  <div v-else class="space-y-4">
                    <img
                      :src="imagePreview || getImageUrl(serviceForm.image_url)"
                      alt="Превью"
                      class="w-32 h-32 object-cover rounded-xl mx-auto"
                    />
                    <p class="text-sm text-gray-500">
                      Нажмите для
                      {{ imagePreview ? "изменения" : "загрузки нового" }}
                    </p>
                  </div>
                </label>
              </div>
              <p
                v-if="editingService && serviceForm.image_url"
                class="text-xs text-gray-500 mt-2"
              >
                Текущее изображение:
                {{ serviceForm.image_url.split("/").pop() }}
              </p>
            </div>

            <div
              class="pt-6 border-t border-gray-200 flex justify-end space-x-4"
            >
              <button
                type="button"
                @click="closeServiceModal"
                class="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors"
              >
                Отмена
              </button>
              <button
                type="submit"
                :disabled="addingService || updatingService"
                class="px-6 py-3 bg-gradient-to-r from-orange to-orange-dark text-white font-medium rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span
                  v-if="addingService || updatingService"
                  class="flex items-center space-x-2"
                >
                  <svg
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
                  <span>{{
                    editingService ? "Сохранение..." : "Добавление..."
                  }}</span>
                </span>
                <span v-else>{{
                  editingService ? "Сохранить изменения" : "Добавить услугу"
                }}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Модалка цены (добавление/редактирование) -->
    <div
      v-if="showPriceModal"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <div
        class="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div class="sticky top-0 bg-white border-b border-gray-200 p-6">
          <div class="flex items-center justify-between">
            <h3 class="text-xl font-bold text-gray-900">
              {{
                editingPrice
                  ? "Редактирование позиции"
                  : "Добавить позицию в прайс"
              }}
            </h3>
            <button
              @click="closePriceModal"
              class="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg
                class="w-5 h-5 text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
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
        </div>

        <div class="p-6">
          <form
            @submit.prevent="editingPrice ? updatePrice() : addPrice()"
            class="space-y-6"
          >
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-2">
                <label class="block text-sm font-medium text-gray-700"
                  >Услуга *</label
                >
                <select
                  v-model="priceForm.service_id"
                  required
                  class="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange/20 focus:border-orange transition-all duration-200"
                >
                  <option value="">Выберите услугу</option>
                  <option
                    v-for="service in services"
                    :key="service.id"
                    :value="service.id"
                  >
                    {{ service.title }}
                  </option>
                </select>
              </div>
              <div class="space-y-2">
                <label class="block text-sm font-medium text-gray-700"
                  >Название позиции *</label
                >
                <input
                  v-model="priceForm.title"
                  type="text"
                  placeholder="Монтаж плинтуса"
                  required
                  class="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange/20 focus:border-orange transition-all duration-200"
                />
              </div>
              <div class="space-y-2">
                <label class="block text-sm font-medium text-gray-700"
                  >Цена *</label
                >
                <input
                  v-model="priceForm.price"
                  type="number"
                  placeholder="1000"
                  required
                  class="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange/20 focus:border-orange transition-all duration-200"
                />
              </div>
            </div>

            <div class="space-y-2">
              <label class="block text-sm font-medium text-gray-700"
                >Описание</label
              >
              <textarea
                v-model="priceForm.description"
                placeholder="Легко и быстро!"
                rows="3"
                class="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange/20 focus:border-orange transition-all duration-200 resize-none"
              ></textarea>
            </div>

            <div
              class="pt-6 border-t border-gray-200 flex justify-end space-x-4"
            >
              <button
                type="button"
                @click="closePriceModal"
                class="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors"
              >
                Отмена
              </button>
              <button
                type="submit"
                :disabled="addingPrice || updatingPrice"
                class="px-6 py-3 bg-gradient-to-r from-orange to-orange-dark text-white font-medium rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span
                  v-if="addingPrice || updatingPrice"
                  class="flex items-center space-x-2"
                >
                  <svg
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
                  <span>{{
                    editingPrice ? "Сохранение..." : "Добавление..."
                  }}</span>
                </span>
                <span v-else>{{
                  editingPrice ? "Сохранить изменения" : "Добавить позицию"
                }}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import {
  servicesAPI,
  pricesAPI,
  applicationsAPI,
  contactsAPI,
} from "@/services/api";

const router = useRouter();
const auth = useAuthStore();

// Иконки для секций
const ServicesIcon = {
  template: `
    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
    </svg>
  `,
};

const PricesIcon = {
  template: `
    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  `,
};

const ApplicationsIcon = {
  template: `
    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  `,
};

const ContactsIcon = {
  template: `
    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  `,
};

// Секции навигации
const sections = [
  { id: "services", name: "Услуги", icon: ServicesIcon },
  { id: "prices", name: "Цены", icon: PricesIcon },
  { id: "applications", name: "Заявки", icon: ApplicationsIcon },
  { id: "contacts", name: "Контакты", icon: ContactsIcon },
];

// Состояние активной секции
const activeSection = ref("services");

const goToChangePassword = () => {
  router.push("/admin/change-password");
};

// Данные
const services = ref([]);
const prices = ref([]);
const applications = ref([]);
const contacts = ref([]);

// Флаги загрузки
const loadingServices = ref(false);
const loadingPrices = ref(false);
const loadingApplications = ref(false);
const loadingContacts = ref(false);

// Модалки
const showServiceModal = ref(false);
const showPriceModal = ref(false);

// Режимы редактирования
const editingService = ref(false);
const editingPrice = ref(false);

// Формы
const serviceForm = ref({
  id: null,
  url: "",
  title: "",
  description: "",
  main_price: "",
  image: null,
  image_url: "",
});

const priceForm = ref({
  id: null,
  service_id: "",
  title: "",
  description: "",
  price: "",
});

const contactForm = ref({
  phone: "",
  telegram: "",
  whatsapp: "",
  address: "",
  map_url: "",
});

// Флаги операций
const addingService = ref(false);
const updatingService = ref(false);
const addingPrice = ref(false);
const updatingPrice = ref(false);
const addingContact = ref(false);
const updatingContact = ref(false);

const imagePreview = ref("");

// Computed свойства
const newApplications = computed(() => {
  return applications.value.filter((app) => app.status === 0);
});

const completedApplications = computed(() => {
  return applications.value.filter((app) => app.status === 1);
});

const recentApplications = computed(() => {
  return [...applications.value]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 5);
});

const getSectionCount = (sectionId) => {
  switch (sectionId) {
    case "services":
      return services.value.length;
    case "prices":
      return prices.value.length;
    case "applications":
      return applications.value.length;
    case "contacts":
      return contacts.value.length;
    default:
      return 0;
  }
};

// Методы
const getImageUrl = (imagePath) => {
  if (!imagePath) return "/uploads/default-service.jpg";
  return imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
};

const getServiceName = (serviceId) => {
  const service = services.value.find((s) => s.id === serviceId);
  return service ? service.title : "Неизвестно";
};

const formatDateShort = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now - date);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 1) return "Сегодня";
  if (diffDays === 2) return "Вчера";
  if (diffDays <= 7) return `${diffDays} дней назад`;

  return date.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const handleLogout = async () => {
  await auth.logout();
  router.push("/admin/login");
};

// Управление модалками услуг
const openServiceModal = (service = null) => {
  if (service) {
    // Режим редактирования
    editingService.value = true;
    serviceForm.value = {
      id: service.id,
      url: service.url,
      title: service.title,
      description: service.description,
      main_price: service.main_price,
      image: null,
      image_url: service.image_url,
    };
    imagePreview.value = getImageUrl(service.image_url);
  } else {
    // Режим добавления
    editingService.value = false;
    serviceForm.value = {
      id: null,
      url: "",
      title: "",
      description: "",
      main_price: "",
      image: null,
      image_url: "",
    };
    imagePreview.value = "";
  }
  showServiceModal.value = true;
};

const closeServiceModal = () => {
  showServiceModal.value = false;
  editingService.value = false;
  serviceForm.value = {
    id: null,
    url: "",
    title: "",
    description: "",
    main_price: "",
    image: null,
    image_url: "",
  };
  imagePreview.value = "";
};

const handleImageUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    if (file.size > 5 * 1024 * 1024) {
      alert("Файл слишком большой. Максимальный размер 5MB");
      return;
    }
    serviceForm.value.image = file;
    imagePreview.value = URL.createObjectURL(file);
  }
};

// Управление модалками цен
const openPriceModal = (price = null) => {
  if (price) {
    // Режим редактирования
    editingPrice.value = true;
    priceForm.value = {
      id: price.id,
      service_id: price.service_id,
      title: price.title,
      description: price.description,
      price: price.price,
    };
  } else {
    // Режим добавления
    editingPrice.value = false;
    priceForm.value = {
      id: null,
      service_id: "",
      title: "",
      description: "",
      price: "",
    };
  }
  showPriceModal.value = true;
};

const closePriceModal = () => {
  showPriceModal.value = false;
  editingPrice.value = false;
  priceForm.value = {
    id: null,
    service_id: "",
    title: "",
    description: "",
    price: "",
  };
};

// CRUD операции для услуг
const addService = async () => {
  if (!serviceForm.value.image) {
    alert("Пожалуйста, загрузите изображение");
    return;
  }

  addingService.value = true;

  try {
    const formData = new FormData();
    formData.append("url", serviceForm.value.url);
    formData.append("title", serviceForm.value.title);
    formData.append("description", serviceForm.value.description);
    formData.append("main_price", serviceForm.value.main_price);
    formData.append("image", serviceForm.value.image);

    await servicesAPI.create(formData);

    closeServiceModal();
    await loadServices();

    alert("✅ Услуга успешно добавлена!");
  } catch (error) {
    console.error("Ошибка добавления услуги:", error);
    alert("❌ Ошибка при добавлении услуги");
  } finally {
    addingService.value = false;
  }
};

const updateService = async () => {
  updatingService.value = true;

  try {
    const formData = new FormData();
    formData.append("title", serviceForm.value.title);
    formData.append("description", serviceForm.value.description);
    formData.append("main_price", serviceForm.value.main_price);

    // Добавляем изображение только если оно было изменено
    if (serviceForm.value.image) {
      formData.append("image", serviceForm.value.image);
    }

    await servicesAPI.update(serviceForm.value.url, formData);

    closeServiceModal();
    await loadServices();

    alert("✅ Услуга успешно обновлена!");
  } catch (error) {
    console.error("Ошибка обновления услуги:", error);
    alert("❌ Ошибка при обновлении услуги");
  } finally {
    updatingService.value = false;
  }
};

const deleteService = async (url) => {
  if (
    !confirm(
      `Вы уверены, что хотите удалить эту услугу? Это действие нельзя отменить. Все связанные цены также будут удалены.`
    )
  )
    return;

  try {
    await servicesAPI.delete(url);
    await loadServices();
    alert("✅ Услуга удалена");
  } catch (error) {
    console.error("Ошибка удаления услуги:", error);
    alert("❌ Ошибка при удалении услуги");
  }
};

// CRUD операции для цен
const addPrice = async () => {
  addingPrice.value = true;

  try {
    await pricesAPI.create(priceForm.value);

    closePriceModal();
    await loadPrices();

    alert("✅ Позиция успешно добавлена!");
  } catch (error) {
    console.error("Ошибка добавления позиции:", error);
    alert("❌ Ошибка при добавлении позиции");
  } finally {
    addingPrice.value = false;
  }
};

const updatePrice = async () => {
  updatingPrice.value = true;

  try {
    await pricesAPI.update(priceForm.value.id, priceForm.value);

    closePriceModal();
    await loadPrices();

    alert("✅ Позиция успешно обновлена!");
  } catch (error) {
    console.error("Ошибка обновления позиции:", error);
    alert("❌ Ошибка при обновлении позиции");
  } finally {
    updatingPrice.value = false;
  }
};

const deletePrice = async (id) => {
  if (
    !confirm(
      `Вы уверены, что хотите удалить эту позицию? Это действие нельзя отменить.`
    )
  )
    return;

  try {
    await pricesAPI.delete(id);
    await loadPrices();
    alert("✅ Позиция удалена");
  } catch (error) {
    console.error("Ошибка удаления позиции:", error);
    alert("❌ Ошибка при удалении позиции");
  }
};

// Остальные методы (заявки, контакты, загрузка данных) остаются без изменений
const markAsCompleted = async (id) => {
  if (!confirm("Отметить заявку как выполненную?")) return;

  try {
    await applicationsAPI.updateStatus(id, 1);
    await loadApplications();
    alert("✅ Заявка отмечена как выполненная");
  } catch (error) {
    console.error("Ошибка обновления статуса:", error);
    alert("❌ Ошибка при обновлении статуса");
  }
};

const deleteApplication = async (id) => {
  if (
    !confirm(
      `Вы уверены, что хотите удалить эту заявку? Это действие нельзя отменить.`
    )
  )
    return;

  try {
    await applicationsAPI.delete(id);
    await loadApplications();
    alert("✅ Заявка удалена");
  } catch (error) {
    console.error("Ошибка удаления заявки:", error);
    alert("❌ Ошибка при удалении заявки");
  }
};

const addContact = async () => {
  addingContact.value = true;

  try {
    await contactsAPI.create(contactForm.value);

    await loadContacts();

    alert("✅ Контакты успешно добавлены!");
  } catch (error) {
    console.error("Ошибка добавления контактов:", error);
    alert("❌ Ошибка при добавлении контактов");
  } finally {
    addingContact.value = false;
  }
};

const updateContact = async () => {
  updatingContact.value = true;

  try {
    await contactsAPI.update(contacts.value[0].id, contactForm.value);
    alert("✅ Контакты обновлены!");
  } catch (error) {
    console.error("Ошибка обновления контактов:", error);
    alert("❌ Ошибка при обновлении контактов");
  } finally {
    updatingContact.value = false;
  }
};

// Методы загрузки данных
const loadServices = async () => {
  loadingServices.value = true;
  try {
    services.value = await servicesAPI.getAll();
  } catch (error) {
    console.error("Ошибка загрузки услуг:", error);
  } finally {
    loadingServices.value = false;
  }
};

const loadPrices = async () => {
  loadingPrices.value = true;
  try {
    prices.value = await pricesAPI.getAll();
  } catch (error) {
    console.error("Ошибка загрузки цен:", error);
  } finally {
    loadingPrices.value = false;
  }
};

const loadApplications = async () => {
  loadingApplications.value = true;
  try {
    applications.value = await applicationsAPI.getAll();
  } catch (error) {
    console.error("Ошибка загрузки заявок:", error);
  } finally {
    loadingApplications.value = false;
  }
};

const loadContacts = async () => {
  loadingContacts.value = true;
  try {
    contacts.value = await contactsAPI.get();
    if (contacts.value.length > 0) {
      contactForm.value = { ...contacts.value[0] };
    } else {
      // Сброс формы если контактов нет
      contactForm.value = {
        phone: "",
        telegram: "",
        whatsapp: "",
        address: "",
        map_url: "",
      };
    }
  } catch (error) {
    console.error("Ошибка загрузки контактов:", error);
  } finally {
    loadingContacts.value = false;
  }
};

const loadData = async () => {
  switch (activeSection.value) {
    case "services":
      await loadServices();
      break;
    case "prices":
      await loadPrices();
      // Загружаем также услуги для селекта
      if (services.value.length === 0) {
        await loadServices();
      }
      break;
    case "applications":
      await loadApplications();
      break;
    case "contacts":
      await loadContacts();
      break;
  }
};

const refreshData = async () => {
  await loadData();
};

// Наблюдение за изменением активной секции
watch(() => activeSection.value, loadData);

// Инициализация
onMounted(async () => {
  if (auth.isAdmin()) {
    await loadServices(); // Всегда загружаем услуги при монтировании
    await loadData();
  }
});
</script>

<style scoped>
.container-custom {
  @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
