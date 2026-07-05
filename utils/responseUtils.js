export const sendSuccessResponse = (res, data = null, options = {}) => {
    const { status = 200, pagination = undefined, message = 'success', errors = undefined } = options;

    return res.status(status).json({
        message,
        data,
        pagination,
        errors,
    });
};
