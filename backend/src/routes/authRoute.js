import express from 'express';
import { getCurrentUser, loginUser, registerUser, updatePassword, updateProfile } from '../controllers/authController.js';
import authMiddleware from '../middleware/auth.js';

const authRouter = express.Router();

authRouter.post("/register", registerUser);
authRouter.post("/login", loginUser);

// protected Routes
authRouter.get("/me", authMiddleware, getCurrentUser);
authRouter.put("/profile", authMiddleware, updateProfile);
authRouter.put("/password", authMiddleware, updatePassword);

export default authRouter;