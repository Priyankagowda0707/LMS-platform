import React, { useContext, useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { PlayCircle, Clock, Award, Star, CreditCard, Lock, CheckCircle, X, Smartphone, Globe } from 'lucide-react'
import YouTube from 'react-youtube'

const CourseDetails = () => {
    const { id } = useParams()
    const { allCourses, currency, enrollCourse, enrolledCourses } = useContext(AppContext)
    const [course, setCourse] = useState(null)
    const [isEnrolled, setIsEnrolled] = useState(false)
    const [showPaymentModal, setShowPaymentModal] = useState(false)
    const [isProcessing, setIsProcessing] = useState(false)
    const [paymentSuccess, setPaymentSuccess] = useState(false)
    const [paymentMethod, setPaymentMethod] = useState('card') // 'card', 'upi', 'netbanking'
    const [playingVideoId, setPlayingVideoId] = useState(null)

    const navigate = useNavigate()

    useEffect(() => {
        if (allCourses && allCourses.length > 0) {
            const foundCourse = allCourses.find((c) => c._id === id)
            setCourse(foundCourse)
            if (foundCourse) {
                const enrolled = enrolledCourses.some(c => c._id === foundCourse._id)
                setIsEnrolled(enrolled)
            }
        }
    }, [allCourses, id, enrolledCourses])

    const handleEnrollClick = () => {
        if (isEnrolled) {
            navigate('/dashboard')
            return;
        }

        if (course.coursePrice === 0) {
            // Free Course - Enroll Directly
            enrollCourse(course._id)
            setIsEnrolled(true)
            navigate('/dashboard')
        } else {
            // Paid Course - Show Payment
            setShowPaymentModal(true)
            setPaymentSuccess(false)
        }
    }

    const handlePayment = (e) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate API call
        setTimeout(() => {
            setIsProcessing(false);
            setPaymentSuccess(true);
            enrollCourse(course._id);
            setIsEnrolled(true);

            setTimeout(() => {
                navigate('/dashboard');
            }, 2000);
        }, 2000);
    }

    const handleChapterClick = (chapter, index) => {
        if (isEnrolled || index < 3) {
            setPlayingVideoId(chapter.videoId)
        } else {
            // alert('Please enroll to access this content.')
            setShowPaymentModal(true)
        }
    }

    if (!course) {
        return <div className='min-h-screen flex items-center justify-center'>Loading...</div>
    }

    return (
        <div className='bg-gray-50 min-h-screen py-10 px-6 relative'>
            <div className='max-w-7xl mx-auto'>
                {/* Course Header */}
                <div className='bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row'>
                    <div className='md:w-1/2 relative bg-black flex items-center justify-center min-h-[400px]'>
                        {playingVideoId ? (
                            <YouTube
                                videoId={playingVideoId}
                                opts={{
                                    width: '100%',
                                    height: '400',
                                    playerVars: {
                                        autoplay: 1,
                                    },
                                }}
                                className='w-full h-full'
                                iframeClassName='w-full h-full'
                            />
                        ) : (
                            <>
                                <img src={course.courseThumbnail} alt={course.courseTitle} className='w-full h-full object-cover absolute inset-0' />
                                <div className='absolute inset-0 bg-black/30 flex items-center justify-center group cursor-pointer' onClick={() => {
                                    // Play first video if available
                                    if (course.courseContent && course.courseContent.length > 0) {
                                        setPlayingVideoId(course.courseContent[0].videoId)
                                    }
                                }}>
                                    <PlayCircle className='w-20 h-20 text-white opacity-80 group-hover:scale-110 transition duration-300' />
                                </div>
                            </>
                        )}
                    </div>
                    <div className='md:w-1/2 p-10 flex flex-col justify-center'>
                        <span className='inline-block bg-indigo-100 text-indigo-700 font-semibold px-4 py-1 rounded-full text-sm w-fit mb-4'>{course.category}</span>
                        <h1 className='text-3xl md:text-4xl font-bold text-gray-900 mb-4'>{course.courseTitle}</h1>
                        <p className='text-gray-600 mb-6 leading-relaxed'>{course.courseDescription}</p>

                        <div className='flex items-center gap-6 mb-8 text-gray-600'>
                            <div className='flex items-center gap-2'>
                                <Star className='w-5 h-5 text-amber-500 fill-amber-500' />
                                <span className='font-bold text-gray-900'>{course.rating}</span>
                                <span>(1,234 reviews)</span>
                            </div>
                            <div className='flex items-center gap-2'>
                                <Clock className='w-5 h-5' />
                                <span>22h 30m</span>
                            </div>
                            <div className='flex items-center gap-2'>
                                <Award className='w-5 h-5' />
                                <span>Certificate</span>
                            </div>
                        </div>

                        <div className='flex items-center justify-between border-t border-gray-100 pt-8'>
                            <div>
                                <p className='text-sm text-gray-500 mb-1'>Instructor</p>
                                <div className='flex items-center gap-3'>
                                    <img src={course.educator?.imageUrl || 'https://via.placeholder.com/150'} alt="Instructor" className='w-12 h-12 rounded-full border-2 border-indigo-100' />
                                    <span className='font-bold text-gray-900'>{course.educator?.name}</span>
                                </div>
                            </div>
                            <div className='text-right'>
                                <p className='text-sm text-gray-500 mb-1'>Price</p>
                                <p className={`text-4xl font-bold ${course.coursePrice === 0 ? 'text-green-600' : 'text-indigo-600'}`}>
                                    {course.coursePrice === 0 ? 'Free' : `${currency}${course.coursePrice}`}
                                </p>
                            </div>
                        </div>

                        <div className='mt-8 flex gap-4'>
                            <button onClick={handleEnrollClick} className='flex-1 bg-indigo-600 text-white font-bold text-lg py-4 rounded-xl hover:bg-indigo-700 transition shadow-lg hover:shadow-indigo-500/30'>
                                {isEnrolled ? 'Go to Dashboard' : (course.coursePrice === 0 ? 'Enroll for Free' : 'Enroll Now')}
                            </button>
                            {/* Preview button is redundant if we allow clicking chapters, removing or repurposing */}
                        </div>
                    </div>
                </div>

                {/* Course Content Section */}
                <div className='mt-12 grid grid-cols-1 md:grid-cols-3 gap-8'>
                    <div className='md:col-span-2'>
                        <h2 className='text-2xl font-bold text-gray-900 mb-6'>Course Content</h2>
                        <div className='bg-white rounded-xl shadow-sm border border-gray-100 divide-y'>
                            {course.courseContent ? (
                                course.courseContent.map((chapter, index) => {
                                    const isLocked = !isEnrolled && index >= 3;
                                    return (
                                        <div key={index}
                                            onClick={() => handleChapterClick(chapter, index)}
                                            className={`p-5 hover:bg-gray-50 cursor-pointer transition ${isLocked ? 'opacity-75' : ''}`}>
                                            <div className='flex items-center justify-between'>
                                                <div className='flex items-center gap-4'>
                                                    <span className='text-gray-400 font-medium'>{String(index + 1).padStart(2, '0')}</span>
                                                    <div>
                                                        <h3 className='font-semibold text-gray-800'>{chapter.chapterTitle}</h3>
                                                        <p className='text-sm text-gray-500'>Video • {chapter.chapterDuration}</p>
                                                    </div>
                                                </div>
                                                {isLocked ? (
                                                    <Lock className='w-5 h-5 text-gray-400' />
                                                ) : (
                                                    <PlayCircle className='w-6 h-6 text-indigo-600' />
                                                )}
                                            </div>
                                        </div>
                                    )
                                })
                            ) : (
                                <div className="p-8 text-center text-gray-500">No course content available for preview.</div>
                            )}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className='md:col-span-1'>
                        <h2 className='text-2xl font-bold text-gray-900 mb-6'>What you'll learn</h2>
                        <div className='bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4'>
                            <div className='flex gap-3 items-start'>
                                <div className='w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-1 flex-shrink-0'>
                                    <span className='text-green-600 text-xs'>✓</span>
                                </div>
                                <p className='text-gray-600 text-sm'>Master the fundamentals and advanced concepts.</p>
                            </div>
                            <div className='flex gap-3 items-start'>
                                <div className='w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-1 flex-shrink-0'>
                                    <span className='text-green-600 text-xs'>✓</span>
                                </div>
                                <p className='text-gray-600 text-sm'>Build real-world projects for your portfolio.</p>
                            </div>
                            <div className='flex gap-3 items-start'>
                                <div className='w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-1 flex-shrink-0'>
                                    <span className='text-green-600 text-xs'>✓</span>
                                </div>
                                <p className='text-gray-600 text-sm'>Get certified and job-ready skills.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Payment Modal */}
            {showPaymentModal && (
                <div className='fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm'>
                    <div className='bg-white rounded-2xl shadow-2xl w-full max-w-lg p-0 relative animate-in fade-in zoom-in duration-300 overflow-hidden'>
                        {/* Modal Header */}
                        <div className='bg-gray-50 p-6 border-b flex justify-between items-center'>
                            <h2 className='text-xl font-bold text-gray-900'>Secure Checkout</h2>
                            <button onClick={() => setShowPaymentModal(false)} className='text-gray-400 hover:text-gray-600'>
                                <X className='w-6 h-6' />
                            </button>
                        </div>

                        <div className='p-6'>
                            {paymentSuccess ? (
                                <div className='text-center py-8'>
                                    <CheckCircle className='w-20 h-20 text-green-500 mx-auto mb-4 animate-bounce' />
                                    <h3 className='text-2xl font-bold text-gray-900'>Payment Successful!</h3>
                                    <p className='text-gray-500 mt-2'>Welcome to the course.</p>
                                    <p className='text-sm text-gray-400 mt-4'>Redirecting to your dashboard...</p>
                                </div>
                            ) : (
                                <div className='flex flex-col gap-6'>
                                    <div className='flex justify-between items-center bg-indigo-50 p-4 rounded-xl border border-indigo-100'>
                                        <div>
                                            <p className='text-sm text-indigo-600 font-bold uppercase tracking-wide'>Order Total</p>
                                            <p className='font-bold text-2xl text-gray-900'>{currency}{course.coursePrice}</p>
                                        </div>
                                        <div className='text-right'>
                                            <span className='bg-white px-3 py-1 rounded text-xs font-bold border text-gray-500'>COURSE</span>
                                        </div>
                                    </div>

                                    <div className='space-y-4'>
                                        <p className='font-semibold text-gray-900'>Select Payment Method</p>

                                        <div className='grid grid-cols-3 gap-3 mb-4'>
                                            <button
                                                onClick={() => setPaymentMethod('card')}
                                                className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition ${paymentMethod === 'card' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 hover:border-gray-300'}`}
                                            >
                                                <CreditCard className='w-6 h-6 mb-2' />
                                                <span className='text-xs font-bold'>Card</span>
                                            </button>
                                            <button
                                                onClick={() => setPaymentMethod('upi')}
                                                className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition ${paymentMethod === 'upi' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 hover:border-gray-300'}`}
                                            >
                                                <Smartphone className='w-6 h-6 mb-2' />
                                                <span className='text-xs font-bold'>UPI</span>
                                            </button>
                                            <button
                                                onClick={() => setPaymentMethod('netbanking')}
                                                className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition ${paymentMethod === 'netbanking' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 hover:border-gray-300'}`}
                                            >
                                                <Globe className='w-6 h-6 mb-2' />
                                                <span className='text-xs font-bold'>Net Banking</span>
                                            </button>
                                        </div>

                                        {paymentMethod === 'card' && (
                                            <form onSubmit={handlePayment} className='space-y-4 animate-in slide-in-from-right duration-300'>
                                                <div>
                                                    <input required type="text" placeholder="Card Number" className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-indigo-500' />
                                                </div>
                                                <div className='grid grid-cols-2 gap-4'>
                                                    <input required type="text" placeholder="MM/YY" className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-indigo-500' />
                                                    <input required type="text" placeholder="CVC" className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-indigo-500' />
                                                </div>
                                                <button disabled={isProcessing} className='w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg mt-2'>
                                                    {isProcessing ? 'Processing...' : `Pay ${currency}${course.coursePrice}`}
                                                </button>
                                            </form>
                                        )}

                                        {paymentMethod === 'upi' && (
                                            <div className='space-y-4 animate-in slide-in-from-right duration-300'>
                                                <div className='text-center p-4 border-2 border-dashed border-gray-200 rounded-xl'>
                                                    <p className='text-sm text-gray-500 mb-4'>Scan QR Code with any UPI App</p>
                                                    <div className='w-32 h-32 bg-gray-200 mx-auto rounded-lg flex items-center justify-center text-gray-400 text-xs'>QR CODE</div>
                                                </div>
                                                <div className='relative'>
                                                    <div className='absolute inset-0 flex items-center'>
                                                        <div className='w-full border-t border-gray-200'></div>
                                                    </div>
                                                    <div className='relative flex justify-center text-sm'>
                                                        <span className='px-2 bg-white text-gray-500'>Or enter UPI ID</span>
                                                    </div>
                                                </div>
                                                <input type="text" placeholder="example@upi" className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-indigo-500' />
                                                <button onClick={handlePayment} disabled={isProcessing} className='w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg'>
                                                    {isProcessing ? 'Processing...' : `Verify & Pay ${currency}${course.coursePrice}`}
                                                </button>
                                                <div className='flex justify-center gap-4 mt-2 opacity-60 grayscale'>
                                                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/UPI-Logo-vector.svg/1280px-UPI-Logo-vector.svg.png" className='h-4' alt="" />
                                                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/768px-Google_%22G%22_logo.svg.png" className='h-4' alt="" />
                                                    <img src="https://download.logo.wine/logo/PhonePe/PhonePe-Logo.wine.png" className='h-4' alt="" />
                                                </div>
                                            </div>
                                        )}

                                        {paymentMethod === 'netbanking' && (
                                            <div className='space-y-4 animate-in slide-in-from-right duration-300'>
                                                <select className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-indigo-500 bg-white'>
                                                    <option>Select Bank</option>
                                                    <option>State Bank of India</option>
                                                    <option>HDFC Bank</option>
                                                    <option>ICICI Bank</option>
                                                    <option>Axis Bank</option>
                                                </select>
                                                <button onClick={handlePayment} disabled={isProcessing} className='w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg'>
                                                    {isProcessing ? 'Processing...' : `Proceed to Pay ${currency}${course.coursePrice}`}
                                                </button>
                                            </div>
                                        )}

                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default CourseDetails
