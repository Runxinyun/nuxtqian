<template>
  <div class="backend-unavailable">
    <div class="backend-unavailable__glow backend-unavailable__glow--left" />
    <div class="backend-unavailable__glow backend-unavailable__glow--right" />
    <div class="backend-unavailable__card">
      <div class="backend-unavailable__badge">
        <Icon name="mdi:alert-circle-outline" class="backend-unavailable__badge-icon" />
        <span>服务异常</span>
      </div>
      <div class="backend-unavailable__icon-wrap" aria-hidden="true">
        <svg class="backend-unavailable__icon" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="14" width="40" height="14" rx="6" />
          <rect x="12" y="36" width="40" height="14" rx="6" />
          <circle cx="20" cy="21" r="2.5" fill="currentColor" />
          <circle cx="20" cy="43" r="2.5" fill="currentColor" />
          <path d="M27 21H44" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
          <path d="M27 43H36" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
          <path d="M47 17L17 47" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" />
        </svg>
      </div>
      <h1 class="backend-unavailable__title">服务暂时不可用</h1>
      <p class="backend-unavailable__desc">
        {{ message || '当前无法连接后端服务，请检查接口服务是否启动、代理是否配置正确，然后再刷新重试。' }}
      </p>
      <div class="backend-unavailable__panel">
        <div class="backend-unavailable__panel-title">你可以先检查</div>
        <ul class="backend-unavailable__list">
          <li>后端接口服务是否已经启动</li>
          <li>本地代理或反向代理是否配置正确</li>
          <li>接口基础地址是否指向正确环境</li>
        </ul>
      </div>
      <div class="backend-unavailable__actions">
        <el-button type="primary" class="backend-unavailable__btn" @click="handleRetry">刷新重试</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  message: {
    type: String,
    default: '',
  },
});

const handleRetry = () => {
  if (import.meta.client) {
    window.location.reload();
  }
};
</script>

<style scoped>
.backend-unavailable {
  min-height: 100vh;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  overflow: hidden;
  background:
    radial-gradient(circle at top left, rgba(96, 165, 250, 0.18), transparent 28%),
    radial-gradient(circle at bottom right, rgba(59, 130, 246, 0.14), transparent 26%),
    linear-gradient(180deg, #f8fbff 0%, #eef4ff 100%);
}

.backend-unavailable__glow {
  position: absolute;
  width: 320px;
  height: 320px;
  border-radius: 50%;
  filter: blur(40px);
  opacity: 0.45;
  pointer-events: none;
}

.backend-unavailable__glow--left {
  top: 8%;
  left: -80px;
  background: rgba(125, 211, 252, 0.55);
}

.backend-unavailable__glow--right {
  right: -80px;
  bottom: 8%;
  background: rgba(96, 165, 250, 0.38);
}

.backend-unavailable__card {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 560px;
  padding: 40px 36px 32px;
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.75);
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 24px 80px rgba(15, 23, 42, 0.1);
  backdrop-filter: blur(18px);
  text-align: center;
}

.backend-unavailable__badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  background: #eff6ff;
  color: #2563eb;
  font-size: 13px;
  font-weight: 600;
}

.backend-unavailable__badge-icon {
  font-size: 16px;
}

.backend-unavailable__icon-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 88px;
  height: 88px;
  margin: 20px auto 0;
  border-radius: 24px;
  background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6);
}

.backend-unavailable__icon {
  width: 42px;
  height: 42px;
  color: #2563eb;
  stroke: currentColor;
}

.backend-unavailable__title {
  margin: 20px 0 12px;
  font-size: 30px;
  font-weight: 700;
  color: #0f172a;
}

.backend-unavailable__desc {
  margin: 0;
  font-size: 14px;
  line-height: 1.7;
  color: #64748b;
}

.backend-unavailable__panel {
  margin-top: 20px;
  padding: 16px 18px;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  text-align: left;
}

.backend-unavailable__panel-title {
  margin-bottom: 10px;
  font-size: 14px;
  font-weight: 600;
  color: #0f172a;
}

.backend-unavailable__list {
  margin: 0;
  padding-left: 18px;
  color: #64748b;
  font-size: 13px;
  line-height: 1.8;
}

.backend-unavailable__actions {
  margin-top: 24px;
}

.backend-unavailable__btn {
  min-width: 120px;
}

@media (max-width: 640px) {
  .backend-unavailable {
    padding: 16px;
  }

  .backend-unavailable__card {
    padding: 28px 20px 24px;
    border-radius: 20px;
  }

  .backend-unavailable__title {
    font-size: 24px;
  }
}
</style>
