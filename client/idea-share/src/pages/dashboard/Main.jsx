import React from "react";
import Card from "./Card";

const Main = () => {
  const ideas = [
    {
      user: "Sarah Johnson",
      date: "Feb 25, 2025",
      title: "AI Powered Study Buddy",
      description:
        "A smart application that organizes study materials and creates personalized quizzes.",
      tags: ["AI", "Education", "Productivity"],
      likes: 24,
      comments: 2,
    },
    {
      user: "Aritri Saha",
      date: "Feb 26, 2025",
      title: "Peer-to-Peer Learning Hub",
      description:
        "A platform where students can exchange knowledge and host mini classes.",
      tags: ["Social", "Education"],
      likes: 14,
      comments: 5,
    },
  ];

  return (
    <main className="p-6 flex flex-col gap-5 ">
      <header>
        <h1 className="text-3xl font-bold">Welcome back</h1>
        <p className="text-gray-600">Explore ideas from fellow students</p>
      </header>

      <section className="grid grid-cols-1 gap-5">
        {ideas.map((item, index) => (
          <Card key={index} {...item} />
        ))}
      </section>
    </main>
  );
};

export default Main;
