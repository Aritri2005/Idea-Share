import React from "react";

const Card = ({ img: Icon, title, content, color }) => {
  return (
    <div className="flex flex-col rounded-2xl p-8 shadow-lg bg-white w-100 h-[240px] items-center gap-8 transform transition duration-300 hover:scale-110">
      {Icon && (
        <Icon className={`${color} transition-colors duration-300`} size={40} />
      )}

      <h1 className="text-2xl font-bold text-center">{title}</h1>
      <p className="opacity-90 text-center text-lg">{content}</p>
    </div>
  );
};

export default Card;
