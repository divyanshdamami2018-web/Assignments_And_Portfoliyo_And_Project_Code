const joi = require("joi");

const staffFields = {
  name: joi.string().trim().min(2).max(50).required(),
  email: joi.string().trim().lowercase().email().required(),
  password: joi.string().min(6).required(),
  department: joi.string().valid("sales", "support", "warehouse").required(),
};

const staffRegisterSchema = joi.object(staffFields);

const staffLoginSchema = joi.object({
  email: staffFields.email,
  password: staffFields.password,
});

module.exports = {
  staffRegisterSchema,
  staffLoginSchema,
};
