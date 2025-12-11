import User, { IUser } from "../models/user.model.js";
import bcrypt from "bcrypt";

export const findUserByEmail = async (email: string): Promise<IUser | null> => {
    return await User.findOne({ email });
};

export const createUser = async (data: {
    name: string;
    email: string;
    password: string;
    role?: string;
}): Promise<IUser> => {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = new User({
        name: data.name,
        email: data.email,
        password: hashedPassword,
        role: data.role || "tourist",
    });

    return await user.save();
};
