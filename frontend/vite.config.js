import { fileURLToPath, URL } from "node:url";
import { defineConfig, loadEnv } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Загружаем env файлы в зависимости от режима (dev/prod)
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [vue(), vueDevTools()],
    css: {
      postcss: "./postcss.config.js", // явно укажите путь
    },
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },

    // ⚡️ СЕРВЕР ДЛЯ РАЗРАБОТКИ
    server: {
      port: 5173, // порт Vite по умолчанию
      open: true, // автоматически открывать браузер

      // 🔄 ПРОКСИ ДЛЯ API (только для разработки)
      proxy: {
        "/api": {
          target: env.VITE_API_BASE_URL || "http://localhost:3000",
          changeOrigin: true,
          secure: false, // если используете self-signed SSL

          // Опционально: если нужно переписать путь
          // rewrite: (path) => path.replace(/^\/api/, '/api')

          // Для отладки прокси (раскомментировать если нужно)
          // configure: (proxy, options) => {
          //   proxy.on('error', (err, req, res) => {
          //     console.log('proxy error', err);
          //   });
          //   proxy.on('proxyReq', (proxyReq, req, res) => {
          //     console.log('Sending Request:', req.method, req.url);
          //   });
          //   proxy.on('proxyRes', (proxyRes, req, res) => {
          //     console.log('Received Response:', proxyRes.statusCode, req.url);
          //   });
          // }
        },

        // 🔧 Если у вас есть другие пути API
        // '/auth': {
        //   target: env.VITE_API_BASE_URL || 'http://localhost:3000',
        //   changeOrigin: true,
        // }
      },
    },

    // 🚀 НАСТРОЙКИ ДЛЯ СБОРКИ (ПРОДАКШЕН)
    build: {
      outDir: "dist", // папка для сборки
      sourcemap: mode !== "production", // sourcemaps только для dev/staging

      // Оптимизация для продакшена
      rollupOptions: {
        output: {
          // Разделение кода на чанки
          manualChunks: {
            vendor: ["vue", "vue-router", "pinia"],
            // ui: ['element-plus', 'ant-design-vue'], // если используете UI-библиотеки
          },
        },
      },

      // Минификация
      minify: "terser",
      terserOptions: {
        compress: {
          drop_console: mode === "production", // убрать console.log в продакшене
          drop_debugger: true,
        },
      },
    },

    // 📦 ПУБЛИЧНАЯ ПАПКА (для статических файлов)
    publicDir: "public",

    // 🌐 БАЗОВЫЙ ПУТЬ ДЛЯ ДЕПЛОЯ (если деплоите в подпапку)
    base: mode === "production" ? "/" : "/",

    // 🎯 НАСТРОЙКИ ПРЕВЬЮ (предпросмотр сборки)
    preview: {
      port: 4173,
      open: true,

      // Прокси для превью (если нужно тестировать с API)
      proxy: {
        "/api": {
          target: env.VITE_API_BASE_URL || "http://localhost:3000",
          changeOrigin: true,
        },
      },
    },
  };
});
