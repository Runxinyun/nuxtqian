/**
 * 云服务器 / 套餐云 / 独立服务器 操作系统登录密码规则（前后端一致口径建议同步）
 */

/** 允许的可见 ASCII：字母数字 + 未禁止的特殊符号（禁止 \\ / : * ? " < > | 与空格） */
const OS_PWD_CHAR_RE = /^[A-Za-z0-9~!@#$%^&()_+=\[\]{};',.?\-]+$/;

const WEAK_SUBSTRINGS = ['123456', 'abcdef', 'password'];

function hasConsecutiveRepeats(value: string, minRun = 3) {
  if (minRun < 2 || value.length < minRun) return false;
  let run = 1;
  for (let i = 1; i < value.length; i++) {
    if (value[i] === value[i - 1]) {
      run += 1;
      if (run >= minRun) return true;
    } else {
      run = 1;
    }
  }
  return false;
}

function hasWeakSequence(value: string) {
  const lower = value.toLowerCase();
  return WEAK_SUBSTRINGS.some((w) => lower.includes(w));
}

/**
 * @param emptyMessage 值为空时的提示（表单「必填」可与业务文案区分）
 * @returns 错误文案；通过则返回 null
 */
export function getOsLoginPasswordError(value: string, emptyMessage = '请输入密码'): string | null {
  if (!value || !String(value).trim()) return emptyMessage;
  if (value.length < 14) return '密码至少 14 位';
  if (/\s/.test(value)) return '密码不能包含空格';
  if (!OS_PWD_CHAR_RE.test(value)) {
    return '仅允许英文字母、数字及常用英文符号；禁止中文、全角字符、emoji 及 \\ / : * ? " < > |';
  }
  if (!/[a-z]/.test(value)) return '须包含小写英文字母';
  if (!/[A-Z]/.test(value)) return '须包含大写英文字母';
  if (!/[0-9]/.test(value)) return '须包含数字';
  if (!/[^A-Za-z0-9]/.test(value)) return '须包含特殊符号';
  if (hasConsecutiveRepeats(value, 3)) return '不能包含连续 3 位及以上相同字符';
  if (hasWeakSequence(value)) return '不能使用常见弱序列（如 123456、abcdef、password）';
  return null;
}

/**
 * 自动生成：1 个大写 + 1 个小写 + @ + 12 位随机数字；若不满足校验则重试（避免弱序列或三连重复）
 */
export function generateOsLoginAutoPassword(): string {
  const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lower = 'abcdefghijklmnopqrstuvwxyz';
  const pick = (s: string) => s[Math.floor(Math.random() * s.length)];

  for (let attempt = 0; attempt < 80; attempt++) {
    let digits = '';
    for (let i = 0; i < 12; i++) {
      digits += Math.floor(Math.random() * 10);
    }
    const pwd = `${pick(upper)}${pick(lower)}@${digits}`;
    if (!getOsLoginPasswordError(pwd)) return pwd;
  }
  // 极低概率兜底：打乱弱序列风险
  const fallback = `Aa@${Date.now().toString().slice(-12)}`;
  const err = getOsLoginPasswordError(fallback);
  if (!err) return fallback;
  return `Aa@738291405627`;
}
