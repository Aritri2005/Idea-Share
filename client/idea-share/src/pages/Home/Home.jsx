import React from "react";
import hero from "../../assets/Hero.png";
import Card from "./Card";
import { FaRegLightbulb, FaUsers, FaRocket } from "react-icons/fa";

const Home = () => {
  const data = [
    {
      img: FaRegLightbulb,
      title: "Share Ideas",
      content: "Post your creative ideas and get feedback from peers",
      color: "text-yellow-300",
    },
    {
      img: FaUsers,
      title: "Collaborate",
      content: "Connect with like-minded students and build together",
      color: "text-blue-600",
    },
    {
      img: FaRocket,
      title: "Grow",
      content: "Learn from others and improve your problem-solving skills",
      color: "text-red-500",
    },
  ];

  return (
    <div className="w-full bg-gradient-to-b from-white to-blue-200">
      <div className="min-h-screen w-full flex flex-col md:flex-row justify-center items-center  px-6 ">
        <div className="flex flex-col gap-10 md:w-1/2 md:ml-[70px] text-center md:text-left mt-10 md:mt-0">
          <h1 className="text-4xl md:text-6xl font-bold text-[#1E3A8A]">
            Turn Your Ideas Into Reality
          </h1>

          <p className="text-xl md:text-3xl opacity-80">
            Share, Learn and Build Together
          </p>

          <div className="flex justify-center md:justify-start">
            <button className="bg-green-600 text-white px-5 py-3 rounded-lg text-lg hover:bg-green-700 transition shadow-md">
              Get Started
            </button>
          </div>
        </div>

        <div className="md:w-1/2 flex justify-center items-center mt-10 md:mt-0">
          <img
            src={hero}
            alt="Idea Sharing"
            className="w-64 sm:w-80 md:w-100 bg-no-repeat rounded-[999px] shadow-lg shadow-gray-300/90"
          />
        </div>
      </div>

      <div className="w-full flex flex-wrap justify-center p-10 gap-15 ">
        {data.map((card, index) => (
          <Card
            key={index}
            img={card.img}
            title={card.title}
            content={card.content}
            color={card.color}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
