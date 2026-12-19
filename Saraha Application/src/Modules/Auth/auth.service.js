import * as dbService from "../../DB/database.repository.js";
import UserModel from "../../DB/Models/user.model.js";
import { HashAlgorithmEnum } from "../../Utils/enum/hash.enum.js";
import {
  BadRequestExcetion,
  NotFoundRequestExcetion,
} from "../../Utils/response/error.response.js";
import successResponse from "../../Utils/response/success.response.js";
import { decrypt, encrypt } from "../../Utils/security/encryption.security.js";
import { compareHash, generateHash } from "../../Utils/security/hash.security.js";

export const signUp = async (req, res) => {
  const { username, email, password, phone } = req.body;

  const user = await dbService.findOne({ model: UserModel, filter: { email } });
  if (user) throw BadRequestExcetion({ message: "Email already exists" });

  //hash the password before saving it to the database
  const hashedPassword = await generateHash({
    plainText: password,
    algorithm: HashAlgorithmEnum.BCRYPT,
  });
  const encryptPhone= encrypt(phone)


  const newUser = await dbService.create({
    model: UserModel,
    data: {
      username,
      email,
      password: hashedPassword,
      phone:encryptPhone
      
    },
  });

  successResponse({
    res,
    statusCode: 201,
    message: "User created successfully",
    data: newUser,
  });
};
export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await dbService.findOne({ model: UserModel, filter: { email } });
    if (!user) throw NotFoundRequestExcetion({ message: "User not found" });

  const isMatch = await compareHash({
    plainText: password,
    cipherText: user.password,
    algorithm: HashAlgorithmEnum.BCRYPT,
  });

  if (!isMatch) throw BadRequestExcetion({ message: "Invalid credentials" });
  if(user.phone) user.phone=decrypt(user.phone)
  successResponse({
    res,
    statusCode: 200,
    message: "User logged in successfully",
  });
};
