import mongoose, { Schema, Document } from "mongoose";

export interface IJeep extends Document {
    name: string;
    plateNumber: string;
    seats: number;
    pricePerSafari: number;
    operatorId: mongoose.Types.ObjectId; // reference to User
    availableDates: Date[];
}

const jeepSchema = new Schema<IJeep>(
    {
        name: { type: String, required: true },
        plateNumber: { type: String, required: true, unique: true },
        seats: { type: Number, required: true },
        pricePerSafari: { type: Number, required: true },
        operatorId: { type: Schema.Types.ObjectId, ref: "User", required: true },
        availableDates: [{ type: Date }],
    },
    { timestamps: true }
);

export default mongoose.model<IJeep>("Jeep", jeepSchema);
