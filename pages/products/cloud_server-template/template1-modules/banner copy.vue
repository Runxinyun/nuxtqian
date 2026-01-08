<template>
  <section class="relative flex items-center overflow-hidden bg-[#EEF4FF] h-[calc(100vh-150px)]">
    <!-- 左侧文案 -->
    <div class="relative z-10 mx-auto w-full max-w-[1460px] px-6 lg:px-8">
      <div class="">
        <h1 class="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
          高性能云服务器，稳定承载你的访问
        </h1>

        <p class="mt-5 text-base leading-relaxed text-gray-700 sm:text-lg">
          基于高性能计算节点与多线路网络架构，提供稳定、低延迟的云服务器服务。<br />
          适用于网站部署、业务系统、应用开发等多种场景，弹性扩展，按需使用。
        </p>

        <div class="mt-12">
          <NuxtLink
            to="/products/cloud-server-buy"
            class="inline-flex h-12 items-center justify-center rounded-full bg-primary px-14 text-base font-semibold text-white shadow-[0_12px_30px_rgba(64,158,255,0.28)] transition-all duration-200 hover:bg-primary-dark hover:shadow-[0_18px_40px_rgba(64,158,255,0.35)]"
          >
            立即选购
          </NuxtLink>

          <p class="mt-3 text-sm text-gray-500">分钟级开通 · 弹性配置 · 稳定可靠</p>
        </div>
      </div>
    </div>

    <!-- 右侧插画（绝对定位，不参与布局） -->
    <img
      src="@/assets/img/banner-kk-img.62c5443f.png"
      alt="云服务器插画"
      class="pointer-events-none absolute bottom-4 right-0 w-[55%] max-w-[860px] object-contain"
      loading="eager"
      decoding="async"
    />
  </section>
</template>

<script setup lang="ts"></script>
