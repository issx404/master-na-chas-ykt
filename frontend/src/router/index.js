import { createRouter, createWebHistory } from "vue-router";
import ChangePassword from "@/components/ChangePassword.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: () => import("@/views/HomeView.vue"),
  },
  {
    path: "/services",
    name: "Services",
    component: () => import("@/views/ServicesView.vue"),
  },
  {
    path: "/services/:url",
    name: "ServiceDetail",
    component: () => import("@/views/ServiceDetail.vue"),
    props: true,
  },
  {
    path: "/contact",
    name: "Contact",
    component: () => import("@/views/ContactView.vue"),
  },
  {
    path: "/admin/login",
    name: "AdminLogin",
    component: () => import("@/views/AdminLogin.vue"),
  },
  {
    path: "/admin",
    name: "AdminDashboard",
    component: () => import("@/views/AdminDashboard.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/admin/change-password",
    name: "AdminChangePassword",
    component: ChangePassword,
    meta: { requiresAuth: true, requiresAdmin: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

// Проверка авторизации
router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem("user") !== null;

  if (to.meta.requiresAuth && !isAuthenticated) {
    next("/admin/login");
  } else {
    next();
  }
});

export default router;
