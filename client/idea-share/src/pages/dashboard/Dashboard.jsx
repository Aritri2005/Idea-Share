import React from "react";
import Sidebar from "./Sidebar";
import Main from "./Main";
import Content from "./Content";
const Dashboard = () => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row gap-40 bg-gray-100">
      <Sidebar></Sidebar>
      <Main></Main>
      <Content></Content>
    </div>
  );
};

export default Dashboard;
