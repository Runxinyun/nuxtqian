<template>
  <div class="switch-login-page">
    <div class="switch-login-card">
      <div class="switch-login-title">{{ statusTitle }}</div>
      <div class="switch-login-desc">{{ statusDesc }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
type ApiResponse<T = unknown> = {
  code?: number;
  data?: T;
  msg?: string;
};

const route = useRoute();
const token = useCookie('token');
const userInfo = useState('userInfo');

const statusTitle = ref('正在登录');
const statusDesc = ref('正在校验登录凭证，请稍候...');

const getTicket = () => {
  const rawTicket = route.query.ticket;
  return Array.isArray(rawTicket) ? rawTicket[0] : rawTicket;
};

onMounted(async () => {
  const ticket = getTicket();

  if (!ticket) {
    statusTitle.value = '登录失败';
    statusDesc.value = '缺少登录凭证，请从后台重新发起免登录跳转。';
    window.$message?.error(statusDesc.value);
    return navigateTo('/login');
  }

  const { data: switchRes } = await useApiFetch<ApiResponse<string>>('/auth/switch-login', {
    method: 'POST',
    body: { ticket },
  });

  if (switchRes?.code !== 200 || !switchRes.data) {
    statusTitle.value = '登录失败';
    statusDesc.value = switchRes?.msg || '登录凭证已失效，请从后台重新发起免登录跳转。';
    window.$message?.error(statusDesc.value);
    return navigateTo('/login');
  }

  token.value = switchRes.data;

  const { data: userRes } = await useApiFetch<ApiResponse>('/auth/c/getLoginUser', {
    headers: {
      token: token.value,
    } as any,
  });

  if (userRes?.code === 200) {
    userInfo.value = userRes.data;
  }

  statusTitle.value = '登录成功';
  statusDesc.value = '正在跳转控制台...';
  return navigateTo('/console');
});
</script>

<style scoped>
.switch-login-page {
  display: flex;
  min-height: 100vh;
  align-items: center;
  justify-content: center;
  background: #f6f8fb;
}

.switch-login-card {
  min-width: 320px;
  border-radius: 12px;
  background: #fff;
  padding: 32px;
  text-align: center;
  box-shadow: 0 10px 30px rgb(15 23 42 / 8%);
}

.switch-login-title {
  color: #1f2937;
  font-size: 20px;
  font-weight: 600;
}

.switch-login-desc {
  margin-top: 12px;
  color: #6b7280;
  font-size: 14px;
}
</style>
