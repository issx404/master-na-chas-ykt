import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import "@/assets/css/tailwind.css"; // Импортируем Tailwind

const app = createApp(App);
app.use(router);

// Отладка в dev режиме
if (import.meta.env.DEV) {
  console.log("🌱 Режим:", import.meta.env.MODE);
  console.log("🚀 API Base:", import.meta.env.VITE_API_BASE_URL);
}

app.mount("#app");
