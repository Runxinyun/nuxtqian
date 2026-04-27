<template>
  <el-card
    class="flex-1"
    v-loading="loading"
    element-loading-text="加载备份数据中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <template #header>
      <div class="flex flex-wrap items-center gap-3">
        <Icon name="ion-cloud-upload-outline" class="text-[21px]" />
        <span>{{ $t('m6.backup_limit') }}</span>
        <el-button type="primary" @click="handleCreateBackup">{{ $t('m6.create_backup') }}</el-button>
      </div>
    </template>

    <el-table :data="backupList" style="width: 100%" empty-text="暂无备份记录">
      <el-table-column prop="id" :label="$t('m6.backup_id')" min-width="220" show-overflow-tooltip />
      <el-table-column prop="backupName" label="备份名称" min-width="160" show-overflow-tooltip />
      <el-table-column prop="backupPath" label="备份目录" min-width="200" show-overflow-tooltip />
      <el-table-column prop="createTime" :label="$t('m6.backup_time')" min-width="180" />
      <el-table-column :label="$t('m6.operation_1')" min-width="180" fixed="right">
        <template #default="{ row }">
          <el-button type="success" @click="handleRestoreBackup(row)">{{ $t('m6.restore_1') }}</el-button>
          <el-button type="danger" @click="handleDeleteBackup(row)">{{ $t('m6.delete_1') }}</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import { ElMessageBox } from 'element-plus';

const { t } = useI18n();
const route = useRoute();
const loading = ref(false);
const backupList = ref<any[]>([]);

const getBackupList = async () => {
  loading.value = true;
  try {
    const { data: res } = await useApiFetch('/cloud/server/backup/list', {
      method: 'post',
      body: {
        id: route.query.id,
      },
    });

    if (res.code === 200) {
      backupList.value = Array.isArray(res.data) ? res.data : [];
    }
  } finally {
    loading.value = false;
  }
};

const handleCreateBackup = async () => {
  try {
    const { value } = await ElMessageBox.prompt('请输入备份名称', '创建备份', {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      inputPlaceholder: '请输入备份名称',
      inputValidator: (inputValue) => {
        if (!String(inputValue || '').trim()) return '备份名称不能为空';
        return true;
      },
    });

    const { data: res } = await useApiFetch('/cloud/server/backup/create', {
      method: 'post',
      body: {
        serverId: route.query.id,
        backupName: String(value || '').trim(),
      },
    });

    if (res.code === 200) {
      window.$message.success(res.msg || '创建备份成功');
      await getBackupList();
    }
  } catch {
    return;
  }
};

const handleDeleteBackup = async (row: any) => {
  try {
    await window.$messagebox.confirm('确定删除该备份吗？', '提示', {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning',
    });

    const { data: res } = await useApiFetch('/cloud/server/backup/delete', {
      method: 'post',
      body: {
        id: row.id,
      },
    });

    if (res.code === 200) {
      window.$message.success(res.msg || '删除备份成功');
      await getBackupList();
    }
  } catch {
    return;
  }
};

const handleRestoreBackup = async (row: any) => {
  try {
    await window.$messagebox.confirm(`确定恢复备份“${row.backupName || row.id}”吗？`, '提示', {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning',
    });

    const { data: res } = await useApiFetch('/cloud/server/backup/restore', {
      method: 'post',
      body: {
        id: row.id,
      },
    });

    if (res.code === 200) {
      window.$message.success(res.msg || '恢复备份成功');
      await getBackupList();
    }
  } catch {
    return;
  }
};

onMounted(() => {
  getBackupList();
});
</script>

<style lang="scss" scoped></style>
