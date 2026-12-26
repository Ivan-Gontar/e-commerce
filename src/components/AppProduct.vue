<template>
  <main class="mx-auto">
    <!-- Хлебные крошки (Breadcrumbs) -->
    <slot name="breadcrumbs"></slot>

    <!-- Сетка товара -->
    <div v-if="hasProduct" class="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-2">
      <!-- Левая колонка: Галерея изображений -->
      <div class="flex flex-col gap-4">
        <!-- Главное фото -->
        <div class="aspect-square w-full overflow-hidden rounded-2xl bg-gray-100 shadow-sm">
          <img
            :src="`${imgPath}${product.img}`"
            alt="Беспроводные наушники Premium"
            class="h-full w-full object-cover object-center transition duration-300 hover:scale-105"
          />
        </div>
        <!-- Миниатюры -->
        <div class="grid grid-cols-4 gap-4">
          <button
            class="aspect-square overflow-hidden rounded-lg bg-gray-100 ring-2 ring-indigo-500"
          >
            <img :src="`${imgPath}${product.img}`" class="h-full w-full object-cover" />
          </button>
          <button
            class="aspect-square overflow-hidden rounded-lg bg-gray-100 opacity-70 transition hover:opacity-100"
          >
            <img :src="`${imgPath}${product.img}`" class="h-full w-full object-cover" />
          </button>
          <button
            class="aspect-square overflow-hidden rounded-lg bg-gray-100 opacity-70 transition hover:opacity-100"
          >
            <img :src="`${imgPath}${product.img}`" class="h-full w-full object-cover" />
          </button>
          <button
            class="aspect-square overflow-hidden rounded-lg bg-gray-100 opacity-70 transition hover:opacity-100"
          >
            <img :src="`${imgPath}${product.img}`" class="h-full w-full object-cover" />
          </button>
        </div>
      </div>

      <!-- Правая колонка: Информация о товаре -->
      <div class="flex flex-col justify-between">
        <div>
          <!-- Бренд и Название -->
          <span class="text-sm font-semibold tracking-wider text-indigo-600 uppercase"
            >Apple Inc.</span
          >
          <h1 class="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
            {{ product.title }}
          </h1>

          <!-- Рейтинг и отзывы -->
          <div class="mt-4 flex items-center gap-4">
            <div class="flex text-sm text-amber-400">
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star"></i>
              <i class="fa-solid fa-star-half-stroke"></i>
            </div>
            <span class="cursor-pointer text-sm text-gray-500 hover:text-indigo-600"
              >128 отзывов</span
            >
          </div>

          <!-- Цена -->
          <div class="mt-6 flex items-baseline gap-4">
            <span class="text-3xl font-extrabold text-gray-900"
              >{{ product.price.toLocaleString('ru-Ru') }} ₽</span
            >
            <span class="text-lg text-gray-400 line-through">19 990 ₽</span>
            <span class="rounded bg-red-100 px-2 py-1 text-xs font-bold text-red-700">-25%</span>
          </div>

          <!-- Короткое описание -->
          <p class="mt-6 leading-relaxed text-gray-600">Our phones are the best</p>

          <!-- Выбор цвета -->
          <div class="mt-8">
            <h3 class="text-sm font-medium text-gray-900">
              Цвет: <span class="font-normal text-gray-500">Черный космос</span>
            </h3>
            <div class="mt-3 flex items-center gap-3">
              <button
                class="h-8 w-8 rounded-full bg-gray-900 ring-2 ring-indigo-500 ring-offset-2"
                aria-label="Черный"
              ></button>
              <button
                class="h-8 w-8 rounded-full bg-gray-300 ring-1 ring-black/10 transition hover:scale-105"
                aria-label="Серый"
              ></button>
              <button
                class="h-8 w-8 rounded-full bg-blue-600 ring-1 ring-black/10 transition hover:scale-105"
                aria-label="Синий"
              ></button>
            </div>
          </div>

          <!-- Выбор характеристик (размера/версии) -->
          <div class="mt-6">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-medium text-gray-900">Версия</h3>
              <a href="#" class="text-xs text-indigo-600 hover:underline">Таблица сравнения</a>
            </div>
            <div class="mt-3 grid grid-cols-2 gap-4">
              <button
                class="rounded-xl border-2 border-indigo-600 bg-indigo-50/50 p-3 text-left transition hover:border-indigo-600"
              >
                <p class="text-sm font-semibold text-gray-900">Стандартная</p>
                <p class="mt-1 text-xs text-gray-500">Базовая комплектация</p>
              </button>
              <button
                class="rounded-xl border border-gray-200 p-3 text-left transition hover:border-gray-400"
              >
                <p class="text-sm font-semibold text-gray-900">Travel Kit</p>
                <p class="mt-1 text-xs text-gray-500">С жестким кейсом в комплекте</p>
              </button>
            </div>
          </div>
        </div>

        <!-- Кнопки действия -->
        <div class="mt-8 flex flex-col items-center gap-6 sm:flex-row">
          <button
            class="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-4 font-medium text-white shadow-lg shadow-indigo-600/20 transition-all hover:bg-indigo-700 active:scale-95 disabled:cursor-not-allowed disabled:bg-indigo-300"
            :disabled="inCart(id)"
            @click="add(id)"
          >
            Add to cart
          </button>
          <Icon
            name="TrashIcon"
            width="36"
            height="36"
            :cnt="cartItem.cnt"
            :cntVisible="inCart(id)"
            :color="trashClass(id)"
            @click="remove(id)"
          ></Icon>
        </div>

        <!-- Преимущества/Доставка -->
        <div
          class="mt-8 grid grid-cols-1 gap-4 border-t border-gray-200 pt-6 text-sm text-gray-600 sm:grid-cols-2"
        >
          <div class="flex items-center gap-3">
            <i class="fa-solid fa-truck text-lg text-indigo-500"></i>
            <span>Бесплатная доставка завтра</span>
          </div>
          <div class="flex items-center gap-3">
            <i class="fa-solid fa-shield-halved text-lg text-indigo-500"></i>
            <span>Официальная гарантия 1 год</span>
          </div>
        </div>
      </div>
    </div>
    <app-page-404 />
  </main>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import Icon from '@/components/Icon.vue';
import AppPage404 from '@/components/AppPage404.vue';
export default {
  components: {
    Icon,
    AppPage404,
  },
  computed: {
    id() {
      return parseInt(this.$route.params.id);
    },
    validId() {
      return /^[1-9]+\d*$/.test(this.id);
    },
    hasProduct() {
      console.log(this.validId)
      return this.validId && this.product !== undefined;
    },
    product() {
      return this.one(this.id);
    },
    cartItem() {
      return this.cartItemWithTotal(this.id);
    },
    trashClass() {
      return function (id) {
        return this.inCart(id) ? 'text-red-500' : 'text-gray-500';
      };
    },

    ...mapGetters('products', { one: 'one', imgPath: 'imgPath' }),
    ...mapGetters('cart', {
      cartItemWithTotal: 'cartItemWithTotal',
      inCart: 'inCart',
    }),
  },
  methods: {
    ...mapActions('cart', ['add', 'remove']),
  },
};
</script>
