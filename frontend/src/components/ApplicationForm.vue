<template>
  <section
    :id="sectionId"
    class="py-16 md:py-20 bg-gradient-to-b from-white to-gray-50"
  >
    <div class="container-custom">
      <div class="max-w-2xl mx-auto">
        <!-- Заголовок -->
        <div class="text-center mb-10">
          <div
            class="w-16 h-16 bg-gradient-to-br from-orange to-orange-dark rounded-2xl flex items-center justify-center mx-auto mb-6"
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
                d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {{ title }}
          </h2>
          <p class="text-gray-600">
            {{ description }}
          </p>
        </div>

        <!-- Форма -->
        <div class="card-glass p-8 md:p-12 shadow-2xl">
          <form @submit.prevent="submitApplication" class="space-y-6">
            <!-- Имя и телефон -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Ваше имя *
                </label>
                <input
                  v-model="form.client"
                  type="text"
                  placeholder="Иван Иванов"
                  required
                  class="form-input"
                  :class="{ 'border-red-300': errors.client }"
                  @input="clearError('client')"
                />
                <p v-if="errors.client" class="mt-1 text-sm text-red-600">
                  {{ errors.client }}
                </p>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Телефон *
                </label>
                <div class="flex items-center">
                  <!-- +7 как отдельный статический блок -->
                  <div class="flex-shrink-0 mr-2">
                    <div
                      class="px-3 py-3 bg-gray-50 border border-gray-300 border-r-0 rounded-l-xl text-gray-700 font-medium"
                    >
                      +7
                    </div>
                  </div>
                  <!-- Основное поле ввода -->
                  <div class="relative flex-1">
                    <input
                      v-model="phoneInput"
                      type="tel"
                      placeholder="999 123 45 67"
                      required
                      class="form-input w-full rounded-l-none"
                      :class="{
                        'border-red-300': errors.phone,
                        'border-green-300':
                          isPhoneValid && phoneDigits.length === 10,
                      }"
                      @input="handlePhoneInput"
                      @blur="validatePhone"
                      @focus="clearError('phone')"
                      @keydown.delete="handleDelete"
                      @keydown.backspace="handleDelete"
                    />
                    <div
                      v-if="isPhoneValid && phoneDigits.length === 10"
                      class="absolute right-3 top-1/2 transform -translate-y-1/2"
                    >
                      <svg
                        class="w-5 h-5 text-green-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fill-rule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clip-rule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
                <p v-if="errors.phone" class="mt-1 text-sm text-red-600">
                  {{ errors.phone }}
                </p>
                <p
                  v-if="isPhoneValid && phoneDigits.length === 10"
                  class="mt-1 text-sm text-green-600"
                >
                  ✓ Формат телефона верный
                </p>
                <p
                  v-else-if="phoneDigits.length > 0"
                  class="mt-1 text-sm text-gray-500"
                >
                  Осталось ввести {{ 10 - phoneDigits.length }} цифр
                </p>
              </div>
            </div>

            <!-- Остальная форма без изменений -->
            <!-- Адрес -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Адрес *
              </label>
              <input
                v-model="form.address"
                type="text"
                placeholder="Улица, дом, квартира"
                required
                class="form-input"
                :class="{ 'border-red-300': errors.address }"
                @input="clearError('address')"
              />
              <p v-if="errors.address" class="mt-1 text-sm text-red-600">
                {{ errors.address }}
              </p>
            </div>

            <!-- Услуга -->
            <div v-if="showServiceSelect">
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Выберите услугу *
              </label>
              <select
                v-model="form.service_title"
                required
                class="form-select"
                :class="{ 'border-red-300': errors.service_title }"
                @change="clearError('service_title')"
              >
                <option value="">-- Выберите услугу --</option>
                <option
                  v-for="service in services"
                  :key="service.id"
                  :value="service.title"
                >
                  {{ service.title }}
                </option>
                <option value="Другое">Консультация</option>
              </select>
              <p v-if="errors.service_title" class="mt-1 text-sm text-red-600">
                {{ errors.service_title }}
              </p>
            </div>

            <!-- Предварительно выбранная услуга (скрытое поле) -->
            <input
              v-if="preselectedService"
              v-model="form.service_title"
              type="hidden"
            />

            <!-- Комментарий -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Комментарий к заявке
              </label>
              <textarea
                v-model="form.commentary"
                :placeholder="commentPlaceholder"
                rows="4"
                class="form-input resize-none"
                :class="{ 'border-red-300': errors.commentary }"
              ></textarea>
              <p v-if="errors.commentary" class="mt-1 text-sm text-red-600">
                {{ errors.commentary }}
              </p>
            </div>

            <!-- Кнопка отправки -->
            <div class="pt-4">
              <button
                type="submit"
                :disabled="loading || !isPhoneValid"
                class="btn btn-primary w-full text-lg py-4 relative overflow-hidden group"
                :class="{ 'opacity-50 cursor-not-allowed': !isPhoneValid }"
              >
                <span
                  class="relative z-10 flex items-center justify-center space-x-2"
                >
                  <svg
                    v-if="!loading"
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
                  <svg
                    v-if="loading"
                    class="animate-spin h-6 w-6"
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
                  <span>{{ loading ? buttonLoadingText : buttonText }}</span>
                </span>
                <div
                  v-if="!loading && isPhoneValid"
                  class="absolute inset-0 bg-gradient-to-r from-orange to-orange-dark transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"
                ></div>
              </button>

              <div
                v-if="!isPhoneValid && phoneDigits.length > 0"
                class="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg"
              >
                <p class="text-sm text-yellow-700 text-center">
                  ⚠️ Введите 10 цифр номера телефона
                </p>
              </div>

              <p class="text-gray-500 text-sm text-center mt-4">
                Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
              </p>
            </div>

            <!-- Сообщения об успехе/ошибке -->
            <transition
              enter-active-class="transition-all duration-300 ease-out"
              enter-from-class="opacity-0 transform -translate-y-2"
              enter-to-class="opacity-100 transform translate-y-0"
              leave-active-class="transition-all duration-200 ease-in"
              leave-from-class="opacity-100 transform translate-y-0"
              leave-to-class="opacity-0 transform -translate-y-2"
            >
              <div
                v-if="successMessage"
                class="p-4 bg-green-50 border border-green-200 rounded-lg"
              >
                <div class="flex items-center">
                  <svg
                    class="w-5 h-5 text-green-500 mr-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  <span class="text-green-700">{{ successMessage }}</span>
                </div>
              </div>
            </transition>

            <transition
              enter-active-class="transition-all duration-300 ease-out"
              enter-from-class="opacity-0 transform -translate-y-2"
              enter-to-class="opacity-100 transform translate-y-0"
              leave-active-class="transition-all duration-200 ease-in"
              leave-from-class="opacity-100 transform translate-y-0"
              leave-to-class="opacity-0 transform -translate-y-2"
            >
              <div
                v-if="errorMessage"
                class="p-4 bg-red-50 border border-red-200 rounded-lg"
              >
                <div class="flex items-center">
                  <svg
                    class="w-5 h-5 text-red-500 mr-3"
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
                  <span class="text-red-700">{{ errorMessage }}</span>
                </div>
              </div>
            </transition>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { servicesAPI, applicationsAPI } from "@/services/api";

