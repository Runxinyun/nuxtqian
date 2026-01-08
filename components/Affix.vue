<template>
  <ClientOnly>
    <div class="Affix fixed bottom-24 right-5 z-20 flex flex-col gap-4 items-center justify-center">
      <div
        class="w-[50px] h-[150px] bg-white shadow-[0_0_10px_rgba(19,55,83,0.08)] opacity-100 rounded-[50px] flex flex-col justify-center items-center gap-3"
      >
        <el-popover
          popper-class="popperClassAffix"
          v-for="(item, index) in buttonIcons"
          :key="index"
          placement="left"
          :title="item.t"
          trigger="hover"
          style="min-width: 280px !important"
        >
          <template #reference>
            <div>
              <img :src="item.icon" class="w-[24px] h-[24px]" alt="" />
              <el-divider v-if="index !== buttonIcons.length - 1" class="!my-1" />
            </div>
          </template>
          <img v-if="item.name === '微信扫码'" :src="useSysBaseConfig('RUNXIN_WECHAT_QR_CODE_URL')" alt="" />
          <div v-else class="break-all grid grid-cols-2 gap-2">
            <p class="flex items-center gap-x-2" v-for="(item1, index) in item.data" :key="index">
              <img :src="item.icon" class="w-[20px] h-[20px]" alt="" />
              <el-link :style="{ color: item.color }" type="primary">{{ item1 }} </el-link>
            </p>
          </div>
        </el-popover>
      </div>

      <el-button
        class="!w-14 !h-14 flex flex-col justify-center items-center gap-1 !opacity-85 !bg-white !shadow-[0_0_10px_rgba(19,55,83,0.08)]"
        circle
        @click="clickH('返回顶部')"
        style="margin-left: 0"
      >
        <div class="flex flex-col justify-center items-center gap-1">
          <Icon name="mdi:arrow-up" class="text-[21px]" />
          <div class="text-[10px]">返回顶部</div>
        </div>
      </el-button>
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
    icon: wx, // 微信图标
  },
  {
    t: '通过QQ聊天',
    name: 'QQ聊天',
    color: '#4884FF', // QQ官方蓝色
    icon: qq, // QQ聊天图标
    data: useSysBaseConfig('RUNXIN_QQ_NUMBER') ? useSysBaseConfig('RUNXIN_QQ_NUMBER').split(',') : '',
  },
  {
    t: '直接拨打电话',
    name: '电话拨号',
    color: '#FF5722', // 更鲜明的橙红色
    icon: phone, // 电话拨号图标，更形象
    data: useSysBaseConfig('RUNXIN_SERVICE_HOTLINE') ? useSysBaseConfig('RUNXIN_SERVICE_HOTLINE').split(',') : '',
  },
]);
</script>

<style lang="scss">
.popperClassAffix {
  min-width: 280px !important;
}
</style>
