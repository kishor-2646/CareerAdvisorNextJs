// HeroSection.tsx
"use client"
import React from 'react';
import Link from 'next/link'; // Use 'react-router-dom' if not using Next.js

const HeroSection: React.FC = () => {
    return (
        <section className="bg-gradient-to-br from-[#0d47a1] via-[#1976d2] to-[#2196f3] w-full min-h-screen flex items-center justify-center text-white">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <span className="bg-orange-600 text-white p-4  rounded-[40px]">
                    Government of Jammu and Kashmir initiative
                </span>

                <h1 className="text-8xl md:text-7xl font-bold mb-4 mt-10">
                    Confused about what to do after <span className='text-orange-500'>10th or 12th</span>
                </h1>
                <p className="text-lg md:text-xl mb-6">
                    Explore colleges, assess your skills, and plan your future with ease.
                </p>
                <div className="flex flex-wrap justify-center gap-6 mt-8">
                    <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-lg w-64 h-32 flex flex-col items-center justify-center text-white shadow-lg">
                        <span className="text-3xl font-bold">50,000</span>
                        <span className="text-sm">Students Guided</span>
                    </div>
                    <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-lg w-64 h-32 flex flex-col items-center justify-center text-white shadow-lg">
                        <span className="text-3xl font-bold">50,000</span>
                        <span className="text-sm">Students Guided</span>
                    </div>
                    <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-lg w-64 h-32 flex flex-col items-center justify-center text-white shadow-lg">
                        <span className="text-3xl font-bold">50,000</span>
                        <span className="text-sm">Students Guided</span>
                    </div>
                </div>


                <div className="flex justify-center gap-4">
                    <Link
                        href="/signup"
                        className="bg-white text-blue-600 font-semibold px-6 py-3 rounded shadow hover:bg-gray-100 mt-10 transition"
                    >
                        Start Your Journey
                    </Link>

                </div>
            </div>
        </section>

    );
};

export default HeroSection;
