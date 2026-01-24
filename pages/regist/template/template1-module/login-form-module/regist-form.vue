<template>
  <div class="login-form-wrapper" data-aos="fade-up">
    <div class="regist-tabs flex justify-around mb-6">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        type="button"
        class="tab-item relative flex flex-col items-center gap-1.5 py-3 px-4 rounded-xl transition-all duration-300 min-w-[120px]"
        :class="activeTab === tab.key ? 'text-blue-600 bg-blue-50' : 'text-gray-500 hover:bg-gray-100'"
        @click="activeTab = tab.key"
      >
        <span class="text-base font-medium">{{ tab.label }}</span>
        <div
          class="tab-line absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-blue-600 rounded-full transition-all duration-300"
          :class="activeTab === tab.key ? 'w-8' : 'w-0'"
        />
      </button>
    </div>
    <component :is="activeTab === 'phone' ? RegistByPhone : RegistByEmail" />
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import RegistByPhone from './regist-by-phone.vue';
import RegistByEmail from './regist-by-email.vue';

const { t } = useI18n();
const activeTab = ref<'phone' | 'email'>('phone');

const tabs = computed(() => [
  { key: 'phone' as const, label: t('tab_regist_phone') },
  { key: 'email' as const, label: t('tab_regist_email') },
]);
</script>

<style lang="scss" scoped>
.tab-item {
  outline: none;
}
</style>
