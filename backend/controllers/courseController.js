import Course from "../models/Course.js";
import User from "../models/User.js";

// Dummy Data for Seeding
const dummyCourses = [
    {
        courseTitle: 'Complete Web Development Bootcamp 2026',
        courseDescription: 'Become a full-stack web developer with just one course. HTML, CSS, Javascript, Node, React, MongoDB and more!',
        coursePrice: 0,
        isPublished: true,
        courseThumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80',
        educatorId: '67a213b3fd1234567890abcd',
        rating: 4.8,
        category: 'Web Development',
        lectures: [
            { lectureId: 'web-1', lectureTitle: 'Introduction to Web Development', videoUrl: 'Resh5M1ed08', duration: 600, publicPreview: true, order: 1 },
            { lectureId: 'web-2', lectureTitle: 'HTML Basics', videoUrl: 'UB1O30fR-EE', duration: 900, publicPreview: true, order: 2 },
            { lectureId: 'web-3', lectureTitle: 'CSS Styling', videoUrl: 'yfoY53QXEnI', duration: 1200, publicPreview: true, order: 3 },
            { lectureId: 'web-4', lectureTitle: 'Javascript Fundamentals', videoUrl: 'W6NZfCO5SIk', duration: 1500, publicPreview: false, order: 4 },
            { lectureId: 'web-5', lectureTitle: 'React Basics', videoUrl: 'SqcY0GlETPk', duration: 1800, publicPreview: false, order: 5 },
            { lectureId: 'web-6', lectureTitle: 'Deploying Your App', videoUrl: 'l134cBAJCuc', duration: 900, publicPreview: false, order: 6 }
        ]
    },
    {
        courseTitle: 'Data Science & Machine Learning A-Z',
        courseDescription: 'Learn Python for Data Science and Machine Learning from top instructors.',
        coursePrice: 0,
        isPublished: true,
        courseThumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
        educatorId: '67a213b3fd1234567890abcd',
        rating: 4.7,
        category: 'Data Science',
        lectures: [
            { lectureId: 'ds-1', lectureTitle: 'Introduction to Data Science', videoUrl: 'ua-CiDNNj30', duration: 600, publicPreview: true, order: 1 },
            { lectureId: 'ds-2', lectureTitle: 'Python for Data Science', videoUrl: 'LHBE6Q9XlzI', duration: 900, publicPreview: true, order: 2 },
            { lectureId: 'ds-3', lectureTitle: 'Data Visualization', videoUrl: 'DAQNHzOcO5A', duration: 1200, publicPreview: true, order: 3 },
            { lectureId: 'ds-4', lectureTitle: 'Machine Learning Basics', videoUrl: 'ukzFI9rgwfU', duration: 1500, publicPreview: false, order: 4 },
            { lectureId: 'ds-5', lectureTitle: 'Deep Learning Introduction', videoUrl: 'aircAruvnKk', duration: 1800, publicPreview: false, order: 5 }
        ]
    },
    {
        courseTitle: 'UX/UI Design Masterclass',
        courseDescription: 'Learn to design beautiful interfaces and user experiences.',
        coursePrice: 0,
        isPublished: true,
        courseThumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80',
        educatorId: '67a213b3fd1234567890abcd',
        rating: 4.9,
        category: 'Design',
        lectures: [
            { lectureId: 'ux-1', lectureTitle: 'Introduction to UX Design', videoUrl: 'Ovj4hFxko7c', duration: 600, publicPreview: true, order: 1 },
            { lectureId: 'ux-2', lectureTitle: 'UI Design Principles', videoUrl: 'YiLUYf4HDh4', duration: 900, publicPreview: true, order: 2 },
            { lectureId: 'ux-3', lectureTitle: 'Wireframing Basics', videoUrl: 'qpH7-KFWZRI', duration: 1200, publicPreview: true, order: 3 },
            { lectureId: 'ux-4', lectureTitle: 'Prototyping in Figma', videoUrl: 'FTFaQWZBqQ8', duration: 1500, publicPreview: false, order: 4 },
            { lectureId: 'ux-5', lectureTitle: 'User Testing', videoUrl: 'BrAhJEymBdg', duration: 1800, publicPreview: false, order: 5 }
        ]
    },
    {
        courseTitle: 'The Complete Digital Marketing Course',
        courseDescription: 'Master Digital Marketing Strategy, Social Media Marketing, SEO, YouTube, Email, Facebook Marketing, Analytics & More!',
        coursePrice: 0,
        isPublished: true,
        courseThumbnail: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?auto=format&fit=crop&w=600&q=80',
        educatorId: '67a213b3fd1234567890abcd',
        rating: 4.6,
        category: 'Marketing',
        lectures: [
            { lectureId: 'dm-1', lectureTitle: 'Digital Marketing Overview', videoUrl: 'nU-IIXBWlS4', duration: 600, publicPreview: true, order: 1 },
            { lectureId: 'dm-2', lectureTitle: 'SEO Fundamentals', videoUrl: 'DvwS7cV9GmQ', duration: 900, publicPreview: true, order: 2 },
            { lectureId: 'dm-3', lectureTitle: 'Social Media Strategy', videoUrl: 'VhP7vBjOlZM', duration: 1200, publicPreview: true, order: 3 },
            { lectureId: 'dm-4', lectureTitle: 'Email Marketing', videoUrl: 'YjJma_b_OjE', duration: 1500, publicPreview: false, order: 4 },
            { lectureId: 'dm-5', lectureTitle: 'Analytics & Tracking', videoUrl: 'gBeMELnxdIg', duration: 1800, publicPreview: false, order: 5 }
        ]
    },
    {
        courseTitle: 'React - The Complete Guide (incl Hooks, React Router, Redux)',
        courseDescription: 'Dive in and learn React.js from scratch! Learn Reactjs, Hooks, Redux, React Routing, Animations, Next.js and way more!',
        coursePrice: 0,
        isPublished: true,
        courseThumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=600&q=80',
        educatorId: '67a213b3fd1234567890abcd',
        rating: 4.8,
        category: 'Web Development',
        lectures: [
            { lectureId: 'react-1', lectureTitle: 'React Introduction', videoUrl: 'Tn6-PIqc4UM', duration: 600, publicPreview: true, order: 1 },
            { lectureId: 'react-2', lectureTitle: 'Components & Props', videoUrl: 'bMknfKXIFA8', duration: 900, publicPreview: true, order: 2 },
            { lectureId: 'react-3', lectureTitle: 'State & Hooks', videoUrl: 'O6P86uwfdR0', duration: 1200, publicPreview: true, order: 3 },
            { lectureId: 'react-4', lectureTitle: 'React Router', videoUrl: 'Ul3y1LXxzdU', duration: 1500, publicPreview: false, order: 4 },
            { lectureId: 'react-5', lectureTitle: 'Redux State Management', videoUrl: 'poQXNp9ItL4', duration: 1800, publicPreview: false, order: 5 }
        ]
    },
    {
        courseTitle: 'Machine Learning A-Z: AI, Python & R',
        courseDescription: 'Learn to create Machine Learning Algorithms in Python and R from two Data Science experts. Code templates included.',
        coursePrice: 0,
        isPublished: true,
        courseThumbnail: 'https://images.unsplash.com/photo-1527474305487-b87b222841cc?auto=format&fit=crop&w=600&q=80',
        educatorId: '67a213b3fd1234567890abcd',
        rating: 4.7,
        category: 'Data Science',
        lectures: [
            { lectureId: 'ml-1', lectureTitle: 'Machine Learning Introduction', videoUrl: 'ukzFI9rgwfU', duration: 600, publicPreview: true, order: 1 },
            { lectureId: 'ml-2', lectureTitle: 'Regression Models', videoUrl: 'zPG4NjIkCjc', duration: 900, publicPreview: true, order: 2 },
            { lectureId: 'ml-3', lectureTitle: 'Classification Algorithms', videoUrl: 'vsWrXfO3wWw', duration: 1200, publicPreview: true, order: 3 },
            { lectureId: 'ml-4', lectureTitle: 'Neural Networks', videoUrl: 'aircAruvnKk', duration: 1500, publicPreview: false, order: 4 },
            { lectureId: 'ml-5', lectureTitle: 'Model Evaluation', videoUrl: 'LbX4X71-TFI', duration: 1800, publicPreview: false, order: 5 }
        ]
    },
    {
        courseTitle: 'Adobe Photoshop CC – Essentials Training Course',
        courseDescription: 'This Adobe Photoshop Essentials course will teach you Photoshop Retouching as well as Photoshop for Graphic Design.',
        coursePrice: 0,
        isPublished: true,
        courseThumbnail: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=600&q=80',
        educatorId: '67a213b3fd1234567890abcd',
        rating: 4.8,
        category: 'Design',
        lectures: [
            { lectureId: 'ps-1', lectureTitle: 'Photoshop Interface', videoUrl: 'IyR_uYsRdPs', duration: 600, publicPreview: true, order: 1 },
            { lectureId: 'ps-2', lectureTitle: 'Layers & Masks', videoUrl: 'gLnD4hpSajE', duration: 900, publicPreview: true, order: 2 },
            { lectureId: 'ps-3', lectureTitle: 'Photo Retouching', videoUrl: 'VmZGH_LfGKU', duration: 1200, publicPreview: true, order: 3 },
            { lectureId: 'ps-4', lectureTitle: 'Color Correction', videoUrl: 'rjEZOtvlT8Q', duration: 1500, publicPreview: false, order: 4 },
            { lectureId: 'ps-5', lectureTitle: 'Advanced Techniques', videoUrl: 'O7d6Vp0eC4A', duration: 1800, publicPreview: false, order: 5 }
        ]
    },
    {
        courseTitle: 'Social Media Marketing MASTERY',
        courseDescription: 'Master Social Media Marketing, Ads, Profile Optimization, Content Creation strategies & more.',
        coursePrice: 0,
        isPublished: true,
        courseThumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=600&q=80',
        educatorId: '67a213b3fd1234567890abcd',
        rating: 4.4,
        category: 'Marketing',
        lectures: [
            { lectureId: 'smm-1', lectureTitle: 'Social Media Strategy', videoUrl: 'VhP7vBjOlZM', duration: 600, publicPreview: true, order: 1 },
            { lectureId: 'smm-2', lectureTitle: 'Content Creation', videoUrl: 'qCRCwwkEkq0', duration: 900, publicPreview: true, order: 2 },
            { lectureId: 'smm-3', lectureTitle: 'Instagram Marketing', videoUrl: 'w42pLJ1B7gw', duration: 1200, publicPreview: true, order: 3 },
            { lectureId: 'smm-4', lectureTitle: 'Facebook Ads', videoUrl: 'lsNGu-uDNZU', duration: 1500, publicPreview: false, order: 4 },
            { lectureId: 'smm-5', lectureTitle: 'Analytics & Growth', videoUrl: 'gBeMELnxdIg', duration: 1800, publicPreview: false, order: 5 }
        ]
    },
    {
        courseTitle: 'The Complete Financial Analyst Course',
        courseDescription: 'Excel, Accounting, Financial Statement Analysis, Business Analysis, Financial Math, PowerPoint: Everything is Included!',
        coursePrice: 0,
        isPublished: true,
        courseThumbnail: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80',
        educatorId: '67a213b3fd1234567890abcd',
        rating: 4.6,
        category: 'Business',
        lectures: [
            { lectureId: 'fa-1', lectureTitle: 'Financial Analysis Basics', videoUrl: 'WEDIj9JBTC8', duration: 600, publicPreview: true, order: 1 },
            { lectureId: 'fa-2', lectureTitle: 'Excel for Finance', videoUrl: 'Vl0H-qTclOg', duration: 900, publicPreview: true, order: 2 },
            { lectureId: 'fa-3', lectureTitle: 'Financial Statements', videoUrl: 'IZp5M6TEew4', duration: 1200, publicPreview: true, order: 3 },
            { lectureId: 'fa-4', lectureTitle: 'Valuation Methods', videoUrl: 'fd_emLLzJnk', duration: 1500, publicPreview: false, order: 4 },
            { lectureId: 'fa-5', lectureTitle: 'Financial Modeling', videoUrl: 'WgKdP1t5usA', duration: 1800, publicPreview: false, order: 5 }
        ]
    },
    {
        courseTitle: 'Photography Masterclass: A Complete Guide to Photography',
        courseDescription: 'The Best Online Professional Photography Class: How to Take Amazing Photos for Beginners & Advanced Photographers.',
        coursePrice: 0,
        isPublished: true,
        courseThumbnail: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80',
        educatorId: '67a213b3fd1234567890abcd',
        rating: 4.7,
        category: 'Photography',
        lectures: [
            { lectureId: 'photo-1', lectureTitle: 'Photography Basics', videoUrl: 'LxO-6rlihSg', duration: 600, publicPreview: true, order: 1 },
            { lectureId: 'photo-2', lectureTitle: 'Camera Settings', videoUrl: 'V7z7BAZdt2M', duration: 900, publicPreview: true, order: 2 },
            { lectureId: 'photo-3', lectureTitle: 'Composition Techniques', videoUrl: 'O24i5PtT0jo', duration: 1200, publicPreview: true, order: 3 },
            { lectureId: 'photo-4', lectureTitle: 'Lighting Mastery', videoUrl: 'bB-I9k1gkzM', duration: 1500, publicPreview: false, order: 4 },
            { lectureId: 'photo-5', lectureTitle: 'Post-Processing', videoUrl: 'rjEZOtvlT8Q', duration: 1800, publicPreview: false, order: 5 }
        ]
    }
];

