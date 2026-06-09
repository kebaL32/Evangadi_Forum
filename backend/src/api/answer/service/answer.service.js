import { safeExecute } from "../../../../db/config.js";
import { BadRequestError, NotFoundError } from "../../../utils/errors/index.js";

export const createAnswerService = async ({ questionId, userId, content }) => {
  // Check if question exists and get owner
  const questionSql = `
    SELECT
      question_id,
      user_id
    FROM questions
    WHERE question_id = ?
    LIMIT 1
  `;

  const questionRows = await safeExecute(questionSql, [questionId]);

  if (!questionRows.length) {
    throw new NotFoundError("Question not found");
  }

  const question = questionRows[0];

  // Prevent answering own question
  if (Number(question.user_id) === Number(userId)) {
    throw new BadRequestError("You cannot answer your own question");
  }

  // Insert answer
  const insertSql = `
    INSERT INTO answers (
      question_id,
      user_id,
      content
    )
    VALUES (?, ?, ?)
  `;

  const insertResult = await safeExecute(insertSql, [
    questionId,
    userId,
    content,
  ]);

  // Retrieve newly created answer
  const answerSql = `
    SELECT
      a.answer_id AS id,
      a.question_id AS questionId,
      a.content,
      a.created_at AS createdAt,
      a.updated_at AS updatedAt,
      u.user_id AS authorId,
      u.first_name AS firstName,
      u.last_name AS lastName
    FROM answers a
    JOIN users u
      ON u.user_id = a.user_id
    WHERE a.answer_id = ?
    LIMIT 1
  `;

  const answerRows = await safeExecute(answerSql, [insertResult.insertId]);

  const answer = answerRows[0];

  return {
    answer: {
      id: answer.id,
      questionId: answer.questionId,
      content: answer.content,
      createdAt: answer.createdAt,
      updatedAt: answer.updatedAt,
      author: {
        id: answer.authorId,
        firstName: answer.firstName,
        lastName: answer.lastName,
      },
    },
  };
};
