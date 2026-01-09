<template>
  <div class="w-full h-full p-3 md:p-6">
    <transferList />
  </div>
</template>

<script lang="ts" setup>
import transferList from './template1-modules/transferList.vue';
const { t } = useI18n();
const router = useRouter();
</script>

<style scoped></style>
