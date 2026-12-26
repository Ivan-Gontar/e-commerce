<template>
  <div class="relative inline-flex items-center">
    <!-- Контейнер иконки -->
    <div
      class="relative cursor-pointer rounded-full p-2 transition-colors hover:bg-red-50 hover:text-red-600"
    >
      <component
        :is="icon[name]"
        :style="{ width: width, height: height }"
        :class="[color, 'cursor-pointer transition-all active:scale-95']"
      />

      <!-- Блок счетчика, наложенный поверх иконки -->
      <div
        v-if="cntVisible"
        class="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-red-500 text-xs font-bold text-white shadow-sm"
      >
        <span>{{ cnt }}</span>
      </div>
    </div>
  </div>
</template>

<script>
import * as icon from '@heroicons/vue/24/outline';
export default {
  props: {
    name: { type: String, default: 'UserIcon' },
    width: { type: String, default: '24' },
    height: { type: String, default: '24' },
    color: { type: String, default: 'text-amber-600' },
    cnt: { type: Number, default: 1 },
    cntVisible: { type: Boolean, default: false },
  },
  data: () => ({
    icon: icon,
  }),
};
</script>
