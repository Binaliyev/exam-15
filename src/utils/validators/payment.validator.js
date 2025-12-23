
import Joi from "joi";

export const createPaymentSchema = Joi.object({
  purchase_id: Joi.number()
    .integer()
    .required()
    .messages({
      "any.required": "Purchase ID required",
      "number.base": "Purchase ID is number",
      "number.integer": "Purchase ID is integer"
    }),

  transaction_id: Joi.string()
    .min(5)
    .required()
    .messages({
      "any.required": "Transaction ID required",
      "string.base": "Transaction ID is string",
      "string.min": "Transaction ID min 5 character"
    })
});
