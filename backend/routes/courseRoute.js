import express from 'express';
import { getAllCourses, getCourseById, createCourse, seedCourses } from '../controllers/courseController.js';

const courseRouter = express.Router();

courseRouter.post('/seed', seedCourses);
courseRouter.get('/', getAllCourses);
courseRouter.get('/:id', getCourseById);
courseRouter.post('/create', createCourse);

export default courseRouter;
