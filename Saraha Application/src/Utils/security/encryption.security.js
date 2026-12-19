import crypto from "node:crypto";
import { ENCRYPTION_KEY } from "../../../Config/config.service.js";

const LENGTH_IV = 16;
const ENC_KEY = Buffer.from(ENCRYPTION_KEY);

export const encrypt = (text) => {
  const iv = crypto.randomBytes(LENGTH_IV);
  const cipher = crypto.createCipheriv("aes-256-cbc", ENC_KEY, iv);
  let encrypted = cipher.update(text, "utf8", "hex");
  encrypted += cipher.final("hex");
  const ivHex = iv.toString("hex");
  return `${ivHex}:${encrypted}`;
};

export const decrypt = (encryptedData) => {
    const [ivHex,encryptedText]=encryptedData.split(":")
    const binaryIV=Buffer.from(ivHex,"hex")
    const deCipher=crypto.createDecipheriv("aes-256-cbc", ENC_KEY, binaryIV );
    let decrypted=deCipher.update(encryptedText,"hex","utf8")
    decrypted+=deCipher.final("utf8")
    return decrypted
};
