<template>
  <!-- display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  gap: 0px 20px; -->
  <div class="main1 grid grid-cols-1 sm:grid-cols-2 gap-5">
    <!-- 1 -->
    <div class="m1item">
      <div class="m1T">{{ $t('console_index.accountOverview') }}</div>
      <div class="m1M">
        <div class="m1M-l">
          <span class="st">{{ $t('console_index.accountBalance') }}</span>
          <span class="sb sb2">
            <count-to :startVal="0" :endVal="balance" :decimals="2" :duration="5000"></count-to
          ></span>
        </div>
        <div class="m1M-r">
          <el-empty class="empty0" :description="$t('console_index.noData')" />
        </div>
      </div>
      <div class="m1B">
        <el-button @click="myPush('/console/payment')" class="m1btn" type="primary">{{
          $t('console_index.recharge')
        }}</el-button>

        <el-link class="link" type="primary">{{ $t('console_index.invoiceRequest') }}</el-link>
        <el-link class="link" type="primary">{{ $t('console_index.contractRequest') }}</el-link>
      </div>
    </div>
    <!-- 2 -->
    <div class="m1item">
      <div class="m1T">{{ $t('console_index.spendingTrend') }}</div>
      <div class="m2B" ref="domRef"></div>

      <!-- <div class="position px-5 md:px-36">
        <span>本月消费：￥0.00</span>
        <span>本月收入：￥0.00</span>
      </div> -->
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
    border-radius: 8px;
    padding: 29px 24px;
    box-sizing: border-box;
    transition: all 0.3s;

    .m1T {
      width: 100%;
      color: #a0a2a3;
      font-size: 18px;
    }

    .m1M {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      min-height: 63px;
      margin-top: 35px;

      .st {
        width: 100%;
        color: #636566;
        font-size: 12px;
      }

      .sb {
        width: 100%;
        font-size: 26px;
        font-family: 'ys';
      }

      .sb2 {
        color: #ff8400;
      }

      .m1M-l {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: center;
        flex: 1;
        height: 100%;
      }

      .m1M-r {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: center;
        flex: 1;
        height: 100%;
        border-left: 1px solid var(--el-border-color);
        padding-left: 50px;
      }
    }

    .m1B {
      display: flex;
      align-items: center;
      gap: 0px 8px;
      width: 100%;
      flex: 1;
      margin-top: 35px;

      .link {
        font-size: 12.5px;
      }

      .m1btn {
        min-width: 96px;
      }
    }

    .m2B {
      position: relative;
      margin-top: 15px;
      // style="height: 129.98px; width: 367.34px"
      width: 100%;
      height: 100%;
    }

    .position {
      display: flex;
      justify-content: space-between;
      position: absolute;
      bottom: 27px;
      left: 0;
      width: 100%;
      z-index: 9999;
      font-size: 14px;
      box-sizing: border-box;
      font-size: 12.5px;
    }

    .lastMLiBox {
      display: grid;
      grid-template-columns: repeat(1, 1fr);
      gap: 15px 0;
      width: 100%;
      height: 100%;
      margin-top: 35px;

      .li {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0px 15px;
        box-sizing: border-box;
        font-size: 12px;
        background-color: #f5f7fa;
        transition: all 0.3s;
        border-radius: 3px;

        &:hover {
          cursor: pointer;
          border: 1px solid #409eff;
        }

        .lil {
          color: #636566;
        }

        .lir {
          &:hover {
            cursor: pointer;
          }
        }
      }
    }
  }
}
</style>
