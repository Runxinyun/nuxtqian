// composables/useSysBaseConfig.ts
import { computed, type ComputedRef } from 'vue';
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

const getConfigValue = (list: ConfigItem[] | null | undefined, key: string): string | undefined => {
  if (!Array.isArray(list) || !key) return undefined;
  const configItem = list.find((item) => item.configKey === key);
  const value = configItem?.configValue;
  if (value == null) return undefined;
  const trimmed = String(value).trim();
  return trimmed ? trimmed : undefined;
};

/**
 * 读取系统配置（在模板/渲染期调用时可追踪依赖）。
 * 注意：不要在 setup 顶层赋给普通 const 后长期使用，配置晚到后不会更新；
 * 需要响应式请用 useSysBaseConfigRef。
 */
export const useSysBaseConfig = (key: string): string | undefined => {
  const sysBaseConfig = useState<ConfigItem[]>('sysBaseConfig', () => []);
  return getConfigValue(sysBaseConfig.value, key);
};

/** 响应式读取系统配置，配置异步到达后自动更新（LOGO / 站点名等） */
export const useSysBaseConfigRef = (key: string): ComputedRef<string | undefined> => {
  const sysBaseConfig = useState<ConfigItem[]>('sysBaseConfig', () => []);
  return computed(() => getConfigValue(sysBaseConfig.value, key));
};
