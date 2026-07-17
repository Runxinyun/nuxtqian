<template>
  <div class="w-full h-full animate-emerge-up mt-2">
    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full">
      <!-- 顶部操作区 -->
      <div class="flex-none px-6 py-5 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <el-button
          type="primary"
          size="large"
          class="!rounded-xl !px-6 !h-10 !font-bold shadow-lg shadow-primary-500/20 hover:!scale-105 transition-transform"
          @click="openDialog"
        >
          <div class="flex items-center gap-2">
            <Icon name="mdi:plus-circle-outline" class="text-lg" />
            <span>提交工单</span>
          </div>
        </el-button>

        <div class="flex items-center gap-2">
          <!-- 状态筛选组 -->
          <div class="flex items-center border border-gray-200 rounded-lg overflow-visible bg-white">
            <span class="px-3 text-sm text-gray-500 bg-gray-50 border-r border-gray-200 h-9 flex items-center whitespace-nowrap rounded-l-lg">工单状态</span>
            <el-select
              v-model="workorderData.statusOut"
              placeholder="请选择工单状态"
              class="!w-40 custom-select-inline"
              clearable
              :teleported="true"
            >
              <el-option label="未解决" :value="0" />
              <el-option label="已解决" :value="1" />
            </el-select>
          </div>

          <!-- 关键词输入框 -->
          <el-input
            v-model="workorderData.keyWord"
            placeholder="请输入工单ID或标题关键词"
            clearable
            class="custom-input !w-52 !h-9"
          >
            <template #prefix>
              <Icon name="mdi:magnify" class="text-gray-400 text-lg" />
            </template>
          </el-input>

          <el-button type="primary" @click="getWorkorderPageH" class="!px-5 !h-9">查询</el-button>
        </div>
      </div>

      <!-- 表格区域 -->
      <div class="flex-1 min-h-0 p-0 relative">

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
          <el-table-column prop="id" label="编号" min-width="180" align="center">
            <template #default="{ row }">
              <span class="font-mono text-gray-700 font-medium text-sm">
                {{ row.id }}
              </span>
            </template>
          </el-table-column>

          <el-table-column prop="title" label="标题" min-width="200" align="center">
            <template #default="{ row }">
              <div class="flex items-center justify-center gap-2">
                <Icon name="mdi:text-box-outline" class="text-[16px] text-primary-500 flex-shrink-0" />
                <span class="text-sm text-gray-800 font-medium truncate">{{ row.title }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="typeName" label="咨询类型" min-width="140" align="center">
            <template #default="{ row }">
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-purple-50 text-purple-600 border border-purple-100">
                <Icon name="mdi:help-circle" class="text-sm mr-1" />
                {{ row.typeName }}
              </span>
            </template>
          </el-table-column>

          <el-table-column prop="productName" label="产品类型" min-width="140" align="center">
            <template #default="{ row }">
              <div class="flex items-center justify-center gap-2">
                <div
                  class="w-6 h-6 rounded-lg flex items-center justify-center border shrink-0"
                  :class="getProductIconMeta(row.productName).wrapClass"
                >
                  <Icon :name="getProductIconMeta(row.productName).icon" class="text-sm" />
                </div>
                <span class="text-sm text-gray-700">{{ row.productName }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="productIp" label="关联产品" min-width="140" align="center">
            <template #default="{ row }">
              <span class="font-mono text-xs text-gray-600">{{ row.productIp }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="orderCreateTime" label="创建时间" min-width="140">
            <template #default="{ row }">
              <div class="flex flex-col">
                <span class="text-xs text-gray-700 font-mono">{{ row.orderCreateTime.split(' ')[0] }}</span>
                <span class="text-[10px] text-gray-400 font-mono">{{ row.orderCreateTime.split(' ')[1] }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="orderAnswerTime" label="最后回复" min-width="140" align="center">
            <template #default="{ row }">
              <div class="flex flex-col" v-if="row.orderAnswerTime !== '------'">
                <span class="text-xs text-gray-700 font-mono">{{ row.orderAnswerTime.split(' ')[0] }}</span>
                <span class="text-[10px] text-gray-400 font-mono">{{ row.orderAnswerTime.split(' ')[1] }}</span>
              </div>
              <span v-else class="text-xs text-gray-400">未回复</span>
            </template>
          </el-table-column>

          <el-table-column label="回复状态" min-width="100" align="center">
            <template #default="{ row }">
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium whitespace-nowrap" :class="[
                row.statusReply === 1 ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-500'
              ]">
                <Icon
                  :name="row.statusReply === 1 ? 'mdi:check-circle' : 'mdi:clock-time-eight-outline'"
                  class="text-sm flex-shrink-0"
                />
                <span>{{ row.statusReply === 1 ? '已回复' : '未回复' }}</span>
              </span>
            </template>
          </el-table-column>

          <el-table-column label="工单状态" min-width="100" align="center">
            <template #default="{ row }">
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium whitespace-nowrap" :class="[
                row.statusOut !== 0 ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'
              ]">
                <Icon
                  :name="row.statusOut !== 0 ? 'mdi:check-circle-outline' : 'mdi:alert-circle-outline'"
                  class="text-sm flex-shrink-0"
                />
                <span>{{ row.statusOut !== 0 ? '已解决' : '未解决' }}</span>
              </span>
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="100">
            <template #default="{ row }">
              <el-button type="primary" link size="small" @click.stop="detailClick(row)">
                <div class="flex items-center gap-1 hover:underline">
                  <Icon name="mdi:eye-outline" />
                  查看
                </div>
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      </div>

      <!-- 分页区域 -->
      <div class="flex-none px-6 py-4 border-t border-gray-100 flex justify-end bg-gray-50/50">
        <el-pagination
          v-model:current-page="workorderData.current"
          v-model:page-size="workorderData.size"
          :pager-count="5"
          :page-sizes="[10, 20, 30, 50]"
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
import { ref, defineAsyncComponent, reactive, h } from 'vue';
import { useDebounceFn } from '@vueuse/core';
import MsgDialog from './module/msg-dialog.vue';
import { useDateFormat, useNow } from '@vueuse/core';
import Workorder from './module/Workorder.vue';
import { homeStore } from '@/store/modules/home';

const home = homeStore();
const route = useRoute();

const getProductIconMeta = (productName: string) => {
  if (productName === '独立服务器') {
    return {
      icon: 'mdi:server-security',
      wrapClass: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    };
  }
  if (productName === '域名产品' || productName === '域名') {
    return {
      icon: 'mdi:domain',
      wrapClass: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    };
  }
  return {
    icon: 'mdi:cloud-upload',
    wrapClass: 'bg-orange-50 text-orange-600 border-orange-100',
  };
};

const workorderData = reactive({
  current: 1, // 当前页码，分页查询时的当前页码
  size: 12, // 每页条数，分页查询时每页显示的条数 (与订单列表保持一致)
  keyWord: '', // 关键字 (工单id 或 标题)，用于搜索的关键字
  tableData: [],
  statusOut: route.query.statusOut != null ? Number(route.query.statusOut) : null as any, // 工单状态 0:未解决 1:已解决
  total: 0,
  loading: false,
});

// 获取工单列表数据
const getWorkorderPageH = async () => {
  workorderData.loading = true;
  // await home.getLoginUserH();
  const { data: res } = await useApiFetch('/workorder/page', {
    params: {
      current: workorderData.current, // 当前页码，分页查询时的当前页码
      size: workorderData.size, // 每页条数，分页查询时每页显示的条数
      keyWord: workorderData.keyWord, // 关键字 (工单id 或 标题)，用于搜索的关键字
      statusOut: workorderData.statusOut, // 工单状态 0:未解决 1:已解决
      clientId: home.userInfo?.id,
    },
  });
  workorderData.loading = false;
  if (res.code === 200) {
    console.log(res, '获取工单列表数据');
    workorderData.tableData = res.data.records.map((item: any) => {
      return {
        id: item.id || '暂无数据', // 工单ID
        title: item.title || '暂无数据', // 工单标题
        typeId: item.typeId || '暂无数据', // 工单类型ID
        typeName: item.typeName || '暂无数据', // 工单类型名
        clientId: item.clientId || '暂无数据', // 会员ID
        clientNickName: item.clientNickName || '暂无数据', // 会员账号
        statusReply: item.statusReply || '暂无数据', // 回复状态 (0: 未回复, 1: 已回复)
        statusOut: item.statusOut, // 工单状态 (0: 未解决, 1: 已解决)
        orderCreateTime: item.orderCreateTime ? useDateFormat(item.orderCreateTime, 'YYYY-MM-DD HH:mm:ss') : '------', // 工单创建时间
        orderEndTime: item.orderEndTime ? useDateFormat(item.orderEndTime, 'YYYY-MM-DD HH:mm:ss') : '------', // 工单结束时间，可能为空
        orderAnswerTime: item.orderAnswerTime ? useDateFormat(item.orderAnswerTime, 'YYYY-MM-DD HH:mm:ss') : '------', // 工单回复时间，可能为空
        productName: item.productName || '暂无数据', // 关联产品分类名
        productIp: item.productIp || '暂无数据', // 关联产品IP
      };
    });
  }
  await nextTick();
  tableRef.value?.doLayout?.();
};
const tableRef = ref<{ doLayout: () => void } | null>(null);

getWorkorderPageH();

// 防抖搜索
const debouncedSearch = useDebounceFn(() => {
  workorderData.current = 1; // 搜索时重置到第一页
  getWorkorderPageH();
}, 500);

const handleSearch = () => {
  debouncedSearch();
};

const handleSizeChange = (val: number) => {
  workorderData.size = val;
  getWorkorderPageH();
};
const handleCurrentChange = (val: number) => {
  workorderData.current = val;
  getWorkorderPageH();
};

// 查看操作
const detailClick = (row: any) => {
  window.$messagebox({
    title: `工单标题：${row.title}`,
    message: () => h(MsgDialog, { row }),
    showCancelButton: false,
    showConfirmButton: false,
    customClass: 'workorder-detail-message-box',
    customStyle: {
      width: 'min(1120px, calc(100vw - 48px))',
      maxWidth: 'calc(100vw - 48px)',
    },
    beforeClose: async (action, instance, done) => {
      if (action === 'confirm') {
        //  异步
        instance.confirmButtonLoading = true;
        instance.confirmButtonText = 'Loading...';
        await new Promise((resolve) => {
          setTimeout(() => {
            resolve(true);
            instance.confirmButtonLoading = false;
            done();
          }, 300);
        });
      } else {
        done();
      }
    },
  });
};

// 提交工单
const openDialog = () => {
  window.$messagebox({
    title: '提交新工单',
    message: h(Workorder, {
      link: '1',
    }),
    showCancelButton: true,
    showConfirmButton: true,
    cancelButtonText: '取消',
    confirmButtonText: '确认',
    customClass: 'message-box-custom-class0',
    beforeClose: async (action, instance: any, done) => {
      if (action === 'confirm') {
        //  异步

        const rs = await new Promise((resolve, reject) => {
          instance.message.component.exposed.workorderForm.value.validate((valid: any, fields: any) => {
            if (valid) {
              resolve(true);
            } else {
              window.$message?.error('请检查表单是否填写正确');
              resolve(false);
            }
          });
        });
        console.log(rs);
        if (rs) {
          if (instance.message.component.exposed.isImageUploading?.value) {
            window.$message?.warning('图片上传中，请稍后再提交');
            return false;
          }
          instance.confirmButtonLoading = true;
          instance.confirmButtonText = 'Loading...';
          console.log(instance.message.component.exposed.form);
          const { data: res } = await useApiFetch('/workorder/save', {
            method: 'post',
            body: {
              typeId: instance.message.component.exposed.form.consultType,
              clientId: home.userInfo?.id,
              title: instance.message.component.exposed.form.title,
              content: instance.message.component.exposed.getSubmitContent(),
              productName: instance.message.component.exposed.form.productCategory,
              productIp: instance.message.component.exposed.form.product,
            },
          });
          if (res.code === 200) {
            window.$message?.success('提交成功');
            getWorkorderPageH();
          } else {
            instance.confirmButtonLoading = false;
            instance.confirmButtonText = '确认';
            return false;
          }
          done();
        } else {
          return false;
        }
      } else {
        done();
      }
    },
  });
};
</script>

<style lang="scss" scoped>
/* 深度定制 Element Plus 样式 - 与订单列表保持一致 */

/* 内联选择框（无边框，融入外层容器） */
::deep(.custom-select-inline .el-input__wrapper) {
  box-shadow: none !important;
  border-radius: 0 0.5rem 0.5rem 0;
  padding: 0 12px;
  background-color: #fff;
  height: 36px;
}
::deep(.custom-select-inline .el-input__wrapper:hover),
::deep(.custom-select-inline .el-input__wrapper.is-focus) {
  box-shadow: none !important;
  background-color: #f9fafb;
}

/* 输入框定制 */
:deep(.custom-input .el-input__wrapper) {
  box-shadow: 0 0 0 1px #e5e7eb;
  border-radius: 0.5rem;
  padding: 0 12px;
  height: 36px;
  background-color: #f9fafb;
  transition: all 0.2s;
}
:deep(.custom-input .el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px #d1d5db;
  background-color: #fff;
}
:deep(.custom-input .el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 2px var(--el-color-primary-light-5);
  background-color: #fff;
}

/* 选择框定制 */
:deep(.custom-select .el-input__wrapper) {
  box-shadow: 0 0 0 1px #e5e7eb;
  border-radius: 0.5rem;
  padding: 8px 12px;
  background-color: #f9fafb;
  transition: all 0.2s;
}
:deep(.custom-select .el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px #d1d5db;
  background-color: #fff;
}
:deep(.custom-select .el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 2px var(--el-color-primary-light-5);
  background-color: #fff;
}

/* 表格定制 */
:deep(.custom-table) {
  --el-table-border-color: #f3f4f6;
  --el-table-row-hover-bg-color: #f8fafc;
}
:deep(.el-table__inner-wrapper::before) {
  background-color: transparent;
}

/* 分页定制 - 与订单列表保持一致 */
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
.message-box-custom-class0 {
  width: 600px !important;
  max-width: calc(100vw - 48px);
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: 18px;
  box-shadow: 0 24px 70px rgba(15, 23, 42, 0.22);
}

.message-box-custom-class0 .el-message-box__header {
  display: flex;
  align-items: center;
  min-height: 64px;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #eef2f7;
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
}

.message-box-custom-class0 .el-message-box__title {
  color: #0f172a;
  font-size: 18px;
  font-weight: 800;
  line-height: 1.2;
}

.message-box-custom-class0 .el-message-box__headerbtn {
  top: 18px;
  right: 18px;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  transition: background-color 0.2s ease;
}

.message-box-custom-class0 .el-message-box__headerbtn:hover {
  background: #f1f5f9;
}

.message-box-custom-class0 .el-message-box__content {
  padding: 18px 24px 8px;
  color: #334155;
}

.message-box-custom-class0 .el-message-box__container {
  display: block;
}

.message-box-custom-class0 .el-message-box__message {
  width: 100%;
  padding: 0;
}

.message-box-custom-class0 .el-message-box__btns {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 14px 24px 22px;
  border-top: 1px solid #eef2f7;
  background: #ffffff;
}

.message-box-custom-class0 .el-message-box__btns .el-button {
  min-width: 78px;
  height: 38px;
  margin-left: 0 !important;
  border-radius: 10px;
  font-weight: 600;
}

div.el-message-box.workorder-detail-message-box,
.workorder-detail-message-box {
  width: min(1120px, calc(100vw - 48px)) !important;
  max-width: calc(100vw - 48px) !important;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: 18px;
  box-shadow: 0 24px 70px rgba(15, 23, 42, 0.22);
}

.workorder-detail-message-box .el-message-box__header {
  min-height: 60px;
  padding: 18px 22px 14px;
  border-bottom: 1px solid #eef2f7;
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
}

.workorder-detail-message-box .el-message-box__title {
  color: #0f172a;
  font-size: 17px;
  font-weight: 800;
  line-height: 1.3;
}

.workorder-detail-message-box .el-message-box__headerbtn {
  top: 16px;
  right: 16px;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  transition: background-color 0.2s ease;
}

.workorder-detail-message-box .el-message-box__headerbtn:hover {
  background: #f1f5f9;
}

.workorder-detail-message-box .el-message-box__content {
  padding: 16px;
}

.workorder-detail-message-box .el-message-box__container {
  display: block;
}

.workorder-detail-message-box .el-message-box__message {
  width: 100%;
  padding: 0;
}

.systemDialog0 {
  width: 600px;
}
.systemDialog1 {
  width: 450px;
}
.systemDialog2 {
  width: 600px;
}
</style>
