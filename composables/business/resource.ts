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
export const useResource = (fetchH: () => Promise<{ error?: boolean; data?: any }>, maxPolls = Infinity) => {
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

  onMounted(() => {
    const interval = useIntervalFn(async () => {
      // 检查是否已达到最大轮询次数
      if (pollCount >= maxPolls) {
        if (pause) pause() // 停止轮询
        return
      }

      // 格式化当前时间
      nowTime.value = useDateFormat(currentNow, 'HH:mm:ss').value
      timeArr.value = [...timeArr.value, nowTime.value] // 添加到时间数组
      loading.value = true

      try {
        // 调用请求函数
        const { data: res } = await fetchH()
        if (!res.error && res.data) {
          cpuArr.value = [...cpuArr.value, res.data.CpuStats] // 添加到 CPU 数据数组
          memArr.value = [...memArr.value, res.data.MemoryStats] //添加到 内存 数据数组
          upNet.value = res.data.NetworkStats.BytesSentPersec
          BytesSentPersecArr.value = [...BytesSentPersecArr.value, res.data.NetworkStats.BytesSentPersec] //添加到上行带宽数据数组
          BytesReceivedPersecArr.value = [...BytesReceivedPersecArr.value, res.data.NetworkStats.BytesReceivedPersec] //添加到下行带宽数据数组
          upLine.value = res.data.Traffic.TrafficIn
          downLine.value = res.data.Traffic.TrafficOut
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
