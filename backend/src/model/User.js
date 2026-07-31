import mongoose, { Schema } from "mongoose";

const UserModel = new Schema(
  {
    name: {
      type: String,
      require: true,
    },
  },
  { timestamps: true },
);

UserModel.index({ name: 1 }, { unique: true });

const user = mongoose.model("users", UserModel);
export default user;
