import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <footer className='bg-gray-900 text-white py-12'>
            <div className='max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8'>
                {/* Brand */}
                <div>
                    <Link to='/' className='text-2xl font-bold text-indigo-400'>LMS.</Link>
                    <p className='mt-4 text-gray-400 text-sm'>
                        Empowering learners worldwide with the best courses from top industry experts.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className='font-semibold text-lg mb-4'>Explore</h3>
                    <ul className='space-y-2 text-gray-400 text-sm'>
                        <li><Link to='/' className='hover:text-white transition'>Home</Link></li>
                        <li><Link to='/courses' className='hover:text-white transition'>All Courses</Link></li>
                        <li><Link to='/about' className='hover:text-white transition'>About Us</Link></li>
                        <li><Link to='/contact' className='hover:text-white transition'>Contact</Link></li>
                    </ul>
                </div>

                {/* Categories */}
                <div>
                    <h3 className='font-semibold text-lg mb-4'>Categories</h3>
                    <ul className='space-y-2 text-gray-400 text-sm'>
                        <li><Link to='/' className='hover:text-white transition'>Web Development</Link></li>
                        <li><Link to='/' className='hover:text-white transition'>Data Science</Link></li>
                        <li><Link to='/' className='hover:text-white transition'>Design</Link></li>
                        <li><Link to='/' className='hover:text-white transition'>Marketing</Link></li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h3 className='font-semibold text-lg mb-4'>Stay Updated</h3>
                    <p className='text-gray-400 text-sm mb-4'>Subscribe to our newsletter for latest updates.</p>
                    <div className='flex gap-2'>
                        <input type='email' placeholder='Enter your email' className='bg-gray-800 text-white px-4 py-2 rounded-l w-full focus:outline-none focus:ring-1 focus:ring-indigo-500' />
                        <button className='bg-gray-900 text-white px-4 py-2 rounded-r border border-l-0 border-gray-700 hover:border-cyan-400 hover:text-cyan-400 hover:shadow-[0_0_15px_rgba(34,211,238,0.5)] transition-all duration-300'>Go</button>
                    </div>
                </div>
            </div>
            <div className='max-w-6xl mx-auto px-6 mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm'>
                &copy; {new Date().getFullYear()} LMS Platform. All rights reserved.
            </div>
        </footer>
    )
}

export default Footer
