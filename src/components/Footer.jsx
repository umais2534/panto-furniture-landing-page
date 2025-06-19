import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
const Footer = () => {
    const fullText = "YourCompany is dedicated to providing the best quality products to enhance your home and lifestyle. We combine style and comfort to transform your living spaces into modern sanctuaries.";
    const [displayedText, setDisplayedText] = useState('');
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (index < fullText.length) {
            const timeout = setTimeout(() => {
                setDisplayedText((prev) => prev + fullText.charAt(index));
                setIndex(index + 1);
            }, 50);
            return () => clearTimeout(timeout);
        } else {
            const timeout = setTimeout(() => {
                setDisplayedText('');
                setIndex(0);
            }, 2000);
            return () => clearTimeout(timeout);
        }
    }, [index]);

    return (

        <>
            <style>{`
        @keyframes gradientShift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        .animate-gradient {
          background-size: 300% 300%;
          animation: gradientShift 10s ease infinite;
        }
      `}</style>

            <footer className="relative overflow-hidden text-black dark:text-white pt-20 mt-5 pb-5">
                <div className="absolute inset-0 z-0 animate-gradient bg-gradient-to-r from-pink-500 via-black to-blue-500 opacity-20 blur-3xl" />

                <div className="section-container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 px-8 relative z-10">

                    <div className="md:col-span-2">
                        <motion.h2
                            className="text-2xl font-bold mb-4 inline-block"
                            animate={{
                                x: [0, 20, 0, -20, 0],
                            }}
                            transition={{
                                duration: 6,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                        >
                            Panto
                        </motion.h2>
                        <p className="md:mr-12 typing-cursor">
                            {displayedText}
                        </p>
                    </div>

                    <div>
                        <h3 className="text-xl font-semibold mb-4 text-[#E58411]">Services</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-primary transition">Email Marketing</a></li>
                            <li><a href="#" className="hover:text-primary transition">Campaigns</a></li>
                            <li><a href="#" className="hover:text-primary transition">Branding</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-4 text-[#E58411]">Furniture</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="hover:text-primary transition">Beds</a></li>
                            <li><a href="#" className="hover:text-primary transition">Chair</a></li>
                            <li><a href="#" className="hover:text-primary transition">All</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-4 text-[#E58411]">Follow Us</h3>
                        <div className="flex flex-col space-y-2">
                            <a href="https://web.facebook.com/malik.umais.972337/" className="flex items-center space-x-2 hover:text-primary transition">
                                <FaFacebookF /> <span>Facebook</span>
                            </a>
                            <a href="#" className="flex items-center space-x-2 hover:text-primary transition">
                                <FaTwitter /> <span>Twitter</span>
                            </a>
                            <a href="#" className="flex items-center space-x-2 hover:text-primary transition">
                                <FaInstagram /> <span>Instagram</span>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="mt-12 section-container flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 text-left relative z-10 border-t border-gray-300 pt-4">
                    <p className="text-[#1E2833] dark:text-white">Copyright © 2021.</p>
                    <p className="flex gap-4">
                        <Link to="/">Terms & Conditions</Link>
                        <Link to="/">Privacy Policy</Link>
                    </p>
                </div>
            </footer>
        </>
    );
};
export default Footer;
