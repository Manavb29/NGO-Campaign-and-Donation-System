const Joi = require('joi');

const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  full_name: Joi.string().min(2).required()
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const registrationSchema = Joi.object({
  campaign_id: Joi.string().required(),
  campaign_name: Joi.string().required(),
  registration_data: Joi.object().required()
});

const donationSchema = Joi.object({
  registration_id: Joi.string().allow(null, ''),
  amount: Joi.number().positive().required(),
  currency: Joi.string().length(3).default('USD'),
  payment_gateway: Joi.string().required(),
  metadata: Joi.object().default({})
});

const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    
    if (error) {
      const errors = error.details.map(detail => detail.message);
      return res.status(400).json({ errors });
    }
    
    next();
  };
};

module.exports = {
  validateRegister: validate(registerSchema),
  validateLogin: validate(loginSchema),
  validateRegistration: validate(registrationSchema),
  validateDonation: validate(donationSchema)
};