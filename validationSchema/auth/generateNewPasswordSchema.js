import Joi from 'joi';

const generateNewPasswordSchema = Joi.object({
    resetCode: Joi.string()
        .required()
        .length(6)
        .pattern(/^\d{6}$/)
        .messages({
            'string.base': 'Reset code must be a string',
            'string.empty': 'Reset code is required',
            'string.length': 'Reset code must be exactly 6 digits',
            'string.pattern.base': 'Reset code must contain only 6 digits',
        }),

    newPassword: Joi.string()
        .required()
        .min(6)
        .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/)
        .messages({
            'string.base': 'New password must be a string',
            'string.empty': 'New password is required',
            'string.min': 'New password must be at least 6 characters long',
            'string.pattern.base': 'Password must contain at least 1 lowercase letter, 1 uppercase letter, 1 number.',
        }),
});

export default generateNewPasswordSchema;
