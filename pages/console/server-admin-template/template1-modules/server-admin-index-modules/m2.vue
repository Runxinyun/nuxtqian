<template>
  <div>
    <M2Rkhyperv v-if="isRkHypervServer" />
    <el-tabs v-else v-model="activeTab">
      <el-tab-pane :label="$t('m2.realtime_monitoring')" name="realtime">
        <M2Realtime v-if="activeTab === 'realtime'" :img="img" :loading="loading" />
      </el-tab-pane>
      <el-tab-pane :label="$t('m2.history_monitoring')" name="history">
        <M2History v-if="activeTab === 'history'" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import M2Rkhyperv from './m2-rkhyperv.vue';
import M2History from './m2-history.vue';
import M2Realtime from './m2-realtime.vue';
import { resorceStore } from '@/store/modules/resource/index';
import { serverStore } from '@/store/modules/server/index';

const route = useRoute();
const resource = resorceStore();
const server = serverStore();

const activeTab = ref('realtime');
const loading = ref(true);
const img = ref('');

const isRkHypervServer = computed(() => {
  const detail = server.serverDetail ?? {};
  return String(detail.guardVersion ?? '').trim() === '3';
});

const resolveSnapshotSrc = (payload: any) => {
  if (typeof payload === 'string') {
    const directValue = payload.trim();
    if (!directValue) return '';
    if (/^data:image\//i.test(directValue)) return directValue;
    if (/^https?:\/\//i.test(directValue) || directValue.startsWith('/')) return directValue;
    return `data:image/png;base64,${directValue}`;
  }

  const raw = payload?.pic ?? payload?.snapshot ?? payload?.image ?? payload?.url ?? payload?.src ?? '';
  if (!raw || typeof raw !== 'string') return '';
  const value = raw.trim();
  if (!value) return '';
  if (/^data:image\//i.test(value)) return value;
  if (/^https?:\/\//i.test(value) || value.startsWith('/')) return value;
  return `data:image/png;base64,${value}`;
};

onMounted(async () => {
  if (isRkHypervServer.value) {
    loading.value = false;
    return;
  }

  try {
    const { data: res } = await resource.getSnapshotH(route.query.id);
    if (res.code === 200) {
      img.value = resolveSnapshotSrc(res.data);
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
