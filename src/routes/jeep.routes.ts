import {Router} from "express";
import {
    createJeepHandler,
    deleteJeepHandler, getAvailableJeepsHandler, getJeepDetailsHandler,
    getOperatorJeepsHandler,
    updateJeepHandler
} from "../controllers/jeep.controller.js";


export const jeepRoutes = Router();

jeepRoutes.post("/", createJeepHandler);
jeepRoutes.get("/operator/:operatorId", getOperatorJeepsHandler);
jeepRoutes.put("/:jeepId", updateJeepHandler);
jeepRoutes.delete("/:jeepId", deleteJeepHandler);

// Tourist Routes
jeepRoutes.get("/available", getAvailableJeepsHandler); // should pass date as "http://localhost:5050/jeep/available?date=2025-12-10"
jeepRoutes.get("/:jeepId", getJeepDetailsHandler);