<template>
  <MenuCardLayout :data="data" :show-hot-tag="false" />
</template>

<script lang="ts" setup>
import MenuCardLayout from './MenuCardLayout.vue';

const props = defineProps({
  data: {
    type: Object,
    default: () => ({}),
  },
});
</script>
