import { useState } from "react";
import { Link } from "react-router-dom";
import { FaLightbulb, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <nav
      className="bg-[#1E3A8A] text-white px-8 py-4 h-[100px]
flex items-center justify-between sticky z-50 top-0"
    >
      <div className="flex items-center gap-3">
        <FaLightbulb className="text-3xl"></FaLightbulb>
        <h1 className="text-2xl font-bold">IdeaShare</h1>
      </div>

      <div className="hidden md:flex items-center gap-8 text-lg font-medium">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/login">LogIn</Link>
        <Link to="/signup">SignUp</Link>
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-lg hover:bg-green-700 transition shadow-md">
          <Link to="/add-idea">Add Idea</Link>
        </button>
      </div>
      <div
        className="md:hidden"
        onClick={() => {
          setOpen(!open);
        }}
      >
        {open ? <FaTimes size={26}></FaTimes> : <FaBars size={26}></FaBars>}
      </div>
      {open && (
        <div className="absolute top-[100px] right-0 bg-[#1E3A8A] w-full flex  flex-col items-center gap-6 py-6 md:hidden text-lg">
          <Link onClick={() => setOpen(false)} to="/">
            Home
          </Link>
          <Link onClick={() => setOpen(false)} to="/dashboard">
            Dashboard
          </Link>
          <Link onClick={() => setOpen(false)} to="/login">
            Login
          </Link>
          <Link onClick={() => setOpen(false)} to="/signup">
            SignUp
          </Link>

          <button
            onClick={() => setOpen(false)}
            className="bg-green-400 px-4 py-2 rounded hover:bg-green-300"
          >
            <Link to="/add-idea">Add Idea</Link>
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
