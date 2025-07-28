import smCrypto from 'sm-crypto';

const PUBLICKEY = `04298364ec840088475eae92a591e01284d1abefcda348b47eb324bb521bb03b0b2a5bc393f6b71dabb8f15c99a0050818b56b23f31743b93df9cf8948f15ddb54`;
const sm2 = smCrypto.sm2;
const cipherMode = 1;
function useSM2Encrypt() {
  const encryptMessage = (message) => {
    try {
      return sm2.doEncrypt(message, PUBLICKEY, cipherMode);
    } catch (error) {
      console.error("Encryption failed:", error);
      return "";
    }
  };
  return {
    encryptMessage
  };
}

export { useSM2Encrypt as u };
//# sourceMappingURL=useSM2Encrypt-Q0Lfle1K.mjs.map
