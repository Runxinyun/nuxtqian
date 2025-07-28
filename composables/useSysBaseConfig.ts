// composables/useSysBaseConfig.ts
import { useState } from '#app'; // Nuxt 提供的类型支持

// 定义配置项的接口
interface ConfigItem {
  createTime: string | null;
  createUser: string | null;
  createUserName: string | null;
  updateTime: string | null;
  updateUser: string | null;
  updateUserName: string | null;
  id: string;
  configKey: string;
  configValue: string;
  category: string;
  remark: string;
  sortCode: number;
  extJson: Record<string, any> | null;
}

// Hook 定义，key 为 string 类型，返回 string | undefined
export const useSysBaseConfig: any = (key: string): string | undefined => {
  // 访问全局状态中的配置数组，指定类型为 ConfigItem[]
  const sysBaseConfig = useState<ConfigItem[]>('sysBaseConfig');
  // 如果配置数据未加载或不存在，返回 undefined
  if (!sysBaseConfig.value) {
    return undefined;
  }

  // 查找对应的 configValue
  const configItem = sysBaseConfig.value.find((item) => item.configKey === key);
  return configItem ? configItem.configValue : undefined;
};
