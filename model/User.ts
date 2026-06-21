import bcrypt from "bcryptjs";
import mongoose, { models, model } from "mongoose";
import { Schema, Document } from "mongoose";

export interface IUser {
  _id?: mongoose.Types.ObjectId;
  userName: string;
  email: string;
  password: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const userSchema = new Schema<IUser>(
  {
    userName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
  },
  { timestamps: true },
);
userSchema.pre("save", async function () {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 10);
  }
});

// userSchema.methods.comparePassword = async function (
//   candidatePassword: string,
// ) {
//   return bcrypt.compare(candidatePassword, this.password);
// };

const User = models?.User || model<IUser>("User", userSchema);
export default User;
