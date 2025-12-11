import {
    createJeep,
    findJeepsByOperator,
    findAvailableJeeps,
    findJeepById,
    updateJeep,
    deleteJeep,
} from "../data-access/jeep.repo.js";

export const addJeep = async (data: any) => {
    return await createJeep(data);
};

export const getOperatorJeeps = async (operatorId: string) => {
    return await findJeepsByOperator(operatorId);
};

export const getAvailableJeeps = async (date: Date) => {
    return await findAvailableJeeps(date);
};

export const getJeepDetails = async (jeepId: string) => {
    return await findJeepById(jeepId);
};

export const editJeep = async (jeepId: string, data: any) => {
    return await updateJeep(jeepId, data);
};

export const removeJeep = async (jeepId: string) => {
    return await deleteJeep(jeepId);
};
