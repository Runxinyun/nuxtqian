/**
 * 系统密码生成规则：
 * - 至少 6 位
 * - 不能以 \ 或 / 开头
 * - 仅允许：大写、小写、数字、~!@#$&*()_-+=|{}[];:<>?,.\/
 * - 必须包含：小写字母、大写字母、数字
 */
export function generateRandomPassword() {
  const minLength = 6
  const length = 12

  const lower = 'abcdefghijklmnopqrstuvwxyz'
  const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const digit = '0123456789'
  const special = '~!@#$&*()_-+=|{}[];:<>?,.\\/'
  const firstCharSet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789~!@#$&*()_-+=|{}[];:<>?,.' // 不含 \ /
  const restCharSet = lower + upper + digit + special

  const pick = (str: string) => str[Math.floor(Math.random() * str.length)]

  const arr: string[] = [pick(lower), pick(upper), pick(digit)]
  for (let i = 3; i < length; i++) {
    arr.push(pick(restCharSet))
  }
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]]
  }
  if (arr[0] === '\\' || arr[0] === '/') {
    const idx = arr.findIndex((c) => c !== '\\' && c !== '/')
    if (idx > 0) [arr[0], arr[idx]] = [arr[idx], arr[0]]
  }
  return arr.join('')
}
