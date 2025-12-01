<template>
  <div class="mainBox py-4">
    <el-table
      :data="workorderData.tableData"
      stripe
      class="order-table !max-w-[88vw] md:!max-w-[99%]"
      fit
      v-loading="workorderData.loading"
    >
      <el-table-column prop="id" label="ID" min-width="200px">
        <template #default="{ row }">
          <div class="flex items-center gap-x-1">
            <span>{{ row.id }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="hostName" label="云服务器主机名" min-width="200px">
        <template #default="{ row }">
          <div class="flex items-center gap-x-1">
            <span>{{ row.hostName }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="memberNo" label="发送方" min-width="200px">
        <template #default="{ row }">
          <div class="flex items-center gap-x-1">
            <span>{{ row.memberNo }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="targetMemberNo" label="接收方" min-width="200px">
        <template #default="{ row }">
          <div class="flex items-center gap-x-1">
            <span>{{ row.targetMemberNo }}</span>
          </div>
        </template>
      </el-table-column>

      <el-table-column prop="payAmount" label="金额" min-width="200px">
        <template #default="{ row }">
          <div class="flex items-center gap-x-1">
            <span>{{ row.payAmount }}</span>
          </div>
        </template>
      </el-table-column>

      <el-table-column prop="operateTime" label="发送时间" min-width="200px">
        <template #default="{ row }">
          <div class="flex items-center gap-x-1">
            <span>{{ row.operateTime }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="createTime" label="操作时间" min-width="200px">
        <template #default="{ row }">
          <div class="flex items-center gap-x-1">
            <span>{{ row.createTime }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="状态" width="110">
        <template #default="{ row }">
          <!-- item.status === 0 ? '转让中' : item.status === 1 ? '成功' : '失败' -->
          <div class="flex items-center gap-x-1" :class="row.textColor">
            <!-- // 默认为0转让中, 1是成功, 2是失败 -->
            {{ row.status }}
          </div>
        </template>
      </el-table-column>

      <el-table-column label="操作" width="160" fixed="right">
        <template #default="{ row }">
          <div class="flex items-center gap-x-3">
            <el-button :disabled="row.status !== '转让中'" type="success" @click="detailClick(row, 1)">
              通过
            </el-button>

            <el-button :disabled="row.status !== '转让中'" type="danger" @click="detailClick(row, 0)"> 拒绝 </el-button>
          </div>
        </template>
      </el-table-column>
    </el-table>
    <el-divider />
    <el-pagination
      v-model:current-page="workorderData.current"
      v-model:page-size="workorderData.size"
      :page-sizes="[12, 24, 36, 48]"
      layout="total, sizes, prev, pager, next"
      :total="workorderData.total"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref, defineAsyncComponent, reactive, h } from 'vue';
import { useDateFormat, useNow } from '@vueuse/core';
const userInfo: any = computed(() => useState('userInfo').value);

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
  const { data: res } = await useApiFetch('/member/cloud/server/transfer/page', {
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
        // 转让云服务器操作状态, 默认为0转让中, 1是成功, 2是失败
        status: item.status === 0 ? '转让中' : item.status === 1 ? '成功' : '失败',
        // <!-- // 默认为0转让中, 1是成功, 2是失败 -->

        textColor: item.status === 0 ? 'text-warning-500' : item.status === 1 ? 'text-success-500' : 'text-error-500',
      };
    });
  }
};
initPageData();
const handleSizeChange = (val: number) => {
  workorderData.size = val;
  initPageData();
};
const handleCurrentChange = (val: number) => {
  workorderData.current = val;
  initPageData();
};

// 查看操作
const detailClick = (row: any, index: number) => {
  const { encryptMessage } = useSM2Encrypt();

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

          const { data: res } = await useApiFetch('/member/cloud/server/updateStatus', {
            method: 'post',
            body: {
              id: row.id,
              status: 1,
              memberPassword: encryptMessage('123456'),
            },
          });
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

          const { data: res } = await useApiFetch('/member/cloud/server/updateStatus', {
            method: 'post',
            body: {
              id: row.id,
              status: 2,
              memberPassword: encryptMessage('123456'),
            },
          });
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

// 提交工单
const openDialog = () => {
  window.$messagebox({
    title: '提交新工单',
    message: '888',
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
          const { data: res } = await useApiFetch('/member/workorder/save', {
            method: 'post',
            body: {
              typeId: instance.message.component.exposed.form.consultType,
              clientId: userInfo.value?.id,
              title: instance.message.component.exposed.form.title,
              content: instance.message.component.exposed.form.content,
              productName: instance.message.component.exposed.form.productCategory,
              productIp: instance.message.component.exposed.form.product,
            },
          });
          if (res.code === 200) {
            window.$message?.success('提交成功');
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
