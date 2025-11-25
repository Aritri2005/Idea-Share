import React from "react";
import { FaPersonCirclePlus } from "react-icons/fa6";

const Top = ({ title, ideas, name }) => {
  return (
    <div className="flex items-center gap-4 p-3 bg-gray-200 rounded-xl hover:bg-gray-300">
      <div className="w-10 h-10 rounded-full bg-blue-300 flex items-center justify-center">
        <FaPersonCirclePlus size={22} />
      </div>

      <div>
        <h1 className="font-semibold text-black">{title}</h1>
        <p>{name}</p>
        <p className="text-sm text-gray-600">{ideas}</p>
      </div>
    </div>
  );
};

export default Top;
