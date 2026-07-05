export const createError = ({ message = 'Something went wrong!', param = null, statusCode = 500, value = null, location = null }) => {
    const error = new Error(message);
    return { ...error, message, param, statusCode, value, location };
};

// call this function when we find a duplicate record (email, etc) from the database
export const generateErrorsOfExistingFields = (existingUser, fields) => {
    const errors = [];

    for (const [field, value] of Object.entries(fields)) {
        if (existingUser[field] === value) {
            errors.push(
                createError({
                    message: `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`,
                    statusCode: 400,
                    param: field,
                    value: value,
                })
            );
        }
    }

    return { isJoi: true, statusCode: 400, errors };
};

export const userNotFoundError = (userId = null) => {
    return createError({
        message: 'User not found!',
        param: 'id',
        statusCode: 404,
        value: userId,
        location: 'routeParameter',
    });
};

export const PasswordReuseError = (newPassword = null) => {
    return createError({
        message: 'Your new password cannot be the same as your old password',
        statusCode: 400,
        param: 'newPassword',
        value: newPassword,
    });
};
