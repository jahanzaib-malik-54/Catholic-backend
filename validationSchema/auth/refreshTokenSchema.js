import Joi from 'joi';

const refreshTokenSchema = Joi.object({
    refreshToken: Joi.string().required().messages({
        'any.required': 'Refresh Token is required',
    }),
});

export default refreshTokenSchema;
