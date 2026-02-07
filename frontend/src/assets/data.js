export const dummyCourses = [
    {
        _id: '1',
        courseTitle: 'Complete Web Development Bootcamp 2026',
        courseDescription: 'Become a full-stack web developer with just one course. HTML, CSS, Javascript, Node, React, MongoDB and more!',
        coursePrice: 0,
        isPublished: true,
        courseThumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80',
        educator: { name: 'Dr. Angela Yu', imageUrl: 'https://randomuser.me/api/portraits/women/44.jpg' },
        rating: 4.8,
        category: 'Web Development',
        courseContent: [
            { chapterId: 'c1', chapterTitle: 'Introduction to Web Development', chapterDuration: '10 mins', videoId: 'Resh5M1ed08' }, // Free
            { chapterId: 'c2', chapterTitle: 'HTML Basics', chapterDuration: '15 mins', videoId: 'Resh5M1ed08' }, // Free
            { chapterId: 'c3', chapterTitle: 'CSS Styling', chapterDuration: '20 mins', videoId: 'Resh5M1ed08' }, // Free
            { chapterId: 'c4', chapterTitle: 'Javascript Fundamentals', chapterDuration: '25 mins', videoId: 'Resh5M1ed08' }, // Locked
            { chapterId: 'c5', chapterTitle: 'React Basics', chapterDuration: '30 mins', videoId: 'Resh5M1ed08' }, // Locked
            { chapterId: 'c6', chapterTitle: 'Deploying Your App', chapterDuration: '15 mins', videoId: 'Resh5M1ed08' } // Locked
        ]
    },
    {
        _id: '2',
        courseTitle: 'Data Science & Machine Learning A-Z',
        courseDescription: 'Learn Python for Data Science and Machine Learning from top instructors.',
        coursePrice: 59,
        isPublished: true,
        courseThumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
        educator: { name: 'Kirill Eremenko', imageUrl: 'https://randomuser.me/api/portraits/men/32.jpg' },
        rating: 4.7,
        category: 'Data Science'
    },
    {
        _id: '3',
        courseTitle: 'UX/UI Design Masterclass',
        courseDescription: 'Learn to design beautiful interfaces and user experiences.',
        coursePrice: 0,
        isPublished: true,
        courseThumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80',
        educator: { name: 'Gary Simon', imageUrl: 'https://randomuser.me/api/portraits/men/85.jpg' },
        rating: 4.9,
        category: 'Design'
    },
    {
        _id: '4',
        courseTitle: 'The Complete Digital Marketing Course',
        courseDescription: 'Master Digital Marketing Strategy, Social Media Marketing, SEO, YouTube, Email, Facebook Marketing, Analytics & More!',
        coursePrice: 45,
        isPublished: true,
        courseThumbnail: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?auto=format&fit=crop&w=600&q=80',
        educator: { name: 'Rob Percival', imageUrl: 'https://randomuser.me/api/portraits/men/12.jpg' },
        rating: 4.6,
        category: 'Marketing'
    },
    {
        _id: '5',
        courseTitle: 'React - The Complete Guide (incl Hooks, React Router, Redux)',
        courseDescription: 'Dive in and learn React.js from scratch! Learn Reactjs, Hooks, Redux, React Routing, Animations, Next.js and way more!',
        coursePrice: 85,
        isPublished: true,
        courseThumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=600&q=80',
        educator: { name: 'Maximilian Schwarzmüller', imageUrl: 'https://randomuser.me/api/portraits/men/22.jpg' },
        rating: 4.8,
        category: 'Web Development'
    },
    {
        _id: '6',
        courseTitle: 'Machine Learning A-Z: AI, Python & R',
        courseDescription: 'Learn to create Machine Learning Algorithms in Python and R from two Data Science experts. Code templates included.',
        coursePrice: 0,
        isPublished: true,
        courseThumbnail: 'https://images.unsplash.com/photo-1527474305487-b87b222841cc?auto=format&fit=crop&w=600&q=80',
        educator: { name: 'Hadelin de Ponteves', imageUrl: 'https://randomuser.me/api/portraits/men/55.jpg' },
        rating: 4.7,
        category: 'Data Science'
    },
    {
        _id: '7',
        courseTitle: 'Adobe Photoshop CC – Essentials Training Course',
        courseDescription: 'This Adobe Photoshop Essentials course will teach you Photoshop Retouching as well as Photoshop for Graphic Design.',
        coursePrice: 35,
        isPublished: true,
        courseThumbnail: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=600&q=80',
        educator: { name: 'Daniel Scott', imageUrl: 'https://randomuser.me/api/portraits/men/4.jpg' },
        rating: 4.8,
        category: 'Design'
    },
    {
        _id: '8',
        courseTitle: 'Social Media Marketing MASTERY',
        courseDescription: 'Master Social Media Marketing, Ads, Profile Optimization, Content Creation strategies & more.',
        coursePrice: 42,
        isPublished: true,
        courseThumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=600&q=80',
        educator: { name: 'Coursenvy', imageUrl: 'https://randomuser.me/api/portraits/women/65.jpg' },
        rating: 4.4,
        category: 'Marketing'
    },
    {
        _id: '9',
        courseTitle: 'The Complete Financial Analyst Course',
        courseDescription: 'Excel, Accounting, Financial Statement Analysis, Business Analysis, Financial Math, PowerPoint: Everything is Included!',
        coursePrice: 50,
        isPublished: true,
        courseThumbnail: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80',
        educator: { name: '365 Careers', imageUrl: 'https://randomuser.me/api/portraits/women/12.jpg' },
        rating: 4.6,
        category: 'Business'
    },
    {
        _id: '10',
        courseTitle: 'Photography Masterclass: A Complete Guide to Photography',
        courseDescription: 'The Best Online Professional Photography Class: How to Take Amazing Photos for Beginners & Advanced Photographers.',
        coursePrice: 20,
        isPublished: true,
        courseThumbnail: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80',
        educator: { name: 'Phil Ebiner', imageUrl: 'https://randomuser.me/api/portraits/men/1.jpg' },
        rating: 4.7,
        category: 'Photography'
    }
]
