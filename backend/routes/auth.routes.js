import express from "express";
import { SignIn, SignOut, SignUp } from "../controllers/auth.controllers.js";

const authRoutes = express.Router();

authRoutes.post("/signup", SignUp);
authRoutes.post("/signin", SignIn);
authRoutes.get("/signout", SignOut);

export default authRoutes;
