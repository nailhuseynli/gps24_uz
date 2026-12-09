import { defineConfig } from "vitest/config";

// Тесты проверяют чистые модули (редиректы, лимиты, таблицу маршрутов) без
// сборки Astro: запуск — `npm test`, в CI — перед сборкой.
export default defineConfig({
	test: {
		environment: "node",
		include: ["tests/**/*.test.ts"],
	},
});
