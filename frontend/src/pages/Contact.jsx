import React from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'

const Contact = () => {
    return (
        <div className='max-w-6xl mx-auto px-6 py-20'>
            <div className='text-center mb-16'>
                <h1 className='text-4xl font-bold text-gray-900 mb-4'>Get in Touch</h1>
                <p className='text-gray-600'>Have questions? We'd love to hear from you.</p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-16'>
                {/* Contact Info */}
                <div>
                    <h2 className='text-2xl font-bold text-gray-800 mb-6'>Contact Information</h2>
                    <div className='space-y-6'>
                        <div className='flex items-start gap-4'>
                            <div className='w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0'>
                                <Mail className='w-6 h-6 text-indigo-600' />
                            </div>
                            <div>
                                <h3 className='font-semibold text-gray-900'>Email Us</h3>
                                <p className='text-gray-600'>support@learnsphere.com</p>
                                <p className='text-gray-600'>partners@learnsphere.com</p>
                            </div>
                        </div>

                        <div className='flex items-start gap-4'>
                            <div className='w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0'>
                                <Phone className='w-6 h-6 text-indigo-600' />
                            </div>
                            <div>
                                <h3 className='font-semibold text-gray-900'>Call Us</h3>
                                <p className='text-gray-600'>+1 (555) 123-4567</p>
                                <p className='text-gray-600'>Mon-Fri from 8am to 5pm</p>
                            </div>
                        </div>

                        <div className='flex items-start gap-4'>
                            <div className='w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0'>
                                <MapPin className='w-6 h-6 text-indigo-600' />
                            </div>
                            <div>
                                <h3 className='font-semibold text-gray-900'>Visit Us</h3>
                                <p className='text-gray-600'>123 Education Lane</p>
                                <p className='text-gray-600'>Tech City, TC 90210</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Form */}
                <div className='bg-gray-50 p-8 rounded-2xl'>
                    <form className='space-y-6'>
                        <div className='grid grid-cols-2 gap-4'>
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-2'>First Name</label>
                                <input type='text' className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-indigo-500' placeholder='John' />
                            </div>
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-2'>Last Name</label>
                                <input type='text' className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-indigo-500' placeholder='Doe' />
                            </div>
                        </div>
                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>Email Address</label>
                            <input type='email' className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-indigo-500' placeholder='john@example.com' />
                        </div>
                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>Message</label>
                            <textarea className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-indigo-500 h-32' placeholder='How can we help you?'></textarea>
                        </div>
                        <button className='w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition'>Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Contact
