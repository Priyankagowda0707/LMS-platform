import React from 'react'

const About = () => {
    return (
        <div className='bg-white'>
            {/* Hero */}
            <div className='bg-indigo-50 py-20 px-6 text-center'>
                <h1 className='text-4xl font-bold text-gray-900 mb-4'>About LearnSphere</h1>
                <p className='text-xl text-gray-600 max-w-2xl mx-auto'>We are on a mission to democratize education and make high-quality learning accessible to everyone, everywhere.</p>
            </div>

            {/* Our Story */}
            <div className='max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-16'>
                <div className='flex-1'>
                    <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Our Team" className='rounded-2xl shadow-xl' />
                </div>
                <div className='flex-1 space-y-6'>
                    <h2 className='text-3xl font-bold text-gray-900'>Our Story</h2>
                    <p className='text-gray-600 leading-relaxed font-lg'>
                        Founded in 2024, LearnSphere started with a simple idea: that everyone should have the chance to learn from the best.
                        What began as a small collection of coding tutorials has grown into a global community of learners and educators.
                    </p>
                    <p className='text-gray-600 leading-relaxed font-lg'>
                        We believe that education is the key to unlocking human potential. Whether you want to advance your career,
                        explore a new hobby, or just learn something new, LearnSphere is here to support your journey.
                    </p>
                </div>
            </div>

            {/* Stats */}
            <div className='bg-gray-900 text-white py-16'>
                <div className='max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center'>
                    <div>
                        <h3 className='text-4xl font-bold text-indigo-400'>10k+</h3>
                        <p className='text-gray-400 mt-2'>Active Students</p>
                    </div>
                    <div>
                        <h3 className='text-4xl font-bold text-indigo-400'>500+</h3>
                        <p className='text-gray-400 mt-2'>Expert Instructors</p>
                    </div>
                    <div>
                        <h3 className='text-4xl font-bold text-indigo-400'>1.2k</h3>
                        <p className='text-gray-400 mt-2'>High-Quality Courses</p>
                    </div>
                    <div>
                        <h3 className='text-4xl font-bold text-indigo-400'>4.9</h3>
                        <p className='text-gray-400 mt-2'>Average Rating</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About
