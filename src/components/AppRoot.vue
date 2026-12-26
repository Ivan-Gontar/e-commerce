<template>
  <div class="flex w-full flex-col gap-12">
    <app-nav />
    <router-view v-slot="{ Component }">
      <transition name="root" appear>
        <component :is="Component">
          <!-- Хлебные крошки (Breadcrumbs) -->
          <template #breadcrumbs>
            <nav class="mb-8 flex text-sm text-gray-500" aria-label="Breadcrumb">
              <ol class="inline-flex items-center space-x-1 md:space-x-3">
                <li>
                  <router-link :to="{ name: 'products' }" class="hover:text-gray-900"
                    >Products</router-link
                  >
                </li>
                <li class="flex items-center">
                  <span class="mx-2 text-gray-400">/</span
                  ><a href="#" class="hover:text-gray-900">Smart Phones</a>
                </li>
                <li class="flex items-center">
                  <span class="mx-2 text-gray-400">/</span
                  ><span class="font-medium text-gray-900">Apple Iphone</span>
                </li>
              </ol>
            </nav>
          </template>
        </component>
      </transition>
    </router-view>
  </div>
</template>

<script>
import AppNav from './AppNav.vue';

export default {
  components: { AppNav },
};
</script>
