import Joi from 'joi';

const resetPasswordSchema = Joi.object({
    currentPassword: Joi.string()
        .required()
        .min(6)
        .pattern(/[a-zA-Z]/)
        .pattern(/\d/)
        .messages({
            'string.base': 'Current password must be a string',
            'string.empty': 'Current password is required',
            'string.min': 'Current password must be at least 6 characters long',
            'string.pattern.base': 'Current password must contain at least one letter and one number',
        }),

    newPassword: Joi.string()
        .required()
        .min(6)
        .pattern(/[a-zA-Z]/)
        .pattern(/\d/)
        .invalid(Joi.ref('currentPassword'))
        .messages({
            'string.base': 'New password must be a string',
            'string.empty': 'New password is required',
            'string.min': 'New password must be at least 6 characters long',
            'string.pattern.base': 'New password must contain at least one letter and one number',
            'any.invalid': 'New password cannot be the same as current password',
        }),
});

export default resetPasswordSchema;
