
import Joi from "joi";

export const createPurchaseSchema = Joi.object({
  course_id: Joi.number()
    .integer()
    .required()
    .messages({
      "number.base": "Course ID is number",
      "number.integer": "Course ID is integer",
      "any.required": "Course ID required"
    })
});
