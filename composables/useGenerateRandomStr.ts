import { generateOsLoginAutoPassword } from './osLoginPassword';

/**
 * 系统登录密码自动生成（与购买页「自动生成」一致）
 * 格式：1 个大写 + 1 个小写 + @ + 12 位随机数字，并满足强度校验
 */
export function generateRandomPassword() {
  return generateOsLoginAutoPassword();
}
