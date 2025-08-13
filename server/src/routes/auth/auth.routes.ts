// routes/auth.route.ts
import express from "express";
import { signup, signin, refresh } from "@server/controllers/auth/auth.controller"; 

const authRoutes = express.Router();

authRoutes.post("/signup", signup);
authRoutes.post("/signin", signin);
authRoutes.post("/refresh-token", refresh);

export default authRoutes;
