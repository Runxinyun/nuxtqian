<template>
  <div class="main1 grid grid-cols-1 sm:grid-cols-2 gap-5">
    <!-- 1 账户概览 -->
    <div class="m1item">
      <div class="m1T flex items-center gap-2">
        <Icon name="mdi:account-cash" class="text-xl text-blue-500" />
        <span>{{ $t('console_index.accountOverview') }}</span>
      </div>
      <div class="m1M">
        <div class="m1M-l">
          <span class="st">
            {{ $t('console_index.accountBalance') }}
            <span v-if="useSysBaseConfig('PAYMENT_AMOUNT_UNIT')" class="text-sm text-gray-400 ml-1 whitespace-nowrap inline-block">{{ useSysBaseConfig('PAYMENT_AMOUNT_UNIT') }}</span>
          </span>
          <span class="sb sb2">
            <count-to :startVal="0" :endVal="balance" :decimals="2" :duration="5000"></count-to>
          </span>
        </div>
        <div class="m1M-r">
          <el-empty class="empty0" :description="$t('console_index.noData')" />
        </div>
      </div>
      <div class="m1B">
        <el-button @click="myPush('/console/payment')" class="m1btn" type="primary">
          <Icon name="mdi:cash-plus" class="mr-1" />
          {{ $t('console_index.recharge') }}
        </el-button>

        <el-link class="link" type="primary">
          <Icon name="mdi:file-document" class="mr-1" />
          {{ $t('console_index.invoiceRequest') }}
        </el-link>
        <el-link class="link" type="primary">
          <Icon name="mdi:file-certificate" class="mr-1" />
          {{ $t('console_index.contractRequest') }}
        </el-link>
      </div>
    </div>
    <!-- 2 消费趋势 -->
    <div class="m1item">
      <div class="m1T flex items-center gap-2">
        <Icon name="mdi:chart-line" class="text-xl text-green-500" />
        <span>{{ $t('console_index.spendingTrend') }}</span>
      </div>
      <div class="m2B" ref="domRef"></div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import * as echarts from 'echarts';
import 'echarts-liquidfill/src/liquidFill.js'; // 在需要水滴图的页面js引入
import { CountTo } from 'vue3-count-to';
const { myPush } = useLocaleRouter();
// 用户余额
let balance = ref(0);
onMounted(async () => {
  const { data: res } = await useApiFetch('/balance/detail');
  if (res.code === 200) {
    balance.value = res.data.balance;
  }
});
const { domRef, updateOptions } = useEcharts(() => ({
  backgroundColor: '#fff',
  title: [
    {
      text: '本月消费',
      x: '24%',
      y: '60%',
      textAlign: 'center',

      textStyle: {
        fontSize: 12,
        fontWeight: '100',
        color: '#fff',
        lineHeight: 16,
        textAlign: 'center',
      },
    },
    {
      text: '本月收入',
      x: '74%',
      y: '60%',
      textAlign: 'center',
      textStyle: {
        fontSize: 12,
        fontWeight: '100',
        color: '#fff',
        lineHeight: 16,
        textAlign: 'center',
      },
    },
  ],
  series: [
    {
      type: 'liquidFill',
      radius: '80%',
      center: ['25%', '45%'],
      color: [
        {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            {
              offset: 0,
              color: '#446bf5',
            },
            {
              offset: 1,
              color: '#2ca3e2',
            },
          ],
          globalCoord: false,
        },
      ],
      data: [], // data个数代表波浪数
      backgroundStyle: {
        borderWidth: 1,
        color: 'RGBA(51, 66, 127, 0.7)',
      },
      label: {
        normal: {
          textStyle: {
            fontSize: 30,
            color: '#fff',
          },
        },
      },
      outline: {
        // show: false
        borderDistance: 0,
        itemStyle: {
          borderWidth: 2,
          borderColor: '#409EFF',
        },
      },
    },

    {
      //第二个球的填充
      type: 'liquidFill',
      radius: '80%',
      center: ['75%', '45%'],
      color: [
        {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            {
              offset: 0,
              color: '#2aa1e3',
            },
            {
              offset: 1,
              color: '#08bbc9',
            },
          ],
          globalCoord: false,
        },
      ],
      data: [], // data个数代表波浪数
      backgroundStyle: {
        borderWidth: 1,
        color: 'RGBA(51, 66, 127, 0.7)',
      },
      label: {
        normal: {
          textStyle: {
            fontSize: 30,
            color: '#fff',
          },
        },
      },
      outline: {
        // show: false
        borderDistance: 0,
        itemStyle: {
          borderWidth: 2,
          borderColor: '#409EFF',
        },
      },
    },
  ],
}));

async function mockData() {
  await new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });

  updateOptions((opts) => {
    opts.series[0].data = [0.45, 0.45] as any;
    opts.series[1].data = [0.75, 0.75] as any;

    return opts;
  });
}

async function init() {
  mockData();
}
init();
</script>

<style lang="scss" scoped>
:deep(.el-empty__image) {
  width: 100%;
}
.empty0 {
  max-width: 145px;
  height: 10px;
}
.main1 {
  font-family: 'han';

  .m1item {
    position: relative;
    display: flex;
    flex-direction: column;
    min-height: 240px;
    background-color: #fff;
    border-radius: 12px;
    padding: 24px;
    box-sizing: border-box;
    transition: all 0.3s ease;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    border: 1px solid #f0f0f0;

    &:hover {
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
      transform: translateY(-2px);
    }

    .m1T {
      width: 100%;
      color: #1f2937;
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 20px;
    }

    .m1M {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      min-height: 63px;
      margin-top: 20px;

      .st {
        width: 100%;
        color: #6b7280;
        font-size: 13px;
        font-weight: 500;
      }

      .sb {
        width: 100%;
        font-size: 28px;
        font-family: 'ys';
        font-weight: 700;
      }

      .sb2 {
        color: #3b82f6;
      }

      .m1M-l {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: center;
        flex: 1;
        height: 100%;
        gap: 8px;
      }

      .m1M-r {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: center;
        flex: 1;
        height: 100%;
        border-left: 1px solid #e5e7eb;
        padding-left: 30px;
      }
    }

    .m1B {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      flex: 1;
      margin-top: 24px;
      flex-wrap: wrap;

      .link {
        font-size: 13px;
        display: flex;
        align-items: center;
        transition: all 0.3s;
        
        &:hover {
          transform: translateX(2px);
        }
      }

      .m1btn {
        display: flex;
        align-items: center;
        min-width: 100px;
        font-weight: 500;
      }
    }

    .m2B {
      position: relative;
      margin-top: 15px;
      width: 100%;
      height: 100%;
    }
  }
}
</style>
