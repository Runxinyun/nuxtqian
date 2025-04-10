import { ref, computed } from 'vue';
import { UAParser } from 'ua-parser-js';

// 定义环境枚举类型
export const Environment = {
  OA: 'OA', // 微信公众号
  PC: 'PC', // 电脑端
  H5: 'H5', // 手机浏览器
  MP: 'MP', // 小程序
  APP: 'APP', // APP
} as const;

type EnvironmentType = (typeof Environment)[keyof typeof Environment];

// Hook 实现
export function useEnvironment(appIdentifier = 'MyApp') {
  const env = ref<EnvironmentType>(Environment.PC); // 默认环境为 PC
  const isIOS = ref(false); // 是否为 iOS 设备

  // 检测当前环境
  const checkEnvironment = () => {
    if (typeof window === 'undefined') {
      console.log('Window 未定义，默认返回 PC');
      return Environment.PC;
    }

    const ua = navigator.userAgent;
    const parser = new UAParser(ua);
    const device = parser.getDevice();
    const isMobileDevice = device.type === 'mobile' || device.type === 'tablet';
    const uaLower = ua.toLowerCase();

    // 日志输出，便于调试
    console.log('UA:', ua);
    console.log('Device Type:', device.type);

    // 按优先级检测环境
    if (uaLower.includes(appIdentifier.toLowerCase())) return Environment.APP;
    if (isMiniProgram()) return Environment.MP;
    if (/micromessenger/.test(uaLower)) return Environment.OA;
    return isMobileDevice ? Environment.H5 : Environment.PC;
  };

  // 判断是否为小程序环境
  const isMiniProgram = () => {
    if (typeof wx !== 'undefined' && wx?.miniProgram?.getEnv) return true;
    if (typeof uni !== 'undefined' && uni?.getSystemInfo) return true;
    if (window.__wxjs_environment === 'miniprogram') return true;
    return false;
  };

  // 检测是否为 iOS 系统
  const checkIOS = () => {
    if (typeof window === 'undefined') {
      console.log('Window 未定义，默认非 iOS');
      return false;
    }
    const parser = new UAParser(navigator.userAgent);
    const os = parser.getOS();
    console.log('OS:', os.name);
    return os.name === 'iOS';
  };

  // 初始化检测
  env.value = checkEnvironment();
  isIOS.value = checkIOS();
  console.log('初始化 - env:', env.value);
  console.log('初始化 - isIOS:', isIOS.value);

  // 定义计算属性
  const isPC = computed(() => env.value === Environment.PC);
  const isMobile = computed(() => env.value === Environment.H5);
  const isWeChatOfficial = computed(() => env.value === Environment.OA);
  const isMiniProgramEnv = computed(() => env.value === Environment.MP);
  const isApp = computed(() => env.value === Environment.APP);
  const isIOSComputed = computed(() => isIOS.value);

  // 返回结果
  return {
    env, // 当前环境
    isPC, // 是否为 PC
    isMobile, // 是否为移动浏览器
    isWeChatOfficial, // 是否为微信公众号
    isMiniProgram: isMiniProgramEnv, // 是否为小程序
    isApp, // 是否为 APP
    isIOS: isIOSComputed, // 是否为 iOS
    Environment, // 环境枚举
  };
}
