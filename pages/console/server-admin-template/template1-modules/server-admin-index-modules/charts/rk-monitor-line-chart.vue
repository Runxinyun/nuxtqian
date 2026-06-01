<template>
  <div ref="domRef" class="h-[300px] overflow-hidden"></div>
</template>

<script setup lang="ts">
import { watch } from 'vue';

type SeriesItem = {
  name: string;
  data: number[];
  color: string;
  unit?: string;
  max?: number;
  interval?: number;
};

const props = defineProps<{
  timeArr: string[];
  series: SeriesItem[];
  unit?: string;
  max?: number;
}>();

const isDualAxis = () => {
  const units = props.series.map((item) => item.unit || props.unit || '').filter(Boolean);
  return !props.unit && new Set(units).size > 1;
};

const formatAxisLabel = (value: number, unit?: string) => `${value}${unit ? ` ${unit}` : ''}`;

const normalizeAxisName = (name: string) => {
  if (name.includes('CPU')) return 'CPU';
  if (name.includes('内存')) return '内存';
  return name;
};

const buildYAxis = () => {
  if (!isDualAxis()) {
    return {
      type: 'value',
      min: 0,
      max: props.max,
      axisLabel: {
        color: '#94a3b8',
        formatter: (value: number) => formatAxisLabel(value, props.unit),
      },
      splitLine: { lineStyle: { color: '#edf2f7' } },
    };
  }

  return props.series.map((item, index) => ({
    type: 'value',
    name: normalizeAxisName(item.name),
    min: 0,
    max: item.max ?? (item.unit === '%' ? 100 : undefined),
    interval: item.interval,
    position: index === 0 ? 'left' : 'right',
    nameTextStyle: {
      color: '#64748b',
      fontSize: 12,
      padding: index === 0 ? [0, 0, 0, 8] : [0, 8, 0, 0],
    },
    axisLabel: {
      color: '#94a3b8',
      formatter: (value: number) => formatAxisLabel(value, item.unit),
    },
    splitLine: {
      show: index === 0,
      lineStyle: { color: '#edf2f7' },
    },
  }));
};

const { domRef, updateOptions } = useEcharts(() => ({
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'cross',
      label: {
        backgroundColor: '#6a7985',
      },
    },
    formatter: (params: any[]) => {
      const rows = [`${params?.[0]?.axisValue ?? ''}`];
      params.forEach((item) => {
        const seriesUnit = props.series.find((seriesItem) => seriesItem.name === item.seriesName)?.unit ?? props.unit;
        rows.push(`${item.marker} ${item.seriesName}: ${item.data ?? 0}${seriesUnit ? ` ${seriesUnit}` : ''}`);
      });
      return rows.join('<br/>');
    },
  },
  legend: {
    top: 0,
    data: [] as string[],
    textStyle: {
      color: '#64748b',
      fontSize: 12,
    },
  },
  grid: {
    left: '3%',
    right: '4%',
    top: 42,
    bottom: 34,
    containLabel: true,
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: [] as string[],
    axisLine: { lineStyle: { color: '#e5e7eb' } },
    axisTick: {
      show: true,
      alignWithLabel: true,
      lineStyle: { color: '#cbd5e1' },
    },
    axisLabel: {
      color: '#64748b',
      fontSize: 11,
      margin: 10,
      hideOverlap: true,
      interval: 0,
    },
  },
  yAxis: buildYAxis(),
  series: [] as any[],
}));

const buildSeries = () =>
  props.series.map((item, index) => ({
    name: item.name,
    type: 'line',
    smooth: true,
    yAxisIndex: isDualAxis() ? index : 0,
    showSymbol: true,
    symbol: 'circle',
    symbolSize: 5,
    areaStyle: {
      opacity: 0.22,
    },
    lineStyle: {
      width: 2,
    },
    color: item.color,
    data: item.data,
  }));

const getAxisLabelInterval = (length: number) => {
  if (length <= 12) return 0;
  return Math.ceil(length / 10) - 1;
};

watch(
  () => [props.timeArr, props.series, props.unit, props.max],
  () => {
    updateOptions((opts) => {
      opts.legend.data = props.series.map((item) => item.name);
      opts.xAxis.data = props.timeArr;
      opts.xAxis.axisLabel.interval = getAxisLabelInterval(props.timeArr.length);
      opts.xAxis.axisTick.interval = getAxisLabelInterval(props.timeArr.length);
      opts.yAxis = buildYAxis();
      opts.series = buildSeries();
      return opts;
    });
  },
  { immediate: true, deep: true },
);
</script>
