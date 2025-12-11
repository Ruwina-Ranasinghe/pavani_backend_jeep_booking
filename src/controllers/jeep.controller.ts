import { Request, Response } from "express";
import {
    addJeep,
    getOperatorJeeps,
    getAvailableJeeps,
    getJeepDetails,
    editJeep,
    removeJeep,
} from "../services/jeep.service.js";

export const createJeepHandler = async (req: Request, res: Response) => {
    try {
        const jeep = await addJeep({ ...req.body, operatorId: req.body.operatorId });
        res.status(201).json(jeep);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
};

export const getOperatorJeepsHandler = async (req: Request, res: Response) => {
    try {
        const jeeps = await getOperatorJeeps(req.params.operatorId);
        res.json(jeeps);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
};

export const getAvailableJeepsHandler = async (req: Request, res: Response) => {
    try {
        const date = new Date(req.query.date as string);
        const jeeps = await getAvailableJeeps(date);
        res.json(jeeps);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
};

export const getJeepDetailsHandler = async (req: Request, res: Response) => {
    try {
        const jeep = await getJeepDetails(req.params.jeepId);
        res.json(jeep);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
};

export const updateJeepHandler = async (req: Request, res: Response) => {
    try {
        const jeep = await editJeep(req.params.jeepId, req.body);
        res.json(jeep);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
};

export const deleteJeepHandler = async (req: Request, res: Response) => {
    try {
        await removeJeep(req.params.jeepId);
        res.json({ message: "Jeep deleted successfully" });
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
};
