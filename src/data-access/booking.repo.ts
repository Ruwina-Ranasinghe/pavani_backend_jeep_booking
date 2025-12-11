import Booking, { IBooking } from "../models/booking.model.js";
import mongoose from "mongoose";

export const createBooking = async (data: Partial<IBooking>) => {
    const booking = new Booking(data);
    return await booking.save();
};

export const findBookingsByUser = async (userId: string) => {
    return await Booking.find({ userId: new mongoose.Types.ObjectId(userId) }).populate("jeepId");
};

export const findBookingsByJeepAndDate = async (jeepId: string, date: Date) => {
    return await Booking.find({
        jeepId: new mongoose.Types.ObjectId(jeepId),
        date: date,
        status: "booked",
    });
};

export const findBookingById = async (bookingId: string) => {
    return await Booking.findById(bookingId).populate("jeepId userId");
};

export const updateBooking = async (bookingId: string, data: Partial<IBooking>) => {
    return await Booking.findByIdAndUpdate(bookingId, data, { new: true });
};

export const deleteBooking = async (bookingId: string) => {
    return await Booking.findByIdAndDelete(bookingId);
};