// Props (остается без изменений)
const props = defineProps({
  title: {
    type: String,
    default: "Оставить заявку",
  },
  description: {
    type: String,
    default: "Заполните форму и мы перезвоним вам в течение 15 минут",
  },
  buttonText: {
    type: String,
    default: "Отправить заявку",
  },
  buttonLoadingText: {
    type: String,
    default: "Отправка...",
  },
  commentPlaceholder: {
    type: String,
    default: "Опишите вашу проблему или задачу...",
  },
  showServiceSelect: {
    type: Boolean,
    default: true,
  },
  preselectedService: {
    type: String,
    default: "",
  },
  defaultService: {
    type: String,
    default: "",
  },
  sectionId: {
    type: String,
    default: "application-form",
  },
  showTitle: {
    type: Boolean,
    default: true,
  },
  compact: {
    type: Boolean,
    default: false,
  },
});

// Emits
const emit = defineEmits(["success", "error", "submit"]);

// Данные
const services = ref([]);
const loading = ref(false);
const successMessage = ref("");
const errorMessage = ref("");

// Форма
const form = reactive({
  client: "",
  phone: "", // Будет хранить полный номер: +79991234567
  address: "",
  service_title: props.defaultService || props.preselectedService || "",
  commentary: "",
});

// Ошибки валидации
const errors = reactive({
  client: "",
  phone: "",
  address: "",
  service_title: "",
  commentary: "",
});

