<template>
  <div>
    <el-tabs v-model="activeTab">
      <el-tab-pane :label="$t('m2.realtime_monitoring')" name="realtime">
        <m2-realtime v-if="activeTab === 'realtime'" :img="img" :loading="loading" />
      </el-tab-pane>
      <el-tab-pane :label="$t('m2.history_monitoring')" name="history">
        <m2-history v-if="activeTab === 'history'" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import m2History from './m2-history.vue';
import m2Realtime from './m2-realtime.vue';
import { resorceStore } from '@/store/modules/resource/index';
import { useRoute } from 'vue-router';

const route = useRoute();
const resource = resorceStore();

const activeTab = ref('realtime');
const loading = ref(true);
let img = ref('');

onMounted(async () => {
  try {
    const { data: res } = await resource.getSnapshotH(route.query.id);
    if (res.code === 200) {
      console.log(res);
      img.value = `data:image/png;base64,${res.data.pic}`;
    }
  } finally {
    loading.value = false;
  }
});
</script>

<style lang="scss" scoped>
.cardbox {
  gap: 30px;
}
</style>
