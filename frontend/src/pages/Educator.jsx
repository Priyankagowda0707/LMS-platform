import React from 'react'
import { useNavigate } from 'react-router-dom'

const Educator = () => {
    const navigate = useNavigate();

    return (
        <div>
            {/* Hero */}
            <div className='bg-gray-900 text-white py-24 px-6 text-center'>
                <h1 className='text-5xl font-bold mb-6'>Share Your Knowledge. <span className='text-indigo-400'>Inspire Global Learners.</span></h1>
                <p className='text-xl text-gray-300 max-w-2xl mx-auto mb-10'>
                    Join the world's largest online learning marketplace. Create courses on any topic and monetize your expertise.
                </p>
                <button onClick={() => navigate('/contact')} className='bg-indigo-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-indigo-500 transition'>
                    Start Teaching Today
                </button>
            </div>

            {/* Why Teach */}
            <div className='max-w-6xl mx-auto py-20 px-6'>
                <h2 className='text-3xl font-bold text-center mb-16'>Why Teach on LearnSphere?</h2>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-12'>
                    <div className='text-center'>
                        <div className='w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6'>
                            <span className='text-3xl'>💰</span>
                        </div>
                        <h3 className='text-xl font-bold mb-3'>Earn Money</h3>
                        <p className='text-gray-600'>Earn money every time a student purchases your course. Get paid monthly through PayPal or Payoneer.</p>
                    </div>
                    <div className='text-center'>
                        <div className='w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6'>
                            <span className='text-3xl'>🎥</span>
                        </div>
                        <h3 className='text-xl font-bold mb-3'>Create Your Way</h3>
                        <p className='text-gray-600'>Publish the course you want, in the way you want, and always have control of your own content.</p>
                    </div>
                    <div className='text-center'>
                        <div className='w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6'>
                            <span className='text-3xl'>🌟</span>
                        </div>
                        <h3 className='text-xl font-bold mb-3'>Inspire Students</h3>
                        <p className='text-gray-600'>Teach what you know and help students explore their interests, gain new skills, and advance in their careers.</p>
                    </div>
                </div>
            </div>

            {/* How it works */}
            <div className='bg-gray-50 py-20 px-6'>
                <div className='max-w-4xl mx-auto'>
                    <h2 className='text-3xl font-bold text-center mb-12'>How to Begin</h2>
                    <div className='space-y-8'>
                        <div className='flex gap-6'>
                            <div className='font-bold text-5xl text-gray-200'>1</div>
                            <div>
                                <h3 className='text-xl font-bold mb-2'>Plan your curriculum</h3>
                                <p className='text-gray-600'>You start with your passion and knowledge. Then choose a promising topic with the help of our Marketplace Insights tool.</p>
                            </div>
                        </div>
                        <div className='flex gap-6'>
                            <div className='font-bold text-5xl text-gray-200'>2</div>
                            <div>
                                <h3 className='text-xl font-bold mb-2'>Record your video</h3>
                                <p className='text-gray-600'>Use basic tools like a smartphone or a DSLR camera. Add a good microphone and you’re ready to start.</p>
                            </div>
                        </div>
                        <div className='flex gap-6'>
                            <div className='font-bold text-5xl text-gray-200'>3</div>
                            <div>
                                <h3 className='text-xl font-bold mb-2'>Launch your course</h3>
                                <p className='text-gray-600'>Gather your first ratings and reviews by promoting your course through social media and your professional network.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Educator
