import mongoose, { Schema } from "mongoose";
import {
  GenderUserEnum,
  ProviderUserEnum,
  RoleUserEnum,
} from "../../Utils/enum/user.enum.js";

/**
 * Mongoose schema definition for the User collection.
 * Includes validation rules, enum constraints, timestamps, and virtual fields.
 */
const userSchema = new Schema(
  {
    // User's given name (3-25 chars, whitespace trimmed)
    firstName: {
      type: String,
      required: [true, "First name is required"],
      minlength: [3, "First name must be at least 3 characters long"],
      maxlength: [25, "First name must be at most 25 characters long"],
      trim: true,
    },
    // User's family name (3-25 chars, whitespace trimmed)
    lastName: {
      type: String,
      required: [true, "Last name is required"],
      minlength: [3, "Last name must be at least 3 characters long"],
      maxlength: [25, "Last name must be at most 25 characters long"],
      trim: true,
    },
    // Unique login and contact email
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
    },
    // Hashed or raw password string (minimum 6 characters)
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters long"],
    },
    // Date of birth
    DOB: Date,
    // User age in years
    age: Number,
    // Contact phone number
    phone: String,

    // Gender restricted to allowed enum values; defaults to MALE
    gender: {
      type: Number,
      enum: Object.values(GenderUserEnum),
      default: GenderUserEnum.MALE,
    },
    // Authorization role (e.g., user/admin); defaults to USER
    role: {
      type: Number,
      enum: Object.values(RoleUserEnum),
      default: RoleUserEnum.USER,
    },
    // Authentication provider (e.g., system/Google); defaults to SYSTEM
    provider: {
      type: Number,
      enum: Object.values(ProviderUserEnum),
      default: ProviderUserEnum.SYSTEM,
    },
    // Timestamp set once the user confirms their email address
    confirmEmail: Date,
    // URL or path to the user's avatar image
    profilePic: String,
    // List of URLs or paths for profile cover images
    coverPic: [String],
  },
  {
    // Automatically adds `createdAt` and `updatedAt` fields
    timestamps: true,
    // Include virtual properties when converting documents to JSON or plain objects
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

/**
 * Virtual `username` property (not stored directly in MongoDB).
 * - Setter: splits a full name string into `firstName` and `lastName`.
 * - Getter: combines `firstName` and `lastName` into a single string.
 */
userSchema
  .virtual("username")
  .set(function (value) {
    const [firstName, lastName] = value.split(" ");
    this.set({ firstName, lastName });
  })
  .get(function () {
    return `${this.firstName} ${this.lastName}`;
  });

// Compile the schema into a Mongoose model for querying and saving users
const UserModel = mongoose.model("User", userSchema);

export default UserModel;