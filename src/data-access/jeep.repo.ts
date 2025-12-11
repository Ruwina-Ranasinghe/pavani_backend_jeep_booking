import Jeep, { IJeep } from "../models/jeep.model.js";
import mongoose from "mongoose";

export const createJeep = async (data: Partial<IJeep>) => {
    const jeep = new Jeep(data);
    return await jeep.save();
};

export const findJeepsByOperator = async (operatorId: string) => {
    return await Jeep.find({ operatorId: new mongoose.Types.ObjectId(operatorId) });
};

export const findAvailableJeeps = async (date: Date) => {
    return await Jeep.find({ availableDates: date });
};

export const findJeepById = async (jeepId: string) => {
    return await Jeep.findById(jeepId);
};

export const updateJeep = async (jeepId: string, data: Partial<IJeep>) => {
    return await Jeep.findByIdAndUpdate(jeepId, data, { new: true });
};

export const deleteJeep = async (jeepId: string) => {
    return await Jeep.findByIdAndDelete(jeepId);
};
