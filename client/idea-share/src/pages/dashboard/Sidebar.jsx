import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars } from "react-icons/fa";

const Sidebar = ({ filterMyIdeas }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-blue-600 text-white">
        <h1 className="text-xl font-bold">IdeaShare</h1>
        <FaBars
          className="text-2xl cursor-pointer"
          onClick={() => setOpen(true)}
        />
      </div>

      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 lg:hidden"
          onClick={() => setOpen(false)}
        ></div>
      )}

      <aside
        className={`
          fixed lg:static top-0 left-0
          bg-blue-200 min-h-screen p-6 w-64
          transform ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
          transition-transform duration-300 
        `}
      >
        <button
          onClick={() => setOpen(false)}
          className="lg:hidden mb-4 p-1 bg-blue-500 text-white rounded"
        >
          Close
        </button>

        <nav className="flex flex-col gap-4">
          <button
            className="p-2 rounded bg-blue-500 hover:bg-blue-400 transition text-xl text-white"
            onClick={() => {
              filterMyIdeas(false);
              setOpen(false);
            }}
          >
            All Ideas
          </button>

          <button
            className="p-2 rounded hover:bg-blue-300 transition text-xl"
            onClick={() => {
              filterMyIdeas(true);
              setOpen(false);
            }}
          >
            My Ideas
          </button>

          <Link
            to="/add-item"
            onClick={() => setOpen(false)}
            className="text-xl p-2 rounded hover:bg-blue-300 transition text-center"
          >
            + Add New
          </Link>

          <Link
            to="/profile"
            onClick={() => setOpen(false)}
            className="text-xl p-2 rounded hover:bg-blue-300 transition text-center"
          >
            Profile
          </Link>

          <Link
            to="/signup"
            onClick={() => setOpen(false)}
            className="text-xl p-2 text-red-600 rounded hover:bg-blue-300 transition text-center"
          >
            Logout
          </Link>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
