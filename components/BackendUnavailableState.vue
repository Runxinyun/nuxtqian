<template>
  <div class="backend-unavailable">
    <div class="backend-unavailable__glow backend-unavailable__glow--left"></div>
    <div class="backend-unavailable__glow backend-unavailable__glow--right"></div>
    <div class="backend-unavailable__card">
      <div class="backend-unavailable__badge">
        <Icon name="mdi:cloud-alert-outline" />
        <span>服务异常</span>
      </div>
      <div class="backend-unavailable__icon">
        <Icon name="mdi:server-network-off" />
      </div>
      <h1>后端服务连接失败</h1>
      <p>{{ message || '当前无法连接后端接口，请稍后刷新重试。' }}</p>
      <div class="backend-unavailable__tips">
        <span>可能原因：</span>
        <ul>
          <li>后端服务未启动或接口地址配置错误</li>
          <li>接口响应超时或网络异常</li>
          <li>反向代理 / 跨域代理暂时不可用</li>
        </ul>
      </div>
      <el-button type="primary" class="backend-unavailable__button" @click="reload">刷新重试</el-button>
    </div>
  </div>
</template>

<script lang="ts" setup>
defineProps<{
  message?: string;
}>();

const reload = () => {
  window.location.reload();
};
</script>

<style scoped>
.backend-unavailable {
  min-height: 100vh;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 20px;
  overflow: hidden;
  background:
    radial-gradient(circle at 16% 12%, rgba(37, 99, 235, 0.14), transparent 28%),
    radial-gradient(circle at 86% 84%, rgba(14, 165, 233, 0.12), transparent 30%),
    linear-gradient(180deg, #f8fbff 0%, #edf4ff 100%);
}

.backend-unavailable__glow {
  position: absolute;
  width: 340px;
  height: 340px;
  border-radius: 999px;
  filter: blur(40px);
  opacity: 0.38;
  pointer-events: none;
}

.backend-unavailable__glow--left {
  top: 8%;
  left: -110px;
  background: #bfdbfe;
}

.backend-unavailable__glow--right {
  right: -120px;
  bottom: 8%;
  background: #bae6fd;
}

.backend-unavailable__card {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 560px;
  padding: 42px 40px 36px;
  text-align: center;
  border: 1px solid rgba(219, 234, 254, 0.9);
  border-radius: 26px;
  background: rgba(255, 255, 255, 0.94);
  box-shadow: 0 28px 80px rgba(15, 23, 42, 0.12);
  backdrop-filter: blur(18px);
}

.backend-unavailable__badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  margin-bottom: 18px;
  border: 1px solid #dbeafe;
  border-radius: 999px;
  background: #eff6ff;
  color: #2563eb;
  font-size: 13px;
  font-weight: 600;
}

.backend-unavailable__icon {
  width: 84px;
  height: 84px;
  margin: 0 auto 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 28px;
  background: linear-gradient(135deg, #eaf3ff 0%, #dbeafe 100%);
  color: #0158fd;
  font-size: 42px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8);
}

.backend-unavailable h1 {
  margin: 0 0 12px;
  color: #0f172a;
  font-size: 30px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.backend-unavailable p {
  margin: 0;
  color: #64748b;
  font-size: 15px;
  line-height: 1.7;
}

.backend-unavailable__tips {
  margin: 26px 0 24px;
  padding: 18px 20px;
  text-align: left;
  border: 1px solid #e2e8f0;
  border-radius: 18px;
  background: linear-gradient(180deg, #f8fbff 0%, #f8fafc 100%);
  color: #475569;
  font-size: 14px;
}

.backend-unavailable__tips span {
  display: block;
  margin-bottom: 10px;
  font-weight: 600;
  color: #0f172a;
}

.backend-unavailable__tips ul {
  margin: 0;
  padding-left: 18px;
  line-height: 1.9;
}

.backend-unavailable__button {
  min-width: 132px;
  height: 40px;
  border-radius: 8px;
  font-weight: 600;
  box-shadow: 0 10px 24px rgba(1, 88, 253, 0.22);
}

@media (max-width: 640px) {
  .backend-unavailable__card {
    padding: 32px 22px 28px;
    border-radius: 22px;
  }

  .backend-unavailable h1 {
    font-size: 24px;
  }

  .backend-unavailable p {
    font-size: 14px;
  }
}
</style>
