<template>
  <section
    v-if="!onlyContent"
    class="login-select p-6 bg-white rounded-xl shadow-sm"
    v-loading="loading"
    element-loading-text="初始化登录方式中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <h2 class="section-title text-2xl font-bold text-[#1e293b] mb-6 animate-fade-in-up">登录方式</h2>

    <el-form ref="formRef" :model="form" :rules="rules" label-width="0" class="login-container mt-6">
      <div class="login-row flex flex-col md:flex-row gap-10">
        <div class="row-label min-w-[80px] text-sm text-[#475569] font-medium pt-6">密码设置</div>
        <div class="login-content flex-1 space-y-4">
          <!-- 自动生成密码卡片 -->
          <div
            v-if="passwordMode === 'auto'"
            class="password-card p-6 bg-gradient-to-br from-[#f8fafc] to-white border border-[#0066ff]/20 rounded-xl shadow-md cursor-pointer transition-all"
            @click="switchToCustom"
          >
            <div class="flex items-center gap-3 mb-3">
              <div class="w-2 h-2 rounded-full bg-[#0066ff] shadow-[0_0_0_4px_rgba(0,102,255,0.1)]"></div>
              <span class="text-sm font-medium text-[#1e293b]">已启用自动生成密码 (点击自定义密码)</span>
            </div>
            <p class="pl-5 text-sm text-[#64748b] relative">系统将生成符合安全标准的强密码，并通过站内信发送</p>
          </div>

          <!-- 自定义密码卡片 -->
          <div
            v-else
            class="password-card p-6 bg-gradient-to-br from-[#f8fafc] to-white border border-[#0066ff]/20 rounded-xl shadow-md transition-all"
          >
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center gap-3">
                <div class="w-2 h-2 rounded-full bg-[#0066ff] shadow-[0_0_0_4px_rgba(0,102,255,0.1)]"></div>
                <span class="text-sm font-medium text-[#1e293b]">自定义密码</span>
              </div>
              <button class="text-sm text-[#0066ff] hover:underline" @click="switchToAuto">返回自动生成</button>
            </div>

            <div class="mt-2 pl-5 space-y-4">
              <el-form-item prop="password">
                <label class="block text-sm text-[#475569] mb-1">登录密码</label>
                <el-input
                  type="password"
                  show-password
                  v-model="form.password"
                  placeholder="≥14位，须含大小写+数字+特殊符号"
                  class="w-full"
                />
                <small class="text-xs text-gray-500 mt-1 block">
                  至少 14 位；须含大写、小写、数字与特殊符号；禁止中文、全角、空格、emoji 及 \ / : * ? 双引号 尖括号 竖线；禁止 3
                  位及以上连续相同字符与弱序列（如 123456、abcdef、password）
                </small>
              </el-form-item>

              <el-form-item prop="confirmPassword">
                <label class="block text-sm text-[#475569] mb-1">确认密码</label>
                <el-input
                  type="password"
                  show-password
                  v-model="form.confirmPassword"
                  placeholder="请再次输入密码"
                  class="w-full"
                />
              </el-form-item>
            </div>
          </div>
        </div>
      </div>
    </el-form>
  </section>

  <!-- 嵌入操作系统一块时：只渲染密码设置内容（可选）+ 购买量 -->
  <div v-else-if="showPasswordForm" class="login-content-embed mt-4">
    <el-form ref="formRef" :model="form" :rules="rules" label-width="0" class="login-container">
      <!-- 点击「设置密码」时直接显示密码输入框，不再显示自动生成提示卡片 -->
      <div class="login-content flex-1 space-y-4">
        <div class="password-card p-6 bg-gradient-to-br from-[#f8fafc] to-white border border-[#0066ff]/20 rounded-xl shadow-md transition-all">
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-center gap-3">
              <div class="w-2 h-2 rounded-full bg-[#0066ff] shadow-[0_0_0_4px_rgba(0,102,255,0.1)]"></div>
              <span class="text-sm font-medium text-[#1e293b]">自定义密码</span>
            </div>
            <button class="text-sm text-[#0066ff] hover:underline" type="button" @click="switchToAuto">返回自动生成</button>
          </div>
          <div class="mt-2 pl-5 space-y-4">
            <el-form-item prop="password">
              <label class="block text-sm text-[#475569] mb-1">登录密码</label>
              <el-input
                type="password"
                show-password
                v-model="form.password"
                placeholder="≥14位，须含大小写+数字+特殊符号"
                class="w-full"
              />
              <small class="text-xs text-gray-500 mt-1 block">
                至少 14 位；须含大写、小写、数字与特殊符号；禁止中文、全角、空格、emoji 及 \ / : * ? 双引号 尖括号 竖线；禁止 3
                位及以上连续相同字符与弱序列（如 123456、abcdef、password）
              </small>
            </el-form-item>
            <el-form-item prop="confirmPassword">
              <label class="block text-sm text-[#475569] mb-1">确认密码</label>
              <el-input
                type="password"
                show-password
                v-model="form.confirmPassword"
                placeholder="请再次输入密码"
                class="w-full"
              />
            </el-form-item>
          </div>
        </div>
      </div>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch, computed } from 'vue';
