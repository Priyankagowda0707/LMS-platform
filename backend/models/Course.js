import mongoose from "mongoose";

const lectureSchema = new mongoose.Schema({
    lectureId: { type: String, required: true },
    lectureTitle: { type: String, required: true },
    videoUrl: { type: String, required: true },
    duration: { type: Number, default: 0 }, // Duration in seconds
    publicPreview: { type: Boolean, default: false },
    isPreviewFree: { type: Boolean, default: false },
    order: { type: Number, required: true }
});

const courseSchema = new mongoose.Schema(
    {
        courseTitle: { type: String, required: true },
        courseDescription: { type: String },
        coursePrice: { type: Number, required: true, default: 0 },
        isPublished: { type: Boolean, default: false },
        courseThumbnail: { type: String },
        educatorId: { type: String, ref: 'User', required: true },
        category: { type: String, default: 'General' },
        rating: { type: Number, default: 0, min: 0, max: 5 },
        lectures: [lectureSchema],
        enrolledStudents: [
            {
                type: String, // Storing User _id (from Clerk)
                ref: 'User'
            }
        ],
    },
    { timestamps: true }
);

const Course = mongoose.models.Course || mongoose.model("Course", courseSchema);
export default Course;
