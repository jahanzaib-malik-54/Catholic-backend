import mongoose from 'mongoose';

export const passwordHistorySchema = new mongoose.Schema(
    {
        password: { type: String, required: true },
        createAt: { type: Date, default: Date.now },
    },
    { _id: false }
);

export default passwordHistorySchema;
