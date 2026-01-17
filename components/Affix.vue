<template>
  <ClientOnly>
    <div class="Affix fixed top-1/2 -translate-y-1/2 right-6 z-50 flex flex-col gap-3 items-center">
      <!-- 客服按钮组 -->
      <div class="service-buttons bg-white rounded-2xl shadow-lg border border-gray-100 p-3 flex flex-col gap-2">
        <el-popover
          popper-class="popperClassAffix"
          v-for="(item, index) in buttonIcons"
          :key="index"
          placement="left"
          :title="item.t"
          trigger="hover"
          :width="280"
        >
          <template #reference>
            <button
              class="service-btn w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-md"
              :class="item.btnClass"
            >
              <img :src="item.icon" class="w-6 h-6" :alt="item.name" />
            </button>
          </template>
          <div v-if="item.name === '微信扫码'" class="flex justify-center p-2">
            <img :src="useSysBaseConfig('RUNXIN_WECHAT_QR_CODE_URL')" class="w-48 h-48" alt="微信二维码" />
          </div>
          <div v-else class="grid grid-cols-1 gap-3 p-2">
            <a
              v-for="(item1, idx) in item.data"
              :key="idx"
              :href="item.linkPrefix + item1"
              class="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors group"
            >
              <div
                class="w-8 h-8 rounded-lg flex items-center justify-center"
                :style="{ backgroundColor: item.color + '15' }"
              >
                <img :src="item.icon" class="w-5 h-5" alt="" />
              </div>
              <span class="text-sm font-medium text-gray-700 group-hover:text-primary-600">{{ item1 }}</span>
            </a>
          </div>
        </el-popover>
      </div>

      <!-- 返回顶部按钮 -->
      <button
        @click="clickH('返回顶部')"
        class="back-to-top w-14 h-14 bg-white rounded-full shadow-lg border border-gray-100 flex flex-col items-center justify-center gap-0.5 transition-all duration-300 hover:bg-primary-500 hover:border-primary-500 hover:shadow-xl hover:-translate-y-1 group"
      >
        <Icon name="mdi:arrow-up" class="text-xl text-gray-600 group-hover:text-white transition-colors" />
        <span class="text-[10px] text-gray-500 group-hover:text-white transition-colors">TOP</span>
      </button>
    </div>
  </ClientOnly>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import qq from '@/assets/svg/qq.svg';
import wx from '@/assets/svg/wx.svg';
import phone from '@/assets/svg/phone.svg';

// 按钮点击事件
const clickH = (item: any) => {
  if (item.name === '微信联系') {
    // 微信联系
  } else if (item.name === '电话咨询') {
    // 电话咨询
  } else {
    // 返回顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

const buttonIcons = computed(() => [
  {
    t: '微信扫码添加好友',
    name: '微信扫码',
    color: '#07C160', // 微信官方绿色
    icon: wx,
    btnClass: 'bg-green-50 hover:bg-green-100',
    linkPrefix: '',
  },
  {
    t: '通过QQ聊天',
    name: 'QQ聊天',
    color: '#4884FF', // QQ官方蓝色
    icon: qq,
    btnClass: 'bg-blue-50 hover:bg-blue-100',
    data: useSysBaseConfig('RUNXIN_QQ_NUMBER') ? useSysBaseConfig('RUNXIN_QQ_NUMBER').split(',') : [],
    linkPrefix: 'tencent://message/?uin=',
  },
  {
    t: '直接拨打电话',
    name: '电话拨号',
    color: '#FF5722', // 橙红色
    icon: phone,
    btnClass: 'bg-orange-50 hover:bg-orange-100',
    data: useSysBaseConfig('RUNXIN_SERVICE_HOTLINE') ? useSysBaseConfig('RUNXIN_SERVICE_HOTLINE').split(',') : [],
    linkPrefix: 'tel:',
  },
]);
</script>

<style lang="scss" scoped>
.Affix {
  animation: slideIn 0.3s ease-out;
}

@keyframes slideIn {
  from {
    transform: translateX(100px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.service-buttons {
  backdrop-filter: blur(10px);
}

.service-btn {
  cursor: pointer;
  border: 1px solid transparent;

  &:active {
    transform: scale(0.95);
  }
}

.back-to-top {
  cursor: pointer;

  &:active {
    transform: scale(0.95) translateY(-4px);
  }
}

/* Popover 样式优化 */
:deep(.el-popover.popperClassAffix) {
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
  
  .el-popover__title {
    font-weight: 600;
    color: #1f2937;
    border-bottom: 1px solid #f3f4f6;
    padding-bottom: 12px;
    margin-bottom: 12px;
  }
}
</style>
