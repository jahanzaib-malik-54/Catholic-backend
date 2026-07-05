/**
 * @swagger
 * /auth/my-info:
 *   get:
 *     summary: Get the currently authenticated user's profile
 *     tags: [Auth]
 *     parameters:
 *       - $ref: '#/components/parameters/Authorization'
 *     responses:
 *       200:
 *         description: Current user info
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: success
 *                 data:
 *                   $ref: '#/components/schemas/UserResponse'
 *             examples:
 *               UserResponseExample:
 *                 $ref: '#/components/examples/UserResponseExample'
 *       401:
 *         $ref: '#/components/responses/UnauthorizedError'
 *       404:
 *         $ref: '#/components/responses/NotFoundError'
 *       500:
 *         $ref: '#/components/responses/InternalServerError'
 */
