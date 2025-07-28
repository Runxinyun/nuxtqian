<template>
  <Header />
  <div class="body pt-[60px] xl:pt-[67.8px]">
    <AppBanner title="aboutx.companyProfile" des="introx.companyValues" />

    <div class="px-4 md:px-16 mb-24">
      <h1
        class="text-xl mt-6 md:mt-24 mb-8 relative pl-8 before:content-[''] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[5px] before:bg-blue-500 text-blue-500"
      >
        {{ $t('aboutx.companyProfile') }}
      </h1>
      <p class="text-sm leading-7 mt-8" style="color: var(--el-color-info)">
        {{
          $t('aboutx.companyDescription1', {
            sysName: useSysBaseConfig('RUNXIN_SYS_NAME'),
            companyName: useSysBaseConfig('RUNXIN_COMPANY_NAME') || '暂无数据',
          })
        }}
        <br /><br />
        {{ $t('aboutx.companyDescription2', { companyName: useSysBaseConfig('RUNXIN_COMPANY_NAME') || '暂无数据' }) }}
        {{ $t('aboutx.companyDescription3', { companyName: useSysBaseConfig('RUNXIN_COMPANY_NAME') || '暂无数据' }) }}
        {{ $t('aboutx.companyDescription4', { companyName: useSysBaseConfig('RUNXIN_COMPANY_NAME') || '暂无数据' }) }}
        <br /><br />
        {{ $t('aboutx.companyDescription5', { companyName: useSysBaseConfig('RUNXIN_COMPANY_NAME') || '暂无数据' }) }}
      </p>

      <h1
        class="text-xl mt-6 md:mt-24 mb-8 relative pl-8 before:content-[''] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[5px] before:bg-blue-500 text-blue-500"
      >
        {{ $t('aboutx.legalStatement') }}
      </h1>
      <p class="text-sm leading-7 mt-8" style="color: var(--el-color-info)">
        {{
          $t('aboutx.legalNotice1', {
            sysName: useSysBaseConfig('RUNXIN_SYS_NAME'),
            homeUrl: useSysBaseConfig('RUNXIN_SYS_HOME_URL').slice(8),
          })
        }}<br /><br />
        {{ $t('aboutx.legalNotice2', { homeUrl: useSysBaseConfig('RUNXIN_SYS_HOME_URL').slice(8) }) }}
        {{
          $t('aboutx.legalNotice3', {
            homeUrl: useSysBaseConfig('RUNXIN_SYS_HOME_URL').slice(8),
            companyName: useSysBaseConfig('RUNXIN_COMPANY_NAME'),
            sysName: useSysBaseConfig('RUNXIN_SYS_NAME'),
          })
        }}
        {{ $t('aboutx.legalNotice4', { homeUrl: useSysBaseConfig('RUNXIN_SYS_HOME_URL').slice(8) }) }}
        {{ $t('aboutx.legalNotice5', { sysName: useSysBaseConfig('RUNXIN_SYS_NAME') }) }}
        {{ $t('aboutx.legalNotice6', { sysName: useSysBaseConfig('RUNXIN_SYS_NAME') }) }}
        {{ $t('aboutx.legalNotice7', { sysName: useSysBaseConfig('RUNXIN_SYS_NAME') }) }}
      </p>

      <el-divider class="!my-16" />

      <h1
        class="text-xl mb-8 relative pl-8 before:content-[''] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[5px] before:bg-blue-500 text-blue-500"
      >
        {{ $t('aboutx.intellectualProperty') }}
      </h1>
      <p class="text-sm leading-7 mt-8" style="color: var(--el-color-info)">
        {{
          $t('aboutx.ipNotice1', {
            sysName: useSysBaseConfig('RUNXIN_SYS_NAME'),
            homeUrl: useSysBaseConfig('RUNXIN_SYS_HOME_URL').slice(8),
          })
        }}
        {{ $t('aboutx.ipNotice2', { homeUrl: useSysBaseConfig('RUNXIN_SYS_HOME_URL').slice(8) }) }}
        {{ $t('aboutx.ipNotice3', { sysName: useSysBaseConfig('RUNXIN_SYS_NAME') }) }}
        {{ $t('aboutx.ipNotice4', { sysName: useSysBaseConfig('RUNXIN_SYS_NAME') }) }}
        {{ $t('aboutx.ipNotice5', { sysName: useSysBaseConfig('RUNXIN_SYS_NAME') }) }}
      </p>

      <el-divider class="!my-16" />

      <h1
        class="text-xl mb-8 relative pl-8 before:content-[''] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[5px] before:bg-blue-500 text-blue-500"
      >
        {{ $t('aboutx.privacyPolicy') }}
      </h1>
      <p class="text-sm leading-7 mt-8" style="color: var(--el-color-info)">
        {{ $t('aboutx.privacyPolicyTitle', { sysName: useSysBaseConfig('RUNXIN_SYS_NAME') }) }}<br />
        {{
          $t('aboutx.privacyPolicyIntro', {
            sysName: useSysBaseConfig('RUNXIN_SYS_NAME'),
            homeUrl: useSysBaseConfig('RUNXIN_SYS_HOME_URL').slice(8),
          })
        }}<br /><br />

        <span class="text-blue-500 font-bold">1. {{ $t('aboutx.scope') }}</span
        ><br />
        {{ $t('aboutx.scope1', { sysName: useSysBaseConfig('RUNXIN_SYS_NAME') }) }}<br />
        {{ $t('aboutx.scope2', { homeUrl: useSysBaseConfig('RUNXIN_SYS_HOME_URL').slice(8) }) }}<br />
        {{ $t('aboutx.scope3', { sysName: useSysBaseConfig('RUNXIN_SYS_NAME') }) }}<br />
        {{ $t('aboutx.scopeExclusions') }}<br /><br />

        <span class="text-blue-500 font-bold">2. {{ $t('aboutx.useOfInformation') }}</span
        ><br />
        {{ $t('aboutx.use1', { sysName: useSysBaseConfig('RUNXIN_SYS_NAME') }) }}<br />
        {{
          $t('aboutx.use2', {
            homeUrl: useSysBaseConfig('RUNXIN_SYS_HOME_URL').slice(8),
            sysName: useSysBaseConfig('RUNXIN_SYS_NAME'),
          })
        }}<br />
        {{ $t('aboutx.use3', { sysName: useSysBaseConfig('RUNXIN_SYS_NAME') }) }}<br /><br />

        <span class="text-blue-500 font-bold">3. {{ $t('aboutx.disclosureOfInformation') }}</span
        ><br />
        {{ $t('aboutx.disclosure') }}<br /><br />

        <span class="text-blue-500 font-bold">4. {{ $t('aboutx.storageAndTransfer') }}</span
        ><br />
        {{ $t('aboutx.storage', { sysName: useSysBaseConfig('RUNXIN_SYS_NAME') }) }}<br /><br />

        <span class="text-blue-500 font-bold">5. {{ $t('aboutx.cookieUsage') }}</span
        ><br />
        {{
          $t('aboutx.cookie1', {
            sysName: useSysBaseConfig('RUNXIN_SYS_NAME'),
            homeUrl: useSysBaseConfig('RUNXIN_SYS_HOME_URL').slice(8),
          })
        }}<br />
        {{ $t('aboutx.cookie2', { homeUrl: useSysBaseConfig('RUNXIN_SYS_HOME_URL').slice(8) }) }}<br />
        {{ $t('aboutx.cookie3', { sysName: useSysBaseConfig('RUNXIN_SYS_NAME') }) }}<br /><br />

        <span class="text-blue-500 font-bold">6. {{ $t('aboutx.informationSecurity') }}</span
        ><br />
        {{ $t('aboutx.security1', { sysName: useSysBaseConfig('RUNXIN_SYS_NAME') }) }}<br />
        {{
          $t('aboutx.security2', {
            homeUrl: useSysBaseConfig('RUNXIN_SYS_HOME_URL').slice(8),
            sysName: useSysBaseConfig('RUNXIN_SYS_NAME'),
          })
        }}<br /><br />

        <span class="text-blue-500 font-bold">7. {{ $t('aboutx.minorNotice') }}</span
        ><br />
        {{
          $t('aboutx.minor', {
            homeUrl: useSysBaseConfig('RUNXIN_SYS_HOME_URL').slice(8),
            sysName: useSysBaseConfig('RUNXIN_SYS_NAME'),
          })
        }}
      </p>
    </div>

    <!-- footer -->
    <Footer />
  </div>
</template>

<style lang="scss" scoped></style>

<script lang="ts" setup>
import { ref } from 'vue';
useHead({
  title: `${useSysBaseConfig('RUNXIN_SYS_NAME')}-公司简介`,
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
</script>

<style lang="scss" scoped></style>
