import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'
import { PlayCircle } from 'lucide-react'

const Dashboard = () => {
    const { enrolledCourses } = useContext(AppContext)
    const navigate = useNavigate()

    return (
        <div className='bg-gray-50 min-h-screen py-10 px-6'>
            <div className='max-w-7xl mx-auto'>
                <h1 className='text-3xl font-bold text-gray-900 mb-8'>My Dashboard</h1>

                {enrolledCourses.length === 0 ? (
                    <div className='bg-white rounded-xl shadow-sm p-12 text-center'>
                        <div className='w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6'>
                            <PlayCircle className='w-10 h-10 text-indigo-600' />
                        </div>
                        <h2 className='text-2xl font-bold text-gray-800 mb-3'>No courses enrolled yet</h2>
                        <p className='text-gray-500 mb-8'>Browse our catalog and start learning today!</p>
                        <button onClick={() => navigate('/courses')} className='bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition'>
                            Browse Courses
                        </button>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                        {enrolledCourses.map((course) => (
                            <div key={course._id} className='bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col'>
                                <div className='h-40 bg-gray-200 relative'>
                                    <img src={course.courseThumbnail} alt={course.courseTitle} className='w-full h-full object-cover' />
                                    <div className='absolute inset-0 bg-black/10'></div>
                                </div>
                                <div className='p-6 flex-1 flex flex-col'>
                                    <h3 className='font-bold text-lg text-gray-900 mb-2 line-clamp-2'>{course.courseTitle}</h3>
                                    <p className='text-sm text-gray-500 mb-4'>{course.educator?.name}</p>

                                    <div className='mt-auto space-y-4'>
                                        {/* Progress Bar Mock */}
                                        <div>
                                            <div className='flex justify-between text-xs font-semibold mb-1'>
                                                <span className='text-indigo-600'>0% Complete</span>
                                                <span className='text-gray-400'>0/25 Lessons</span>
                                            </div>
                                            <div className='w-full bg-gray-100 rounded-full h-2'>
                                                <div className='bg-indigo-600 h-2 rounded-full w-[2%]'></div>
                                            </div>
                                        </div>

                                        <button className='w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition'>
                                            Continue Learning
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Dashboard
