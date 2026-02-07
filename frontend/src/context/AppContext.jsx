import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const AppContext = createContext();

export const AppContextProvider = (props) => {

    const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';
    const [currency, setCurrency] = useState('$');
    const [allCourses, setAllCourses] = useState([]);
    const [enrolledCourses, setEnrolledCourses] = useState([]);

    // Fetch All Courses from Backend
    const fetchAllCourses = async () => {
        try {
            const response = await fetch(`${backendUrl}/api/course/`);
            const data = await response.json();

            if (data.success) {
                setAllCourses(data.courses);
            } else {
                console.error('Failed to fetch courses:', data.message);
            }
        } catch (error) {
            console.error('Error fetching courses:', error);
        }
    }

    // Function to calculate average rating
    const calculateRating = (course) => {
        if (course.courseRatings && course.courseRatings.length === 0) return 0;
        let totalRating = 0;
        course.courseRatings.forEach(rating => {
            totalRating += rating.rating;
        })
        return totalRating / course.courseRatings.length;
    }

    // Function to Enroll in a Course
    const enrollCourse = async (courseId) => {
        try {
            // For now, using a dummy userId since we don't have auth implemented
            // In production, this would come from Clerk auth
            const dummyUserId = '67a213b3fd1234567890abcd';

            const response = await fetch(`${backendUrl}/api/user/enroll/${courseId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ userId: dummyUserId })
            });

            const data = await response.json();

            if (data.success) {
                // Update local state
                const course = allCourses.find((c) => c._id === courseId);
                if (course && !enrolledCourses.some((c) => c._id === courseId)) {
                    setEnrolledCourses((prev) => [...prev, course]);
                }
                alert("Enrolled Successfully! Go to Dashboard to view your courses.");
            } else {
                alert(data.message || "Failed to enroll in course");
            }
        } catch (error) {
            console.error('Error enrolling in course:', error);
            alert("An error occurred while enrolling");
        }
    };

    useEffect(() => {
        fetchAllCourses();
    }, []);

    const value = {
        currency,
        allCourses,
        enrolledCourses,
        enrollCourse,
        backendUrl
    }

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )

}
