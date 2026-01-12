<template>
  <el-card 
    class="flex-1"
    v-loading="loading"
    element-loading-text="加载备份数据中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <template #header> <component :is="cardTitle.render"></component> </template>

    <el-table :data="data" style="width: 100%">
      <el-table-column prop="v0" :label="$t('m6.backup_id')" />
      <el-table-column prop="v1" :label="$t('m6.backup_time')" />
      <el-table-column prop="v2" :label="$t('m6.status_1')">
        <template #default="{ row }">
          <el-button link :type="statusColors[row.v2]"> {{ row.v2 }} </el-button>
        </template>
      </el-table-column>
      <el-table-column prop="v3" :label="$t('m6.operation_1')">
        <template #default="{ row }">
          <el-button type="success">{{ $t('m6.restore_1') }}</el-button>
          <el-button type="danger">{{ $t('m6.delete_1') }}</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script lang="ts" setup>
import { resolveComponent, ref, h, reactive } from 'vue';
import { ElButton } from 'element-plus';
// 获取全局注册的 <Icon> 组件
const Icon = resolveComponent('Icon');
const { t } = useI18n();

const loading = ref(false);

const data: any = ref([]);
// 可创建快照份数 1
const cardTitle = reactive({
  render: h('span', { class: 'flex gap-3 flex-wrap' }, [
    h(Icon, { name: 'ion-cloud-upload-outline', fontSize: 21 }),
    t('m6.backup_limit'),
    h(
      ElButton,
      {
        type: 'primary',
        onclick: (row: any) => {
          data.value.push({
            v0: t('m6.snapshot_id'),
            v1: t('m6.snapshot_time'),
            v2: t('m6.creating'),
          });
        },
      },
      () => t('m6.create_backup')
    ),
    ,
  ]),
});

const statusColors: any = {
  创建中: 'primary', // 创建中 - 蓝色
  已删除: 'danger', // 已删除 - 红色
  正常: 'success', // 正常 - 绿色
};
</script>

<style lang="scss" scoped></style>
