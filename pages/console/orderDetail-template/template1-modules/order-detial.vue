<template>
  <div class="bg-white pt-5">
    <!-- 订单信息 -->
    <OrderTop :detail="detail" :orderTypeMap="orderTypeMap" :payStatusValue="payStatusValue" />
    <h2 class="text-gray-800 flex items-center my-4">
      <Icon name="mdi:server-network" class="w-6 h-6 mr-3 text-blue-500" />
      {{ detail?.productType === 2 ? '裸金属服务器' : $t('order_detail.cloud_server_config') }}
    </h2>
    <!-- 云服务器配置 -->
    <el-card shadow="never">
      <!-- 这里沿用你的 v-for 结构，但表格的数据改为当前 item -->
      <div v-for="(item, index) in orderArr" :key="index">
        <el-table :data="[item]" class="custom-table">
          <el-table-column prop="productName" :label="$t('order_detail.product_name')" min-width="150">
            <template #default="{ row }">
              <span class="flex items-center">
                <Icon name="mdi:cloud-outline" class="w-5 h-5 mr-2 text-indigo-500" />
                {{ row.productName }}
              </span>
            </template>
          </el-table-column>

          <el-table-column prop="type" :label="$t('order_detail.type')" min-width="100" />
          <el-table-column v-if="item.upgradeItem" prop="upgradeItem" label="升级项目" min-width="100" />

          <!-- 实例信息列（主机名 + ID） -->
          <el-table-column
            v-if="item.hostName?.length > 0 && item.serverIds?.length > 0"
            label="关联的实例"
            min-width="220"
          >
            <template #default="{ row }">
              <div class="flex flex-col gap-2 text-left">
                <span
                  v-for="(sid, i) in row.serverIds"
                  :key="sid"
                  @click="goServerDetail(sid)"
                  class="text-primary-500 cursor-pointer"
                >
                  <span class="!text-[12px]"> {{ row.hostName[i] || '未知主机' }}（ID: {{ sid }}） </span>
                </span>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="spec" :label="$t('order_detail.configuration')" min-width="200">
            <template #default="{ row }">
              <div class="!text-[12px] text-primary-500" v-html="row.spec"></div>
            </template>
          </el-table-column>
          <el-table-column prop="duration" :label="$t('order_detail.duration')" min-width="100">
            <template #default="{ row }">
              <div class="!text-base text-primary-500">{{ row.duration }}</div>
            </template>
          </el-table-column>

          <el-table-column prop="renewPrice" label="续费价格" min-width="120">
            <template #default="{ row }">
              <div class="!text-base text-success-500">{{ row.renewPrice }}元</div>
            </template>
          </el-table-column>
        </el-table>

        <el-divider v-if="index !== orderArr.length - 1" />
      </div>
      <!-- 总支付 -->
      <div class="text-green-600 font-bold text-[17px] text-right mt-4">订单实付： {{ payPrice }}元</div>
    </el-card>

    <OrderBottom :isShowOrder="isShowOrder" :detail="detail" />
  </div>
</template>

<script setup>
import { ref, computed, watchEffect } from 'vue';
import OrderTop from './templete1-modules/order-top.vue';
import OrderBottom from './templete1-modules/order-bottom.vue';

const { myPush } = useLocaleRouter();

const router = useRouter();
const route = useRoute();
const { t } = useI18n();

// 详情数据
const detail = ref(null);

// 模拟订单数据（用于渲染表格的行数据）
const orderArr = ref([]);

// 初始化云服务器详情
const getServerDetail = async () => {
  const orderNo = route.query.id ? route.query.id : route.query.orderNo;
  const { data: res } = await useApiFetch('/member/order/detail', {
    params: { orderNo },
  });
  if (res.code === 200) {
    detail.value = res.data;
  }
};

onMounted(() => {
  if (route.query.id || route.query.orderNo) {
    getServerDetail();
  }
});

// 订单类型map
const orderTypeMap = {
  1: '新购',
  2: '升级',
  3: '续费',
  4: '团购',
  5: '预定',
};

// 支付状态动态值
const payStatusValue = computed(() => {
  // 订单状态 (0: 未支付, -1: 已取消, 1: 已支付, -2:已退款, -3:退款中)
  if (detail.value?.orderStatus === 0) {
    // 未支付
    return t('order_detail.unpaid');
  } else if (detail.value?.orderStatus === -1) {
    // 已取消
    return t('order_detail.cancelled');
  } else if (detail.value?.orderStatus === 1) {
    // 已支付
    return t('order_detail.paid');
  } else if (detail.value?.orderStatus === -2) {
    // 已退款
    return t('order_detail.refunded');
  } else if (detail.value?.orderStatus === -3) {
    // 退款中
    return t('order_detail.refunding');
  } else {
    // 状态异常
    return t('order_detail.status_abnormal');
  }
});

