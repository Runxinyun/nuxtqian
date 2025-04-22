<script setup lang="ts">
import { watch } from 'vue';
defineOptions({
  name: 'LineChart',
});
const props = defineProps({
  timeArr: {
    type: Array,
    default: () => [],
  },
  BytesSentPersecArr: {
    type: Array,
    default: () => [],
  },
  BytesReceivedPersecArr: {
    type: Array,
    default: () => [],
  },
});

const { domRef, updateOptions } = useEcharts(() => ({
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross',
      label: {
        backgroundColor: '#6a7985',
      },
    },
    formatter: (params: any) => {
      // 获取当前 x 轴的值（通常是时间）
      let tooltipContent = `${params[0].axisValue}<br/>`;
      // 遍历每个系列的数值，添加 KB/s 单位
      params.forEach((item: any) => {
        tooltipContent += `${item.marker} ${item.seriesName}: ${item.data} KB/s<br/>`;
      });
      return tooltipContent;
    },
  },
  legend: {
    data: ['上行', '下行'],
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true,
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: [] as string[],
  },
  yAxis: {
    type: 'value',
  },
  series: [
    {
      color: '#8e9dff',
      name: '上行',
      type: 'line',
      smooth: true,
      stack: 'Total',
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            {
              offset: 0.25,
              color: '#8e9dff',
            },
            {
              offset: 1,
              color: '#fff',
            },
          ],
        },
      },
      emphasis: {
        focus: 'series',
      },
      data: [] as number[],
    },
    {
      color: '#26deca',
      name: '下行',
      type: 'line',
      smooth: true,
      stack: 'Total',
      areaStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            {
              offset: 0.25,
              color: '#26deca',
            },
            {
              offset: 1,
              color: '#fff',
            },
          ],
        },
      },
      emphasis: {
        focus: 'series',
      },
      data: [],
    },
  ],
}));

async function mockData() {
  await new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });

  updateOptions((opts) => {
    opts.xAxis.data = props.timeArr as any;
    opts.series[0].data = props.BytesSentPersecArr as any;
    opts.series[1].data = props.BytesReceivedPersecArr as any;

    return opts;
  });
}

// function updateLocale() {
//   updateOptions((opts, factory) => {
//     const originOpts = factory();
//     opts.legend.data = originOpts.legend.data;
//     opts.series[0].name = originOpts.series[0].name;
//     opts.series[1].name = originOpts.series[1].name;

//     return opts;
//   });
// }

async function init() {
  mockData();
}

watch(
  () => props.timeArr,
  () => {
    init();
  }
);
</script>

<template>
  <div ref="domRef" class="h-[360px] overflow-hidden"></div>
</template>

<style scoped></style>
