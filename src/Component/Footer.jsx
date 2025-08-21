import React, { useState } from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = () => {
        console.log('Form submitted:', formData);
        // Handle form submission here
        alert('Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <footer className="relative bg-cover bg-center px-8 py-16" 
            style={{
                backgroundImage: "url('../../images/more/13.jpg')",
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}>
            {/* Overlay to make content more readable */}
            <div className="absolute inset-0 "></div>
            
            <div className="relative z-10 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Left Section */}
                    <div className="space-y-8">
                        {/* Logo and Brand */}
                        <div className="flex items-center space-x-3">
                            <div>
                                <img className='h-24' src="../../images/more/logo1.png" alt="" />
                                <h2 className="text-5xl font-bold text-gray-700 font-serif">
                                    Espresso Emporium
                                </h2>
                            </div>
                        </div>

                        {/* Description */}
                        <p className="text-gray-700 leading-relaxed text-lg max-w-md">
                            Always ready to be your friend. Come & Contact with us to share your 
                            memorable moments, to share with your best companion.
                        </p>

                        {/* Social Media Icons */}
                        <div className="flex space-x-4">
                            <div className="w-12 h-12text-gray-700 rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors cursor-pointer shadow-md">
                                <Facebook className="w-6 h-6 text-gray-700" />
                            </div>
                            <div className="w-12 h-12text-gray-700 rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors cursor-pointer shadow-md">
                                <Twitter className="w-6 h-6 text-gray-700" />
                            </div>
                            <div className="w-12 h-12text-gray-700 rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors cursor-pointer shadow-md">
                                <Instagram className="w-6 h-6 text-gray-700" />
                            </div>
                            <div className="w-12 h-12 text-gray-700 rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors cursor-pointer shadow-md">
                                <Linkedin className="w-6 h-6 text-gray-700" />
                            </div>
                        </div>

                        {/* Get in Touch Section */}
                        <div className="space-y-6">
                            <h3 className="text-3xl font-bold text-gray-700 font-serif">
                                Get in Touch
                            </h3>
                            
                            <div className="space-y-4">
                                <div className="flex items-center space-x-3 text-gray-700">
                                    <Phone className="w-5 h-5" />
                                    <span className="text-lg">+88 01533 333 333</span>
                                </div>
                                <div className="flex items-center space-x-3 text-gray-700">
                                    <Mail className="w-5 h-5" />
                                    <span className="text-lg">info@gmail.com</span>
                                </div>
                                <div className="flex items-start space-x-3 text-gray-700">
                                    <MapPin className="w-5 h-5 mt-1" />
                                    <span className="text-lg">72, Wall street, King Road, Dhaka</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Section - Contact Form */}
                    <div className="space-y-6">
                        <h3 className="text-3xl font-bold text-gray-700 font-serif">
                            Connect with Us
                        </h3>
                        
                        <div className="space-y-4">
                            <div>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 rounded-lg border bg-white/70 backdrop-blur-sm text-gray-700 text-gray-600 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                                />
                            </div>
                            
                            <div>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 rounded-lg border  bg-white/70 backdrop-blur-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
                                />
                            </div>
                            
                            <div>
                                <textarea
                                    name="message"
                                    placeholder="Message"
                                    rows="6"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 rounded-lg border  bg-white/70 backdrop-blur-sm ttext-gray-700 focus:outline-none text-gray-700 focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all resize-none"
                                />
                            </div>
                            
                            <button
                                onClick={handleSubmit}
                                className="px-8 py-3 bg-transparent border-2 text-gray-700 font-semibold rounded-full hover:bg-amber-800 hover:text-white transition-all duration-300 shadow-md hover:shadow-lg"
                            >
                                Send Message
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;