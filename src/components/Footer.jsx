import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImage from '../assets/logo.jpg'; // Reusing logo
import qrImage from '../assets/qr.jpg'; // Import custom QR code

const Footer = () => {
    return (
        <footer className="bg-[#111111] text-white pt-16 pb-8 border-t-4 border-primary">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* About Column (Leftmost - optional but good for balance) */}
                    <div>
                        <div className="flex items-center gap-3 mb-6">
                            <img src={logoImage} alt="Logo" className="w-12 h-12 rounded-full hidden" />
                            <div>
                                <h3 className="text-xl font-bold text-primary">શ્રી જલારામ ગૌ સેવા ટ્રસ્ટ</h3>
                                <p className="text-xs text-gray-400">ગાંધીનગર</p>
                            </div>
                        </div>
                        <p className="text-sm text-gray-400 leading-relaxed mb-6">
                            Dedicated to the rescue, treatment, and lifelong care of injured, sick, and abandoned cows. Your support helps us provide them with a safe haven.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center hover:bg-blue-700 transition">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-pink-600 flex items-center justify-center hover:bg-pink-700 transition">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-black border border-gray-700 flex items-center justify-center hover:bg-gray-800 transition">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center hover:bg-red-700 transition">
                                <Youtube size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 border-l-4 border-primary pl-3">Quick Links</h3>
                        <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-gray-400">
                            <Link to="/" className="hover:text-primary transition flex items-center gap-2"><span className="text-primary">»</span> Home</Link>
                            <Link to="/about" className="hover:text-primary transition flex items-center gap-2"><span className="text-primary">»</span> About Us</Link>
                            <Link to="/gallery" className="hover:text-primary transition flex items-center gap-2"><span className="text-primary">»</span> Gallery</Link>
                            <Link to="/blog" className="hover:text-primary transition flex items-center gap-2"><span className="text-primary">»</span> Blog</Link>
                            <Link to="/contact" className="hover:text-primary transition flex items-center gap-2"><span className="text-primary">»</span> Contact Us</Link>
                            <Link to="#" className="hover:text-primary transition flex items-center gap-2"><span className="text-primary">»</span> Terms & condition</Link>
                            <Link to="#" className="hover:text-primary transition flex items-center gap-2"><span className="text-primary">»</span> Privacy Policy</Link>
                            <Link to="#" className="hover:text-primary transition flex items-center gap-2"><span className="text-primary">»</span> Refund Policy</Link>
                            <Link to="#" className="hover:text-primary transition flex items-center gap-2"><span className="text-primary">»</span> Disclaimer</Link>
                        </div>
                    </div>

                    {/* Contact Us */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 border-l-4 border-primary pl-3">Contact Us</h3>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li className="flex items-start gap-3">
                                <span className="mt-1 text-primary">📍</span>
                                <a href="https://maps.app.goo.gl/PsLTxw8yGjWSSgE96?g_st=com.google.maps.preview.copy" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition">
                                    Shree Jalaram Gau Seva Trust<br />Gandhinagar
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="text-primary">📜</span>
                                <span>Reg. No: A/ 994/Gandhinagar</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="text-primary">💳</span>
                                <span>PAN: ABITS0639N</span>
                            </li>
                        </ul>
                    </div>

                    {/* Bank Details */}
                    <div >
                        <h3 className="text-lg font-bold mb-6 border-l-4 border-primary pl-3">Bank Details</h3>
                        <div className="bg-gray-900 p-4 rounded-lg text-sm text-gray-300 mb-4 border border-gray-800">
                            <p className="mb-1"><span className="text-gray-500">Name:</span> Shree Jalaram Gau Seva Trust</p>
                            <p className="mb-1"><span className="text-gray-500">Bank:</span> Kotak Mahindra Bank</p>
                            <p className="mb-1"><span className="text-gray-500">A/C No.:</span> 4549577313</p>
                            <p className="mb-1"><span className="text-gray-500">IFSC Code:</span> KKBK0000879</p>
                            <p className="mb-1"><span className="text-gray-500">Branch:</span> Gandhinagar</p>
                            <p className="mt-2 font-semibold text-primary"><span className="text-gray-500">UPI:</span> jalaramgauseva@kotak</p>
                        </div>
                        {/* QR Code */}
                        <div className="w-32 h-32 bg-white rounded-lg p-2 mx-auto lg:mx-0 flex flex-col items-center justify-center overflow-hidden">
                            <img src={qrImage} alt="Donate QR" className="w-full h-full object-cover rounded-md" />
                        </div>
                    </div>

                </div>

                {/* Copyright */}
                <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center">
                    <p>© {new Date().getFullYear()} Shree Jalaram Gau Seva Trust. All Rights Reserved.</p>

                </div>
            </div>

            {/* Scroll to top button placeholder (Optional) */}
            <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="fixed bottom-6 right-24 z-50 bg-primary text-white p-3 rounded-md shadow-lg hover:bg-primary-hover transition hidden md:block"
            >
                ↑
            </button>
        </footer>
    );
};

export default Footer;
