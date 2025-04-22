import { defineStore } from 'pinia';

export const safeSettingStore = defineStore('safeSetting', () => {
  const userInfo: any = computed(() => useState('userInfo').value);

  // 是否实名了
  const isRealName = computed(() => {
    if (userInfo.value?.realNameVerified !== '0') {
      // 已认证
      if (userInfo.value?.userType) {
        if (userInfo.value?.userType === 'PERSONAL') {
          // 个人
          return '1';
        } else {
          // 企业
          return '2';
        }
      }
    } else {
      // 未认证
      return '0';
    }
  });
  return { isRealName };
});
