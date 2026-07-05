import { accessTokenSecret } from '../config/appConfig.js';
import BlacklistedToken from '../models/BlacklistedToken.js';
import User from '../models/User.js';
import { createError } from '../utils/errorUtils.js';
import { decode, verify } from '../utils/libraryImports.js';
import { getTokenFromRequest } from '../utils/tokenUtils.js';

const authMiddleware = async (req, res, next) => {
    try {
        const token = getTokenFromRequest(req);

        if (!token) {
            return next(createError({ message: 'No token provided', statusCode: 401 }));
        }

        const isBlacklisted = await BlacklistedToken.findOne({ token });
        if (isBlacklisted) {
            return next(
                createError({
                    message: 'Unauthorized - Token is blacklisted',
                    statusCode: 401,
                })
            );
        }

        verify(token, accessTokenSecret, async (err) => {
            const decoded = decode(token);
            if (req.path === '/logout') {
                req.user = { token, ...(decoded || {}) };
            } else if (err) {
                return next(
                    createError({
                        message: 'Invalid token',
                        statusCode: 401,
                        param: 'Authorization',
                        location: 'Headers',
                    })
                );
            }

            if (decoded?.id) {
                const user = await User.findById(decoded.id).select('status');
                if (user?.status === 'inactive') {
                    return next(
                        createError({
                            message: 'Your account is locked, Please contact support.',
                            statusCode: 423,
                        })
                    );
                }
            }
            req.user = { ...(req.user || {}), ...decoded };
            next();
        });
    } catch (error) {
        console.error('authMiddleware error:', error);
        return next(
            createError({
                message: 'Auth middleware error occurred!',
                statusCode: 401,
                param: 'Authorization',
                location: 'Headers',
            })
        );
    }
};

export default authMiddleware;
