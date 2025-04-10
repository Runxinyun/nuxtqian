/**
 * @description 自动生成随机密码hook
 */
export function useGeneratePassword() {
  function generatePassword() {
    const lowerCase = 'abcdefghijklmnopqrstuvwxyz';
    const upperCase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const allCharacters = lowerCase + upperCase + numbers;

    // 随机生成密码长度（12到30位）
    const passwordLength = Math.floor(Math.random() * (30 - 12 + 1)) + 12;

    let password = '';

    // 确保包含至少一个小写字母、大写字母和数字
    password += lowerCase.charAt(Math.floor(Math.random() * lowerCase.length));
    password += upperCase.charAt(Math.floor(Math.random() * upperCase.length));
    password += numbers.charAt(Math.floor(Math.random() * numbers.length));

    // 填充剩余部分
    for (let i = 3; i < passwordLength; i++) {
      password += allCharacters.charAt(Math.floor(Math.random() * allCharacters.length));
    }

    // 打乱密码顺序
    password = password
      .split('')
      .sort(() => Math.random() - 0.5)
      .join('');

    return password;
  }

  return { generatePassword };
}
