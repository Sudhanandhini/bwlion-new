// src/pages/Contact.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Contact() {
    const [formData, setFormData] = useState({
        firstName: '',
        secondName: '',
        email: '',
        mobile: '',
        subject: '',
        message: ''
    });
    const [loading, setLoading] = useState(false);
    const [notification, setNotification] = useState({ show: false, message: '', type: '' });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setNotification({ show: false, message: '', type: '' });

        try {
            const response = await fetch('http://localhost:5000/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (data.success) {
                setNotification({
                    show: true,
                    message: data.message,
                    type: 'success'
                });
                // Reset form
                setFormData({
                    firstName: '',
                    secondName: '',
                    email: '',
                    mobile: '',
                    subject: '',
                    message: ''
                });
            } else {
                setNotification({
                    show: true,
                    message: data.message,
                    type: 'error'
                });
            }
        } catch (error) {
            setNotification({
                show: true,
                message: 'Failed to send message. Please try again.',
                type: 'error'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full bg-white">
            {/* 1️⃣ Breadcrumb Section */}
            <div className="w-full bg-white py-6 px-4 ">
                <div className="max-w-6xl mx-auto">
                    <h1 className="text-3xl font-bold text-gray-800">Contact Us</h1>
                    <div className="flex items-center text-sm mt-2">
                        <Link to="/" className="text-blue-600 hover:underline">
                            Home
                        </Link>
                        <span className="mx-2 text-gray-400">{">"}</span>
                        <span className="text-green-600 font-medium">Contact Us</span>
                    </div>
                </div>
            </div>

            <div className=" py-12 px-4 sm:px-8 md:px-16">
                {/* Heading */}
                <div className="text-black mb-8 text-center md:text-left">
                    <h2 className="text-3xl font-bold mb-2">Get in Touch</h2>
                    <p className="text-lg max-w-2xl">
                        Many ways to get in touch with Us!
                    </p>
                    <p className="max-w-2xl">
                        It seems that you are here for a wonderful cause and we ensure that
                        wish is respected. Here are different means to contact us.
                    </p>
                </div>

                {/* Notification */}
                {notification.show && (
                    <div className={`mb-4 p-4 rounded ${
                        notification.type === 'success' 
                            ? 'bg-green-100 text-green-800 border border-green-400' 
                            : 'bg-red-100 text-red-800 border border-red-400'
                    }`}>
                        {notification.message}
                    </div>
                )}

                {/* Card */}
                <div className="bg-white shadow-lg rounded-md overflow-hidden grid grid-cols-1 md:grid-cols-3">
                    {/* Left Form (2/3) */}
                    <div className="col-span-2 p-6">
                        <h3 className="font-semibold text-lg mb-4">
                            Allow us to get back to us!
                        </h3>

                        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                            {/* Row 1 */}
                            <input
                                type="text"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
                                placeholder="First Name"
                                className="border border-blue-900 p-2 rounded w-full"
                                required
                            />
                            <input
                                type="text"
                                name="secondName"
                                value={formData.secondName}
                                onChange={handleChange}
                                placeholder="Second Name"
                                className="border border-blue-900 p-2 rounded w-full"
                            />

                            {/* Row 2 */}
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="E-Mail"
                                className="border border-blue-900 p-2 rounded w-full"
                                required
                            />
                            <input
                                type="tel"
                                name="mobile"
                                value={formData.mobile}
                                onChange={handleChange}
                                placeholder="Mobile Number"
                                className="border border-blue-900 p-2 rounded w-full"
                                required
                            />

                            {/* Subject full width */}
                            <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="Subject"
                                className="border border-blue-900 p-2 rounded w-full col-span-2"
                                required
                            />

                            {/* Message full width */}
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Message"
                                rows="4"
                                className="border border-blue-900 p-2 rounded w-full col-span-2"
                                required
                            ></textarea>

                            {/* Submit button */}
                            <div className="col-span-2 flex justify-center mt-2">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="bg-blue-900 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                                >
                                    {loading ? 'Sending...' : 'Submit'}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Right Contact Info (1/3) */}
                    <div className="bg-blue-900 text-white p-6">
                        <h3 className="font-bold text-lg mb-4">Contact Information</h3>

                        <div className="space-y-4 text-sm">
                            <div>
                                <p className="font-semibold">Drop by to our Eye Bank:</p>
                                <p>
                                    #5, Lions Eye Hospital Road (off JC Road)
                                    <br />
                                    Bangalore 560 002, Karnataka, India
                                </p>
                            </div>

                            <div>
                                <p className="font-semibold">Give us a call at:</p>
                                <p>+91-97405 56666</p>
                            </div>

                            <div>
                                <p className="font-semibold">Drop us a mail:</p>
                                <p>ebmanager@bwlionseyehospital.org</p>
                                <p>eyebank@bwlionseyehospital.org</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}
