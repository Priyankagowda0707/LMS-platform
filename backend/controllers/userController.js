import User from "../models/User.js";
import Course from "../models/Course.js";
import { Webhook } from "svix";

// Webhook for Clerk to Sync Users
export const clerkWebhooks = async (req, res) => {
    try {
        const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

        if (!WEBHOOK_SECRET) {
            throw new Error('Please add CLERK_WEBHOOK_SECRET from Clerk Dashboard to .env or .env.local');
        }

        // Get the headers and body
        const headers = req.headers;
        const payload = req.body;

        // Create a new Svix instance with your secret.
        const wh = new Webhook(WEBHOOK_SECRET);

        // Verify the payload with the headers
        let evt;
        try {
            evt = wh.verify(payload, headers);
        } catch (err) {
            return res.status(400).json({ success: false, message: 'Webhook Error: ' + err.message });
        }

        const { id } = evt.data;
        const eventType = evt.type;

        if (eventType === 'user.created') {
            const userData = {
                _id: id,
                email: evt.data.email_addresses[0].email_address,
                name: evt.data.first_name + " " + evt.data.last_name,
                imageUrl: evt.data.image_url,
                role: 'student'
            }
            await User.create(userData);
            res.status(200).json({ success: true });
        } else if (eventType === 'user.updated') {
            const userData = {
                email: evt.data.email_addresses[0].email_address,
                name: evt.data.first_name + " " + evt.data.last_name,
                imageUrl: evt.data.image_url,
            }
            await User.findByIdAndUpdate(id, userData);
            res.status(200).json({ success: true });
        } else if (eventType === 'user.deleted') {
            await User.findByIdAndDelete(id);
            res.status(200).json({ success: true });
        } else {
            res.status(200).json({ success: true, message: "Type not handled" });
        }

    } catch (error) {
        console.log(error.message);
        res.status(400).json({ success: false, message: error.message });
    }
}

// Enroll User Course (Free Enrollment - No Payment)
export const enrollInCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        const { userId } = req.body; // For now, accepting userId from body (in production, use auth middleware)

        const user = await User.findById(userId);
        const course = await Course.findById(courseId);

        if (!user || !course) {
            return res.status(404).json({ success: false, message: "User or Course not found" });
        }

        // Check if already enrolled
        if (user.enrolledCourses.includes(courseId)) {
            return res.status(400).json({ success: false, message: "Already Enrolled" });
        }

        // Add to User's Enrolled Courses
        user.enrolledCourses.push(courseId);
        await user.save();

        // Add to Course's Enrolled Students
        course.enrolledStudents.push(userId);
        await course.save();

        res.status(200).json({ success: true, message: "Enrolled Successfully", enrolledCourses: user.enrolledCourses });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

// Enroll User Course
export const purchaseCourse = async (req, res) => {
    try {
        const { courseId } = req.body;
        const { userId } = req.auth; // From Clerk Middleware

        const user = await User.findById(userId);
        const course = await Course.findById(courseId);

        if (!user || !course) {
            return res.status(404).json({ success: false, message: "User or Course not found" });
        }

        // Check if already enrolled
        if (user.enrolledCourses.includes(courseId)) {
            return res.status(400).json({ success: false, message: "Already Enrolled" });
        }

        // Add to User's Enrolled Courses
        user.enrolledCourses.push(courseId);
        await user.save();

        res.status(200).json({ success: true, message: "Enrolled Successfully", enrolledCourses: user.enrolledCourses });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

// Get User Enrolled Courses
export const getUserEnrolledCourses = async (req, res) => {
    try {
        const { userId } = req.auth;
        const user = await User.findById(userId).populate('enrolledCourses');

        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        res.status(200).json({ success: true, enrolledCourses: user.enrolledCourses });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

// Get User Data
export const getUserData = async (req, res) => {
    try {
        const { userId } = req.auth;
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        res.status(200).json({ success: true, user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}
