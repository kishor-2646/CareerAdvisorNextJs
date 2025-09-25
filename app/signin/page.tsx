"use client";
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation"; // Import router

const Signin: React.FC = () => {
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Add authentication logic here (API call)
    // If login successful, navigate to dashboard
    router.push("/dashboard"); 
  };

  return (
    <section className="bg-gradient-to-br from-[#0d47a1] via-[#1976d2] to-[#2196f3] w-full min-h-screen flex items-center justify-center text-gray-900 relative overflow-hidden">
      {/* Decorative blurred circles */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

      {/* Sign In Form Container */}
      <div className="relative z-10 w-full max-w-md mx-auto px-6 py-12 bg-white rounded-2xl shadow-xl">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-6">
          Sign In
        </h2>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            className="px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
          <input
            type="password"
            placeholder="Password"
            className="px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />

          <button
            type="submit"
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-full transition shadow-lg"
          >
            Sign In
          </button>
        </form>

        <p className="text-gray-700 text-sm text-center mt-4">
          Dont have an account?{" "}
          <Link href="/signup" className="text-blue-600 hover:underline">
            Create Account
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Signin;
