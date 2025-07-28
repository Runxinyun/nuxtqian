<template>
  <Header />

  <div class="body pt-[60px] xl:pt-[67.8px]">
    <AppBanner :title="$t('friendLinks.title')" :des="$t('introx.companyValues')" />

    <!-- container -->
    <div class="px-10 md:px-52 mb-96 gap-24">
      <h1
        class="text-xl mt-6 md:mt-20 mb-8 relative pl-8 before:content-[''] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[5px] before:bg-blue-500 text-blue-500"
      >
        {{ $t('friendLinks.companyProfile') }}
      </h1>

      <p style="color: var(--el-color-info)" class="text-sm">
        {{ $t('friendLinks.requirements', { sysName: useSysBaseConfig('RUNXIN_SYS_NAME') }) }}
      </p>

      <el-divider />

      <div class="flex h-[400px] mb-48">
        <div class="flex-1 h-full">
          <el-steps direction="vertical" :active="3">
            <el-step :title="$t('friendLinks.step1')">
              <template #description>
                <div class="flex gap-x-28 flex-wrap">
                  <div>
                    <p style="color: var(--el-color-info)" class="text-sm my-3 mb-8">
                      {{ $t('friendLinks.requirements', { sysName: useSysBaseConfig('RUNXIN_SYS_NAME') }) }}
                    </p>
                    <h1 class="my-3 text-[14px]" style="color: var(--el-color-info)">
                      {{ $t('friendLinks.textLinkCode') }}
                    </h1>
                    <Codemirror
                      class="code"
                      v-model="code"
                      :extensions="extensions"
                      :style="{ maxWidth: '300px' }"
                      :autofocus="true"
                      :disabled="false"
                    />
                    <el-button class="mt-3" :type="copied ? 'success' : 'primary'" @click="copy(source)">
                      <Icon name="mdi:check-circle" v-if="copied" />
                      {{ copied ? $t('friendLinks.copySuccess') : $t('friendLinks.copyCode') }}
                    </el-button>
                  </div>

                  <h1>
                    <div class="my-3 text-[14px]" style="color: var(--el-color-info)">
                      {{ $t('friendLinks.previewText') }}
                    </div>
                    <div class="my-3 text-[14px]" style="color: var(--el-color-info)">
                      <el-link
                        type="primary"
                        :underline="false"
                        target="_blank"
                        :href="useSysBaseConfig('RUNXIN_INTERNATIONAL_SITE_URL')"
                      >
                        {{ useSysBaseConfig('RUNXIN_SYS_NAME') }}
                      </el-link>
                    </div>
                  </h1>
                </div>

                <el-divider />

                <div class="flex gap-x-28 flex-wrap">
                  <div>
                    <h1 class="my-3 text-[14px]" style="color: var(--el-color-info)">
                      {{ $t('friendLinks.logoLinkCode') }}
                    </h1>
                    <Codemirror
                      v-model="logo"
                      :style="{ maxWidth: '300px' }"
                      :extensions="extensions"
                      :autofocus="true"
                      :disabled="false"
                    />
                    <el-button class="my-3 mb-12" :type="copied2 ? 'success' : 'primary'" @click="copy2(source2)">
                      <Icon name="mdi:check-circle" v-if="copied2" />
                      {{ copied2 ? $t('friendLinks.copySuccess') : $t('friendLinks.copyCode') }}
                    </el-button>
                  </div>

                  <h1>
                    <div class="my-3 text-[14px]" style="color: var(--el-color-info)">
                      {{ $t('friendLinks.previewLogo') }}
                    </div>
                    <el-image
                      class="flex w-[106px] h-[36px]"
                      fit="cover"
                      :src="useSysBaseConfig('RUNXIN_SYS_LOGO')"
                      alt="logo"
                    >
                      <template #error>
                        <el-skeleton variant="image" class="flex w-[106px] h-[36px]" :rows="0" animated />
                      </template>
                    </el-image>
                  </h1>
                </div>
              </template>
            </el-step>

            <el-step :title="$t('friendLinks.step2')">
              <template #description>
                <p style="color: var(--el-color-info)" class="text-sm my-3 mb-12">
                  {{ $t('friendLinks.sendEmail') }}
                  <span style="color: var(--el-color-primary)">
                    {{ useSysBaseConfig('RUNXIN_EMAIL') }}
                  </span>
                  。
                </p>
              </template>
            </el-step>

            <el-step :title="`${useSysBaseConfig('RUNXIN_SYS_NAME')}${$t('friendLinks.reviewReply')}`">
              <template #description>
                <p style="color: var(--el-color-info)" class="text-sm my-3 mb-12">
                  {{ $t('friendLinks.reviewNotice') }}
                </p>
              </template>
            </el-step>
          </el-steps>
        </div>
      </div>
    </div>
  </div>
  <!-- footer -->
  <Footer />
</template>

<style lang="scss" scoped></style>

<script lang="ts" setup>
import { ref, h, computed, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { Codemirror } from 'vue-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';
import { useClipboard } from '@vueuse/core';
useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-友情链接`,
  meta: [
    {
      name: 'description',
      content: useSysBaseConfig('RUNXIN_SYS_DEFAULT_DESCRRIPTION'),
    },
    {
      name: 'keywords',
      content: useSysBaseConfig('RUNXIN_SYS_KEYWORDS'),
    },
  ],
});
const code = computed(() => {
  return `<a target="_blank" href="${useSysBaseConfig('RUNXIN_SYS_HOME_URL')}">${useSysBaseConfig(
    'RUNXIN_SYS_NAME'
  )}</a>`;
});
const logo = computed(() => {
  return `<a target="_blank" href="${useSysBaseConfig('RUNXIN_SYS_HOME_URL')}"><img src="${useSysBaseConfig(
    'RUNXIN_SYS_LOGO'
  )}" alt=""></a>`;
});
const extensions = [javascript(), oneDark];

const source = computed(() => {
  return `<a target="_blank" href="${useSysBaseConfig('RUNXIN_SYS_HOME_URL')}">${useSysBaseConfig(
    'RUNXIN_SYS_NAME'
  )}</a>`;
});
let source2 = computed(() => {
  return `<a target="_blank" href="${useSysBaseConfig('RUNXIN_SYS_HOME_URL')}"><img src="${useSysBaseConfig(
    'RUNXIN_SYS_LOGO'
  )}" alt=""></a>`;
});
const { text, copy, copied, isSupported } = useClipboard({ source });
const {
  text: text2,
  copy: copy2,
  copied: copied2,
  isSupported: isSupported2,
} = useClipboard({ source: source2.value });

watch(
  () => copied.value,
  () => {
    if (isSupported.value) {
      if (copied.value) {
        window.$message?.success('复制成功');
      }
    } else {
      window.$message?.warning('对不起,您当前设备不支持复制');
    }
  }
);
watch(
  () => copied2.value,
  () => {
    if (isSupported2.value) {
      if (copied2.value) {
        window.$message?.success('复制成功');
      }
    } else {
      window.$message?.warning('对不起,您当前设备不支持复制');
    }
  }
);
</script>

<style lang="scss" scoped></style>
