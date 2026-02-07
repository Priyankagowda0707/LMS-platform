import express from 'express';
import { getUserData, purchaseCourse, enrollInCourse } from '../controllers/userController.js';

const userRouter = express.Router();

userRouter.post('/data', getUserData);
userRouter.post('/purchase', purchaseCourse);
userRouter.post('/enroll/:courseId', enrollInCourse);

export default userRouter;
