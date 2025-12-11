import {Router} from "express";
import {
    cancelBookingHandler,
    createBookingHandler,
    getBookingDetailsHandler,
    getUserBookingsHandler
} from "../controllers/booking.controller.js";


export const bookingRoutes = Router();

bookingRoutes.post("/", createBookingHandler);
bookingRoutes.get("/user/:userId", getUserBookingsHandler);
bookingRoutes.get("/:bookingId", getBookingDetailsHandler);
bookingRoutes.put("/cancel/:bookingId", cancelBookingHandler);