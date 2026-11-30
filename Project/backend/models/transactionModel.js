import mongoose from 'mongoose';
const transactionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
      title: {
        type: String,
        required: [true, 'Please input a title'],
        trim: true,
      },
    amount: {
      type: Number,
      required: [true, 'Please input an amount'],
    },
      type: {
        type: String,
        enum: ['income', 'expense'],
        default: 'expense',
      },
    category: {
      type: String,
      default: 'General',
    },
  },
  {
    timestamps: true,
  }
);
export default mongoose.model('Transaction', transactionSchema);