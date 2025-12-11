import {Router} from "express";
import {loginUser, registerUser} from "../controllers/auth.controller.js";


export const userRoutes = Router();

userRoutes.post("/signup", registerUser);
userRoutes.post("/login", loginUser)