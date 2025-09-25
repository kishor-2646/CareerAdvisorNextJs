"use client";
import React from 'react';
import Link from 'next/link';
import { FaBookOpen, FaUniversity, FaGraduationCap } from 'react-icons/fa'; // Icons
import Navbar from '@/components/Navbar';

const HeroSection: React.FC = () => {
    return (
    
        <section className="relative bg-gradient-to-br from-[#0d47a1] via-[#1976d2] to-[#2196f3] w-full min-h-screen flex flex-col items-center justify-center text-white py-16 overflow-hidden">
           <Navbar />
           
            {/* Enhanced decorative background elements */}
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-indigo-500/20 rounded-full blur-2xl animate-pulse"></div>
            <div className="absolute bottom-1/3 right-1/3 w-48 h-48 bg-cyan-400/20 rounded-full blur-2xl animate-pulse"></div>

            {/* Floating particles */}
            <div className="absolute top-1/4 right-1/4 w-4 h-4 bg-white/30 rounded-full animate-float"></div>
            <div className="absolute bottom-1/4 left-1/4 w-3 h-3 bg-white/40 rounded-full animate-float animation-delay-1000"></div>
            <div className="absolute top-1/3 left-1/3 w-2 h-2 bg-white/50 rounded-full animate-float animation-delay-2000"></div>

            <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
                {/* Enhanced header with underline decoration */}
                <div className="mb-8 mt-20">
                    <h1 className="text-5xl md:text-6xl font-bold mb-4 text-white drop-shadow-lg">
                        Your Personalized Dashboard
                    </h1>
                    <div className="w-32 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto rounded-full"></div>
                </div>

                <p className="text-lg md:text-xl text-gray-100 mb-12 max-w-2xl mx-auto">
                    Explore tailored streams, courses, and colleges based on your interests and skills.
                </p>

                {/* Recommended Section with icon */}
                <div className="text-left mb-8 flex items-center">
                    <div className="w-1 h-8 bg-gradient-to-b from-yellow-400 to-orange-500 mr-3 rounded-full"></div>
                    <h2 className="text-3xl font-semibold">Recommended for You</h2>
                </div>

                {/* First Row - Enhanced 3 Boxes */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12">
                    <Link href="/streams">
                        <div className="bg-blue backdrop-blur-lg border text-orange-700 border-white/20 rounded-2xl flex flex-col items-center justify-center text-white shadow-xl hover:scale-105 hover:bg-white/20 hover:shadow-2xl transition-all duration-300 cursor-pointer h-80 group relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <div className="relative z-10 flex flex-col items-center">
                                <div className="w-16 h-16 rounded-full bg-orange-500/20 flex items-center justify-center mb-4 group-hover:bg-orange-500/30 transition-colors duration-300">
                                    <FaBookOpen size={36} className="text-orange-400" />
                                </div>
                                <span className="text-xl font-semibold mb-1">Stream</span>
                                <span className="text-2xl font-bold">Science</span>
                                <div className="mt-4 w-12 h-1 bg-orange-400 rounded-full opacity-70"></div>
                            </div>
                        </div>
                    </Link>

                    <Link href="/courses">
                        <div className="bg-blue backdrop-blur-lg border border-white/20 rounded-2xl flex flex-col items-center justify-center text-white shadow-xl hover:scale-105 hover:bg-white/20 hover:shadow-2xl transition-all duration-300 cursor-pointer h-80 group relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <div className="relative z-10 flex flex-col items-center">
                                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4 group-hover:bg-green-500/30 transition-colors duration-300">
                                    <FaGraduationCap size={36} className="text-green-400" />
                                </div>
                                <span className="text-xl font-semibold mb-1">Course</span>
                                <span className="text-2xl font-bold">B.Tech (CSE)</span>
                                <div className="mt-4 w-12 h-1 bg-green-400 rounded-full opacity-70"></div>
                            </div>
                        </div>
                    </Link>

                    <Link href="/colleges">
                        <div className="bg-blue backdrop-blur-lg border border-white/20 rounded-2xl flex flex-col items-center justify-center text-white shadow-xl hover:scale-105 hover:bg-white/20 hover:shadow-2xl transition-all duration-300 cursor-pointer h-80 group relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <div className="relative z-10 flex flex-col items-center">
                                <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center mb-4 group-hover:bg-blue-500/30 transition-colors duration-300">
                                    <FaUniversity size={36} className="text-blue-400" />
                                </div>
                                <span className="text-xl font-semibold mb-1">College</span>
                                <span className="text-2xl font-bold">IIT Jammu</span>
                                <div className="mt-4 w-12 h-1 bg-blue-400 rounded-full opacity-70"></div>
                            </div>
                        </div>
                    </Link>
                </div>

                {/* Second Row - Enhanced 5 Boxes */}
                <div className="mb-8 flex items-center">
                    <div className="w-1 h-8 bg-gradient-to-b from-yellow-400 to-orange-500 mr-3 rounded-full"></div>
                    <h2 className="text-3xl font-semibold">Explore More Features</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {["Streams & Careers", "College Directory", "Take Assessment(According to interest)", "Find Matches", "Mentorship & Counselling"].map((item, index) => (
                        <Link href={`/streams/${item.toLowerCase()}`} key={item}>
                            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl flex flex-col items-center justify-center text-white shadow-lg hover:scale-105 hover:bg-white/20 hover:shadow-xl transition-all duration-300 cursor-pointer h-72 group relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="relative z-10 flex flex-col items-center">
                                    <div className="w-14 h-14 rounded-full bg-purple-500/20 flex items-center justify-center mb-3 group-hover:bg-purple-500/30 transition-colors duration-300">
                                        <FaBookOpen size={28} className="text-yellow-400" />
                                    </div>
                                    <span className="text-lg font-semibold mb-1">Stream</span>
                                    <span className="text-xl font-bold">{item}</span>
                                    <div className="mt-3 w-10 h-1 bg-yellow-400 rounded-full opacity-70"></div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Call to action button */}
                <div className="mt-12">
                    <button className="px-8 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 font-bold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                        View All Recommendations
                    </button>
                </div>
            </div>

            {/* Bottom wave decoration */}
            <div className="absolute bottom-0 left-0 w-full">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-16 md:h-24">
                    <path fill="#ffffff" fillOpacity="0.1" d="M0,64L48,80C96,96,192,128,288,128C384,128,480,96,576,85.3C672,75,768,85,864,90.7C960,96,1056,96,1152,90.7C1248,85,1344,75,1392,69.3L1440,64L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
                </svg>
            </div>
        </section>
    );
};

export default HeroSection;
