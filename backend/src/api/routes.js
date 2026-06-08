import express from "express";
import authRoutes from "./auth/routes/auth.routes.js";
import questionsRoutes from "./question/routes/question.route.js";
import answerRoutes from "./answer/routes/answer.route.js";


export const mainRoutes = express.Router();

mainRoutes.use("/auth", authRoutes);

mainRoutes.use("/questions", questionsRoutes);

mainRoutes.use("/answers", answerRoutes);
