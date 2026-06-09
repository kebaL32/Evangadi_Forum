import { body, param } from "express-validator";
import { validationErrorHandler } from "../../../Evangadi/phase-4/week-3/Evangadi_Forum/backend/src/middleware/validation-handler.js";

export const createAnswerValidation = [
  body("questionId")
  .notEmpty()
  .withMessage("questionId is required")
  .isInt({ min: 1 })
  .withMessage("questionId must be a valid integer"),

  body("content")
    .notEmpty()
    .withMessage("Answer content is required")
    .isLength({ min: 20 })
    .withMessage("Answer must be at least 20 characters"),

  validationErrorHandler,
];

export const getAnswersValidation = [
  param("questionHash").notEmpty().withMessage("questionHash is required"),

  validationErrorHandler,
];
