<!-- CaptchaDialog.vue -->
<template>
  <div class="!w-[320px] !md:w-[440px] p-4 rounded-lg text-white flex items-center gap-2 animate-fade-in">
    <!-- 输入框 -->
    <input
      v-model="ipt"
      placeholder="验证码"
      id="captcha-input"
      class="flex-1 p-2 border border-gray-600 rounded-md text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
    />

    <!-- 验证码图片或加载状态 -->
    <img
      v-if="captcha && !loading"
      :src="captcha"
      class="w-24 h-[38.6px] object-contain rounded-md cursor-pointer transition-all duration-300 hover:opacity-80 border border-gray-300"
      @click="refreshCaptcha"
    />
    <div v-else class="w-20 h-10 flex items-center justify-center bg-gray-700 rounded-md text-xs">加载中...</div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { loginStore } from '@/store/modules/login/index';

// 初始化 store 和状态
const login = loginStore();
const captcha = ref<string | null>(null); // 存储验证码图片 URL
const loading = ref(false); // 加载状态
const { isMobile } = useDevice();
let ipt = ref('');
// 获取回来的图片验证码数据
let picData = ref(null);

// 加载验证码
const loadCaptcha = async () => {
  loading.value = true;
  const res = await login.getPhoneCode();
  picData.value = res;
  captcha.value =
    res.validCodeBase64 ||
    'https://ts1.tc.mm.bing.net/th?id=ODLS.3dc6f5f0-f66b-4880-893d-62d29cba6f62&w=32&h=32&qlt=90&pcl=fffffa&o=6&pid=1.2';
  loading.value = false;
};

// 点击更换验证码
const refreshCaptcha = async () => {
  await loadCaptcha();
};

// 初次加载验证码
onMounted(() => {
  loadCaptcha();
});

defineExpose({ picData, ipt });
</script>
