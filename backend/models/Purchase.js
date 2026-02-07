import mongoose from "mongoose";

const purchaseSchema = new mongoose.Schema(
    {
        userId: { type: String, required: true, ref: 'User' },
        courseId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Course' },
        amount: { type: Number, required: true },
        status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' },
        paymentId: { type: String, required: true }
    }, { timestamps: true }
);

const Purchase = mongoose.models.Purchase || mongoose.model('Purchase', purchaseSchema);
export default Purchase;
