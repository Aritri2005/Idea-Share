import React from "react";
import Trending from "./Trending";
import Top from "./Top";

const Content = () => {
  const trendingData = [
    { title: "Student Skill Exchange Platform", likes: "31 likes" },
    { title: "AI-powered Study Buddy", likes: "24 likes" },
    { title: "Campus Sustainabilty Project", likes: "18 likes" },
  ];

  const contributors = [
    { name: "Sarah Johnson", ideas: 24, color: "bg-blue-200" },
    { name: "Alex Chen", ideas: 18, color: "bg-green-200" },
    { name: "Priya Sharma", ideas: 15, color: "bg-purple-200" },
  ];

  return (
    <aside className=" w-1/4 flex flex-col gap-8 p-4 bg-white">
      <div>
        <h1 className="font-bold text-xl mb-3"> Trending Ideas</h1>
        <div className="flex flex-col gap-3">
          {trendingData.map((card, index) => (
            <Trending key={index} title={card.title} likes={card.likes} />
          ))}
        </div>
      </div>

      <div>
        <h1 className="font-bold text-xl mb-3 ">Top Contributors</h1>
        <div className="flex flex-col gap-4">
          {contributors.map((item, index) => (
            <Top
              key={index}
              name={item.name}
              ideas={item.ideas}
              color={item.color}
            />
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Content;
