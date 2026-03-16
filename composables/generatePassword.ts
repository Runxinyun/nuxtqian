/**
 * @description 自动生成随机密码 hook，与系统密码规则一致：至少6位、不以 \/ 开头、须含大小写字母和数字、仅允许指定特殊符号
 */
import { generateRandomPassword } from './useGenerateRandomStr';

export function useGeneratePassword() {
  function generatePassword() {
    return generateRandomPassword();
  }
  return { generatePassword };
}
