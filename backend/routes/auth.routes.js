require("dotenv").config();
const express = require("express");
const router = express.Router();
const db = require("../models/config");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;

// Middleware для проверки аутентификации
const authenticateToken = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "Требуется авторизация" });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: "Неверный токен" });
    }
    req.user = user;
    next();
  });
};

// Проверка роли администратора
const isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Требуются права администратора" });
  }
  next();
};

router.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password || password.length < 6) {
    return res.status(400).json({ message: "Неверные данные" });
  }

  bcrypt.hash(password, 10, (err, hash) => {
    if (err) return res.status(500).json({ message: err.message });

    // Добавляем role = 'admin'
    db.run(
      "INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)",
      [username, hash, "admin"],
      function (err) {
        if (err) {
          if (err.message.includes("UNIQUE")) {
            return res.status(409).json({ message: "Пользователь существует" });
          }
          return res.status(500).json({ message: err.message });
        }
        res.status(201).json({ message: "Пользователь создан" });
      }
    );
  });
});

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.get("SELECT * FROM users WHERE username = ?", [username], (err, user) => {
    if (err || !user) {
      return res.status(401).json({ message: "Неверные данные" });
    }

    bcrypt.compare(password, user.password_hash, (err, match) => {
      if (!match) {
        return res.status(401).json({ message: "Неверные данные" });
      }

      // ГЕНЕРИРУЕМ ТОКЕН!
      const token = jwt.sign(
        { userId: user.id, username: user.username, role: user.role },
        JWT_SECRET,
        { expiresIn: "15m" }
      );

      // Cookie с токеном
      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 15 * 60 * 1000,
      });

      res.json({
        message: "Успешный логин",
        user: { username: user.username, role: user.role },
      });
    });
  });
});

router.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Выйден из системы" });
});

// Новый маршрут для изменения пароля
router.post("/change-password", authenticateToken, isAdmin, (req, res) => {
  const { currentPassword, newPassword, confirmPassword } = req.body;

  // Валидация
  if (!currentPassword || !newPassword || !confirmPassword) {
    return res.status(400).json({
      success: false,
      error: "Все поля обязательны",
    });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({
      success: false,
      error: "Новый пароль должен содержать минимум 6 символов",
    });
  }

  if (newPassword !== confirmPassword) {
    return res.status(400).json({
      success: false,
      error: "Новые пароли не совпадают",
    });
  }

  // Проверка текущего пароля
  db.get("SELECT * FROM users WHERE id = ?", [req.user.userId], (err, user) => {
    if (err || !user) {
      return res.status(404).json({
        success: false,
        error: "Пользователь не найден",
      });
    }

    bcrypt.compare(currentPassword, user.password_hash, (err, match) => {
      if (err || !match) {
        return res.status(401).json({
          success: false,
          error: "Текущий пароль неверен",
        });
      }

      // Хешируем новый пароль
      bcrypt.hash(newPassword, 10, (err, hash) => {
        if (err) {
          return res.status(500).json({
            success: false,
            error: "Ошибка при хешировании пароля",
          });
        }

        // Обновляем пароль в базе
        db.run(
          "UPDATE users SET password_hash = ? WHERE id = ?",
          [hash, req.user.userId],
          function (err) {
            if (err) {
              return res.status(500).json({
                success: false,
                error: "Ошибка обновления пароля",
              });
            }

            res.json({
              success: true,
              message: "Пароль успешно изменен",
            });
          }
        );
      });
    });
  });
});

// Маршрут для получения информации о пользователе
router.get("/profile", authenticateToken, (req, res) => {
  res.json({
    success: true,
    user: {
      username: req.user.username,
      role: req.user.role,
      userId: req.user.userId,
    },
  });
});

module.exports = router;
