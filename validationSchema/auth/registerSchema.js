import Joi from 'joi';

const registerSchema = Joi.object({
    firstName: Joi.string().min(1).max(50).required().messages({
        'string.empty': 'First name is required',
        'string.min': 'First name must be at least 1 character long',
        'string.max': 'First name cannot exceed 50 characters',
    }),

    lastName: Joi.string().min(1).max(50).required().messages({
        'string.empty': 'Last name is required',
        'string.min': 'Last name must be at least 1 character long',
        'string.max': 'Last name cannot exceed 50 characters',
    }),

    email: Joi.string().email().lowercase().required().messages({
        'string.empty': 'Email is required',
        'string.email': 'Please provide a valid email address',
    }),

    password: Joi.string()
        .min(6)
        .max(128)
        .pattern(new RegExp(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d!@#$%^&*(),.?":{}|<>]{6,}$/))
        .required()
        .messages({
            'string.empty': 'Password is required',
            'string.min': 'Password must be at least 6 characters long',
            'string.max': 'Password must be less than 129 characters',
            'string.pattern.base': 'Password must contain at least 1 lowercase letter, 1 uppercase letter, 1 number',
        }),
});

export default registerSchema;
