<template>
  <div class="w-full h-full animate-emerge-up">
    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full">
      <!-- 标题区域 -->
      <div class="flex-none px-6 py-5 border-b border-gray-100 flex items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <!-- 返回按钮 -->
          <button
            class="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-primary-100 transition-all duration-300"
            @click="router.back()"
          >
            <Icon
              name="material-symbols:arrow-back"
              class="w-5 h-5 text-gray-600 hover:text-primary-600 transition-colors duration-300"
            />
          </button>
          <div>
            <h2 class="text-lg font-bold text-gray-800">过户记录</h2>
            <p class="text-xs text-gray-500 mt-0.5">管理云服务器与独立服务器转让记录</p>
          </div>
        </div>
      </div>

      <!-- 表格区域 -->
      <div class="flex-1 min-h-0 p-0 relative">
        <el-table
          ref="tableRef"
          :data="workorderData.tableData"
          v-loading="workorderData.loading"
          class="custom-table w-full"
          height="100%"
          style="width: 100%"
          :header-cell-style="{
            background: '#f9fafb',
            color: '#6b7280',
            fontWeight: '600',
            fontSize: '12px',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }"
        >
          <el-table-column prop="id" label="ID" min-width="100" align="center">
            <template #default="{ row }">
              <span class="font-mono text-sm text-gray-700">{{ row.id }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="hostName" label="主机名" min-width="180" align="center">
            <template #default="{ row }">
              <div class="flex items-center justify-center gap-2">
                <div class="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 shrink-0">
                  <Icon name="mdi:server" class="text-base" />
                </div>
                <span class="text-sm font-medium text-gray-800 truncate">{{ row.hostName }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="memberNo" label="发送方" min-width="140" align="center">
            <template #default="{ row }">
              <span class="text-sm text-gray-700 font-mono">{{ row.memberNo }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="targetMemberNo" label="接收方" min-width="140" align="center">
            <template #default="{ row }">
              <span class="text-sm text-gray-700 font-mono">{{ row.targetMemberNo }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="payAmount" label="金额" min-width="120" align="center">
            <template #default="{ row }">
              <div class="font-mono text-sm">
                <span class="text-gray-900 font-bold">{{ row.payAmount }}</span>
                <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-gray-400 text-xs ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="operateTime" label="发送时间" min-width="170" align="center">
            <template #default="{ row }">
              <div class="flex flex-col">
                <span class="text-xs text-gray-700 font-mono">{{ row.operateTime.split(' ')[0] }}</span>
                <span class="text-[10px] text-gray-400 font-mono">{{ row.operateTime.split(' ')[1] }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="createTime" label="操作时间" min-width="170" align="center">
            <template #default="{ row }">
              <div class="flex flex-col">
                <span class="text-xs text-gray-700 font-mono">{{ row.createTime.split(' ')[0] }}</span>
                <span class="text-[10px] text-gray-400 font-mono">{{ row.createTime.split(' ')[1] }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="状态" width="100" align="center">
            <template #default="{ row }">
              <span
                class="enterprise-tag"
                :class="{
                  'bg-yellow-50 text-yellow-700 border-yellow-200': row.status === '转让中',
                  'bg-green-50 text-green-700 border-green-200': row.status === '成功',
                  'bg-red-50 text-red-700 border-red-200': row.status === '失败',
                }"
              >
                <Icon
                  :name="
                    row.status === '转让中'
                      ? 'mdi:clock-outline'
                      : row.status === '成功'
                        ? 'mdi:check-circle'
                        : 'mdi:close-circle-outline'
                  "
                  class="enterprise-tag__icon"
                />
                <span class="enterprise-tag__text">{{ row.status }}</span>
              </span>
            </template>
          </el-table-column>

          <el-table-column label="操作" width="180" align="center" fixed="right">
            <template #default="{ row }">
              <div v-if="row.status === '转让中'" class="flex items-center justify-end gap-2">
                <el-button
                  class="table-action-btn action-btn-success"
                  @click="detailClick(row, 1)"
                >
                  <Icon name="mdi:check-circle" />
                  通过
                </el-button>

                <el-button
                  class="table-action-btn action-btn-danger"
                  @click="detailClick(row, 0)"
                >
                  <Icon name="mdi:close-circle" />
                  拒绝
                </el-button>
              </div>
              <span v-else class="text-sm text-gray-400">-</span>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 分页区域 -->
      <div class="flex-none px-6 py-4 border-t border-gray-100 flex justify-end bg-gray-50/50">
        <el-pagination
          v-model:current-page="workorderData.current"
          v-model:page-size="workorderData.size"
          :pager-count="5"
          :page-sizes="[12, 24, 36, 48]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="workorderData.total"
          background
          class="custom-pagination"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue';
import { useDateFormat } from '@vueuse/core';

const router = useRouter();

/**
 * 判断过户记录是否为独立服务器（与云服务器共用 /console/transferPlus 列表时，审核走 /independent/updateStatus）。
 * 请与后端 `/cloud/server/transfer/page` 单条 record 字段对齐，可改此处判断。
 */
function recordIsIndependentTransfer(item: any): boolean {
  if (!item || typeof item !== 'object') return false;
  if (item.independent === true || item.isIndependent === true) return true;
  if (item.independent === 1 || item.isIndependent === 1) return true;
  if (item.independentServer === true || item.independentServer === 1) return true;
  const tag =
    item.serverType ?? item.resourceType ?? item.machineType ?? item.productType ?? item.transferType ?? item.bizType;
  if (tag === undefined || tag === null || tag === '') return false;
  if (typeof tag === 'number' && !Number.isNaN(tag)) {
    // 常见约定：2 表示独立服务器（若你们用 1 表示独立，把这里改成 1）
    return tag === 2;
  }
  const s = String(tag).toLowerCase();
  return (
    s === 'independent' ||
    s === 'dedicated' ||
    s === 'ded' ||
    s.includes('独立')
  );
}

async function postTransferAudit(row: any, status: 1 | 2) {
  if (row.isIndependentTransfer) {
    return useApiFetch('/independent/updateStatus', {
      method: 'post',
      body: { id: row.id, status },
    });
  }
  const { encryptMessage } = useSM2Encrypt();
  return useApiFetch('/cloud/server/updateStatus', {
    method: 'post',
    body: {
      id: row.id,
      status,
      memberPassword: encryptMessage('123456'),
    },
  });
}

const workorderData = reactive({
  current: 1, // 当前页码，分页查询时的当前页码
  size: 12, // 每页条数，分页查询时每页显示的条数
  keyWord: '', // 关键字 (工单id 或 标题)，用于搜索的关键字
  tableData: [],
  statusOut: null as any, // 工单状态 0:未解决 1:已解决（需确认是否描述有误）
  total: 0,
  loading: false,
});

// 初始化分页数据
const initPageData = async () => {
  workorderData.loading = true;
  try {
    const { data: res } = await useApiFetch('/cloud/server/transfer/page', {
      params: { current: workorderData.current, size: workorderData.size },
    });
    if (res.code === 200) {
      console.log(res, 'res');
      workorderData.total = res.data.total;

      workorderData.tableData = res.data.records.map((item: any) => {
        console.log(item.status, 'item.statusitem.statusitem.statusitem.status');
        return {
          id: item.id,
          hostName: item.hostName,
          memberNo: item.memberNo,
          targetMemberNo: item.targetMemberNo,
          payAmount: item.payAmount ? item.payAmount.toFixed(2) : '0.00',
          operateTime: useDateFormat(item.operateTime, 'YYYY-MM-DD HH:mm:ss').value,
          createTime: useDateFormat(item.createTime, 'YYYY-MM-DD HH:mm:ss').value,
          status: item.status === 0 ? '转让中' : item.status === 1 ? '成功' : '失败',
          textColor: item.status === 0 ? 'text-warning-500' : item.status === 1 ? 'text-success-500' : 'text-error-500',
          isIndependentTransfer: recordIsIndependentTransfer(item),
        };
      });
    }
  } finally {
    workorderData.loading = false;
    await nextTick();
    tableRef.value?.doLayout?.();
  }
};
const tableRef = ref<{ doLayout: () => void } | null>(null);
initPageData();
const handleSizeChange = (val: number) => {
  workorderData.size = val;
  initPageData();
};
const handleCurrentChange = (val: number) => {
  workorderData.current = val;
  initPageData();
};

// 查看操作：独立服务器走 /independent/updateStatus，仅 id+status；云服务器走原接口
const detailClick = (row: any, index: number) => {
  if (index === 1) {
    // 通过
    window.$messagebox({
      title: `提示`,
      message: '是否通过该记录？',
      showCancelButton: true,
      showConfirmButton: true,
      beforeClose: async (action, instance, done) => {
        if (action === 'confirm') {
          //  异步
          instance.confirmButtonLoading = true;
          instance.confirmButtonText = 'Loading...';

          const { data: res } = await postTransferAudit(row, 1);
          if (res.code === 200) {
            window.$message.success('操作成功');
            initPageData();
            done();
          } else {
            instance.confirmButtonText = '确认';
            instance.confirmButtonLoading = false;
            return false;
          }
        } else {
          done();
        }
      },
    });
  } else {
    window.$messagebox({
      title: `提示`,
      message: '是否拒绝该记录？',
      showCancelButton: true,
      showConfirmButton: true,
      beforeClose: async (action, instance, done) => {
        if (action === 'confirm') {
          //  异步
          instance.confirmButtonLoading = true;
          instance.confirmButtonText = 'Loading...';

          const { data: res } = await postTransferAudit(row, 2);
          if (res.code === 200) {
            window.$message.success('操作成功');
            initPageData();
            done();
          } else {
            instance.confirmButtonText = '确认';
            instance.confirmButtonLoading = false;
            return false;
          }
        } else {
          done();
        }
      },
    });
  }
};
</script>

<style scoped>
/* 表格定制 */
:deep(.custom-table) {
  --el-table-border-color: #f3f4f6;
  --el-table-row-hover-bg-color: #f8fafc;
}
:deep(.el-table__inner-wrapper::before) {
  background-color: transparent;
}

/* 分页定制 */
:deep(.custom-pagination.is-background .el-pager li:not(.is-disabled).is-active) {
  background-color: var(--el-color-primary);
}
:deep(.custom-pagination.is-background .el-pager li) {
  background-color: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
}
</style>

<style>
/* 通过按钮 - 绿色 (全局样式，更高优先级) */
.el-table .el-button.table-action-btn.action-btn-success,
.el-button.table-action-btn.action-btn-success {
  color: #16a34a !important; /* green-600 */
  border-color: #bbf7d0 !important; /* green-200 */
  background: #f0fdf4 !important; /* green-50 */
}

.el-table .el-button.table-action-btn.action-btn-success:hover:not(:disabled),
.el-button.table-action-btn.action-btn-success:hover:not(:disabled) {
  color: #15803d !important; /* green-700 */
  border-color: #86efac !important; /* green-300 */
  background: #dcfce7 !important; /* green-100 */
}

.el-table .el-button.table-action-btn.action-btn-success:disabled,
.el-button.table-action-btn.action-btn-success:disabled {
  color: #9ca3af !important; /* gray-400 */
  border-color: #e5e7eb !important; /* gray-200 */
  background: #f9fafb !important; /* gray-50 */
}

/* 拒绝按钮 - 红色 (全局样式，更高优先级) */
.el-table .el-button.table-action-btn.action-btn-danger,
.el-button.table-action-btn.action-btn-danger {
  color: #dc2626 !important; /* red-600 */
  border-color: #fecaca !important; /* red-200 */
  background: #fef2f2 !important; /* red-50 */
}

.el-table .el-button.table-action-btn.action-btn-danger:hover:not(:disabled),
.el-button.table-action-btn.action-btn-danger:hover:not(:disabled) {
  color: #b91c1c !important; /* red-700 */
  border-color: #fca5a5 !important; /* red-300 */
  background: #fee2e2 !important; /* red-100 */
}

.el-table .el-button.table-action-btn.action-btn-danger:disabled,
.el-button.table-action-btn.action-btn-danger:disabled {
  color: #9ca3af !important; /* gray-400 */
  border-color: #e5e7eb !important; /* gray-200 */
  background: #f9fafb !important; /* gray-50 */
}
</style>
