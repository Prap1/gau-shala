import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const ContactUs = () => {
    return (
        <div className="pt-32 pb-16 min-h-screen">
            <div className="container">
                <h1 className="heading-lg">Contact Us</h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="flex flex-col gap-8">
                        <p className="text-lg text-text-light mb-4">
                            We'd love to hear from you. Whether you want to volunteer, donate, or simply learn more about our cause, please reach out to us using the information below.
                        </p>

                        <div className="bg-white rounded-2xl shadow-sm p-6 flex items-start gap-4">
                            <div className="bg-primary/10 p-4 rounded-full text-primary">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-text-dark mb-2">Our Location</h3>
                                <p className="text-text-light">
                                    Shree Jalaram Gau Seva Trust, <br />
                                    [Your Address Line 1], <br />
                                    [City, State, Zip Code]
                                </p>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm p-6 flex items-start gap-4">
                            <div className="bg-primary/10 p-4 rounded-full text-primary">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-text-dark mb-2">Phone Number</h3>
                                <p className="text-text-light">+91 XXXXX XXXXX</p>
                                <p className="text-text-light">+91 XXXXX XXXXX</p>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm p-6 flex items-start gap-4">
                            <div className="bg-primary/10 p-4 rounded-full text-primary">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-text-dark mb-2">Email Address</h3>
                                <p className="text-text-light">info@shreejalaramgauseva.org</p>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white rounded-2xl shadow-md p-8">
                        <h2 className="text-2xl font-bold text-text-dark mb-6">Send us a Message</h2>
                        <form className="flex flex-col gap-4">
                            <div>
                                <label className="block text-sm font-medium text-text-dark mb-1">Full Name</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                    placeholder="Enter your name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-text-dark mb-1">Email Address</label>
                                <input
                                    type="email"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                    placeholder="Enter your email"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-text-dark mb-1">Subject</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                                    placeholder="How can we help?"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-text-dark mb-1">Message</label>
                                <textarea
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all h-32 resize-none"
                                    placeholder="Your message here..."
                                ></textarea>
                            </div>
                            <button className="bg-primary text-white font-bold py-3 rounded-lg shadow-md hover:bg-primary-hover transition-colors mt-2">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;
