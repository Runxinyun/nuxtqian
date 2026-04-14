/**
 * @description 自动生成随机密码 hook，与购买页操作系统登录密码规则一致
 */
import { generateRandomPassword } from './useGenerateRandomStr';

export function useGeneratePassword() {
  function generatePassword() {
    return generateRandomPassword();
  }
  return { generatePassword };
}
