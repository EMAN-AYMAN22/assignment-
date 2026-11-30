import { successResponse } from "../../Common/utils/Response/success.response.js";
import UserModel from "../../DB/model/user.model.js";

//create signup API function
export const signup = async (req, res) => {
    try {
    const { name, email, password, phone, age } = req.body;

    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Email already exists." });
    }

    const newUser = new UserModel({
      name,
      email,
      password,
      phone,
      age
    });

    await newUser.save();

    return successResponse({
      res,
      status: 201,
      message: "User added successfully.",
    });
    
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

//create login API function
export const login = async (req, res) =>{ 
    try {
        const { email, password } = req.body;

        const user = await UserModel.findOne({ email, password });
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password." });
        }return successResponse({
            res,
            status: 200,
            message: "User logged in successfully.",
        });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}

//create update user API function
export const updateUser = async (req, res) => {
    try {
        const { id } = req.query;
        const { name, email, password, phone, age } = req.body;
        const checkUser = await UserModel.findById(id);
        if (!checkUser) {
            return res.status(404).json({ message: "User not found." });
        }
        const checkEmail = await UserModel.findOne({ email });
        if (checkEmail && checkEmail._id.toString() !== id) {
            return res.status(409).json({ message: "Email already exists." });
        }
        await UserModel.findByIdAndUpdate(id, { name, email, password, phone, age });
        return successResponse({
            res,
            status: 200,
            message: "User updated successfully."
        });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
//create delete user API function
export const deleteUser = async (req, res) => {
    try {
        const { id } = req.query;
        const checkUser = await UserModel.findById(id);
        if (!checkUser) {
            return res.status(404).json({ message: "User not found." });
        }
        await UserModel.findByIdAndDelete(id);
        return successResponse({
            res,
            status: 200,
            message: "User deleted successfully."
        });
    } catch (error) {
        
    }
}

//create get user by id API function
export const getUserById = async (req, res) => {
    try {
        const { id } = req.query;
        const user = await UserModel.findById(id);
        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }
        return successResponse({
            res,
            status: 200,
            message: "User retrieved successfully.",
            data: user
        });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}