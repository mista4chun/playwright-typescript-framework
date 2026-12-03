import cryptoJs from 'crypto-js';

class CommonUtils {

    private secretKey: string;

    constructor() {
      

        if(process.env.SECRET_KEY) {
            this.secretKey = process.env.SECRET_KEY;
        }else {
           throw new Error('Please provide Secret key while starting execution') 
        }
    }
  /**
   * Encrypts a given string using AES encryption.
   * @param {string} data - The string to be encrypted.
   * @param {string} secretKey - The secret key used for encryption.
   * @returns {string} - The encrypted string in Base64 format.
   */
  public encryptData(data: string){
    const encryptedData = cryptoJs.AES.encrypt(data, this.secretKey).toString();
   
    return encryptedData;
  }

  public decryptData(encryptedData: string){
    const bytes = cryptoJs.AES.decrypt(encryptedData, this.secretKey);
    const decryptedData = bytes.toString(cryptoJs.enc.Utf8);
    return decryptedData;
  }
}

export default CommonUtils;