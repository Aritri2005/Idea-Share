import React from "react";

const Trending = ({ title, likes }) => {
  return (
    <div className="p-4 bg-gray-200 rounded-xl hover:bg-gray-300 transition transform cursor-pointer">
      <h1 className="font-semibold text-black ">{title}</h1>
      <p className="text-sm text-gray-500">{likes}</p>
    </div>
  );
};

export default Trending;
