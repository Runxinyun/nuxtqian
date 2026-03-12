<template>
  <ClientOnly>
    <div class="Affix fixed top-1/2 -translate-y-1/2 right-6 z-50 flex flex-col gap-3 items-center">
      <!-- 客服按钮组：客服、售后、电话、工单 -->
      <div class="service-buttons bg-white rounded-2xl shadow-lg border border-gray-200 p-2 flex flex-col gap-2 min-w-[72px]">
        <el-popover
          v-for="(item, index) in menuItems"
          :key="item.key"
          popper-class="popperClassAffix"
          placement="left"
          trigger="hover"
          :width="item.popoverWidth ?? 280"
          @show="activeIndex = index"
          @hide="activeIndex = -1"
        >
          <template #reference>
            <button
              class="service-btn flex flex-col items-center justify-center gap-1 py-2 px-3 rounded-xl border transition-all duration-200 min-h-[64px] w-full"
              :class="activeIndex === index ? 'bg-primary-500 border-primary-500 text-white shadow-md' : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'"
            >
              <Icon :name="item.icon" class="text-2xl shrink-0" />
              <span class="text-xs font-medium leading-tight">{{ item.label }}</span>
            </button>
          </template>

          <!-- 客服：在线客服（仅 QQ） -->
          <div v-if="item.key === 'service'" class="affix-popover-content">
            <div class="text-sm font-semibold text-gray-800 mb-3">在线客服</div>
            <div class="grid grid-cols-1 gap-2">
              <a
                v-for="(qqNum, idx) in qqList"
                :key="idx"
                :href="'tencent://message/?uin=' + qqNum"
                class="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors group"
              >
                <div class="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                  <img :src="qqSvg" class="w-5 h-5" alt="QQ" />
                </div>
                <span class="text-sm text-gray-700 group-hover:text-primary-600">QQ {{ qqNum }}</span>
              </a>
            </div>
          </div>

          <!-- 售后：微信售后服务 + 二维码 -->
          <div v-else-if="item.key === 'aftersale'" class="affix-popover-content text-center">
            <div class="text-base font-bold text-gray-800 mb-1">微信售后服务</div>
            <div class="text-xs text-gray-500 mb-4">24小时为您提供售后保障</div>
            <div class="flex justify-center">
              <img
                :src="useSysBaseConfig('RUNXIN_WECHAT_QR_CODE_URL')"
                class="w-44 h-44 object-contain rounded-lg border border-gray-100"
                alt="微信售后服务二维码"
              />
            </div>
          </div>

          <!-- 电话：全国服务电话 / 公司值班电话 -->
          <div v-else-if="item.key === 'phone'" class="affix-popover-content">
            <div class="space-y-4">
              <div v-if="phoneNumbers[0]" class="flex flex-col gap-1">
                <span class="text-xs text-gray-500">全国服务电话</span>
                <a :href="'tel:' + phoneNumbers[0]" class="flex items-center gap-2 text-gray-800 hover:text-primary-600 transition-colors">
                  <Icon name="mdi:phone" class="text-orange-500 shrink-0" />
                  <span class="text-sm font-medium">{{ phoneNumbers[0] }}</span>
                </a>
              </div>
              <div v-if="phoneNumbers[1]" class="flex flex-col gap-1">
                <span class="text-xs text-gray-500">公司值班电话</span>
                <a :href="'tel:' + phoneNumbers[1]" class="flex items-center gap-2 text-gray-800 hover:text-primary-600 transition-colors">
                  <Icon name="mdi:phone" class="text-orange-500 shrink-0" />
                  <span class="text-sm font-medium">{{ phoneNumbers[1] }}</span>
                </a>
              </div>
              <template v-if="!phoneNumbers.length">
                <span class="text-sm text-gray-500">暂无电话信息</span>
              </template>
            </div>
          </div>

          <!-- 工单：跳转控制台工单 -->
          <div v-else-if="item.key === 'workorder'" class="affix-popover-content">
            <div class="text-sm font-semibold text-gray-800 mb-2">工单服务</div>
            <p class="text-xs text-gray-500 mb-4">提交并跟踪技术支持工单</p>
            <NuxtLink
              to="/console/service"
              class="inline-flex items-center justify-center gap-2 w-full py-2 px-4 rounded-lg bg-primary-500 text-white text-sm font-medium hover:bg-primary-600 transition-colors"
            >
              <Icon name="mdi:ticket-confirmation-outline" class="text-lg" />
              提交工单
            </NuxtLink>
            <p class="text-xs text-gray-400 mt-2">登录后可在控制台查看工单列表</p>
          </div>
        </el-popover>
      </div>

      <!-- 返回顶部按钮 -->
      <button
        @click="scrollToTop"
        class="back-to-top w-14 h-14 bg-white rounded-full shadow-lg border border-gray-200 flex flex-col items-center justify-center gap-0.5 transition-all duration-300 hover:bg-primary-500 hover:border-primary-500 hover:shadow-xl hover:-translate-y-1 group"
      >
        <Icon name="mdi:arrow-up" class="text-xl text-gray-600 group-hover:text-white transition-colors" />
        <span class="text-[10px] text-gray-500 group-hover:text-white transition-colors">TOP</span>
      </button>
    </div>
  </ClientOnly>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';
import qqSvg from '@/assets/svg/qq.svg';

const activeIndex = ref(-1);

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const hotlineStr = computed(() => useSysBaseConfig('RUNXIN_SERVICE_HOTLINE') || '');
const phoneNumbers = computed(() => {
  const s = hotlineStr.value.trim();
  return s ? s.split(',').map((n: string) => n.trim()).filter(Boolean) : [];
});

const qqList = computed(() => {
  const raw = useSysBaseConfig('RUNXIN_QQ_NUMBER');
  return raw ? raw.split(',').map((n: string) => n.trim()).filter(Boolean) : [];
});

const menuItems = [
  { key: 'service', label: '客服', icon: 'mdi:headset', popoverWidth: 260 },
  { key: 'aftersale', label: '售后', icon: 'mdi:chat', popoverWidth: 260 },
  { key: 'phone', label: '电话', icon: 'mdi:phone', popoverWidth: 260 },
  { key: 'workorder', label: '工单', icon: 'mdi:clipboard-text', popoverWidth: 260 },
];
</script>

<style lang="scss" scoped>
.Affix {
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    transform: translate(100px, -50%);
    opacity: 0;
  }
  to {
    transform: translate(0, -50%);
    opacity: 1;
  }
}

.service-buttons {
  backdrop-filter: blur(10px);
}

.service-btn {
  cursor: pointer;

  &:active {
    transform: scale(0.98);
  }
}

.back-to-top {
  cursor: pointer;

  &:active {
    transform: scale(0.95) translateY(-4px);
  }
}

/* Popover 内容统一内边距 */
.affix-popover-content {
  padding: 4px 0;
}
</style>

<style lang="scss">
/* 右侧客服 Popover 全局样式（无 scoped） */
.popperClassAffix {
  border-radius: 12px !important;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1) !important;
  border: 1px solid #e5e7eb !important;
  padding: 16px 18px !important;
}
</style>
