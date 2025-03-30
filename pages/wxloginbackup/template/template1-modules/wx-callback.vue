<template>
  <div
    class="min-h-screen py-28 flex items-center justify-center bg-gradient-to-br from-blue-50 to-white px-4 sm:px-6 lg:px-8"
  >
    <div class="w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl lg:shadow-2xl">
      <!-- 标题区域 -->
      <div class="text-center mb-8">
        <h1
          class="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2"
        >
          微信登录回调
        </h1>
        <p class="text-base text-gray-600 flex items-center justify-center gap-2">
          <ClientOnly>
            <Icon name="mdi:information-outline" class="text-gray-500 text-base" />
          </ClientOnly>

          请根据您的账号状态选择操作
        </p>
      </div>

      <!-- 标签页切换 -->
      <el-tabs v-model="activeTab" type="card" class="mb-6">
        <el-tab-pane name="link" label="关联已有账号">
          <template #label>
            <span class="flex items-center gap-2">
              <ClientOnly>
                <Icon name="mdi:link" class="text-blue-400 text-base" />
              </ClientOnly>

              关联已有账号
            </span>
          </template>
          <WxLogin />
        </el-tab-pane>
        <el-tab-pane name="register" label="注册新账号">
          <template #label>
            <span class="flex items-center gap-2">
              <ClientOnly>
                <Icon name="mdi:account-plus" class="text-blue-400 text-base" />
              </ClientOnly>

              注册新账号
            </span>
          </template>
          <WxRegister />
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { ElTabs, ElTabPane, ElForm, ElFormItem, ElInput, ElButton } from 'element-plus';
import WxLogin from './wx-login.vue';
import WxRegister from './wx-register.vue';

// 标签页状态
const activeTab = ref('link'); // 'link' 或 'register'
</script>

<style scoped>
/* 响应式设计 */
@media (max-width: 640px) {
  .max-w-md {
    box-shadow: none;
    padding: 20px;
  }

  .text-3xl {
    font-size: 1.5rem;
  }

  .text-base {
    font-size: 0.875rem;
  }

  .h-12 {
    height: 48px;
  }

  .h-10 {
    height: 40px;
  }
}
</style>
