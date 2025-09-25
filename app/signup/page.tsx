"use client";
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation"; // Import router

const districts = [
  "Anantnag","Bandipora","Baramulla","Budgam","Doda","Ganderbal","Jammu",
  "Kargil","Kathua","Kishtwar","Kulgam","Kupwara","Leh","Poonch","Pulwama",
  "Rajouri","Ramban","Reasi","Samba","Shopian","Srinagar","Udhampur",
];

const streams = ["Science", "Commerce", "Arts", "Vocational", "Other"];
const genders = ["Male", "Female", "Other"];

const Signup: React.FC = () => {
  const router = useRouter(); // Initialize router

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard"); // Navigate to home after signup
  };
  return (
    <section className="bg-gradient-to-br from-[#0d47a1] via-[#1976d2] to-[#2196f3] w-full min-h-screen flex items-center justify-center text-gray-900 relative overflow-hidden">
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 w-full max-w-3xl mx-auto px-6 py-10 bg-white rounded-2xl shadow-xl overflow-y-auto max-h-[90vh]">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-6">
          Create Your Account
        </h2>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Full Name"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
            <input
              type="text"
              placeholder="Username"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="email"
              placeholder="Email Address"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
            <input
              type="tel"
              placeholder="Mobile Number"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="password"
              placeholder="Create Password"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
            <input
              type="password"
              placeholder="Confirm Password"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="date"
              placeholder="Date of Birth"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
            <select className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition">
              <option value="">Select Gender</option>
              {genders.map((gender) => (
                <option key={gender} value={gender}>
                  {gender}
                </option>
              ))}
            </select>
          </div>

          <select className="px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition">
            <option value="">Select District</option>
            {districts.map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>

          <select className="px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition">
            <option value="">Select Academic Stream</option>
            {streams.map((stream) => (
              <option key={stream} value={stream}>
                {stream}
              </option>
            ))}
          </select>

          {/* Create Account Button */}
          <button
            type="submit"
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-full transition shadow-lg"
          >
            Create Account
          </button>
        </form>

        <p className="text-gray-700 text-sm text-center mt-4">
          Already have an account?{" "}
          <Link href="/signin" className="text-blue-600 hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Signup;
