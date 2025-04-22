function useGeneratePassword() {
  function generatePassword() {
    const lowerCase = "abcdefghijklmnopqrstuvwxyz";
    const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    const allCharacters = lowerCase + upperCase + numbers;
    const passwordLength = Math.floor(Math.random() * (30 - 12 + 1)) + 12;
    let password = "";
    password += lowerCase.charAt(Math.floor(Math.random() * lowerCase.length));
    password += upperCase.charAt(Math.floor(Math.random() * upperCase.length));
    password += numbers.charAt(Math.floor(Math.random() * numbers.length));
    for (let i = 3; i < passwordLength; i++) {
      password += allCharacters.charAt(Math.floor(Math.random() * allCharacters.length));
    }
    password = password.split("").sort(() => Math.random() - 0.5).join("");
    return password;
  }
  return { generatePassword };
}

export { useGeneratePassword as u };
//# sourceMappingURL=generatePassword-BWJR7zgd.mjs.map
