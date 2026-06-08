import express from "express";
import authRoutes from "./auth/routes/auth.routes.js";


export const mainRoutes = express.Router();

mainRoutes.use("/auth", authRoutes);


