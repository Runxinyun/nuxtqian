<template>
  <div class="flex items-center w-full h-full gap-x-16">
    <!-- 左侧菜单 -->
    <div class="left flex-[5.4] relative">
      <ul class="grid grid-cols-6 gap-2">
        <li v-for="(item, index) in menuData" :key="index" class="menu-item relative group">
          <NuxtLink :to="item.path" class="menu-link font-bold text-[16px] text-[#000] hover:text-blue-500">
            {{ $t(item.name) }}
          </NuxtLink>

          <!-- 下拉盒子 -->
          <div
            v-if="item.children && item.children.length > 0"
            class="dropdown-box fixed left-0 bg-gray-400/30 backdrop-blur-lg shadow-lg rounded-b-lg overflow-hidden z-50"
          >
            <div class="dropdown-content p-4">
              <el-scrollbar height="410px" class="px-4 md:px-16">
                <component :is="getDom(item)" :data="item" />
              </el-scrollbar>
            </div>
          </div>
        </li>
      </ul>
    </div>

    <!-- 右侧按钮 -->
    <div class="right flex-[2] flex justify-end gap-x-6 items-center">
      <!-- 语言切换下拉菜单 -->
      <el-dropdown trigger="click" class="relative">
        <span
          class="el-dropdown-link text-[16px] font-bold text-gray-800 cursor-pointer px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-all duration-300 flex items-center gap-1.5 shadow-sm"
        >
          {{ $t('language') }} <Icon name="mdi:chevron-down" class="w-4 h-4 text-gray-600" />
        </span>
        <template #dropdown>
          <el-dropdown-menu class="mt-2 p-1 bg-white shadow-md rounded-lg border border-gray-100">
            <el-dropdown-item
              @click="switchLocale('zh')"
              class="text-sm text-gray-700 hover:bg-blue-50 px-4 py-2 rounded"
            >
              简体中文
            </el-dropdown-item>
            <el-dropdown-item
              @click="switchLocale('zh-TW')"
              class="text-sm text-gray-700 hover:bg-blue-50 px-4 py-2 rounded"
            >
              繁體中文
            </el-dropdown-item>
            <el-dropdown-item
              @click="switchLocale('en')"
              class="text-sm text-gray-700 hover:bg-blue-50 px-4 py-2 rounded"
            >
              English
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>

      <!-- 现有按钮 -->
      <ElButton link class="!text-[16px] font-bold !text-[#000]">{{ $t('console') }}</ElButton>
      <ElButton @click="router.push('/login')" link class="!text-[16px] font-bold !text-[#000]">{{
        $t('login')
      }}</ElButton>
      <ElButton type="primary" class="min-h-[36px]">
        <span class="!text-[16px] font-bold">{{ $t('register') }}</span>
      </ElButton>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { menuData } from '@/constant/header';
import Products from './PcMenuModule/products.vue';
import Solutions from './PcMenuModule/solutions.vue';
import Services from './PcMenuModule/services.vue';
import Partnerships from './PcMenuModule/partnerships.vue';
import About from './PcMenuModule/about.vue';
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();
const { locale, setLocale } = useI18n();
function switchLocale(newLocale: any) {
  setLocale(newLocale);
  console.log('当前语言:', locale.value);
}

// 根据当前菜单名获取子菜单的组件
const getDom = (item: any) => {
  console.log(item);
  if (item.name === 'products') {
    return h(Products);
  } else if (item.name === 'solutions') {
    return h(Solutions);
  } else if (item.name === 'services') {
    return h(Services);
  } else if (item.name === 'partnerships') {
    return h(Partnerships);
  } else if (item.name === 'about') {
    return h(About);
  }
};
</script>

<style lang="scss" scoped>
// 菜单项样式
.menu-item {
  position: relative;
  padding: 8px 0;
}

// 菜单链接样式
.menu-link {
  position: relative;
  display: inline-block;
  transition: color 0.3s ease;

  &::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 100%;
    height: 2px;
    background-color: #409eff;
    transform: scaleX(0);
    transform-origin: bottom left;
    transition: transform 0.3s ease;
  }

  &:hover::after {
    transform: scaleX(1);
  }
}

// 下拉盒子样式
.dropdown-box {
  width: 100vw; // 宽度占满视口
  top: calc(100% + 4px); // 在一级菜单下方留 4px 间隙
  transform: scaleY(0); // 默认缩放到 0（隐藏）
  opacity: 0; // 默认透明
  transform-origin: top; // 从顶部开始缩放
  transition: transform 0.5s ease-in-out, opacity 0.3s ease-in-out; // 添加过渡效果
}

// 鼠标悬停时显示下拉盒子
.group:hover .dropdown-box {
  transform: scaleY(1); // 缩放到原始大小
  opacity: 1; // 完全显示
}
</style>
