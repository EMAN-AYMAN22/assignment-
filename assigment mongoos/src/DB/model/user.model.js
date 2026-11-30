//create schema\\
import { Schema } from "mongoose";
import mongoose from "mongoose";
const userSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: [true, "Email already exists must be unique"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
      validate: {
        validator: function (value) {
          return value >= 18 && value <= 60;
        },
        message:
          "Age must be greater than or equal to 18 and less than or equal to 60",
      },
    },
  },
  { timestamps: true, versionKey: false },
);

//create model\\
const UserModel = mongoose.model("user", userSchema);
export default UserModel;
