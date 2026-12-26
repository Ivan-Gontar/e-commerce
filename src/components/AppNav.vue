<template>
  <div class="flex flex-row flex-wrap items-center justify-between gap-4">
    <div class="flex flex-row flex-nowrap gap-3">
      <nav v-for="item in menu" :key="item.route">
        <router-link
          :to="{ name: item.route }"
          class="rounded-full border px-5 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-gray-100"
          exact-active-class="bg-gray-100 border-indigo-500"
        >
          {{ item.title }}
        </router-link>
      </nav>
    </div>
    <router-link
      to="/cart"
      class="inline-flex items-center gap-2 rounded-full border px-5 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-gray-100"
      exact-active-class="bg-gray-100 border-indigo-500"
      >Cart<Icon name="ShoppingBagIcon" width="20" height="20" color="text-indigo-500"
    /></router-link>
  </div>
</template>

<script>
import Icon from '@/components/Icon.vue';
export default {
  components: {
    Icon,
  },
  data: () => ({
    menu: [
      { route: 'home', title: 'About' },
      { route: 'products', title: 'Products' },
      { route: 'service', title: 'Service' },
    ],
  }),
};
</script>
