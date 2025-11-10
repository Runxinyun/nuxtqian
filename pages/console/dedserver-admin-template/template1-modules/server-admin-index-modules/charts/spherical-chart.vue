<template>
  <div class="cbox w-full h-full flex flex-col justify-end gap-y-4" v-loading="resource.loading">
    <div
      style="color: var(--el-color-primary)"
      class="font-bold text-2xl w-full flex-[3.3] flex items-center justify-center border-solid border-[#e6e6e8] border-[1px]"
    >
      {{ rs }}MB/S
    </div>
    <div class="p-4 flex items-center justify-start w-full flex-[1] h-[60px] bg-[#FAFAFC]">1Mbps等于128k/s</div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, watch } from 'vue';
import { resorceStore } from '@/store/modules/resource/index';
const resource = resorceStore();
const props = defineProps({
  upNet: {
    type: Number,
    default: 0,
  },
});
// 计算属性之最后的带宽值
const rs = computed(() => {
  if (props.upNet !== 0) {
    return props.upNet / 128;
  } else {
    return 0;
  }
});
resource.loading = true;
</script>

<style lang="scss" scoped></style>
