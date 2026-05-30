<template>
  <el-card
    class="flex-1"
    v-loading="loading"
    element-loading-text="加载快照数据中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <template #header>
      <div class="snapshot-header">
        <div class="snapshot-title">
          <Icon name="ion-disc-outline" class="snapshot-title__icon" />
          <span>{{ $t('server_main.snapshot') }}</span>
        </div>
        <el-button type="primary" :loading="creating" @click="createSnapshot">
          {{ $t('m5.create_snapshot') }}
        </el-button>
      </div>
    </template>

    <el-table :data="snapshotList" style="width: 100%" empty-text="暂无快照记录">
      <el-table-column prop="id" :label="$t('m5.snapshot_id_1')" min-width="180" show-overflow-tooltip />
      <el-table-column prop="snapshotName" label="快照名称" min-width="180" show-overflow-tooltip />
      <el-table-column prop="createTime" :label="$t('m5.snapshot_time_1')" min-width="180" />
      <el-table-column :label="$t('m5.operation')" min-width="180" fixed="right">
        <template #default="{ row }">
          <el-button type="success" :loading="operatingId === row.id" @click="restoreSnapshot(row)">
            {{ $t('m5.restore') }}
          </el-button>
          <el-button type="danger" :loading="operatingId === row.id" @click="deleteSnapshot(row)">
            {{ $t('m5.delete') }}
          </el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script lang="ts" setup>
type SnapshotItem = {
  id: string;
  serverId: string;
  snapshotName: string;
  createTime: string;
};

const route = useRoute();
const snapshotList = ref<SnapshotItem[]>([]);
const loading = ref(false);
const creating = ref(false);
const operatingId = ref('');

const serverId = computed(() => String(route.query.id || ''));

const getSnapshotList = async () => {
  if (!serverId.value) return;

  loading.value = true;
  try {
    const { data: res } = await useApiFetch('/cloud/server/snapshot/list', {
      method: 'post',
      body: {
        id: serverId.value,
      },
    });

    if (res?.code === 200) {
      snapshotList.value = Array.isArray(res.data) ? res.data : [];
    } else {
      window.$message?.error(res?.msg || '获取快照列表失败');
    }
  } catch (error) {
    window.$message?.error('获取快照列表失败');
  } finally {
    loading.value = false;
  }
};

const createSnapshot = async () => {
  if (!serverId.value || creating.value) return;

  creating.value = true;
  try {
    const { data: res } = await useApiFetch('/cloud/server/snapshot/create', {
      method: 'post',
      body: {
        serverId: serverId.value,
      },
    });

    if (res?.code === 200) {
      window.$message?.success('创建快照成功');
      await getSnapshotList();
    } else {
      window.$message?.error(res?.msg || '创建快照失败');
    }
  } catch (error) {
    window.$message?.error('创建快照失败');
  } finally {
    creating.value = false;
  }
};

const deleteSnapshot = async (row: SnapshotItem) => {
  operatingId.value = row.id;
  try {
    const { data: res } = await useApiFetch('/cloud/server/snapshot/delete', {
      method: 'post',
      body: {
        id: row.id,
      },
    });

    if (res?.code === 200) {
      window.$message?.success('删除快照成功');
      await getSnapshotList();
    } else {
      window.$message?.error(res?.msg || '删除快照失败');
    }
  } catch (error) {
    window.$message?.error('删除快照失败');
  } finally {
    operatingId.value = '';
  }
};

const restoreSnapshot = async (row: SnapshotItem) => {
  operatingId.value = row.id;
  try {
    const { data: res } = await useApiFetch('/cloud/server/snapshot/restore', {
      method: 'post',
      body: {
        id: row.id,
      },
    });

    if (res?.code === 200) {
      window.$message?.success('还原快照成功');
      await getSnapshotList();
    } else {
      window.$message?.error(res?.msg || '还原快照失败');
    }
  } catch (error) {
    window.$message?.error('还原快照失败');
  } finally {
    operatingId.value = '';
  }
};

watch(serverId, getSnapshotList, { immediate: true });
</script>

<style lang="scss" scoped>
.snapshot-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.snapshot-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
}

.snapshot-title__icon {
  font-size: 21px;
}
</style>
