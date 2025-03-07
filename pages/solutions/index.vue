<template>
  <component :is="component" />
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useDynamicPageComponent } from '@/composables/common/useDynamicComponent';
import { appStore } from '@/store/index';
const app = appStore();
const { component } = useDynamicPageComponent('solutions');

const showMessageBox = () => {
  // window.$messagebox.confirm('proxy will permanently delete the file. Continue?', 'Warning', {
  //   confirmButtonText: 'OK',
  //   cancelButtonText: 'Cancel',
  //   type: 'warning',
  // });
  // window.$message.success('success');
  // window.$notification.success('success');
};
</script>

<style lang="scss" scoped></style>
