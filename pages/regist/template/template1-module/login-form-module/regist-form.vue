<template>
  <div class="login-form-wrapper" data-aos="fade-up">
    <div
      v-if="agentCode"
      class="mb-4 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-700"
    >
      已通过代理推广链接访问，注册后将自动绑定代理关系
    </div>
    <!-- 与登录页一致的 tab 样式：底部蓝色下划线，无卡片 -->
    <div class="login-tabs flex border-b border-gray-200 mb-6">
      <div
        v-for="tab in tabs"
        :key="tab.key"
        class="tab-item px-5 pb-3 border-b-2 -mb-px cursor-pointer transition-colors text-sm"
        :class="activeTab === tab.key ? 'text-[#2981ff] border-[#2981ff] font-medium' : 'text-gray-600 border-transparent'"
        @click="activeTab = tab.key"
      >
        {{ tab.label }}
      </div>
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
const route = useRoute();
const { getAgentCode } = useAgentCode();
const activeTab = ref<'phone' | 'email'>('phone');
const agentCode = computed(() => getAgentCode(route.query.agentCode));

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
