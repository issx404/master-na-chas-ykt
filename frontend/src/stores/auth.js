import { reactive, readonly } from "vue";
import { authAPI } from "@/services/api";

const state = reactive({
  user: JSON.parse(localStorage.getItem("user")) || null,
  isAuthenticated: localStorage.getItem("user") !== null,
});

export const useAuthStore = () => {
  const login = async (username, password) => {
    try {
      const response = await authAPI.login(username, password);

      if (response.user) {
        state.user = response.user;
        state.isAuthenticated = true;
        localStorage.setItem("user", JSON.stringify(response.user));
        return { success: true };
      }
    } catch (error) {
      return { success: false, error: "Неверный логин или пароль" };
    }
  };

  const logout = async () => {
    try {
      await authAPI.logout();
    } catch (error) {
      // Игнорируем 401 при logout
      console.log("Logout error (expected):", error.message);
    }
    state.user = null;
    state.isAuthenticated = false;
    localStorage.removeItem("user");
  };

  const isAdmin = () => {
    return state.user?.role === "admin";
  };

  return {
    state: readonly(state),
    login,
    logout,
    isAdmin,
  };
};
