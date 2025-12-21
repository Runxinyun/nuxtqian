<template>
  <div class="mainBox py-4">
    <div class="flex justify-between">
      <el-input
        class="!w-[40%] p-1"
        v-model="workorderData.keyWord"
        placeholder="请输入工单id 或 标题关键词进行搜索..."
      >
        <template #prepend>
          <el-select
            @change="getWorkorderPageH"
            v-model="workorderData.statusOut"
            placeholder="请选择"
            style="width: 115px"
          >
            <el-option label="未解决的工单" value="1" />
            <el-option label="已解决的工单" value="0" />
          </el-select>
        </template>
        <template #append>
          <el-button @click="getWorkorderPageH" type="primary">
            <template #icon>
              <Icon name="mdi:search" />
            </template>
          </el-button>
        </template>
      </el-input>

      <el-button
        class="!bg-gradient-to-br !min-h-[36px] !from-[#409eff] !to-[#67c23a] !border-none !transition-all !duration-300 hover:!translate-y-0.5 hover:!shadow-[0_4px_12px_rgba(0,0,0,0.15)] !text-white !rounded-full !py-1 !flex !items-center"
        @click="openDialog"
      >
        <div class="!flex !items-center">
          <Icon name="mdi:plus" class="!mr-1 !text-xl" />
          <span class="hidden md:!block">提交工单</span>
        </div>
      </el-button>
    </div>
    <el-divider />

    <el-table
      :data="workorderData.tableData"
      class="order-table !max-w-[88vw] md:!max-w-[99%]"
      fit
      v-loading="workorderData.loading"
    >
      <el-table-column prop="id" label="编号" min-width="200px">
        <template #default="{ row }">
          <div class="flex items-center gap-x-1">
            <Icon name="mdi:identifier" class="text-[18px] text-gray-500" />
            <span>{{ row.id }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="title" label="标题" min-width="200px">
        <template #default="{ row }">
          <div class="flex items-center gap-x-1">
            <Icon name="mdi:format-title" class="text-[18px] text-blue-500" />
            <span>{{ row.title }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="typeName" label="咨询类型" min-width="200px">
        <template #default="{ row }">
          <div class="flex items-center gap-x-1">
            <Icon name="mdi:help-circle-outline" class="text-[18px] text-purple-500" />
            <span>{{ row.typeName }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="productName" label="产品类型" min-width="200px">
        <template #default="{ row }">
          <div class="flex items-center gap-x-1">
            <Icon name="mdi:package-variant" class="text-[18px] text-orange-500" />
            <span>{{ row.productName }}</span>
          </div>
        </template>
      </el-table-column>

      <el-table-column prop="orderCreateTime" label="创建时间" min-width="200px">
        <template #default="{ row }">
          <div class="flex items-center gap-x-1">
            <Icon name="mdi:calendar-plus" class="text-[18px] text-teal-500" />
            <span>{{ row.orderCreateTime }}</span>
          </div>
        </template>
      </el-table-column>

      <el-table-column prop="productIp" label="产品IP" min-width="200px">
        <template #default="{ row }">
          <div class="flex items-center gap-x-1">
            <Icon name="mdi:ip-network" class="text-[18px] text-cyan-500" />
            <span>{{ row.productIp }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="orderAnswerTime" label="最后回复" min-width="200px">
        <template #default="{ row }">
          <div class="flex items-center gap-x-1">
            <Icon name="mdi:clock-time-eight-outline" class="text-[18px] text-indigo-500" />
            <span>{{ row.orderAnswerTime || '未回复' }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="回复状态" width="110" fixed="right">
        <template #default="{ row }">
          <div class="flex items-center gap-x-1">
            <Icon
              :name="row.statusReply === 1 ? 'mdi:comment-check-outline' : 'mdi:comment-alert-outline'"
              class="text-[20px]"
              :style="{ color: row.statusReply === 1 ? 'var(--el-color-success)' : 'var(--el-color-error)' }"
            />
            <span :style="{ color: row.statusReply === 1 ? 'var(--el-color-success)' : 'var(--el-color-error)' }">
              {{ row.statusReply === 1 ? '已回复' : '未回复' }}
            </span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="工单状态" width="120" fixed="right">
        <template #default="{ row }">
          <div class="flex items-center gap-x-1">
            <Icon
              :name="row.statusOut !== 0 ? 'mdi:check-circle-outline' : 'mdi:alert-circle-outline'"
              class="text-[20px]"
              :style="{ color: row.statusOut !== 0 ? 'var(--el-color-success)' : 'var(--el-color-warning)' }"
            />
            <span :style="{ color: row.statusOut !== 0 ? 'var(--el-color-success)' : 'var(--el-color-warning)' }">
              {{ row.statusOut !== 0 ? '已解决' : '未解决' }}
            </span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="100" fixed="right">
        <template #default="{ row }">
          <div class="flex items-center gap-x-3">
            <el-button type="primary" size="small" @click="detailClick(row)">
              <Icon name="mdi:eye-outline" class="text-[16px] mr-1" />
              查看
            </el-button>
          </div>
        </template>
      </el-table-column>
    </el-table>
    <el-divider />
    <el-pagination
      v-model:current-page="workorderData.current"
      v-model:page-size="workorderData.size"
      :page-sizes="[100, 200, 300, 400]"
      layout="total, sizes, prev, pager, next, jumper"
      :total="workorderData.total"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref, defineAsyncComponent, reactive, h } from 'vue';
import MsgDialog from './module/msg-dialog.vue';
import { useDateFormat, useNow } from '@vueuse/core';
import Workorder from './module/Workorder.vue';
import { homeStore } from '@/store/modules/home';

const home = homeStore();
const workorderData = reactive({
  current: 1, // 当前页码，分页查询时的当前页码
  size: 12, // 每页条数，分页查询时每页显示的条数
  keyWord: '', // 关键字 (工单id 或 标题)，用于搜索的关键字
  tableData: [],
  statusOut: null as any, // 工单状态 0:未解决 1:已解决（需确认是否描述有误）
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
      statusOut: workorderData.statusOut, // 工单状态 0:未解决 1:已解决（需确认是否描述有误）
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
        statusOut: item.statusOut, // 工单状态 (0: 已解决, 1: 未解决)
        orderCreateTime: item.orderCreateTime ? useDateFormat(item.orderCreateTime, 'YYYY-MM-DD HH:mm:ss') : '------', // 工单创建时间
        orderEndTime: item.orderEndTime ? useDateFormat(item.orderEndTime, 'YYYY-MM-DD HH:mm:ss') : '------', // 工单结束时间，可能为空
        orderAnswerTime: item.orderAnswerTime ? useDateFormat(item.orderAnswerTime, 'YYYY-MM-DD HH:mm:ss') : '------', // 工单回复时间，可能为空
        productName: item.productName || '暂无数据', // 关联产品分类名
        productIp: item.productIp || '暂无数据', // 关联产品IP
      };
    });
  }
};

getWorkorderPageH();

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
          instance.confirmButtonLoading = true;
          instance.confirmButtonText = 'Loading...';
          console.log(instance.message.component.exposed.form);
          const { data: res } = await useApiFetch('/workorder/save', {
            method: 'post',
            body: {
              typeId: instance.message.component.exposed.form.consultType,
              clientId: home.userInfo?.id,
              title: instance.message.component.exposed.form.title,
              content: instance.message.component.exposed.form.content,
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
:deep(.el-tabs__item) {
  font-size: 16px;
}
:deep(.el-card__header) {
  font-size: 17px;
}

.payment {
  color: #636566;
  font-family: 'han';

  .header {
    height: 76px;
    font-size: 22px;
    gap: 0px 8px;

    span {
      width: 25px;
      height: 25px;
      margin-left: 12px;
    }
  }

  .main {
    .mainBox {
      position: relative;
      background-color: #fff;
      padding: 20px;
    }
  }
}
</style>
<style>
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
