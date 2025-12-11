import type {Application, Request, Response} from "express";
import {userRoutes} from "../routes/auth.routes.js";
import {jeepRoutes} from "./jeep.routes.js";
import {bookingRoutes} from "./booking.routes.js";

export const routes = (app:Application): void => {
    app.use("/user", userRoutes)
    app.use("/jeep", jeepRoutes)
    app.use("/booking", bookingRoutes)
}


