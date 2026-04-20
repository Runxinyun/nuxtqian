<template>
  <div 
    class="m7box p-4 bg-white rounded-lg shadow"
    v-loading="loading"
    element-loading-text="加载端口映射中..."
    element-loading-background="rgba(255, 255, 255, 0.9)"
  >
    <!-- 添加按钮 -->
    <div class="mb-4">
      <el-button type="primary" class="px-4 py-2" @click="handleAddPort">
        <Icon name="mdi:plus" class="text-xl mr-2" /> {{ $t('m9.add_port_mapping') }}
      </el-button>
    </div>

    <!-- 表格 -->
    <el-table :data="tableData" border class="w-full" :header-cell-class-name="headerClass">
      <el-table-column :label="$t('m9.server_id')" prop="serverId" width="180">
        <template #default="scope">
          <span>{{ scope.row.serverId || '暂无数据' }}</span>
        </template>
      </el-table-column>

      <el-table-column :label="$t('m9.server_name')" prop="serverName">
        <template #default="scope">
          <span>{{ scope.row.serverName || '暂无数据' }}</span>
        </template>
      </el-table-column>

      <el-table-column :label="$t('m9.port_name')" prop="portName">
        <template #default="scope">
          <span>{{ scope.row.portName || '暂无数据' }}</span>
        </template>
      </el-table-column>

      <el-table-column :label="$t('m9.external_port')" prop="publicPort">
        <template #default="scope">
          <span>{{ scope.row.publicPort || '暂无数据' }}</span>
        </template>
      </el-table-column>

      <el-table-column :label="$t('m9.internal_port')" prop="privatePort">
        <template #default="scope">
          <span>{{ scope.row.privatePort || '暂无数据' }}</span>
        </template>
      </el-table-column>

      <el-table-column :label="$t('m9.external_ip')" prop="publicIp">
        <template #default="scope">
          <span>{{ scope.row.publicIp || '暂无数据' }}</span>
        </template>
      </el-table-column>

      <el-table-column :label="$t('m9.internal_ip')" prop="privateIp">
        <template #default="scope">
          <span>{{ scope.row.privateIp || '暂无数据' }}</span>
        </template>
      </el-table-column>
      <el-table-column :label="$t('m9.operation')" fixed="right">
        <template #default="scope">
          <el-button type="danger" size="small" @click="handleDelete(scope.row)"> {{ $t('m9.delete') }} </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <el-divider class="my-4" />
    <el-pagination
      v-model:current-page="pageObj.currentPage"
      v-model:page-size="pageObj.pageSize"
      :page-sizes="[12, 24, 36, 48]"
      layout="total, sizes, prev, pager, next, jumper"
      :total="pageObj.total"
      class="flex justify-end"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive, h, onMounted } from 'vue';
import AddPort from './dialog-modules/addPort.vue';
import { useRouter, useRoute } from 'vue-router';
import { serverStore } from '@/store/modules/server/index';
const server = serverStore();
const { t } = useI18n();

const router = useRouter();
const route = useRoute();

const loading = ref(true);

// 表格数据
const tableData = ref([]);

// 分页数据
const pageObj = reactive({
  currentPage: 1,
  pageSize: 12,
  total: 100,
});

// 表头样式
const headerClass = () => 'bg-gray-50 text-gray-700';

// 初始化分页数据
const getPortPageH = async () => {
  loading.value = true;
  try {
    const { data: res } = await useApiFetch('/cloud/port/page', {
      params: {
        serverId: route.query.id,
        current: pageObj.currentPage,
        size: pageObj.pageSize,
      },
    });
    if (res.code === 200) {
      tableData.value = res.data.records;
      pageObj.total = res.data.total;
      console.log(res, '分页数据');
    }
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  getPortPageH();
});

// 事件处理函数
const handleAddPort = () => {
  window.$messagebox({
    title: t('m9.confirm_add_port_mapping'),
    confirmButtonText: t('m9.confirm_1'),
    cancelButtonText: t('m9.confirm_1'),

    message: h(AddPort),

    beforeClose: async (action, instance: any, done) => {
      if (action === 'confirm') {
        // 模拟异步
        const rs = await new Promise((resolve, reject) => {
          instance.message.component.exposed.formRef.value.validate((valid: any, fields: any) => {
            if (valid) {
              resolve(true);
            } else {
              window.$message?.error(t('m9.cancel_1'));
              resolve(false);
            }
          });
        });
        console.log(rs);
        if (rs) {
          instance.confirmButtonLoading = true;
          instance.confirmButtonText = 'Loading...';
          console.log(instance.message.component.exposed);
          const form = instance.message.component.exposed.form;
          const isEqualMode = form.allocateMode === 'equal';
          const shareIp = Array.isArray(route.query.shareIp) ? route.query.shareIp[0] : route.query.shareIp;
          const isSharedIp = shareIp === '1';
          const { data: res } = await useApiFetch('/cloud/port/add', {
            method: 'post',
            body: {
              portName: form.serviceName,
              serverId: route.query.id,
              serverName: server.serverDetail?.hostName,
              ...(isSharedIp
                ? {}
                : {
                    publicIp: server.serverDetail?.publicIp,
                    privateIp: server.serverDetail?.privateIp,
                  }),
              ...(isEqualMode ? {} : { privatePort: form.privatePort }),
            },
          });
          console.log(res, 'KKKK');
          if (res.code === 200) {
            window.$message?.success(t('m9.add_success'));
            instance.confirmButtonText = t('m9.add_success');
            instance.confirmButtonLoading = false;
            done();
            getPortPageH();
          } else {
            instance.confirmButtonText = t('m9.confirm_2');
            instance.confirmButtonLoading = false;
            return false;
          }
        } else {
          instance.confirmButtonText = t('m9.confirm_3');
          instance.confirmButtonLoading = false;
          return false;
        }
      } else {
        done();
      }
    },
  });
};

const handleDelete = (row: any) => {
  window.$messagebox.confirm(t('m9.confirm_4'), t('m9.confirm_delete_port'), {
    confirmButtonText: t('m9.confirm_5'),
    cancelButtonText: t('m9.cancel_2'),
    type: 'warning',
    beforeClose: async (action, instance: any, done) => {
      if (action === 'confirm') {
        instance.confirmButtonLoading = true;
        instance.confirmButtonText = 'Loading...';

        const { data: res } = await useApiFetch('/cloud/port/delete', {
          method: 'post',
          body: [
            {
              id: row.id,
            },
          ],
        });

        if (res.code === 200) {
          window.$message?.success(t('m9.cancel_2'));
          instance.confirmButtonText = t('m9.delete_success');
          instance.confirmButtonLoading = false;
          done();
          getPortPageH();
        } else {
          instance.confirmButtonText = t('m9.confirm_6');
          instance.confirmButtonLoading = false;
          return false;
        }
      } else {
        done();
      }
    },
  });
};

const handleSizeChange = (val: number) => {
  pageObj.pageSize = val;
  console.log(`${val} items per page`);
  getPortPageH();
};

const handleCurrentChange = (val: number) => {
  pageObj.currentPage = val;
  console.log(`current page: ${val}`);
  getPortPageH();
};
</script>

<style lang="scss" scoped>
.m7box {
  @apply w-full;

  .m7t {
    @apply gap-3;
  }

  :deep(.el-table) {
    .el-table__header-wrapper {
      @apply bg-gray-50;
    }

    .el-table__cell {
      @apply py-3;
    }
  }

  :deep(.el-button) {
    @apply transition-colors duration-200;
  }
}

</style>
