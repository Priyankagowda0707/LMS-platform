import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { UserButton, SignedIn, SignedOut, SignInButton, useUser } from '@clerk/clerk-react'
import { BookOpen, LogIn } from 'lucide-react'

const Navbar = () => {
    const { user } = useUser();

    return (
        <nav className='sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100'>
            <div className='max-w-7xl mx-auto px-6 py-4 flex items-center justify-between'>
                {/* Logo */}
                <Link to='/' className='flex items-center gap-2 text-2xl font-bold text-gray-800 hover:text-fuchsia-400 hover:drop-shadow-[0_0_10px_rgba(232,121,249,0.8)] transition-all duration-300'>
                    <BookOpen className='w-8 h-8 text-indigo-600 transition-all duration-300 group-hover:text-fuchsia-400 group-hover:drop-shadow-[0_0_10px_rgba(232,121,249,0.8)]' />
                    <span>LearnSphere</span>
                </Link>

                {/* Desktop Links */}
                <div className='hidden md:flex items-center gap-8 text-gray-600 font-medium'>
                    <NavLink to='/' className={({ isActive }) => isActive ? 'text-fuchsia-500 drop-shadow-[0_0_8px_rgba(232,121,249,0.6)]' : 'hover:text-fuchsia-400 hover:drop-shadow-[0_0_10px_rgba(232,121,249,0.8)] transition-all duration-300'}>Home</NavLink>
                    <NavLink to='/courses' className={({ isActive }) => isActive ? 'text-fuchsia-500 drop-shadow-[0_0_8px_rgba(232,121,249,0.6)]' : 'hover:text-fuchsia-400 hover:drop-shadow-[0_0_10px_rgba(232,121,249,0.8)] transition-all duration-300'}>All Courses</NavLink>
                    <NavLink to='/about' className={({ isActive }) => isActive ? 'text-fuchsia-500 drop-shadow-[0_0_8px_rgba(232,121,249,0.6)]' : 'hover:text-fuchsia-400 hover:drop-shadow-[0_0_10px_rgba(232,121,249,0.8)] transition-all duration-300'}>About</NavLink>
                    <NavLink to='/contact' className={({ isActive }) => isActive ? 'text-fuchsia-500 drop-shadow-[0_0_8px_rgba(232,121,249,0.6)]' : 'hover:text-fuchsia-400 hover:drop-shadow-[0_0_10px_rgba(232,121,249,0.8)] transition-all duration-300'}>Contact</NavLink>

                    <NavLink to='/dashboard' className={({ isActive }) => isActive ? 'text-fuchsia-500 drop-shadow-[0_0_8px_rgba(232,121,249,0.6)]' : 'hover:text-fuchsia-400 hover:drop-shadow-[0_0_10px_rgba(232,121,249,0.8)] transition-all duration-300'}>Dashboard</NavLink>
                    {/* Educator Link: Show if user is educator or generally available */}
                    <NavLink to='/educator' className='hover:text-fuchsia-400 hover:drop-shadow-[0_0_10px_rgba(232,121,249,0.8)] transition-all duration-300'>Become an Educator</NavLink>
                </div>

                {/* Auth Actions */}
                <div className='flex items-center gap-4'>
                    <SignedOut>
                        <button className='bg-gray-900 text-white px-6 py-2.5 rounded-full font-medium border border-transparent hover:border-cyan-400 hover:text-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.6)] hover:scale-105 transition-all duration-300'>
                            <SignInButton mode='modal'>Sign In</SignInButton>
                        </button>
                    </SignedOut>
                    <SignedIn>
                        <UserButton userProfileMode='navigation' afterSignOutUrl='/' />
                    </SignedIn>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
