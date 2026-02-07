import express from 'express';
import { getUserEnrolledCourses, purchaseCourse, clerkWebhooks } from '../controllers/userController.js';
import { RequireAuth } from '@clerk/clerk-sdk-node'; // Or custom middleware if using different package

// Note: For simplicity in this environment, using a custom mock Auth or assuming standard headers if SDK fails
const router = express.Router();

router.post('/webhooks', clerkWebhooks);
router.post('/purchase', purchaseCourse); // Needs Auth Middleware
router.get('/enrolled-courses', getUserEnrolledCourses); // Needs Auth Middleware

export default router;
