import Joi from 'joi';

const logoutSchema = Joi.object({
    refreshToken: Joi.string().required().messages({
        'any.required': 'Refresh token is required',
    }),
});

export default logoutSchema;
