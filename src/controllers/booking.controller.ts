import { Request, Response } from "express";
import { bookJeep, getUserBookings, getBookingDetails, cancelBooking } from "../services/booking.service.js";

export const createBookingHandler = async (req: Request, res: Response) => {
    try {
        const booking = await bookJeep(req.body);
        res.status(201).json(booking);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
};

export const getUserBookingsHandler = async (req: Request, res: Response) => {
    try {
        const bookings = await getUserBookings(req.params.userId);
        res.json(bookings);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
};

export const getBookingDetailsHandler = async (req: Request, res: Response) => {
    try {
        const booking = await getBookingDetails(req.params.bookingId);
        res.json(booking);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
};

export const cancelBookingHandler = async (req: Request, res: Response) => {
    try {
        const booking = await cancelBooking(req.params.bookingId);
        res.json({ message: "Booking cancelled successfully", booking });
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
};
