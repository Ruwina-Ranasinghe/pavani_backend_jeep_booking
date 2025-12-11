import { Request, Response } from "express";
import { registerService, loginService } from "../services/auth.service.js";

export const registerUser = async (req: Request, res: Response) => {
    try {
        const response = await registerService(req.body);
        return res.status(201).json(response);
    } catch (err: any) {
        return res.status(400).json({ message: err.message });
    }
};

export const loginUser = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const response = await loginService(email, password);
        return res.json(response);
    } catch (err: any) {
        return res.status(400).json({ message: err.message });
    }
};
