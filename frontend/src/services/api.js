const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

// Хелпер для запросов
async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;

  const defaultOptions = {
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  };

  try {
    const response = await fetch(url, { ...defaultOptions, ...options });

    // ✅ ПРЯМАЯ проверка статуса ответа
    if (response.status === 401) {
      localStorage.removeItem("user");
      if (window.location.pathname.startsWith("/admin")) {
        window.location.href = "/admin/login";
      }
      throw new Error("Токен истек");
    }

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    if (response.status === 204 || options.method === "DELETE") {
      return { success: true };
    }

    return await response.json();
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
}

// Auth
export const authAPI = {
  login(username, password) {
    return request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });
  },

  logout() {
    return request("/api/auth/logout", {
      method: "POST",
    });
  },

  register(username, password) {
    return request("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });
  },

  // Новый метод для смены пароля
  changePassword(currentPassword, newPassword, confirmPassword) {
    return request("/api/auth/change-password", {
      method: "POST",
      body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
    });
  },

  // Получение профиля пользователя
  getProfile() {
    return request("/api/auth/profile");
  },
};

// Services
export const servicesAPI = {
  getAll() {
    return request("/api/services");
  },

  getByUrl(url) {
    return request(`/api/services/${url}`);
  },

  create(formData) {
    return request("/api/services", {
      method: "POST",
      body: formData,
      headers: {}, // FormData сам установит Content-Type
    });
  },

  update(url, formData) {
    return request(`/api/services/${url}`, {
      method: "PATCH",
      body: formData,
      headers: {},
    });
  },

  delete(url) {
    return request(`/api/services/${url}`, {
      method: "DELETE",
    });
  },
};

// Prices
export const pricesAPI = {
  getAll() {
    return request("/api/prices");
  },

  create(data) {
    return request("/api/prices", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  update(id, data) {
    return request(`/api/prices/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },

  delete(id) {
    return request(`/api/prices/${id}`, {
      method: "DELETE",
    });
  },
};

// Contacts
export const contactsAPI = {
  get() {
    return request("/api/contacts");
  },

  create(data) {
    return request("/api/contacts", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  update(id, data) {
    return request(`/api/contacts/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },
};

// Applications
export const applicationsAPI = {
  getAll() {
    return request("/api/zayavki");
  },

  create(data) {
    return request("/api/zayavki", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  updateStatus(id, status) {
    return request(`/api/zayavki/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
  },

  delete(id) {
    return request(`/api/zayavki/${id}`, {
      method: "DELETE",
    });
  },
};
