<template>
  <div class="box flex items-center gap-x-3 my-5">
    <div class="flex items-center">
      <el-avatar fit="cover" size="large" src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" />
      <span class="span0 hidden md:block mr-3">{{ $t('console_index.welcomeBack') }}</span>
      <span class="span1 font-bold text-[16px] md:text-[21px]" style="color: var(--el-color-primary)">{{
        userInfo?.account
      }}</span>
    </div>

    <div class="flex items-center">
      <div class="right">
        <el-tooltip placement="bottom" v-for="(item, index) in iconData" :key="index" effect="light">
          <template #content>
            <div class="flex">
              <span :class="item.isSuccess ? 'successx' : 'infox'">{{ item.t }}</span>
              <span
                @click="myPush('/console/safesetting')"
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
const userInfo: any = computed(() => useState('userInfo').value);
const { myPush } = useLocaleRouter();
interface IconDataT {
  icon: string;
  t: string;
  isSuccess: boolean;
  color: string;
}
// icondata

const iconData = computed<IconDataT[]>(() => {
  return [
    {
      icon: userInfo?.realNameVerified === '1' ? 'ri:user-received-2-line' : 'ri:user-forbid-line',
      t: userInfo?.realNameVerified === '1' ? t('console_index.authVerified') : t('console_index.authPending'),
      isSuccess: userInfo?.realNameVerified === '1' ? true : false,
      color: userInfo?.realNameVerified === '1' ? '#28a745' : '#6c757d', // 绿色 / 灰色
    },
    {
      icon: userInfo?.phone ? 'ri:cellphone-line' : 'ri:cellphone-fill',
      t: userInfo?.phone ? t('console_index.mobileLinked') : t('console_index.mobileUnlinked'),
      isSuccess: userInfo?.phone ? true : false,
      color: userInfo?.phone ? '#28a745' : '#6c757d', // 绿色 / 灰色
    },
    {
      icon: userInfo?.email ? 'ri:mail-line' : 'ri:mail-close-line',
      t: userInfo?.email ? t('console_index.mailAttached') : t('console_index.mailDetached'),
      isSuccess: userInfo?.email ? true : false,
      color: userInfo?.email ? '#28a745' : '#6c757d', // 绿色 / 灰色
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
