<script setup lang="ts">
import { watch, watchEffect } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();
defineOptions({
  name: 'LineChart',
});
const props = defineProps({
  timeArr: {
    type: Array,
    default: () => [],
  },
  cpuArr: {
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
      // 遍历每个系列的数值，添加百分号
      params.forEach((item: any) => {
        tooltipContent += `${item.marker} ${item.seriesName}: ${item.data} %<br/>`;
      });
      return tooltipContent;
    },
  },
  legend: {
    data: ['cpu'],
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
    data: [],
  },
  yAxis: {
    type: 'value',
    min: 0,
    max: 100,
    axisLabel: {
      formatter: '{value}%'
    }
  },
  series: [
    {
      color: '#8e9dff',
      name: 'cpu',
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
      data: [],
    },
  ],
}));

async function mockData() {
  updateOptions((opts) => {
    opts.xAxis.data = props.timeArr.length !== 0 ? props.timeArr : [];
    opts.series[0].data = props.cpuArr.length !== 0 ? props.cpuArr : [];
    return opts;
  });
}

async function init() {
  mockData();
}
watch(
  () => [props.timeArr, props.cpuArr],
  () => {
    init();
  },
  { immediate: true, deep: true }
);
</script>

<template>
  <div ref="domRef" class="h-[360px] overflow-hidden"></div>
</template>

<style scoped></style>
