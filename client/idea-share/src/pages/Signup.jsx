import React from "react";
import { FaLightbulb } from "react-icons/fa6";
import { Link } from "react-router-dom";
const Signup = () => {
  return (
    <div className="h-screen w-full flex bg-gray-100">
      <div className="hidden md:flex w-1/2 flex-col items-center justify-center gap-10 bg-blue-600 text-white p-10">
        <FaLightbulb size={40}></FaLightbulb>
        <p className="text-xl font-semibold">
          Every big idea starts with a small step.
        </p>
        <p className="opacity-90 text-xl">
          Join our community of innovative students and share your ideas with
          the world.
        </p>
      </div>
      <div className="w-full md:w-1/2 flex justify-center items-center px-4">
        <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6 flex flex-col gap-4">
          <h1 className="text-center font-bold text-2xl">Create Account</h1>
          <p className="text-gray-600 text-center text-xl">
            Sign up to start sharing your ideas
          </p>
          <form className="flex flex-col gap-3 font-medium">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="abc123@gmail.com"
              className="border border-black p-2 rounded-xl focus:border-blue-600 focus:outline-none"
            />
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter Your Password"
              className="border border-black p-2 rounded-xl focus:border-blue-600 focus:outline-none"
            />
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm your password"
              className="border border-black p-2 rounded-xl focus:border-blue-600 focus:outline-none"
            />
            <button className="bg-green-600  text-white py-3 mt-2 rounded-xl hover:bg-green-500 transition">
              Sign Up
            </button>
          </form>
          <p className="text-center mt-3">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 font-semibold underline">
              Login Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