// 是否显示下单操作区域（保持你的原有判断）
const isShowOrder = computed(() => {
  if (
    payStatusValue.value === '已支付' ||
    payStatusValue.value === 'Paid' ||
    payStatusValue.value === '已取消' ||
    payStatusValue.value === 'Cancelled'
  ) {
    return false;
  } else {
    return true;
  }
});
// 时长映射
const unitMap = {
  s: '秒',
  d: '天',
  m: '月',
  y: '年',
};

// 升级项目映射(升级项目 (1: 升级核心配置, 2: 升级带宽, 3: 升级防御, 4: 升级磁盘))
const upgradeItemMap = {
  1: '升级核心配置',
  2: '升级带宽',
  3: '升级防御',
  4: '升级磁盘',
};

// 计算当前的表格数据
const tableData = computed(() => {
  if (detail.value) {
    if (detail.value?.productType === 2) {
      return detail.value?.memberIndependentOrderServerConfig;
    } else {
      return detail.value?.memberServerConfig;
    }
  }
});

// 计算当前价格
const payPrice = computed(() => {
  if (detail.value) {
    if (detail.value?.productType === 2) {
      return detail.value?.memberIndependentOrderServerConfig?.payPrice;
    } else {
      return detail.value?.memberServerConfig?.payPrice;
    }
  }
});

// 渲染几个表格
watchEffect(async () => {
  if (detail.value) {
    if (detail.value?.productType === 2) {
      console.log('渲染几个表格');
      orderArr.value = [
        {
          productName: '裸金属服务器',
          type: orderTypeMap[detail.value?.orderType],
          spec: `
线路: ${tableData.value.lineName} <br />
机型名称: ${tableData.value.lineName} <br />
CPU: ${tableData.value.cpuInfo} <br />
内存: ${tableData.value.ramInfo}<br />
带宽: ${tableData.value.bandwidth}M<br />
防御: ${tableData.value.defense}G<br />
ip数量: ${tableData.value.ipSize}个<br />
硬盘规格:${tableData.value.disksInfo.split(':')[1]}G ${tableData.value.disksInfo.split(':')[2]}*${
            tableData.value.disksInfo.split(':')[0]
          }
`,
          duration: (tableData.value.duration || 0) + unitMap[tableData.value.unit],
          quantity: tableData.value.number || 0,
          price: tableData.value.payPrice,
          renewPrice: tableData.value.renewPrice || '暂无数据',
          hostName: Object.values(tableData.value?.serverMap) || [],
          serverIds: Object.keys(tableData.value?.serverMap) || [],
          upgradeItem: upgradeItemMap[tableData.value.upgradeItem] || null,
        },
      ];
    } else {
      orderArr.value = [
        {
          productName: t('cloud_server'),
          type: orderTypeMap[detail.value?.orderType],
          spec: `${t('order_detail.network_line')} : ${tableData.value.lineName} <br />
CPU : ${tableData.value.cpu}核 <br />
${t('order_detail.memory')} : ${tableData.value.ram}G<br />
${t('order_detail.bandwidth')} : ${tableData.value.bandwidth}M<br />
${t('order_detail.defense')} : ${tableData.value.defense}G<br />
${t('order_detail.system_disk')} : ${tableData.value.systemDisk}G<br />
${t('order_detail.data_disk')} : ${Array.isArray(tableData.value.dataDisks) ? tableData.value.dataDisks[0] : '0'}G<br />
`,
          duration: (tableData.value.duration || 0) + unitMap[tableData.value.unit],
          quantity: tableData.value.number || 0,
          price: tableData.value.payPrice,
          renewPrice: tableData.value.renewPrice || '暂无数据',
          hostName: Object.values(tableData.value?.serverMap) || [],
          serverIds: Object.keys(tableData.value?.serverMap) || [],
          upgradeItem: upgradeItemMap[tableData.value.upgradeItem] || null,
        },
      ];
    }
  }
});

// 跳转到云服务器详情
const goServerDetail = async (id) => {
  // myPush(`/console/server-admin?id=${id}`);
  const serverIds = Object.keys(tableData.value?.serverMap);
  const { data: res } = await useApiFetch('/member/cloud/server/list', {
    method: 'post',
    body: { serverIds },
  });
  if (res.code === 200) {
    console.log(res, 'wwwww');
    // 从里面找到和id匹配的一项
    const item = res.data.find((item) => item.id === id);
    console.log(item, 'item');

    myPush(
      `/console/server-admin?id=${item.id}&shareIp=${item.shareIp}&lineId=${item.lineId}&availableId=${item.availableId}`
    );
  }
};
</script>

<style scoped>
:deep(.el-radio__inner) {
  height: 20px !important;
  width: 20px !important;
}
</style>
