# Packages installation

1) npm create vite@latest vue3-vite-tailwind-1 -- --template vue

2) cd vue3-vite-tailwind-1

3) npm install vuex vue-router@4 axios tailwindcss @tailwindcss/vite prettier prettier-plugin-tailwindcss @heroicons/vue --registry=https://registry.npmmirror.com



# Settings

1) package.json -->

	"prettier": {
          "semi": true,
          "singleQuote": true,
          "tabWidth": 2,
          "trailingComma": "es5",
          "printWidth": 100,
          "plugins": [
          "prettier-plugin-tailwindcss"
          ]
       }

2) ./src/style.css -->

	@import "tailwindcss";

3) vite.config.js -->

	import vue from "@vitejs/plugin-vue";
	import { defineConfig } from "vite";
	import tailwindcss from "@tailwindcss/vite";

	// https://vite.dev/config/
	export default defineConfig({
 	 plugins: [vue(), tailwindcss()],
	});