import J2S from 'joi-to-swagger';
import generateNewPasswordSchema from '../../validationSchema/auth/generateNewPasswordSchema.js';

const { swagger: generateNewPasswordSwaggerSchema } = J2S(generateNewPasswordSchema);

/**
 * @swagger
 * /auth/generate-new-password:
 *   post:
 *     summary: Set a new password using the 6-digit reset code emailed via forgot-password
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/GenerateNewPassword'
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
 *         description: Invalid/expired reset code or new password was used before
 *         $ref: '#/components/responses/BadRequestError'
 *       429:
 *         $ref: '#/components/responses/TooManyRequestsError'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */

export const generateNewPasswordDoc = generateNewPasswordSwaggerSchema;
