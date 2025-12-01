<template>
  <div class="bg-white pt-5">
    <!-- 订单信息 -->
    <OrderTop :detail="detail" :orderTypeMap="orderTypeMap" :payStatusValue="payStatusValue" />
    <el-divider />
    <h2 class="text-gray-800 flex items-center my-4 font-bold text-xl">
      {{ detail?.productType === 2 ? '裸金属服务器' : $t('order_detail.cloud_server_config') }}
    </h2>
    <!-- 云服务器配置 -->
    <el-card shadow="never">
      <!-- 这里沿用你的 v-for 结构，但表格的数据改为当前 item -->
      <div v-for="(item, index) in orderArr" :key="index">
        <el-table size="small" :data="[item]">
          <el-table-column prop="productName" :label="$t('order_detail.product_name')" min-width="100">
            <template #default="{ row }">
              <span class="!text-[13px]">{{ row.productName }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="type" :label="$t('order_detail.type')" min-width="70">
            <template #default="{ row }">
              <span class="!text-[13px]">{{ row.type }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="item.upgradeItem" prop="upgradeItem" label="升级项目" min-width="100" />

          <!-- 实例信息列（主机名 + ID） -->
          <el-table-column
            v-if="item.hostName?.length > 0 && item.serverIds?.length > 0"
            label="关联的实例"
            min-width="160"
          >
            <template #default="{ row }">
              <div class="flex flex-col gap-2 text-left">
                <span
                  v-for="(sid, i) in row.serverIds"
                  :key="sid"
                  @click="goServerDetail(sid, row)"
                  class="text-blue-600 cursor-pointer"
                >
                  <span class="!text-[12px]"> {{ row.hostName[i] || '未知主机' }}（ID: {{ sid }}） </span>
                </span>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="spec" label="服务器配置" :label="$t('order_detail.configuration')" min-width="160">
            <template #default="{ row }">
              <div class="py-[5px] align-top">
                <component :is="row.spec" />
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="systemVersionName" label="操作系统">
            <template #default="{ row }">
              <div class="!text-[13px]">{{ row.systemVersionName }}</div>
            </template>
          </el-table-column>
          <el-table-column prop="number" label="数量" min-width="number">
            <template #default="{ row }">
              <div class="!text-[13px]">{{ row.number }}</div>
            </template>
          </el-table-column>

          <el-table-column prop="duration" label="购买时长" min-width="100">
            <template #default="{ row }">
              <div class="!text-[13px]">{{ row.duration }}</div>
            </template>
          </el-table-column>

          <el-table-column prop="renewPrice" label="续费价格" min-width="120">
            <template #default="{ row }">
              <div class="!text-base text-blue-600">{{ row.renewPrice }}元</div>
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
const buildSpecFC = (td, isBareMetal) => {
  const parseDisksInfo = (disksInfo = '') => {
    const arr = disksInfo.split(':');
    if (arr.length < 3) return '暂无数据';
    const [count, size, type] = arr;
    return `${size}G ${type} * ${count}`;
  };

  const items = isBareMetal
    ? [
        { label: '线路', value: td.lineName },
        { label: '机型名称', value: td.machineName, strong: true },
        { label: 'CPU', value: td.cpuInfo, strong: true },
        { label: '内存', value: `${td.ramInfo || 0}G`, strong: true },
        { label: '带宽', value: `${td.bandwidth}M` },
        { label: '防御', value: `${td.defense}G` },
        { label: 'IP数量', value: `${td.ipSize}个` },
        { label: '硬盘规格', value: parseDisksInfo(td.disksInfo) },
        { label: '计费方式', value: detail.value?.billingMode === 1 ? '包年包月' : '按量计费' },
      ]
    : [
        { label: t('order_detail.network_line'), value: td.lineName },
        { label: 'CPU', value: `${td.cpu}核`, strong: true },
        { label: t('order_detail.memory'), value: `${td.ram}G`, strong: true },
        { label: t('order_detail.bandwidth'), value: `${td.bandwidth}M` },
        { label: t('order_detail.defense'), value: `${td.defense}G` },
        { label: t('order_detail.system_disk'), value: `${td.systemDisk}G` },
        {
          label: t('order_detail.data_disk'),
          value: `${Array.isArray(td.dataDisks) ? td.dataDisks[0] : 0}G`,
        },
        { label: '计费方式', value: detail.value?.billingMode === 1 ? '包年包月' : '按量计费' },
      ];

  // 返回一个函数式组件：模板里 <component :is="row.spec" /> 直接能渲染
  return () =>
    h(
      'div',
      { class: 'bg-gray-50/60 rounded-md p-2 grid grid-cols-1  gap-y-3 text-xs leading-5' },
      items.map((it) =>
        h('div', { class: 'flex min-w-0 items-start gap-2' }, [
          h('span', { class: 'text-[11px] text-gray-500 shrink-0' }, `${it.label}：`),

          it.strong
            ? h(
                'span',
                {
                  class:
                    'inline-flex items-center px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 text-[11px] font-semibold truncate',
                },
                it.value ?? '-'
              )
            : h(
                'span',
                {
                  class: 'text-gray-900 font-medium truncate',
                  title: String(it.value ?? '-'),
                },
                it.value ?? '-'
              ),
        ])
      )
    );
};
// 渲染几个表格
watchEffect(async () => {
  if (detail.value) {
    if (detail.value?.productType === 2) {
      console.log('渲染几个表格');
      orderArr.value = [
        {
          productName: '裸金属服务器',
          type: orderTypeMap[detail.value?.orderType],
          spec: buildSpecFC(tableData.value, true),
          systemVersionName: tableData.value.systemName || '暂无数据',

          duration: (tableData.value.duration || 0) + unitMap[tableData.value.unit],
          number: tableData.value.number || 0,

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
          spec: buildSpecFC(tableData.value, false),

          systemVersionName: tableData.value.systemVersionName || '暂无数据',

          duration: (tableData.value.duration || 0) + unitMap[tableData.value.unit],
          number: tableData.value.number || 0,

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
const goServerDetail = async (id, row) => {
  // myPush(`/console/server-admin?id=${id}`);
  const serverIds = Object.keys(tableData.value?.serverMap);

  // 先判断是不是独立服务器
  console.log(row, '先判断是不是独立服务器');

  if (row.productName === '裸金属服务器') {
    const { data: res } = await useApiFetch('/member/independent/detail', {
      method: 'get',
      params: { id: serverIds },
    });
    if (res.code === 200) {
      console.log(res, 'wwwww');
      myPush(
        `/console/dedserver-admin?id=${res.data.id}&shareIp=${res.data.shareIp}&lineId=${res.data.lineId}&availableId=${res.data.availableId}`
      );
    }
  } else {
    const { data: res } = await useApiFetch('/member/cloud/server/detail', {
      method: 'get',
      params: { id: serverIds },
    });
    if (res.code === 200) {
      console.log(res, 'wwwww');
      myPush(
        `/console/server-admin?id=${res.data.id}&shareIp=${res.data.shareIp}&lineId=${res.data.lineId}&availableId=${res.data.availableId}`
      );
    }
  }
};
</script>

<style scoped>
:deep(.el-radio__inner) {
  height: 20px !important;
  width: 20px !important;
}
</style>
