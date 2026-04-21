<!-- CaptchaDialog.vue -->
<template>
  <div class="captcha-dialog">
    <p class="captcha-dialog__hint">请输入右侧图片中的验证码</p>
    <div class="captcha-dialog__field">
      <input
        id="captcha-input"
        v-model.trim="ipt"
        placeholder="请输入验证码"
        autocomplete="off"
        spellcheck="false"
        class="captcha-dialog__input"
      />

      <button type="button" class="captcha-dialog__preview" @click="refreshCaptcha" :disabled="loading">
        <img v-if="captcha && !loading" :src="captcha" class="captcha-dialog__image" alt="验证码" />
        <span v-else class="captcha-dialog__loading">加载中...</span>
      </button>
    </div>
    <button type="button" class="captcha-dialog__refresh" @click="refreshCaptcha" :disabled="loading">
      看不清？换一张
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { loginStore } from '@/store/modules/login/index';

// 初始化 store 和状态
const login = loginStore();
const captcha = ref<string | null>(null); // 存储验证码图片 URL
const loading = ref(false); // 加载状态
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

<style scoped lang="scss">
.captcha-dialog {
  width: 100%;
  color: #111827;
}

.captcha-dialog__hint {
  margin: 0 0 14px;
  font-size: 13px;
  line-height: 20px;
  color: #6b7280;
}

.captcha-dialog__field {
  display: flex;
  align-items: center;
  gap: 12px;
}

.captcha-dialog__input {
  flex: 1;
  min-width: 0;
  height: 44px;
  padding: 0 14px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  background: #fff;
  color: #111827;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.captcha-dialog__input::placeholder {
  color: #9ca3af;
}

.captcha-dialog__input:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
}

.captcha-dialog__preview {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 128px;
  min-width: 128px;
  height: 52px;
  padding: 0;
  border: 1px solid #dbe3f0;
  border-radius: 10px;
  background: linear-gradient(180deg, #ffffff 0%, #f8fbff 100%);
  cursor: pointer;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.captcha-dialog__preview:hover {
  border-color: #93c5fd;
  box-shadow: 0 8px 18px rgba(37, 99, 235, 0.08);
}

.captcha-dialog__preview:disabled {
  cursor: wait;
  opacity: 0.8;
}

.captcha-dialog__image {
  display: block;
  width: 100px;
  height: 38px;
  object-fit: fill;
}

.captcha-dialog__loading {
  font-size: 12px;
  color: #6b7280;
}

.captcha-dialog__refresh {
  margin-top: 10px;
  padding: 0;
  border: none;
  background: transparent;
  color: #2563eb;
  font-size: 12px;
  line-height: 18px;
  cursor: pointer;
}

.captcha-dialog__refresh:disabled {
  color: #94a3b8;
  cursor: wait;
}
</style>
