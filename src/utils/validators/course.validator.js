

import Joi from "joi";

export const createCourseSchema = Joi.object({
  instructor_id: Joi.number()
    .integer()
    .required()
    .messages({
      "number.base": "Instructor ID is number",
      "number.integer": "Instructor ID is integer",
      "any.required": "Instructor ID required"
    }),

  category_id: Joi.number()
    .integer()
    .required()
    .messages({
      "number.base": "Instructor ID is number",
      "number.integer": "Instructor ID is integer",
      "any.required": "Instructor ID required"
    }),

  name: Joi.string()
    .min(3)
    .max(150)
    .required()
    .messages({
      "string.base": "Course name is string",
      "string.empty": "Course name empty",
      "string.min": "Course name min 3 later",
      "string.max": "Course name max 150 later ",
      "any.required": "Course name required"
    }),

  description: Joi.string()
    .min(10)
    .required()
    .messages({
      "string.base": "Descriptio is string",
      "string.empty": "Description empty",
      "string.min": "Description min 10 later",
      "any.required": "Description required"
    }),

  price: Joi.number()
    .precision(2)
    .required()
    .messages({
      "number.base": "Price is number",
      "any.required": "Price required"
    }),

  level: Joi.string()
    .valid("beginner", "intermediate", "advanced")
    .default("beginner")
    .messages({
      "any.only": "Level can only be beginner, intermediate or advanced."
    }),

  is_free: Joi.boolean()
    .required()
    .messages({
      "boolean.base": "is_free is boolean",
      "any.required": "is_free required"
    }),

  lesson_count: Joi.number()
    .integer()
    .min(0)
    .required()
    .messages({
      "number.base": "Lesson count is number",
      "number.integer": "Lesson count is integer",
      "number.min": "Lesson count cannot be negative number",
      "any.required": "Lesson count required"
    })
});



export const updateCourseSchema = Joi.object({
  instructor_id: Joi.number()
    .integer()
    .required()
    .messages({
      "number.base": "Instructor ID is number",
      "number.integer": "Instructor ID is integer",
      "any.required": "Instructor ID required"
    }),

  category_id: Joi.number()
    .integer()
    .messages({
      "number.base": "Instructor ID is number",
      "number.integer": "Instructor ID is integer",
    }),

  name: Joi.string()
    .min(3)
    .max(150)
    .messages({
      "string.base": "Course name is string",
      "string.min": "Course name min 3 later",
      "string.max": "Course name max 150 later ",
    }),

  description: Joi.string()
    .min(10)
    .messages({
      "string.base": "Description is string",
      "string.min": "Description min 10 later"
    }),

  price: Joi.number()
    .precision(2)
    .messages({
      "number.base": "Price is number"
    }),

  level: Joi.string()
    .valid("beginner", "intermediate", "advanced")
    .messages({
      "any.only": "Level can only be beginner, intermediate or advanced."
    }),

  is_free: Joi.boolean()
    .messages({
      "boolean.base": "is_free is boolean"
    }),

  lesson_count: Joi.number()
    .integer()
    .min(0)
    .messages({
      "number.base": "Lesson count is number",
      "number.integer": "Lesson count is integer",
      "number.min": "Lesson count cannot be negative number"
    })
});
