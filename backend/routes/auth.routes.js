import express from "express";
import { SignIn, SignOut, SignUp } from "../controllers/auth.controllers.js";

const authRoute = express.Router();

authRoute.post("/signup", SignUp);
authRoute.post("/signin", SignIn);
authRoute.get("/signout", SignOut);

export default authRoute;