// Seed Courses
export const seedCourses = async (req, res) => {
    try {
        await Course.deleteMany({}); // Clear existing
        const createdCourses = await Course.insertMany(dummyCourses);
        res.status(201).json({ success: true, message: "Courses Seeded", courses: createdCourses });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get All Courses
export const getAllCourses = async (req, res) => {
    try {
        const courses = await Course.find({ isPublished: true });

        // Transform data to match frontend expectations
        const transformedCourses = courses.map(course => ({
            ...course.toObject(),
            educator: { name: 'Expert Instructor', imageUrl: 'https://randomuser.me/api/portraits/men/32.jpg' },
            courseContent: course.lectures.map(lecture => ({
                chapterId: lecture.lectureId,
                chapterTitle: lecture.lectureTitle,
                chapterDuration: `${Math.floor(lecture.duration / 60)} mins`,
                videoId: lecture.videoUrl
            }))
        }));

        res.json({ success: true, courses: transformedCourses });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Get Course By ID
export const getCourseById = async (req, res) => {
    const { id } = req.params;
    try {
        const course = await Course.findById(id);

        if (!course) {
            return res.status(404).json({ success: false, message: "Course not found" });
        }

        // Transform data to match frontend expectations
        const transformedCourse = {
            ...course.toObject(),
            educator: { name: 'Expert Instructor', imageUrl: 'https://randomuser.me/api/portraits/men/32.jpg' },
            courseContent: course.lectures.map(lecture => ({
                chapterId: lecture.lectureId,
                chapterTitle: lecture.lectureTitle,
                chapterDuration: `${Math.floor(lecture.duration / 60)} mins`,
                videoId: lecture.videoUrl
            }))
        };

        res.json({ success: true, course: transformedCourse });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Create Course (Basic metadata)
export const createCourse = async (req, res) => {
    try {
        const { courseTitle, courseDescription, coursePrice, educatorId } = req.body;
        // Validate educator
        // Here we ideally check if user is educator

        const newCourse = await Course.create({
            courseTitle,
            courseDescription,
            coursePrice,
            educatorId,
            isPublished: false
        });

        // Add to user's createdCourses
        await User.findByIdAndUpdate(educatorId, {
            $push: { createdCourses: newCourse._id }
        });

        res.json({ success: true, course: newCourse });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}