// Валидация телефона
const isPhoneValid = ref(false);
const phoneInput = ref(""); // Что видит пользователь: "999 123 45 67"
const phoneDigits = ref(""); // Только цифры: "9991234567"

// Методы
const clearError = (field) => {
  if (errors[field]) {
    errors[field] = "";
  }
  errorMessage.value = "";
};

// Обработка ввода телефона
const handlePhoneInput = (event) => {
  const input = event.target;
  let value = input.value;

  // Сохраняем только цифры
  const digits = value.replace(/\D/g, "");
  phoneDigits.value = digits.slice(0, 10); // Максимум 10 цифр

  // Форматируем для отображения
  if (digits.length === 0) {
    phoneInput.value = "";
  } else if (digits.length <= 3) {
    phoneInput.value = digits;
  } else if (digits.length <= 6) {
    phoneInput.value = `${digits.slice(0, 3)} ${digits.slice(3)}`;
  } else if (digits.length <= 8) {
    phoneInput.value = `${digits.slice(0, 3)} ${digits.slice(
      3,
      6
    )} ${digits.slice(6)}`;
  } else {
    phoneInput.value = `${digits.slice(0, 3)} ${digits.slice(
      3,
      6
    )} ${digits.slice(6, 8)} ${digits.slice(8, 10)}`;
  }

  // Обновляем полный номер в форме
  if (digits.length === 10) {
    form.phone = `+7${digits}`;
  } else {
    form.phone = "";
  }

  // Валидируем
  validatePhone();
};

// Обработка удаления (Backspace/Delete)
const handleDelete = () => {
  // Разрешаем стандартное поведение браузера
  // Просто обновим значение после стандартного удаления
  setTimeout(() => {
    const digits = phoneInput.value.replace(/\D/g, "");
    phoneDigits.value = digits.slice(0, 10);

    if (digits.length === 10) {
      form.phone = `+7${digits}`;
    } else {
      form.phone = "";
    }

    validatePhone();
  }, 0);
};

// Валидация телефона
const validatePhone = () => {
  // Проверяем по регулярному выражению бэкенда
  const phoneRegex = /^\+7\d{10}$/;
  isPhoneValid.value = phoneRegex.test(form.phone);

  if (phoneDigits.value && !isPhoneValid.value) {
    if (phoneDigits.value.length < 10) {
      errors.phone = `Введено ${phoneDigits.value.length} цифр. Нужно 10`;
    } else {
      errors.phone = "Неверный формат телефона";
    }
  } else {
    errors.phone = "";
  }

  return isPhoneValid.value;
};

// Остальные методы остаются без изменений
const validateForm = () => {
  let isValid = true;

  // Сброс ошибок
  Object.keys(errors).forEach((key) => (errors[key] = ""));

  // Валидация имени
  if (!form.client.trim()) {
    errors.client = "Введите ваше имя";
    isValid = false;
  } else if (form.client.length < 2) {
    errors.client = "Имя должно содержать минимум 2 символа";
    isValid = false;
  }

  // Валидация телефона
  if (!phoneInput.value.trim()) {
    errors.phone = "Введите номер телефона";
    isValid = false;
  } else if (phoneDigits.value.length !== 10) {
    errors.phone = "Введите 10 цифр номера телефона";
    isValid = false;
  } else if (!validatePhone()) {
    errors.phone = "Неверный формат телефона";
    isValid = false;
  }

  // Валидация адреса
  if (!form.address.trim()) {
    errors.address = "Введите адрес";
    isValid = false;
  }

  // Валидация услуги (если нужно выбирать)
  if (props.showServiceSelect && !form.service_title) {
    errors.service_title = "Выберите услугу";
    isValid = false;
  }

  return isValid;
};

