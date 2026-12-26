<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h1 class="text-4xl text-indigo-900">Products</h1>
      <div>
        <h3 class="text-md font-medium text-slate-700">
          Total in cart: <span>{{ totalCnt }}</span>
        </h3>
        <h3 class="text-md font-medium text-slate-700">
          Total price: <span>{{ cartTotal.toLocaleString('ru-Ru') }}</span>
        </h3>
      </div>
      <hr />
    </div>
    <div class="flex flex-wrap items-stretch gap-4 md:flex-row">
      <div
        v-for="product in productsList"
        :key="product.id"
        class="bg-neutral-primary-soft flex w-full max-w-sm flex-col rounded-lg border border-slate-300 p-6 shadow-xs"
      >
        <router-link :to="{ name: 'product', params: { id: product.id } }">
          <img class="rounded-base mb-6" :src="`${imgPath}${product.img}`" alt="product image" />
        </router-link>
        <div class="mt-auto">
          <div class="mb-6 flex items-center space-x-3">
            <div class="flex items-center space-x-1 rtl:space-x-reverse">
              <svg
                class="text-fg-yellow h-5 w-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"
                />
              </svg>
              <svg
                class="text-fg-yellow h-5 w-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"
                />
              </svg>
              <svg
                class="text-fg-yellow h-5 w-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"
                />
              </svg>
              <svg
                class="text-fg-yellow h-5 w-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"
                />
              </svg>
              <svg
                class="text-fg-yellow h-5 w-5"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z"
                />
              </svg>
            </div>
            <span
              class="bg-brand-softer border-brand-subtle text-fg-brand-strong rounded-sm border px-1.5 py-0.5 text-xs font-medium"
              >4.8 out of 5</span
            >
          </div>
          <router-link :to="{ name: 'product', params: { id: product.id } }">
            <h5 class="text-heading text-xl font-semibold tracking-tight">
              {{ product.title }}
            </h5>
          </router-link>
          <div class="mt-6 flex items-center justify-between">
            <span class="text-heading text-3xl font-extrabold">{{
              product.price.toLocaleString('ru-Ru')
            }}</span>
            <div class="flex w-50 items-center justify-between">
              <Icon
                name="TrashIcon"
                :cnt="cartItemWithTotal(product.id).cnt"
                :cntVisible="inCart(product.id)"
                :color="trashClass(product.id)"
                @click="remove(product.id)"
                ><span
                  class="absolute inset-0 flex items-center justify-center pt-1 text-xs font-bold text-white mix-blend-difference"
                >
                </span
              ></Icon>
              <button
                type="button"
                class="hover:bg-brand-strong focus:ring-brand-medium rounded-base box-border inline-flex items-center border border-transparent bg-indigo-500 px-3 py-2 text-sm leading-5 font-medium text-white shadow-xs focus:ring-4 focus:outline-none disabled:cursor-not-allowed disabled:bg-indigo-400 disabled:text-indigo-200 disabled:opacity-60 cursor-pointer"
                :disabled="inCart(product.id)"
                @click="add(product.id)"
              >
                <svg
                  class="me-1.5 h-4 w-4"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M5 4h1.5L9 16m0 0h8m-8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-8.5-3h9.25L19 7H7.312"
                  />
                </svg>
                Add to cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import Icon from '@/components/Icon.vue';

export default {
  components: { Icon },
  computed: {
    ...mapGetters('products', { productsList: 'all', imgPath: 'imgPath' }),
    ...mapGetters('cart', {
      inCart: 'inCart',
      totalCnt: 'totalCnt',
      cartItemWithTotal: 'cartItemWithTotal',
      cartTotal: 'cartTotal',
    }),
    trashClass() {
      return function (id) {
        return this.inCart(id) ? 'text-red-500' : 'text-gray-500';
      };
    },
  },
  methods: {
    ...mapActions('cart', ['add', 'remove']),
  },
};
</script>