import { serverBuyStore } from '@/store/modules/server-buy/index';
import { getOsLoginPasswordError } from '@/composables/osLoginPassword';
import { generateRandomPassword } from '@/composables/useGenerateRandomStr';

const props = withDefaults(
  defineProps<{ onlyContent?: boolean; showPasswordForm?: boolean }>(),
  { onlyContent: false, showPasswordForm: true }
);
const emit = defineEmits<{ (e: 'back-to-auto'): void }>();

const loading = ref(false); // 加载状态

const serverBuy = serverBuyStore();

// 模式：自动 or 自定义（独立整段「登录方式」用）；嵌入操作系统时以 showPasswordForm 为准
const passwordMode = ref<'auto' | 'custom'>('auto');

/** 嵌入块以父级 showPasswordForm 为准；独立「登录方式」区块以 passwordMode 为准 */
const isCustomEntry = computed(() =>
  props.onlyContent ? props.showPasswordForm : passwordMode.value === 'custom'
);

watch(
  () => props.showPasswordForm,
  (show) => {
    if (!props.onlyContent) return;
    if (!show) {
      form.password = '';
      form.confirmPassword = '';
      const n = generateRandomPassword();
      serverBuy.collectConfig.loginPassword = n;
      serverBuy.collectConfig.loginPassword2 = n;
    }
  }
);

// 表单引用
const formRef = ref();

// 表单数据
const form = reactive({
  password: '',
  confirmPassword: '',
});

const rules = {
  password: [
    { required: true, message: '请输入密码', trigger: ['blur', 'change'] },
    {
      validator: (_: any, value: string, callback: (e?: Error) => void) => {
        if (!value) return callback();
        const err = getOsLoginPasswordError(value);
        if (err) callback(new Error(err));
        else callback();
      },
      trigger: ['blur', 'change'],
    },
  ],
  confirmPassword: [
    { required: true, message: '请再次输入密码', trigger: ['blur', 'change'] },
    {
      validator: (_: any, value: string, callback: (e?: Error) => void) => {
        if (value !== form.password) {
          callback(new Error('两次密码输入不一致'));
        } else {
          callback();
        }
      },
      trigger: ['blur', 'change'],
    },
  ],
};
onMounted(() => {
  const n = generateRandomPassword();
  serverBuy.collectConfig.loginPassword = n;
  serverBuy.collectConfig.loginPassword2 = n;
});
watch(
  () => [form.password, form.confirmPassword, isCustomEntry.value] as const,
  async () => {
    if (!isCustomEntry.value) return;
    if (form.password.length > 0 && form.confirmPassword.length > 0) {
      try {
        await formRef.value?.validateField(['password', 'confirmPassword']);
        serverBuy.collectConfig.loginPassword = form.password;
        serverBuy.collectConfig.loginPassword2 = form.confirmPassword;
      } catch {
        serverBuy.collectConfig.loginPassword = '';
        serverBuy.collectConfig.loginPassword2 = '';
      }
    } else {
      serverBuy.collectConfig.loginPassword = '';
      serverBuy.collectConfig.loginPassword2 = '';
    }
  },
  { immediate: true }
);
// 切换回自动模式（嵌入时通知父组件切回「自动生成」）
const switchToAuto = () => {
  passwordMode.value = 'auto';
  form.password = '';
  form.confirmPassword = '';
  const n = generateRandomPassword();
  serverBuy.collectConfig.loginPassword = n;
  serverBuy.collectConfig.loginPassword2 = n;
  emit('back-to-auto');
};

// 点击切换到自定义密码
const switchToCustom = () => {
  passwordMode.value = 'custom';
  serverBuy.collectConfig.loginPassword = '';
  serverBuy.collectConfig.loginPassword2 = '';
};
</script>

<style scoped>
.duration-pills button {
  padding-right: 1.5rem; /* 给“惠”角标留位 */
}
</style>
