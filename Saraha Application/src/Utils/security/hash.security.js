import * as argon2 from "argon2";
import bcrypt from "bcrypt";
import { SALT_ROUNDS } from "../../../Config/config.service.js";
import { HashAlgorithmEnum } from "../enum/hash.enum.js";
import { BadRequestExcetion } from "../response/error.response.js";

export const generateHash= async({
   plainText, 
   saltRounds=Number(SALT_ROUNDS)
   ,algorithm=HashAlgorithmEnum.BCRYPT
})=>{
   let hashResult= ""
   switch(algorithm){
    case HashAlgorithmEnum.BCRYPT:
     hashResult= await bcrypt.hash(plainText, saltRounds)
     break;
    case HashAlgorithmEnum.Argon2:
    hashResult= await argon2.hash(plainText)
     break;
   
   default:
    throw BadRequestExcetion({message:"Invalid hashing algorithm"})
}
   return hashResult;
}
export const compareHash= async({
   plainText, 
   cipherText,
   algorithm=HashAlgorithmEnum.BCRYPT
})=>{
   let compareResult= ""
   switch(algorithm){
    case HashAlgorithmEnum.BCRYPT:
     compareResult= await bcrypt.compare(plainText, cipherText)
     break;
    case HashAlgorithmEnum.Argon2:
    compareResult= await argon2.verify(cipherText, plainText)
     break;
   
   default:
    throw BadRequestExcetion({message:"Invalid hashing algorithm"})
}
   return compareResult;
}