import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'

const Courses = () => {
    const { allCourses, currency } = useContext(AppContext)
    const navigate = useNavigate()
    const [courses, setCourses] = useState([])
    const [filteredCourses, setFilteredCourses] = useState([])
    const [selectedCategory, setSelectedCategory] = useState('All')
    const [searchParams] = useSearchParams();
    const query = searchParams.get('query');

    const categories = ['All', 'Web Development', 'Data Science', 'Design', 'Marketing', 'Business', 'Photography'];

    useEffect(() => {
        setCourses(allCourses)

        // Initial Filter
        let tempCourses = allCourses;

        // Filter by Search Query
        if (query) {
            tempCourses = tempCourses.filter(c => c.courseTitle.toLowerCase().includes(query.toLowerCase()));
        }

        // Filter by Category
        if (selectedCategory !== 'All') {
            tempCourses = tempCourses.filter(c => c.category === selectedCategory);
        }

        setFilteredCourses(tempCourses);

    }, [allCourses, query, selectedCategory])


    return (
        <div className='max-w-7xl mx-auto px-6 py-12'>
            <div className='flex flex-col md:flex-row justify-between items-center mb-10'>
                <h1 className='text-3xl font-bold text-gray-800 mb-4 md:mb-0'>Explore Courses</h1>

                {/* Category Filter */}
                <div className='flex gap-2 overflow-x-auto pb-2 w-full md:w-auto'>
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 py-2 rounded-full border text-sm font-medium whitespace-nowrap transition ${selectedCategory === cat ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {filteredCourses.length === 0 ? (
                <div className='text-center py-20 text-gray-500 text-xl'>
                    No courses found matching your criteria.
                </div>
            ) : (
                <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8'>
                    {filteredCourses.map((course) => (
                        <div key={course._id} onClick={() => navigate(`/course/${course._id}`)} className='bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group'>
                            <div className='h-48 bg-gray-200 relative overflow-hidden'>
                                <img src={course.courseThumbnail} alt={course.courseTitle} className='w-full h-full object-cover group-hover:scale-110 transition duration-500' />
                                <span className='absolute top-3 left-3 bg-white/90 px-2 py-1 rounded text-xs font-bold text-indigo-600 uppercase tracking-wide'>{course.category}</span>
                            </div>
                            <div className='p-5'>
                                <h3 className='font-bold text-lg text-gray-900 line-clamp-2 mb-2 min-h-[56px]'>{course.courseTitle}</h3>
                                <div className='flex items-center gap-2 mb-4'>
                                    <img src={course.educator.imageUrl || 'https://via.placeholder.com/150'} className='w-8 h-8 rounded-full border border-gray-100' alt="" />
                                    <p className='text-sm text-gray-500 truncate'>{course.educator.name}</p>
                                </div>
                                <div className='flex items-center justify-between border-t pt-4'>
                                    <div className='flex items-center gap-1'>
                                        <span className='font-bold text-indigo-600'>{course.rating}</span>
                                        <span className='text-gray-400 text-sm'>★★★★★</span>
                                    </div>
                                    <span className='text-xl font-bold text-gray-900'>{currency}{course.coursePrice}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Courses
