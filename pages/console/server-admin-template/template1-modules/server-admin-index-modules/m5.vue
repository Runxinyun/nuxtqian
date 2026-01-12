<template>
  <el-card 
    class="flex-1"
    v-loading="loading"
    element-loading-text="加载快照数据中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <template #header> <component :is="cardTitle.render"></component> </template>

    <el-table :data="data" style="width: 100%">
      <el-table-column prop="v0" :label="$t('m5.snapshot_id_1')" />
      <el-table-column prop="v1" :label="$t('m5.snapshot_time_1')" />
      <el-table-column prop="v2" :label="$t('m5.status')">
        <template #default="{ row }">
          <el-button link :type="statusColors[row.v2]"> {{ row.v2 }} </el-button>
        </template>
      </el-table-column>
      <el-table-column prop="v3" :label="$t('m5.operation')">
        <template #default="{ row }">
          <el-button type="success">{{ $t('m5.restore') }}</el-button>
          <el-button type="danger">{{ $t('m5.delete') }}</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script lang="ts" setup>
import { resolveComponent, ref, h, reactive } from 'vue';
import { ElButton } from 'element-plus';
const { t } = useI18n();

const loading = ref(false);

// 获取全局注册的 <Icon> 组件
const Icon = resolveComponent('Icon');
const data: any = ref([]);
// 可创建快照份数 1
const cardTitle = reactive({
  render: h('span', { class: 'flex gap-3 flex-wrap' }, [
    h(Icon, { name: 'ion-disc-outline', fontSize: 21 }),
    t('m5.snapshot_limit'),
    h(
      ElButton,
      {
        type: 'primary',
        onclick: (row: any) => {
          data.value.push({
            v0: t('m5.snapshot_id_2'),
            v1: t('m5.snapshot_time_2'),
            v2: t('m5.creating'),
          });
        },
      },
      () => t('m5.create_snapshot')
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
