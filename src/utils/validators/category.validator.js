
import Joi from "joi";

export const categorySchema = Joi.object({
    name: Joi.string()
        .min(2)
        .max(100)
        .required()
        .messages({
            "string.base": "Category name is string",
            "string.empty": "Category name is empty",
            "string.min": "Category name min 2 later",
            "string.max": "Category name max 100 later",
            "any.required": "Category name required"
        })
});
