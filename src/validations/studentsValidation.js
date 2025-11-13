import { Joi, Segments } from "celebrate";
import { isValidObjectId } from "mongoose";

const objectIdValidator = (value, helpers) => {
  if (!isValidObjectId(value)) {
    return helpers.message(`ObjectId ${value} with invalid format`);
  }
  return value;
};

export const getStudentsSchema = {
  [Segments.QUERY]: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    perPage: Joi.number().integer().min(5).max(10).default(5),
    minAge: Joi.number().integer().min(1).max(65),
    gender: Joi.string().valid("male", "female", "other"),
    search: Joi.string().trim().allow(""),
  }),
};

export const createStudentSchema = {
  [Segments.BODY]: Joi.object({
    name: Joi.string().min(2).max(30).required(),
    age: Joi.number().integer().min(18).max(65).required(),
    avgMark: Joi.number().min(2).max(10).required(),
    gender: Joi.string().valid("male", "female", "other").required(),
  }),
};

export const studentIdParamSchema = {
  [Segments.PARAMS]: Joi.object({
    studentId: Joi.custom(objectIdValidator).required(),
  }),
};

export const updateStudentSchema = {
  ...studentIdParamSchema,
  [Segments.BODY]: Joi.object({
    name: Joi.string().min(2).max(30),
    age: Joi.number().integer().min(18).max(65),
    avgMark: Joi.number().min(2).max(10),
    gender: Joi.string().valid("male", "female", "other"),
    onDuty: Joi.boolean(),
  }).min(1),
};
