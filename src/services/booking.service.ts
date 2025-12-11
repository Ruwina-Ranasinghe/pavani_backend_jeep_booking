import { createBooking, findBookingsByUser, findBookingsByJeepAndDate, findBookingById, updateBooking, deleteBooking } from "../data-access/booking.repo.js";

export const bookJeep = async (data: any) => {
    // Check if jeep is already booked for this date
    const existingBookings = await findBookingsByJeepAndDate(data.jeepId, new Date(data.date));
    if (existingBookings.length > 0) {
        throw new Error("Jeep is already booked for this date");
    }

    // Calculate totalPrice if needed (you can fetch jeep price in service)
    // For now, assume totalPrice is provided in request
    return await createBooking(data);
};

export const getUserBookings = async (userId: string) => {
    return await findBookingsByUser(userId);
};

export const getBookingDetails = async (bookingId: string) => {
    return await findBookingById(bookingId);
};

export const cancelBooking = async (bookingId: string) => {
    return await updateBooking(bookingId, { status: "cancelled" });
};
