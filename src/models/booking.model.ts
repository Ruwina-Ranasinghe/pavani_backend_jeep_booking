import mongoose, { Schema, Document } from "mongoose";

export interface IBooking extends Document {
    userId: mongoose.Types.ObjectId;   // Tourist
    jeepId: mongoose.Types.ObjectId;
    date: Date;                        // Safari date
    status: "booked" | "cancelled" | "completed";
    totalPrice: number;
    createdAt: Date;
    updatedAt: Date;
}

const bookingSchema = new Schema<IBooking>(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
        jeepId: { type: Schema.Types.ObjectId, ref: "Jeep", required: true },
        date: { type: Date, required: true },
        status: { type: String, enum: ["booked", "cancelled", "completed"], default: "booked" },
        totalPrice: { type: Number, required: true },
    },
    { timestamps: true }
);

export default mongoose.model<IBooking>("Booking", bookingSchema);
