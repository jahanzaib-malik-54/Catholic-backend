// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
    if (err.isJoi) {
        const { statusCode, errors } = err;
        return res.status(statusCode).json({ errors });
    }

    const errors = [];
    if (err.code === 11000) {
        // Mongoose duplicate key error (e.g., email already exists)
        for (const key in err.keyValue) {
            errors.push({
                value: err.keyValue[key],
                message: `${key} already exists`,
                param: key,
                location: 'body',
            });
        }
    } else if (err.message) {
        errors.push({
            value: err?.value || null,
            message: err?.message,
            param: err?.param || null,
            location: err?.location || 'body',
        });
    }

    return res.status(err.statusCode || 500).json({ errors });
};

export default errorHandler;
