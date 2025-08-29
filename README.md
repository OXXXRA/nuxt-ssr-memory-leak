
# 🚀 Nuxt 3 + Pinia Memory Leak Demo

> Пример для демонстрации возможной утечки памяти при SSR с Pinia в Nuxt 3

---

## 📦 Установка и запуск

```bash
# Установить зависимости
yarn

# Собрать проект
yarn build

# Запустить сервер с профилированием памяти
node --inspect --expose-gc .output/server/index.mjs
```

---

## 🔥 Нагрузочное тестирование

```bash
ab -n 3000 -c 50 "http://localhost:3000/"
```
- `-n 3000` — всего 3000 запросов
- `-c 50` — 50 одновременных соединений

---

## 🧠 Анализ хипа (heap)

1. Откройте Chrome и перейдите по адресу:
	```
	chrome://inspect/#devices
	```
2. Подключитесь к Node.js процессу.
3. Снимите snapshot heap и проанализируйте утечки.

---

## 📚 Полезные ссылки
- [Nuxt 3 Docs](https://nuxt.com/docs)
- [Pinia Docs](https://pinia.vuejs.org/ssr/)
- [Node.js Heap Profiling](https://nodejs.org/en/docs/guides/debugging-getting-started/)
