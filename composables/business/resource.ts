import { useIntervalFn } from '@vueuse/core'
import { useDateFormat, useNow } from '@vueuse/core'
import { onMounted, onUnmounted, reactive, ref } from 'vue'

/**
 *
 * @param fetchH 轮训执行的函数
 * @param maxPolls 轮训最大次数
 * @description 轮训执行请求函数，并返回相应时间段的时间段数据
 * @returns   {
 * timeArr: Ref<string[]>; 时间数组
 * timeArr: Ref<string[]>; CPU 数据数组
 * cpuArr: Ref<number[]>; 内存 数据数组
 * memArr: Ref<number[]>;
 * BytesSentPersecArr: Ref<number[]>; 上行带宽数据数组
 * BytesReceivedPersecArr: Ref<number[]>; 下行带宽数据数组
 * loading: Ref<boolean>; 加载状态
 * }
 */
const MAX_CHART_POINTS = 120;

export const useResource = (fetchH: () => Promise<{ error?: boolean; data?: any }>, maxPolls = MAX_CHART_POINTS) => {
  // 当前时间
  const nowTime = ref('')
  // 时间数组
  const timeArr = ref<string[]>([])
  // CPU 数据数组
  const cpuArr = ref<string[]>([])
  // 内存 数据数组
  const memArr = ref<string[]>([])
  // 上行带宽数据数组

  const BytesSentPersecArr = ref<string[]>([])
  // 下行带宽数据数组
  const BytesReceivedPersecArr = ref<string[]>([])
  // 加载状态
  const loading = ref(false)
  // 上行带宽
  let upNet = ref(0)
  // 上行流量
  let upLine = ref(0)
  // 上行流量
  let downLine = ref(0)
  // 使用 `useNow` 获取实时更新的时间，只初始化一次
  const currentNow = useNow()

  // 定义 `pause` 用于控制轮询
  let pause: (() => void) | undefined

  // 轮询计数器
  let pollCount = 0

  const toSafeNumber = (value: unknown, fallback = 0) => {
    const num = Number(value)
    return Number.isFinite(num) ? num : fallback
  }

  onMounted(() => {
    const interval = useIntervalFn(async () => {
      // 检查是否已达到最大轮询次数
      if (pollCount >= maxPolls) {
        if (pause) pause() // 停止轮询
        return
      }

      // 先请求数据，成功后再同时推进时间与数据，保证时间节与数据一一对应，避免“少一个时间节”
      nowTime.value = useDateFormat(currentNow, 'HH:mm:ss').value
      loading.value = true

      try {
        const { data: res } = await fetchH()
        if (!res.error && res.data) {
          const monitorData = res.data
          const cpuStats = monitorData.cpuStats ?? monitorData.CpuStats
          const memoryStats = monitorData.memoryStats ?? monitorData.MemoryStats
          const networkStats = monitorData.networkStats ?? monitorData.NetworkStats ?? {}
          const bytesSentPersec = networkStats.bytesSentPersec ?? networkStats.BytesSentPersec
          const bytesReceivedPersec = networkStats.bytesReceivedPersec ?? networkStats.BytesReceivedPersec
          const traffic = monitorData.traffic ?? monitorData.Traffic ?? {}
          const trafficIn = traffic.trafficIn ?? traffic.TrafficIn
          const trafficOut = traffic.trafficOut ?? traffic.TrafficOut

          const appendPoint = <T,>(arr: T[], point: T) => {
            const next = [...arr, point];
            return next.length > MAX_CHART_POINTS ? next.slice(-MAX_CHART_POINTS) : next;
          };

          timeArr.value = appendPoint(timeArr.value, nowTime.value);
          cpuArr.value = appendPoint(cpuArr.value, toSafeNumber(cpuStats));
          memArr.value = appendPoint(memArr.value, toSafeNumber(memoryStats));
          upNet.value = toSafeNumber(bytesSentPersec);
          BytesSentPersecArr.value = appendPoint(BytesSentPersecArr.value, toSafeNumber(bytesSentPersec));
          BytesReceivedPersecArr.value = appendPoint(
            BytesReceivedPersecArr.value,
            toSafeNumber(bytesReceivedPersec),
          );
          upLine.value = toSafeNumber(trafficIn)
          downLine.value = toSafeNumber(trafficOut)
        }
      } catch (error) {
        console.error('Data fetch error:', error)
      } finally {
        loading.value = false
      }

      // 增加轮询计数
      pollCount += 1
    }, 5000)

    // 保存 `pause` 引用
    pause = interval.pause
  })

  onUnmounted(() => {
    // 检查 `pause` 是否定义，防止潜在的错误
    if (pause) {
      pause()
    }
  })

  return {
    nowTime,
    loading,
    timeArr,
    cpuArr,
    memArr,
    BytesSentPersecArr,
    BytesReceivedPersecArr,
    upNet,
    upLine,
    downLine,
  }
}