const resetForm = () => {
  form.client = "";
  form.phone = "";
  form.address = "";
  form.commentary = "";
  phoneInput.value = "";
  phoneDigits.value = "";

  // Не сбрасываем service_title если он предустановлен
  if (!props.preselectedService) {
    form.service_title = props.defaultService || "";
  }

  // Сброс ошибок
  Object.keys(errors).forEach((key) => (errors[key] = ""));

  // Сброс валидации телефона
  isPhoneValid.value = false;
};

const submitApplication = async () => {
  // Эмитим событие начала отправки
  emit("submit", form);

  // Валидация
  if (!validateForm()) {
    errorMessage.value =
      "Пожалуйста, заполните все обязательные поля корректно";
    return;
  }

  // Дополнительная проверка телефона
  if (!isPhoneValid.value) {
    errorMessage.value = "Исправьте номер телефона, чтобы отправить заявку";
    return;
  }

  loading.value = true;
  successMessage.value = "";
  errorMessage.value = "";

  try {
    await applicationsAPI.create(form);

    // Успешная отправка
    successMessage.value =
      "✅ Заявка успешно отправлена! Мы свяжемся с вами в течение 15 минут.";

    // Эмитим событие успеха
    emit("success", form);

    // Сброс формы
    resetForm();

    // Автоскрытие успешного сообщения
    setTimeout(() => {
      successMessage.value = "";
    }, 5000);
  } catch (error) {
    console.error("Ошибка отправки заявки:", error);

    // Проверяем, если ошибка связана с телефоном
    if (error.message && error.message.includes("Неверный формат телефона")) {
      errors.phone = "Неверный формат телефона. Введите 10 цифр после +7";
    } else {
      errorMessage.value =
        "❌ Ошибка при отправке заявки. Попробуйте позже или позвоните нам.";
    }

    // Эмитим событие ошибки
    emit("error", error);
  } finally {
    loading.value = false;
  }
};

// Загрузка услуг (если нужен селект)
onMounted(async () => {
  if (props.showServiceSelect) {
    try {
      services.value = await servicesAPI.getAll();

      // Если услуги загружены и есть предустановленная услуга, проверяем её наличие
      if (props.preselectedService && services.value.length > 0) {
        const serviceExists = services.value.some(
          (s) => s.title === props.preselectedService
        );
        if (!serviceExists) {
          // Добавляем предустановленную услугу в список
          services.value.unshift({
            id: 0,
            title: props.preselectedService,
            description: "Предварительно выбранная услуга",
          });
        }
      }
    } catch (error) {
      console.error("Ошибка загрузки услуг:", error);
    }
  }
});

// Экспортируем методы для использования извне
defineExpose({
  resetForm,
  submitApplication,
  validateForm,
  scrollToForm: () => {
    const element = document.getElementById(props.sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  },
});
</script>

<style scoped>
.form-input {
  @apply w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 
         focus:outline-none focus:ring-2 focus:ring-orange/20 focus:border-orange transition-all duration-200;
}

.form-select {
  @apply w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 
         focus:outline-none focus:ring-2 focus:ring-orange/20 focus:border-orange transition-all duration-200;
}

.btn-primary {
  @apply bg-gradient-to-r from-orange to-orange-dark text-white font-medium rounded-xl 
         hover:shadow-lg hover:shadow-orange/20 transition-all duration-300 
         disabled:opacity-50 disabled:cursor-not-allowed;
}
</style>
