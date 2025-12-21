<template>
  <div class="box flex items-center gap-x-3 my-5">
    <div class="flex items-center">
      <el-avatar fit="cover" size="large" src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" />
      <span class="span0 hidden md:block mr-3">{{ $t('console_index.welcomeBack') }}</span>
      <span class="span1 font-bold text-[16px] md:text-[21px]" style="color: var(--el-color-primary)">{{
        home.userInfo?.account
      }}</span>
    </div>

    <div class="flex items-center">
      <div class="right">
        <el-tooltip placement="bottom" v-for="(item, index) in iconData" :key="index" effect="light">
          <template #content>
            <div class="flex">
              <span :class="item.isSuccess ? 'successx' : 'infox'">{{ item.t }}</span>
              <span
                @click="myPush(item.url)"
                class="text-primary-500 underline cursor-pointer"
                v-if="!item.isSuccess"
                type="primary"
              >
                {{ $t('console_index.clickToBind') }}
              </span>
            </div>
          </template>
          <el-link class="link0" :underline="false" target="_blank">
            <el-icon class="el-icon--left">
              <Icon :name="item.icon" :style="{ color: item.color }" />
            </el-icon>
          </el-link>
        </el-tooltip>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, onMounted } from 'vue';
const { t } = useI18n();
import { homeStore } from '@/store/modules/home';

const home = homeStore();
const { myPush } = useLocaleRouter();
interface IconDataT {
  icon: string;
  t: string;
  isSuccess: boolean;
  color: string;
  url: string;
}
// icondata
const iconData = computed<IconDataT[]>(() => {
  const verified = home.userInfo?.realNameVerified === '1';
  const hasPhone = !!home.userInfo?.phone;
  const hasEmail = !!home.userInfo?.email;

  return [
    // 1. 实名认证
    {
      icon: verified ? 'solar:user-check-bold-duotone' : 'solar:user-cross-bold-duotone',
      t: verified ? t('console_index.authVerified') : t('console_index.authPending'),
      isSuccess: verified,
      // 通过用绿色，未通过/未实名用橙色或灰色，看你产品风格
      color: verified ? '#28a745' : '#ffc107',
      url: '/console/verified',
    },
    // 2. 绑定手机
    {
      icon: hasPhone ? 'solar:phone-calling-rounded-bold-duotone' : 'solar:phone-rounded-bold-duotone',
      t: hasPhone ? t('console_index.mobileLinked') : t('console_index.mobileUnlinked'),
      isSuccess: hasPhone,
      color: hasPhone ? '#28a745' : '#6c757d',
      url: '/console/safesetting',
    },
    // 3. 绑定邮箱
    {
      icon: hasEmail ? 'solar:letter-opened-bold-duotone' : 'solar:letter-unread-bold-duotone',
      t: hasEmail ? t('console_index.mailAttached') : t('console_index.mailDetached'),
      isSuccess: hasEmail,
      color: hasEmail ? '#28a745' : '#6c757d',
      url: '/console/safesetting',
    },
  ];
});
</script>

<style lang="scss" scoped>
.box {
  font-family: 'han';

  .left {
    .el-icon {
      font-size: 24px;
    }

    .link0 {
      margin-right: 30px;
    }

    .text {
      font-size: 13px;
      color: #ff8400;

      &:hover {
        color: #409eff;
      }
    }
  }

  .right {
    display: flex;
    align-items: center;
    gap: 0px 8px;
    margin-top: 8px;

    .el-icon {
      font-size: 16px;
    }
  }

  .span0 {
    color: #a0a2a3;
    font-size: 14px;
    margin-left: 15px;
  }
}
</style>
<style>
.successx {
  color: #67c23a;
}
.infox {
  color: #909399;
}
.linktoauth {
  font-size: var(--font0);
  margin-left: 5px;
}
</style>
