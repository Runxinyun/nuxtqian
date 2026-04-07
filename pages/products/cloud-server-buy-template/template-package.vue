<template>
  <Header />
  <div class="body w-full min-w-0 pt-[60px] xl:pt-[67.8px]">
    <div class="cloud-server-page w-full min-w-0 bg-[#f5f7fa] !max-h-fit flex flex-col gap-y-4">
      <BannerPackage />

      <div class="main-content w-full min-w-0 max-w-full px-4 sm:px-6 py-4 pb-10">
        <div class="mx-auto flex max-w-[1644px] flex-col gap-4 xl:flex-row xl:items-start xl:gap-6">
          <div class="min-w-0 flex flex-1 flex-col gap-y-4 xl:max-w-[1300px]">
            <Region />
            <ConfigPackage />
            <System />
          </div>

          <aside class="hidden xl:block xl:w-[320px] xl:shrink-0 xl:sticky xl:top-[92px]">
            <ClientOnly>
              <ServerFooter compact />
            </ClientOnly>
          </aside>
        </div>
      </div>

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
import BannerPackage from './template1-modules/banner-package.vue';
import Header from '@/components/Header.vue';
import Footer from '@/components/Footer.vue';
import Region from './template1-modules/region.vue';
import ConfigPackage from './template1-modules/config-package.vue';
import System from './template1-modules/system.vue';
import ServerFooter from './template1-modules/server-footer.vue';
</script>

<style scoped>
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
