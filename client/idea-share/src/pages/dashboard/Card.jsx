import React from "react";
import { FaHeart } from "react-icons/fa";
import { FaMessage } from "react-icons/fa6";

const Card = ({ user, date, title, description, tags, likes, comments }) => {
  return (
    <article className="bg-white w-full border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-200  max-w-2xl mx-auto">
      <header className="mb-4">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-1">
          {title}
        </h2>
        <div className="text-xs sm:text-sm text-gray-500 mt-1 flex justify-between">
          <p>{user}</p>
          <p>{date}</p>
        </div>
      </header>

      <p className="text-gray-700 leading-relaxed text-sm sm:text-base mb-4">
        {description}
      </p>

      <footer className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4">
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex gap-5 text-gray-600 text-sm">
          <button className="flex items-center gap-2 hover:text-red-500 transition">
            <FaHeart /> <span>{likes}</span>
          </button>

          <button className="flex items-center gap-2 hover:text-blue-600 transition">
            <FaMessage /> <span>{comments}</span>
          </button>
        </div>
      </footer>
    </article>
  );
};

export default Card;
