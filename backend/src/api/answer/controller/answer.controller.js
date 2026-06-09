import { StatusCodes } from "http-status-codes";
import { createAnswerService } from "../service/answer.service.js";

export const createAnswerController = async (req, res, next) => {
  try {
    const { questionId, content } = req.body;

    const result = await createAnswerService({
      questionId,
      userId: req.user.id,
      content,
    });

    res.status(StatusCodes.CREATED).json({
      success: true,
      message: "Answer posted successfully.",
      data: result.answer,
    });
  } catch (error) {
    next(error);
  }
};
