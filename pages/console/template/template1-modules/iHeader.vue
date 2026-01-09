<template>
  <div class="box flex items-center justify-between gap-x-3 my-5 p-5 bg-white rounded-lg shadow-sm border border-gray-100">
    <div class="flex items-center gap-3">
      <el-avatar 
        fit="cover" 
        :size="48" 
        src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"
        class="shadow-md"
      />
      <div class="flex flex-col">
        <span class="span0 text-sm text-gray-500">{{ $t('console_index.welcomeBack') }}</span>
        <span class="span1 font-bold text-xl text-primary-500">{{
          home.userInfo?.account
        }}</span>
      </div>
    </div>

    <div class="flex items-center gap-2">
      <el-tooltip placement="bottom" v-for="(item, index) in iconData" :key="index" effect="light">
        <template #content>
          <div class="flex items-center gap-2">
            <span :class="item.isSuccess ? 'successx' : 'infox'">{{ item.t }}</span>
            <span
              @click="myPush(item.url)"
              class="text-primary-500 underline cursor-pointer hover:text-primary-600"
              v-if="!item.isSuccess"
              type="primary"
            >
              {{ $t('console_index.clickToBind') }}
            </span>
          </div>
        </template>
        <div 
          class="icon-badge"
          :class="item.isSuccess ? 'icon-badge-success' : 'icon-badge-warning'"
        >
          <Icon :name="item.icon" class="text-xl" />
        </div>
      </el-tooltip>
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
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  }
}

.icon-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &-success {
    background: #f0fdf4;
    color: #22c55e;
    
    &:hover {
      background: #dcfce7;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(34, 197, 94, 0.2);
    }
  }
  
  &-warning {
    background: #fef3c7;
    color: #f59e0b;
    
    &:hover {
      background: #fde68a;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(245, 158, 11, 0.2);
    }
  }
}
</style>
<style>
.successx {
  color: #67c23a;
  font-weight: 500;
}
.infox {
  color: #909399;
}
</style>
