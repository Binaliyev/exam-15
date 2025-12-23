import Joi from "joi";

export const createLessonSchema = Joi.object({
  course_id: Joi.number().integer().required().messages({
    "number.base": "Course ID is number",
    "number.integer": "Course ID is integer",
    "any.required": "Course ID required"
  }),
  title: Joi.string().min(3).required().messages({
    "string.base": "Title is string",
    "string.min": "Title min 3 later",
    "any.required": "Title required"
  }),
  duration: Joi.string().required().messages({
    "string.base": "Duration is string",
    "any.required": "Duration required"
  })
});

export const updateLessonSchema = Joi.object({
  course_id: Joi.number().integer().messages({
    "number.base": "Course ID is number",
    "number.integer": "Course ID is integer"
  }),
  title: Joi.string().min(3).messages({
    "string.base": "Title is string",
    "string.min": "Title min 3 later"
  }),
  duration: Joi.string().messages({
    "string.base": "Duration is string"
  })
});
