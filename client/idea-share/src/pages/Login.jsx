import React from "react";
import { Link } from "react-router-dom";
import { FaLightbulb } from "react-icons/fa";

const Login = () => {
  return (
    <div className="h-screen w-full flex bg-gray-100">
      <div className="hidden md:flex w-1/2 bg-blue-600 text-white items-center flex-col justify-center gap-10">
        <FaLightbulb size={40} />
        <p className="text-xl font-semibold ">
          Every big idea starts with a small step.
        </p>
        <p className="opacity-90 text-xl">
          Join our community of innovative students and share your ideas with
          the world.
        </p>
      </div>

      <div className="w-full md:w-1/2 flex justify-center items-center px-4">
        <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6 flex flex-col gap-4">
          <h1 className="text-center font-bold text-2xl">Welcome Back</h1>
          <p className="text-center text-gray-600 text-xl">
            Login to continue sharing ideas
          </p>

          <form className="flex flex-col gap-3 font-medium">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="abc123@gmail.com"
              className="border p-2 rounded-xl focus:border-blue-600 focus:outline-none"
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="border p-2 rounded-xl focus:outline-none focus:border-blue-600"
            />

            <button className="bg-blue-600 rounded-xl text-white py-3 mt-2 hover:bg-blue-500 transition">
              Login
            </button>
          </form>

          <p className="text-center mt-2">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-blue-600 font-semibold underline"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
