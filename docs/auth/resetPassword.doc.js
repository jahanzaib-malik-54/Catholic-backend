import J2S from 'joi-to-swagger';
import resetPasswordSchema from '../../validationSchema/auth/resetPasswordSchema.js';

const { swagger: resetPasswordSwaggerSchema } = J2S(resetPasswordSchema);

/**
 * @swagger
 * /auth/reset-password:
 *   post:
 *     summary: Reset the logged-in user's password
 *     tags: [Auth]
 *     parameters:
 *       - $ref: '#/components/parameters/Authorization'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ResetPassword'
 *     responses:
 *       200:
 *         description: Password updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Password updated successfully"
 *       400:
 *         description: Current password incorrect or new password was used before
 *         $ref: '#/components/responses/BadRequestError'
 *       401:
 *         $ref: '#/components/responses/UnauthorizedError'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */

export const resetPasswordDoc = resetPasswordSwaggerSchema;
