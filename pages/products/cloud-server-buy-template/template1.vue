<template>
  <Header />
  <div class="body w-full min-w-0 pt-[60px] xl:pt-[67.8px]">
    <div class="cloud-server-page w-full min-w-0 bg-[#f5f7fa] !max-h-fit flex flex-col gap-y-4">
      <!-- 横幅图片 -->
      <MyBanner />

      <!-- 主要内容区域 -->
      <div class="main-content w-full min-w-0 max-w-full px-4 sm:px-6 py-4 pb-10">
        <div class="mx-auto flex max-w-[1644px] flex-col gap-4 xl:flex-row xl:items-start xl:gap-6">
          <div class="min-w-0 flex flex-1 flex-col gap-y-4 xl:max-w-[1300px]">
            <!-- 区域选择 -->
            <Region />
            <!-- 配置选择 -->
            <Config />
            <!-- 配置1 -->
            <Config2 />
            <!-- 操作系统选择 -->
            <System />
          </div>

          <aside class="hidden xl:block xl:w-[320px] xl:shrink-0 xl:sticky xl:top-[92px]">
            <ClientOnly>
              <ServerFooter compact />
            </ClientOnly>
          </aside>
        </div>
      </div>

      <!-- 移动端仍保留底部购买区 -->
      <div class="sticky bottom-0 z-50 w-full flex justify-center pointer-events-none xl:hidden">
        <div class="w-full md:w-[1300px] px-4 sm:px-6 pb-4 pointer-events-auto">
          <ClientOnly>
            <ServerFooter />
          </ClientOnly>
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import MyBanner from './template1-modules/banner.vue';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import Region from './template1-modules/region.vue';
import Config from './template1-modules/config.vue';
import Config2 from './template1-modules/config2.vue';
import System from './template1-modules/system.vue';
import ServerFooter from './template1-modules/server-footer.vue';
</script>

<style scoped>
/* 自定义 Element Plus 组件样式 */
/* 滑块样式 */
.el-slider__runway {
  background: linear-gradient(to right, #0066ff 0%, #0066ff 50%, #e2e8f0 50%, #e2e8f0 100%);
}

.el-slider__bar {
  background: #0066ff;
}

.el-slider__button {
  width: 24px;
  height: 24px;
  background: white;
  border: 2px solid #0066ff;
  box-shadow: 0 2px 8px rgba(0, 102, 255, 0.2);
  transition: all 0.3s ease;
}

.el-slider__button:hover {
  transform: scale(1.1);
}

/* 下拉选择框样式 */
.el-select .el-input__inner {
  padding: 4px 32px 4px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 14px;
  color: #1e293b;
  background: white;
  cursor: pointer;
  min-width: 120px;
}

.el-select .el-input__suffix {
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
}

/* 按钮样式覆盖 */
.el-button--plain {
  background: linear-gradient(to bottom, #ffffff, #f8fafc);
  color: #64748b;
}

.el-button--plain:hover {
  background: linear-gradient(to bottom, #f0f7ff, #e6f0ff);
  color: #0066ff;
}

/* 动画效果 */
.animate-fade-in-up {
  animation: fadeInUp 0.8s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 响应式调整 */
@media (max-width: 768px) {
  .region-select .select-options {
    flex-direction: column;
    gap: 8px;
  }

  .region-select .option-label {
    padding-top: 0;
  }

  .region-select .option-items {
    width: 100%;
  }

  .region-select .select-item {
    min-width: 100%;
  }

  .os-types {
    flex-direction: column;
  }

  .os-type-btn {
    width: 100%;
    justify-content: center;
  }

  .version-card {
    min-width: 100%;
  }

  .login-select {
    padding: 24px;
  }

  .login-row {
    flex-direction: column;
    gap: 16px;
  }

  .password-desc {
    padding-left: 16px;
  }
}

@media (max-width: 1024px) {
  .purchase-info {
    flex-direction: column;
    gap: 16px;
  }

  .info-group {
    flex-wrap: wrap;
    gap: 16px;
  }

  .purchase-options {
    width: 100%;
    justify-content: space-between;
  }

  .price-action {
    width: 100%;
    justify-content: space-between;
  }
}
</style>
