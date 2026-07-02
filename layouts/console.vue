<template>
  <ClientOnly>
    <div class="console-layout">
      <!-- Header (Fixed) -->
      <MyHeader />
      <!-- Main Content: Sidebar + Page -->
      <div class="flex mt-16">
        <!-- mt-16 留出 Header 高度 -->
        <!-- Left Sidebar (Fixed) -->
        <nav class="w-60 shrink-0 fixed top-16 bottom-0 hidden md:block border-r border-gray-300 shadow-sm pt-3">
          <ConsoleNav />
        </nav>

        <!-- Right Content (Scrollable) -->
        <main class="md:ml-60 w-full md:w-[calc(100%-242px)] bg-slate-600">
          <!-- md:ml-64 留出 Sidebar 宽度 -->
          <el-scrollbar class="scrollbar p-3 pb-[10px] w-full">
            <NuxtPage />
          </el-scrollbar>
        </main>
      </div>
    </div>
  </ClientOnly>
</template>

<script setup lang="ts">
import { computed, h, watch } from 'vue';
import { ElMessageBox } from 'element-plus';
import ConsoleNav from '@/components/console-nav/index.vue';
import MyHeader from '@/components/console/header.vue';
import { homeStore } from '@/store/modules/home';

// ✅ 移除重复的 getUserInfo 调用
// middleware/auth.global.ts 中已经处理了用户信息获取
// 避免重复请求导致性能问题
const route = useRoute();
const { myPush } = useLocaleRouter();
const home = homeStore();

const missingSecurityBindings = computed(() => {
  const missing: string[] = [];
  if (!home.userInfo?.email) missing.push('邮箱');
  return missing;
});

const getSecurityPromptKey = () => `security-binding-guide:${home.userInfo?.id || 'anonymous'}`;

const showSecurityBindingGuide = async () => {
  if (!import.meta.client) return;
  if (!home.userInfo?.id) return;
  if (route.path.includes('/console/safesetting')) return;
  if (missingSecurityBindings.value.length === 0) {
    sessionStorage.removeItem(getSecurityPromptKey());
    return;
  }

  const promptKey = getSecurityPromptKey();
  if (sessionStorage.getItem(promptKey)) return;
  sessionStorage.setItem(promptKey, '1');

  try {
    await ElMessageBox.confirm(
      h('div', { class: 'security-binding-guide' }, [
        h('p', { class: 'security-binding-guide__desc' }, '为了保障账号安全和及时接收服务通知，建议先绑定邮箱。'),
        h(
          'div',
          { class: 'security-binding-guide__tags' },
          missingSecurityBindings.value.map((item) => h('span', { class: 'security-binding-guide__tag' }, item)),
        ),
      ]),
      '完善安全绑定',
      {
        confirmButtonText: '去安全设置',
        cancelButtonText: '稍后再说',
        type: 'warning',
        closeOnClickModal: false,
      },
    );
    await myPush('/console/safesetting');
  } catch {
    // 用户选择稍后再说，本次会话不再重复提醒。
  }
};

watch(
  () => [home.userInfo?.id, home.userInfo?.email, route.path],
  () => {
    showSecurityBindingGuide();
  },
  { immediate: true },
);
</script>

<style scoped>
.console-layout {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 确保 el-scrollbar 占满高度 */
.scrollbar {
  height: calc(100vh - 65px); /* 减去 Header 高度 (mt-16 = 4rem) */
  background-color: #f5f7fa;
}

:global(.security-binding-guide__desc) {
  margin: 0 0 12px;
  color: #4b5563;
  line-height: 1.7;
}

:global(.security-binding-guide__tags) {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

:global(.security-binding-guide__tag) {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 10px;
  border: 1px solid #e3e3e3;
  border-radius: 6px;
  background: #ffffff;
  color: #4e4e4e;
  font-size: 13px;
  font-weight: 500;
}
</style>
