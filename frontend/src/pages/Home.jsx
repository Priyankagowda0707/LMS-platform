import React, { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { Search, MonitorPlay, Award, Users } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const navigate = useNavigate();
    const { allCourses, currency } = useContext(AppContext);
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = () => {
        if (searchQuery.trim()) {
            navigate(`/courses?query=${searchQuery}`);
        }
    }

    return (
        <div className='bg-white'>
            {/* Hero Section */}
            <section className='relative bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-24 px-6 mb-16'>
                <div className='max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12'>
                    <div className='flex-1 space-y-6'>
                        <h1 className='text-4xl md:text-6xl font-extrabold leading-tight'>
                            Unlock Your Potential with <span className='text-yellow-300'>LearnSphere</span>
                        </h1>
                        <p className='text-lg md:text-xl text-indigo-100 opacity-90 max-w-lg'>
                            Master new skills in programming, design, marketing, and more. Start learning today.
                        </p>

                        {/* Search Bar */}
                        <div className='bg-white p-2 rounded-full shadow-lg max-w-md flex items-center mt-8'>
                            <Search className='w-6 h-6 text-gray-400 ml-3' />
                            <input
                                type='text'
                                placeholder='What do you want to learn?'
                                className='flex-1 px-4 py-3 text-gray-700 focus:outline-none rounded-full text-black'
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                            />
                            <button onClick={handleSearch} className='bg-gray-900 text-white px-6 py-3 rounded-full font-semibold border border-transparent hover:border-cyan-400 hover:text-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.6)] hover:scale-105 transition-all duration-300'>
                                Search
                            </button>
                        </div>
                    </div>
                    <div className='flex-1 hidden md:block relative'>
                        <div className='w-96 h-96 bg-white/10 rounded-full absolute -top-10 -right-10 backdrop-blur-sm z-0'></div>
                        <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Student learning"
                            className='relative z-10 w-full rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition duration-500 border-4 border-white/20'
                        />
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className='max-w-7xl mx-auto px-6 mb-20'>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                    <div className='bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition duration-300 cursor-default group'>
                        <div className='w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition'>
                            <MonitorPlay className='w-7 h-7 text-indigo-600' />
                        </div>
                        <h3 className='text-xl font-bold text-gray-800 mb-3'>Learn at your own pace</h3>
                        <p className='text-gray-600 leading-relaxed'>Enjoy lifetime access to courses on the website. Schedule learning around your life.</p>
                    </div>
                    <div className='bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition duration-300 cursor-default group'>
                        <div className='w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition'>
                            <Award className='w-7 h-7 text-purple-600' />
                        </div>
                        <h3 className='text-xl font-bold text-gray-800 mb-3'>Get Recognized</h3>
                        <p className='text-gray-600 leading-relaxed'>Earn certificates upon completion to showcase your skills to employers and your network.</p>
                    </div>
                    <div className='bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition duration-300 cursor-default group'>
                        <div className='w-14 h-14 bg-pink-100 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition'>
                            <Users className='w-7 h-7 text-pink-600' />
                        </div>
                        <h3 className='text-xl font-bold text-gray-800 mb-3'>Expert Instructors</h3>
                        <p className='text-gray-600 leading-relaxed'>Learn from industry experts passionate about sharing their knowledge and experience.</p>
                    </div>
                </div>
            </section>

            {/* Featured Courses Placeholder */}
            <section className='max-w-7xl mx-auto px-6 mb-20'>
                <div className='flex justify-between items-end mb-10'>
                    <div>
                        <h2 className='text-3xl font-bold text-gray-900'>Featured Courses</h2>
                        <p className='text-gray-500 mt-2'>Hand-picked courses to get you started.</p>
                    </div>
                    <button onClick={() => navigate('/courses')} className='text-fuchsia-500 font-semibold hover:text-fuchsia-400 hover:drop-shadow-[0_0_8px_rgba(232,121,249,0.8)] transition-all duration-300'>View All Courses &rarr;</button>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8'>
                    {allCourses.slice(0, 4).map((item) => (
                        <div key={item._id} className='bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group' onClick={() => navigate(`/course/${item._id}`)}>
                            <div className='h-48 bg-gray-200 relative overflow-hidden'>
                                <img src={item.courseThumbnail} alt="Course" className='w-full h-full object-cover group-hover:scale-110 transition duration-500' />
                                <span className='absolute top-3 left-3 bg-white/90 px-2 py-1 rounded text-xs font-bold text-indigo-600 uppercase tracking-wide'>{item.category}</span>
                            </div>
                            <div className='p-5'>
                                <h3 className='font-bold text-lg text-gray-900 line-clamp-2 mb-2 min-h-[56px]'>{item.courseTitle}</h3>
                                <div className='flex items-center gap-2 mb-4'>
                                    <img src={item.educator.imageUrl || 'https://via.placeholder.com/150'} className='w-6 h-6 rounded-full' alt="" />
                                    <p className='text-sm text-gray-500 truncate'>{item.educator.name}</p>
                                </div>
                                <div className='flex items-center justify-between border-t pt-4'>
                                    <div className='flex items-center gap-1'>
                                        <span className='font-bold text-indigo-600'>{item.rating}</span>
                                        <span className='text-gray-400 text-sm'>★★★★★</span>
                                    </div>
                                    <span className='text-xl font-bold text-gray-900'>{currency}{item.coursePrice}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className='bg-gray-900 text-white py-20 px-6'>
                <div className='max-w-4xl mx-auto text-center space-y-8'>
                    <h2 className='text-4xl font-bold'>Ready to start your learning journey?</h2>
                    <p className='text-gray-400 text-xl'>Join thousands of students mastering new skills every day.</p>
                    <button onClick={() => navigate('/courses')} className='bg-gray-900 text-white px-8 py-4 rounded-full font-bold text-lg border border-transparent hover:border-cyan-400 hover:text-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.6)] hover:scale-105 transition-all duration-300'>
                        Get Started for Free
                    </button>
                </div>
            </section>
        </div>
    )
}

export default Home
