<template>
  <div class="min-h-screen bg-gray-50 p-3 md:p-6" v-loading="loading" element-loading-text="加载订单详情中..." element-loading-background="rgba(249, 250, 251, 0.8)">
    <!-- 订单信息卡片 -->
    <div class="bg-white rounded-xl border border-gray-200 p-4 md:p-6 mb-4 md:mb-6 shadow-sm">
      <div class="pb-4 mb-4 border-b border-gray-100">
        <h2 class="text-base md:text-lg font-semibold text-gray-800">订单基础信息</h2>
      </div>
      <OrderTop
        :detail="detail"
        :orderTypeMap="orderTypeMap"
        :productTypeMap="productTypeMap"
        :upgradeItemMap="upgradeItemMap"
        :payStatusValue="payStatusValue"
      />
    </div>

    <!-- 配置详情卡片（云/裸金属/DNS）或域名信息卡片（域名订单） -->
    <div class="bg-white rounded-xl border border-gray-200 p-4 md:p-6 mb-4 md:mb-6 shadow-sm">
      <div class="flex items-center gap-3 mb-5">
        <Icon :name="getConfigCardIcon(detail?.productType)" class="w-6 h-6 text-primary-500" />
        <h2 class="text-lg font-semibold text-gray-800">
          {{ getConfigCardTitle(detail?.productType) }}
        </h2>
      </div>

      <!-- 云解析 DNS：dnsOrderConfig 配置 -->
      <div v-if="detail?.productType === 4 && dnsOrderArr.length > 0" class="mb-4">
        <el-table size="small" :data="dnsOrderArr" class="order-detail-table">
          <el-table-column prop="packageName" label="套餐名称" min-width="150" />
          <el-table-column prop="domainQuota" label="域名数量" min-width="90" align="center">
            <template #default="{ row }">{{ row.domainQuota }}个</template>
          </el-table-column>
          <el-table-column prop="upgradeDomainQuota" label="新增配额" min-width="90" align="center">
            <template #default="{ row }">{{ row.upgradeDomainQuota || 0 }}个</template>
          </el-table-column>
          <el-table-column prop="periodMonths" label="购买时长" min-width="100" align="center">
            <template #default="{ row }">{{ formatPeriodLabel(row.periodMonths) }}</template>
          </el-table-column>
          <el-table-column prop="minTtl" label="最低TTL" min-width="90" align="center">
            <template #default="{ row }">{{ row.minTtl }}秒</template>
          </el-table-column>
          <el-table-column prop="singleDomainPrice" label="单域名月价" min-width="120" align="right">
            <template #default="{ row }">
              <span class="font-mono">{{ formatPrice(row.singleDomainPrice) }}</span>
              <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-xs text-gray-400 ml-0.5">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="totalPrice" label="原价" min-width="100" align="right">
            <template #default="{ row }">
              <span class="font-mono font-medium">{{ formatPrice(row.totalPrice) }}</span>
              <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-xs text-gray-400 ml-0.5">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="payPrice" label="实付金额" min-width="110" align="right">
            <template #default="{ row }">
              <span class="font-mono font-semibold text-red-500">{{ formatPrice(row.payPrice) }}</span>
              <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-xs text-gray-400 ml-0.5">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 域名订单：domainOrderArr 表格（与云/裸金属一样由 watchEffect 填充） -->
      <div v-else-if="detail?.productType === 3 && domainOrderArr.length > 0" class="mb-4">
        <el-table size="small" :data="domainOrderArr" class="order-detail-table">
          <el-table-column prop="domainName" label="域名全称" min-width="160" />
          <el-table-column prop="tld" label="后缀" min-width="80" />
          <el-table-column prop="templateId" label="模板ID" min-width="100" />
          <el-table-column prop="years" label="注册年限" min-width="90" align="center">
            <template #default="{ row }">{{ row.years }}年</template>
          </el-table-column>
          <el-table-column prop="unitPrice" label="单价" min-width="100" align="right">
            <template #default="{ row }">
              <span class="font-mono">{{ formatPrice(row.unitPrice) }}</span>
              <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-xs text-gray-400 ml-0.5">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="totalPrice" label="小计" min-width="100" align="right">
            <template #default="{ row }">
              <span class="font-mono font-medium">{{ formatPrice(row.totalPrice) }}</span>
              <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-xs text-gray-400 ml-0.5">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="rawTotalPrice" label="原价" min-width="100" align="right">
            <template #default="{ row }">
              <span class="font-mono font-medium">{{ formatPrice(row.rawTotalPrice) }}</span>
              <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-xs text-gray-400 ml-0.5">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="createTime" label="创建时间" min-width="160">
            <template #default="{ row }">{{ row.createTime ? useDateFormat(row.createTime, 'YYYY-MM-DD HH:mm').value : '—' }}</template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 云服务器/裸金属：配置表格 -->
      <div v-else-if="orderArr.length > 0" v-for="(item, index) in orderArr" :key="index" class="mb-4">
        <el-table size="small" :data="[item]" class="order-detail-table" :show-header="true">
          <el-table-column prop="type" label="订单类型" min-width="90" align="center">
            <template #default="{ row }">
              <span
                class="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200"
              >
                {{ row.type }}
              </span>
            </template>
          </el-table-column>

          <el-table-column v-if="item.upgradeItem" prop="upgradeItem" label="升级项目" min-width="100" align="center">
            <template #default="{ row }">
              <span
                class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200"
              >
                <Icon name="mdi:arrow-up-circle" class="w-3.5 h-3.5" />
                {{ row.upgradeItem }}
              </span>
            </template>
          </el-table-column>

          <!-- 实例信息列 -->
          <el-table-column
            v-if="item.hostName?.length > 0 && item.serverIds?.length > 0"
            label="关联实例"
            min-width="160"
            align="center"
          >
            <template #default="{ row }">
              <div class="flex flex-col items-center gap-1.5">
                <span
                  v-for="(sid, i) in row.serverIds"
                  :key="sid"
                  @click="goServerDetail(sid, row)"
                  class="inline-flex items-center gap-1.5 text-xs text-primary-600 hover:text-primary-700 cursor-pointer transition-colors"
                >
                  <Icon name="mdi:server-network" class="w-3.5 h-3.5 flex-shrink-0" />
                  <span class="font-mono">{{ row.hostName[i] || '未知主机' }} ({{ sid }})</span>
                </span>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="spec" :label="$t('order_detail.configuration')" min-width="180" align="center">
            <template #default="{ row }">
              <div class="flex justify-center py-2">
                <component :is="row.spec" />
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="systemVersionName" label="操作系统" min-width="120" align="center">
            <template #default="{ row }">
              <div class="flex items-center justify-center gap-2">
                <Icon :name="getOsIcon(row.systemVersionName)" class="w-4 h-4 text-gray-500 flex-shrink-0" />
                <span class="text-sm text-gray-700">{{ row.systemVersionName }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="number" label="数量" min-width="70" align="center">
            <template #default="{ row }">
              <span class="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gray-100 text-sm font-medium text-gray-800">
                {{ row.number }}
              </span>
            </template>
          </el-table-column>

          <el-table-column prop="duration" label="购买时长" min-width="100" align="center">
            <template #default="{ row }">
              <div class="flex items-center justify-center gap-1.5">
                <Icon name="mdi:clock-outline" class="w-4 h-4 text-gray-500 flex-shrink-0" />
                <span class="text-sm text-gray-700">{{ row.duration }}</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="renewPrice" label="续费价格" min-width="110" align="right">
            <template #default="{ row }">
              <div class="text-sm font-mono">
                <span class="text-gray-900 font-semibold">{{ formatPrice(row.renewPrice) }}</span>
                <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-xs text-gray-400 ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="totalPrice" label="原价" min-width="110" align="right">
            <template #default="{ row }">
              <div class="text-sm font-mono">
                <span class="text-gray-900 font-semibold">{{ formatPrice(row.totalPrice) }}</span>
                <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-xs text-gray-400 ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
              </div>
            </template>
          </el-table-column>
        </el-table>

        <div v-if="index !== orderArr.length - 1" class="my-4 border-t border-gray-100"></div>
      </div>

      <!-- 域名订单无明细 -->
      <div v-else-if="detail?.productType === 3" class="text-center py-12 text-gray-500">
        <Icon name="mdi:domain-off" class="w-16 h-16 mx-auto mb-3 text-gray-300" />
        <p>暂无域名明细</p>
      </div>
      <!-- 云解析 DNS 无明细 -->
      <div v-else-if="detail?.productType === 4" class="text-center py-12 text-gray-500">
        <Icon name="mdi:dns-outline" class="w-16 h-16 mx-auto mb-3 text-gray-300" />
        <p>暂无云解析 DNS 配置</p>
      </div>
      <!-- 空状态（云/裸金属无数据） -->
      <div v-else class="text-center py-12 text-gray-500">
        <Icon name="mdi:inbox-outline" class="w-16 h-16 mx-auto mb-3 text-gray-300" />
        <p>暂无订单数据</p>
      </div>

      <!-- 总价格 -->
      <div class="mt-6 pt-4 border-t border-gray-200 flex justify-end">
        <div class="flex items-baseline gap-2">
          <span class="text-sm font-medium text-gray-700">订单实付：</span>
          <span class="text-xl font-mono">
            <span class="text-gray-900 font-semibold">{{ payPrice }}</span>
            <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-base text-gray-400 ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
          </span>
        </div>
      </div>
    </div>

      <!-- 支付区域 -->
      <OrderBottom :isShowOrder="isShowOrder" :detail="detail" />
  </div>
</template>

<script setup>
import { ref, computed, watchEffect, h, resolveComponent } from 'vue';
import OrderTop from './templete1-modules/order-top.vue';
import OrderBottom from './templete1-modules/order-bottom.vue';

const { myPush } = useLocaleRouter();

const router = useRouter();
const route = useRoute();
const { t } = useI18n();

// 加载状态
const loading = ref(false);

// 详情数据
const detail = ref(null);

// 模拟订单数据（用于渲染表格的行数据）：云服务器/裸金属用 orderArr，域名用 domainOrderArr，DNS 用 dnsOrderArr
const orderArr = ref([]);
const domainOrderArr = ref([]);
const dnsOrderArr = ref([]);

// 初始化云服务器详情
const getServerDetail = async () => {
  loading.value = true;
  try {
    const orderNo = route.query.id ? route.query.id : route.query.orderNo;
    const { data: res } = await useApiFetch('/order/detail', {
      params: { orderNo },
    });
    if (res.code === 200) {
      detail.value = res.data;
    }
  } catch (error) {
    console.error('加载订单详情失败:', error);
  } finally {
    loading.value = false;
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
const productTypeMap = {
  1: '云服务器',
  2: '独立服务器',
  3: '域名',
  4: '云解析DNS',
};

const getConfigCardIcon = (productType) => {
  if (productType === 3) return 'mdi:domain';
  if (productType === 4) return 'mdi:dns-outline';
  return 'mdi:server';
};

const getConfigCardTitle = (productType) => {
  if (productType === 3) return '域名信息';
  if (productType === 4) return '云解析DNS配置';
  if (productType === 2) return '裸金属服务器配置';
  return t('order_detail.cloud_server_config');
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

// 是否显示支付方式与去支付区域（按订单状态，避免依赖文案语言）
const isShowOrder = computed(() => {
  const s = detail.value?.orderStatus;
  if (s === undefined || s === null) return false;
  // 已支付、已取消、已退款、退款中：不显示支付区
  if (s === 1 || s === -1 || s === -2 || s === -3) {
    return false;
  }
  return true;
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

const formatPrice = (v) => {
  if (v == null || Number.isNaN(Number(v))) return '0.00';
  return Number(v).toFixed(2);
};

const formatPeriodLabel = (months) => {
  const value = Number(months || 0);
  if (value === 12) return '1年';
  if (value === 24) return '2年';
  if (value === 36) return '3年';
  return `${value}个月`;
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

// 计算当前价格（域名订单用 detail.payPrice）
const payPrice = computed(() => {
  if (detail.value) {
    if (detail.value?.productType === 3) {
      return formatPrice(detail.value?.payPrice);
    }
    if (detail.value?.productType === 4) {
      return formatPrice(detail.value?.dnsOrderConfig?.payPrice ?? detail.value?.payPrice);
    }
    if (detail.value?.productType === 2) {
      return formatPrice(detail.value?.memberIndependentOrderServerConfig?.payPrice);
    }
    return formatPrice(detail.value?.memberServerConfig?.payPrice);
  }
  return '0.00';
});
const buildSpecFC = (td, isBareMetal) => {
  const parseDisksInfo = (disksInfo = '') => {
    const arr = disksInfo.split(':');
    if (arr.length < 3) return '暂无数据';
    const [count, size, type] = arr;
    return `${size}G ${type} × ${count}`;
  };

  const items = isBareMetal
    ? [
        { label: '线路', value: td.lineName, icon: 'mdi:network' },
        { label: '机型', value: td.machineName, icon: 'mdi:server' },
        { label: 'CPU', value: td.cpuInfo, icon: 'mdi:cpu-64-bit' },
        { label: '内存', value: `${td.ramInfo || 0}G`, icon: 'mdi:memory' },
        { label: '带宽', value: `${td.bandwidth}M`, icon: 'mdi:speedometer' },
        { label: '防御', value: `${td.defense}G`, icon: 'mdi:shield-check' },
        { label: 'IP数量', value: `${td.ipSize}个`, icon: 'mdi:ip-network' },
        { label: '硬盘', value: parseDisksInfo(td.disksInfo), icon: 'mdi:harddisk' },
        {
          label: '计费',
          value: detail.value?.billingMode === 1 ? '包年包月' : '按量计费',
          icon: 'mdi:credit-card-outline',
        },
      ]
    : [
        { label: t('order_detail.network_line'), value: td.lineName, icon: 'mdi:network' },
        { label: 'CPU', value: `${td.cpu}核`, icon: 'mdi:cpu-64-bit' },
        { label: t('order_detail.memory'), value: `${td.ram}G`, icon: 'mdi:memory' },
        { label: t('order_detail.bandwidth'), value: `${td.bandwidth}M`, icon: 'mdi:speedometer' },
        { label: t('order_detail.system_disk'), value: `${td.systemDisk}G`, icon: 'mdi:harddisk' },
        {
          label: t('order_detail.data_disk'),
          value: `${Array.isArray(td.dataDisks) ? td.dataDisks[0] : 0}G`,
          icon: 'mdi:database',
        },
        { label: t('order_detail.defense'), value: `${td.defense}G`, icon: 'mdi:shield-check' },
        { label: '弹性IP数量', value: `${td.ipNum || 0}个`, icon: 'mdi:ip-network' },
        {
          label: '计费',
          value: detail.value?.billingMode === 1 ? '包年包月' : '按量计费',
          icon: 'mdi:credit-card-outline',
        },
      ];

  return () => {
    const IconComponent = resolveComponent('Icon');
    return h(
      'div',
      { class: 'w-fit max-w-full mx-auto text-left bg-gray-50 rounded-lg p-3 space-y-2.5' },
      items.map((it) =>
        h('div', { class: 'flex items-center gap-2 text-xs' }, [
          it.icon
            ? h(IconComponent, { name: it.icon, class: 'w-3.5 h-3.5 text-gray-400 flex-shrink-0' })
            : null,
          h('span', { class: 'text-gray-600 font-medium min-w-[48px]' }, `${it.label}:`),
          h(
            'span',
            {
              class: 'text-gray-800 font-medium',
              title: String(it.value ?? '-'),
            },
            it.value ?? '-'
          ),
        ])
      )
    );
  };
};
// 渲染几个表格：云/裸金属填 orderArr，域名填 domainOrderArr，DNS 填 dnsOrderArr
watchEffect(async () => {
  if (detail.value) {
    if (detail.value?.productType === 3) {
      orderArr.value = [];
      dnsOrderArr.value = [];
      const list = detail.value?.domainOrderItems;
      domainOrderArr.value = Array.isArray(list) ? list : [];
    } else if (detail.value?.productType === 4) {
      orderArr.value = [];
      domainOrderArr.value = [];
      dnsOrderArr.value = detail.value?.dnsOrderConfig ? [detail.value.dnsOrderConfig] : [];
    } else {
      domainOrderArr.value = [];
      dnsOrderArr.value = [];
      if (detail.value?.productType === 2) {
      orderArr.value = [
        {
          productName: '裸金属服务器',
          type: orderTypeMap[detail.value?.orderType],
          spec: buildSpecFC(tableData.value, true),
          systemVersionName: tableData.value?.systemName || '暂无数据',
          duration: (tableData.value?.duration || 0) + unitMap[tableData.value?.unit],
          number: tableData.value?.number || 0,
          quantity: tableData.value?.number || 0,
          price: tableData.value?.payPrice,
          renewPrice: tableData.value?.renewPrice || '暂无数据',
          totalPrice: tableData.value?.totalPrice,
          hostName: Object.values(tableData.value?.serverMap || {}) || [],
          serverIds: Object.keys(tableData.value?.serverMap || {}) || [],
          upgradeItem: upgradeItemMap[tableData.value?.upgradeItem] || null,
        },
      ];
      } else {
        orderArr.value = [
          {
            productName: '云服务器',
            type: orderTypeMap[detail.value?.orderType],
            spec: buildSpecFC(tableData.value, false),
            systemVersionName: tableData.value?.systemVersionName || '暂无数据',
            duration: (tableData.value?.duration || 0) + unitMap[tableData.value?.unit],
            number: tableData.value?.number || 0,
            quantity: tableData.value?.number || 0,
            price: tableData.value?.payPrice,
            renewPrice: tableData.value?.renewPrice || '暂无数据',
            totalPrice: tableData.value?.totalPrice,
            hostName: Object.values(tableData.value?.serverMap || {}) || [],
            serverIds: Object.keys(tableData.value?.serverMap || {}) || [],
            upgradeItem: upgradeItemMap[tableData.value?.upgradeItem] || null,
          },
        ];
      }
    }
  }
});

// 根据操作系统名称获取对应图标
const getOsIcon = (osName) => {
  if (!osName) return 'mdi:help-circle-outline';
  const name = osName.toLowerCase();
  
  if (name.includes('windows')) return 'mdi:microsoft-windows';
  if (name.includes('centos')) return 'mdi:centos';
  if (name.includes('ubuntu')) return 'mdi:ubuntu';
  if (name.includes('debian')) return 'mdi:debian';
  if (name.includes('redhat') || name.includes('red hat')) return 'mdi:redhat';
  if (name.includes('fedora')) return 'mdi:fedora';
  if (name.includes('arch')) return 'mdi:arch';
  if (name.includes('suse')) return 'mdi:suse';
  if (name.includes('linux')) return 'mdi:linux';
  
  return 'mdi:server';
};

// 跳转到云服务器 / 裸金属详情（必须使用点击的那台实例 id，不能传整单全部 serverMap）
const goServerDetail = async (id, row) => {
  if (id == null || id === '') return;

  if (row.productName === '裸金属服务器') {
    const { data: res } = await useApiFetch('/independent/detail', {
      method: 'get',
      params: { id },
    });
    if (res.code === 200) {
      myPush(
        `/console/dedserver-admin?id=${res.data.id}&shareIp=${res.data.shareIp}&lineId=${res.data.lineId}&availableId=${res.data.availableId}`
      );
    }
  } else {
    const { data: res } = await useApiFetch('/cloud/server/detail', {
      method: 'get',
      params: { id },
    });
    if (res.code === 200) {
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

/* 表格样式优化 */
.order-detail-table :deep(.el-table__cell) {
  padding: 12px 8px !important;
  vertical-align: middle !important;
}

.order-detail-table :deep(.el-table__row) {
  transition: background-color 0.2s ease;
}

.order-detail-table :deep(.el-table__row:hover) {
  background-color: #f9fafb !important;
}

/* 确保表格有内容显示 */
.order-detail-table :deep(.el-table__body) {
  min-height: 60px;
}

.order-detail-table :deep(.el-table__empty-block) {
  min-height: 100px;
}
</style>
