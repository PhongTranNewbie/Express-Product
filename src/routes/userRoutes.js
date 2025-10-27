import express from 'express';
import { verifyToken } from '../middlewares/verifyToken.js';
import User from '../models/users.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User profile APIs
 */

/**
 * @swagger
 * /api/users/profile:
 *   get:
 *     summary: Get user profile (JWT required)
 *     description: Returns user info based on JWT token provided in Authorization header.
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 name:
 *                   type: string
 *                   example: John Doe
 *                 email:
 *                   type: string
 *                   example: johndoe@example.com
 *       401:
 *         description: Unauthorized (missing or invalid token)
 *       500:
 *         description: Internal server error
 */

router.get('/profile', verifyToken, async (req, res) => {
    const user = await User.findOne({ where: { id: req.user.id } });
    res.json(user);
});

export default router;
