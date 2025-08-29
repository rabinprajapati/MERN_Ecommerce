const Joi = require("joi");
const registerSchema = Joi.object({
  name: Joi.string().alphanum().min(3).max(30).required(),
  email: Joi.string().email().required(),
  address: Joi.string().required(),
  phone: Joi.string().pattern(new RegExp("^[0-9]{10}$")),
  role: Joi.string().pattern(/admin|seller|customere/),
});

const paramsSchema = Joi.object({ token: Joi.string().length(5).required() });

module.exports = { registerSchema, paramsSchema };
