import J2S from 'joi-to-swagger';
import logoutSchema from '../../validationSchema/auth/logoutSchema.js';

const { swagger: logoutSwaggerSchema } = J2S(logoutSchema);

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: Logout user and invalidate the current access and refresh tokens
 *     tags: [Auth]
 *     parameters:
 *       - $ref: '#/components/parameters/Authorization'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Logout'
 *     responses:
 *       200:
 *         description: Successfully logged out
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Logged out successfully"
 *                 data:
 *                   type: object
 *                   nullable: true
 *                   example: null
 *       400:
 *         $ref: '#/components/responses/BadRequestError'
 *       401:
 *         $ref: '#/components/responses/UnauthorizedError'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */

export const logoutDoc = logoutSwaggerSchema;
