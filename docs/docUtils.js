export const generateSwaggerErrorSchema = (
    description,
    exampleMessage,
    param = 'Authorization',
    location = 'Headers',
    exampleValue = null
) => ({
    description,
    content: {
        'application/json': {
            schema: {
                type: 'object',
                properties: {
                    errors: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                value: {
                                    type: 'string',
                                    nullable: true,
                                    example: exampleValue,
                                    description: 'The value provided for the field',
                                },
                                message: {
                                    type: 'string',
                                    example: exampleMessage,
                                    description: 'Error message providing details about the issue',
                                },
                                param: {
                                    type: 'string',
                                    nullable: true,
                                    example: param,
                                    description: 'The parameter or field related to the error',
                                },
                                location: {
                                    type: 'string',
                                    nullable: true,
                                    example: location,
                                    description: 'The location of the parameter causing the error',
                                },
                            },
                        },
                    },
                },
            },
        },
    },
});

export const InternalServerError = generateSwaggerErrorSchema('Internal server error', 'Something went wrong!', null, 'Server');

export const NotFoundError = generateSwaggerErrorSchema('Resource not found', 'User not found!', 'id', 'routeParameter');

export const UnauthorizedError = generateSwaggerErrorSchema(
    'Unauthorized - Token is missing, invalid, or expired',
    'Invalid token',
    'Authorization',
    'Headers'
);

export const ForbiddenError = generateSwaggerErrorSchema(
    'Forbidden - You do not have the required permissions',
    'Forbidden - You do not have the required permissions',
    'Authorization',
    'Headers'
);

export const LockedError = generateSwaggerErrorSchema(
    'Locked - The account has been deactivated',
    'Your account is locked, Please contact support.',
    null,
    null
);

export const BadRequestError = generateSwaggerErrorSchema(
    'Bad Request - Invalid input or missing parameters',
    'Invalid request payload',
    'fieldName',
    'body',
    'invalidValue'
);

export const TooManyRequestsError = {
    description: 'Too many requests - rate limit exceeded',
    content: {
        'application/json': {
            schema: {
                type: 'object',
                properties: {
                    errors: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                message: {
                                    type: 'string',
                                    example: 'Too many attempts. Please try again later.',
                                },
                                param: { type: 'string', nullable: true, example: null },
                                location: { type: 'string', nullable: true, example: null },
                            },
                        },
                    },
                },
            },
        },
    },
};

export const UserResponse = {
    type: 'object',
    properties: {
        id: {
            type: 'string',
            example: '67627b1bf9dfd71bd72e6230',
            description: 'Unique identifier for the user',
        },
        firstName: {
            type: 'string',
            example: 'John',
            description: 'First name of the user',
        },
        lastName: {
            type: 'string',
            example: 'Doe',
            description: 'Last name of the user',
        },
        name: {
            type: 'string',
            example: 'John Doe',
            description: 'Full name of the user',
        },
        email: {
            type: 'string',
            format: 'email',
            example: 'john.doe@example.com',
            description: 'Email address of the user',
        },
        role: {
            type: 'string',
            example: 'user',
            description: 'Role assigned to the user',
        },
        status: {
            type: 'string',
            enum: ['active', 'inactive'],
            example: 'active',
            description: 'Current status of the user',
        },
        createdAt: {
            type: 'string',
            format: 'date-time',
            example: '2024-12-18T07:34:05.358Z',
            description: 'Date and time when the user was created',
        },
        updatedAt: {
            type: 'string',
            format: 'date-time',
            example: '2024-12-24T04:28:00.163Z',
            description: 'Date and time when the user was last updated',
        },
    },
    required: ['id', 'firstName', 'lastName', 'email', 'status', 'createdAt', 'updatedAt'],
    description: 'Schema for the user response object',
};

export const UserResponseExample = {
    summary: 'Example of a successful current-user response',
    value: {
        message: 'success',
        data: {
            id: '67627b1bf9dfd71bd72e6230',
            firstName: 'John',
            lastName: 'Doe',
            name: 'John Doe',
            email: 'john.doe@example.com',
            role: 'user',
            status: 'active',
        },
        pagination: null,
        errors: null,
    },
};

export const QuerySchema = {
    parameters: {
        Authorization: {
            in: 'header',
            name: 'Authorization',
            required: true,
            schema: {
                type: 'string',
                example: 'Bearer <your-token>',
            },
            description: 'Bearer token for authentication.',
        },
    },
};
