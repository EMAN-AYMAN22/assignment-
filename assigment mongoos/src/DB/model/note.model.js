import { Schema } from "mongoose";
import mongoose from "mongoose";

const noteSchema = new Schema(
  { 
    title: {
      type: String,
      required: [true, "Title is required"],
      validate: {
        validator: function (value) {
          return value !== value.toUpperCase();
        },
        message: "Title must be in lowercase",
      },
    },
    content: {
      type: String,
      required: [true, "Content is required"],
    },
    userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: [true, "User ID is required"]
  }
  },
  { timestamps: true, versionKey: false },
);

const noteModel = mongoose.model("note", noteSchema);
export default noteModel;   