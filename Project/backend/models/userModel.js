import mongoose from 'mongoose';
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please input yourname'],
    },
    email: {
      type: String,
      required: [true, 'Please input your email'],
      unique: true,
    },
    password: {
      type: String,
      required: [true, 'Please input a password'],
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('User', userSchema);