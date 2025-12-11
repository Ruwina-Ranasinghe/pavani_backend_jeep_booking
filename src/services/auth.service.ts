import { findUserByEmail, createUser } from "../data-access/auth.repo.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

export const registerService = async (data: {
    name: string;
    email: string;
    password: string;
    role?: string;
}) => {
    const { name, email, password, role } = data;

    const exists = await findUserByEmail(email);
    if (exists) throw new Error("Email already exists");

    await createUser({ name, email, password, role });

    return { message: "User registered successfully" };
};

export const loginService = async (email: string, password: string) => {
    if (!email || !password) {
        throw new Error("Email and password required");
    }

    const user = await findUserByEmail(email);
    if (!user) throw new Error("User not found !!");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error("INVALID_CREDENTIALS !!");


    const token = jwt.sign(
        {id: user._id, role: user.role},
        process.env.JWT_SECRET as string,
        {expiresIn: "7d"}
    );
    return {
        message: "Login successful",
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        }
    };
};
