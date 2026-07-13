<template>
  <Header />
  <div class="body w-full min-w-0 pt-[60px] xl:pt-[67.8px]">
    <div class="cloud-server-page w-full min-w-0 bg-[#f5f7fa] !max-h-fit flex flex-col gap-y-4">
      <!-- 横幅图片 -->
      <MyBanner />

      <!-- 主要内容区域 -->
      <div class="main-content w-full min-w-0 max-w-full px-4 sm:px-6 py-4 pb-28 xl:pb-10">
        <div class="mx-auto flex max-w-[1644px] flex-col gap-4 xl:flex-row xl:items-start xl:gap-6">
          <div ref="leftColumnRef" class="min-w-0 flex flex-1 flex-col gap-y-4 xl:max-w-[1300px]">
            <!-- 区域选择 -->
            <div ref="regionAnchor">
              <Region />
            </div>
            <!-- 配置选择 -->
            <Config />
            <!-- 配置1 -->
            <Config2 />
            <!-- 操作系统选择 -->
            <System />

            <section class="warm-tips-card rounded-xl border border-[#e2e8f0] bg-white overflow-hidden shadow-sm">
              <div class="warm-tips-title flex items-center gap-2 px-4 py-3 border-b border-[#e2e8f0] bg-[#f8fafc]">
                <span class="inline-block w-[3px] h-4 rounded bg-[#0b5cff]" aria-hidden="true"></span>
                <span class="text-[15px] font-semibold text-[#1e293b]">温馨提示</span>
              </div>
              <div class="warm-tips-table">
                <div class="warm-tips-row">
                  <div class="warm-tips-label">发票说明</div>
                  <div class="warm-tips-value">以上产品价格均不含税，如需发票，请联系客服在控制台申请开票。</div>
                </div>
                <div class="warm-tips-row">
                  <div class="warm-tips-label">售后范围</div>
                  <div class="warm-tips-value">可免费提供宝塔安装服务（不免费提供网站搭建指导服务）。</div>
                </div>
                <div class="warm-tips-row">
                  <div class="warm-tips-label">攻击说明</div>
                  <div class="warm-tips-value">不同产品机房对攻击处理策略不同，具体详情请联系客服或提交工单。</div>
                </div>
                <div class="warm-tips-row">
                  <div class="warm-tips-label">注意事项</div>
                  <div class="warm-tips-value">
                    购买本司云产品必须实名，且禁止用于色情、博彩、诈骗、钓鱼、黑客、爆破、病毒、外挂、扫描、私服、影视、拨号、加速、挖矿、VOIP
                    等违法违规用途。禁止搭建 VPN、DNS、NTP、邮件、DDoS 攻击、代刷、发卡、支付中转、挖矿中转等业务，一经发现将永久关闭且不退款，并移交公安机关处理。
                  </div>
                </div>
              </div>
            </section>
          </div>

          <aside class="hidden xl:block xl:w-[320px] xl:shrink-0">
            <div ref="summaryAsideRef" class="buy-summary-aside" :style="summaryAsideStyle">
              <ClientOnly>
                <ServerFooter compact />
              </ClientOnly>
            </div>
          </aside>
        </div>
      </div>

      <!-- 移动端仍保留底部购买区 -->
      <div class="fixed bottom-0 left-0 z-50 w-full flex justify-center pointer-events-none xl:hidden">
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
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue';
import MyBanner from './template1-modules/banner.vue';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import Region from './template1-modules/region.vue';
import Config from './template1-modules/config.vue';
import Config2 from './template1-modules/config2.vue';
import System from './template1-modules/system.vue';
import ServerFooter from './template1-modules/server-footer.vue';

const regionAnchor = ref(null);
const leftColumnRef = ref(null);
const summaryAsideRef = ref(null);
const summaryTop = ref(92);
const summaryAsideStyle = computed(() => ({ top: `${summaryTop.value}px` }));
let layoutObserver = null;

const updateSummaryTop = () => {
  if (import.meta.server) return;
  if (window.innerWidth < 1280) return;
  const anchor = regionAnchor.value;
  const leftColumn = leftColumnRef.value;
  const card = summaryAsideRef.value;
  if (!anchor || !leftColumn || !card) return;

  const anchorViewportTop = anchor.getBoundingClientRect().top;
  const contentViewportBottom = leftColumn.getBoundingClientRect().bottom;
  const cardHeight = card.offsetHeight || 0;

  // 顶部对齐左侧首卡；到底部时卡片底边与左列底边严格对齐
  const baseTop = Math.max(92, anchorViewportTop);
  const maxTop = contentViewportBottom - cardHeight;
  summaryTop.value = Math.round(Math.min(baseTop, maxTop));
};

onMounted(() => {
  nextTick(() => {
    updateSummaryTop();
    requestAnimationFrame(updateSummaryTop);
    setTimeout(updateSummaryTop, 120);
  });
  window.addEventListener('resize', updateSummaryTop);
  window.addEventListener('scroll', updateSummaryTop, { passive: true });
  if (typeof ResizeObserver !== 'undefined') {
    layoutObserver = new ResizeObserver(() => updateSummaryTop());
    if (leftColumnRef.value) layoutObserver.observe(leftColumnRef.value);
    if (summaryAsideRef.value) layoutObserver.observe(summaryAsideRef.value);
  }
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateSummaryTop);
  window.removeEventListener('scroll', updateSummaryTop);
  if (layoutObserver) {
    layoutObserver.disconnect();
    layoutObserver = null;
  }
});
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

.warm-tips-table {
  display: flex;
  flex-direction: column;
}

.warm-tips-row {
  display: grid;
  grid-template-columns: 160px 1fr;
}

.warm-tips-row + .warm-tips-row {
  border-top: 1px solid #e2e8f0;
}

.warm-tips-label,
.warm-tips-value {
  padding: 14px 18px;
  line-height: 1.8;
  font-size: 14px;
}

.warm-tips-label {
  background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
  border-right: 1px solid #e2e8f0;
  color: #334155;
  font-weight: 600;
  white-space: nowrap;
}

.warm-tips-value {
  color: #475569;
}

@media (max-width: 768px) {
  .warm-tips-row {
    grid-template-columns: 1fr;
  }

  .warm-tips-label {
    border-right: none;
    border-bottom: 1px solid #e2e8f0;
    padding-bottom: 10px;
  }

  .warm-tips-value {
    padding-top: 10px;
  }
}

@media (min-width: 1280px) {
  .buy-summary-aside {
    position: fixed;
    right: max(24px, calc((100vw - 1644px) / 2));
    width: 320px;
    z-index: 40;
  }
}
</style>
