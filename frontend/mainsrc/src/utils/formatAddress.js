import CryptoJs from 'crypto-js'

export const formatAddress = (address, padding = 5) => {
  if (address && address.length > 0) {
    return `${address.substr(0, padding)}…${address.substr(-3)}`;
  } else {
    return address;
  }
};



export const decrypt = (value) => {

  try {
    // eslint-disable-next-line no-undef
    const signerKey = CryptoJs.enc.Base64.parse(process.env.REACT_APP_SIGNATURE_KEY);
    // eslint-disable-next-line no-undef
    const signerIv = CryptoJs.enc.Base64.parse(process.env.REACT_APP_SIGNATURE_IV);
    const decipher = CryptoJs.AES.decrypt(value, { key: signerKey }, { iv: signerIv })
    const decrypted = decipher.toString(CryptoJs.enc.Utf8);

    if (!decrypted) {
      throw new Error("Decryption failed or returned an empty string");
    }

    return decrypted;
  } catch (error) {

    return null;
  }
};


export const encrypt = (value) => {
  try {
    // eslint-disable-next-line no-undef
    const signerKey = CryptoJs.enc.Base64.parse(process.env.REACT_APP_SIGNATURE_KEY);
    // eslint-disable-next-line no-undef
    const signerIv = CryptoJs.enc.Base64.parse(process.env.REACT_APP_SIGNATURE_IV);

    return CryptoJs.AES.encrypt(value, { key: signerKey }, { iv: signerIv }).toString();
  } catch (error) {

    return null;
  }
};