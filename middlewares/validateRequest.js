const validateRequest = (schema) => {
    return (req, res, next) => {
        const { error } = schema.validate(req.body, { abortEarly: false });
        if (error) {
            const errors = error.details.map((detail) => ({
                value: req.body[detail.path[0]],
                message: detail.message.replace(/"/g, ''),
                param: detail.path[0],
                location: 'body',
            }));

            const validationError = new Error('Validation Error');
            validationError.statusCode = 400;
            validationError.errors = errors;
            validationError.isJoi = true;

            return next(validationError);
        }

        next();
    };
};

export default validateRequest;
