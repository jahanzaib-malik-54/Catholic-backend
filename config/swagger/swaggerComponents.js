import { registerDoc } from '../../docs/auth/register.doc.js';
import { loginDoc } from '../../docs/auth/login.doc.js';
import { logoutDoc } from '../../docs/auth/logout.doc.js';
import { refreshTokenDoc } from '../../docs/auth/refreshToken.doc.js';
import { resetPasswordDoc } from '../../docs/auth/resetPassword.doc.js';
import { forgotPasswordDoc } from '../../docs/auth/forgotPassword.doc.js';
import { generateNewPasswordDoc } from '../../docs/auth/generateNewPassword.doc.js';
import {
    BadRequestError,
    ForbiddenError,
    InternalServerError,
    LockedError,
    NotFoundError,
    QuerySchema,
    TooManyRequestsError,
    UnauthorizedError,
    UserResponse,
    UserResponseExample,
} from '../../docs/docUtils.js';

const swaggerComponents = {
    parameters: {
        ...QuerySchema.parameters,
    },
    schemas: {
        UserResponse,
        Register: registerDoc,
        Login: loginDoc,
        Logout: logoutDoc,
        RefreshToken: refreshTokenDoc,
        ResetPassword: resetPasswordDoc,
        ForgotPassword: forgotPasswordDoc,
        GenerateNewPassword: generateNewPasswordDoc,
    },
    examples: {
        UserResponseExample,
    },
    responses: {
        UnauthorizedError,
        ForbiddenError,
        NotFoundError,
        LockedError,
        TooManyRequestsError,
        InternalServerError,
        BadRequestError,
    },
    securitySchemes: {
        bearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT',
        },
    },
};

export default swaggerComponents;
