import React from "react";
import Title from "./components/Title";
import TopLeaderboard from "./components/TopLeaderboard";
import TalentInformation from "./components/TalentInformation";

const Dashboard = () => {
  return (
    <>
      <div className="container">
        <div className="w-[100%] p-[50px]">
          <Title />
          <TalentInformation />
          <TopLeaderboard />
        </div>
      </div>
    </>
  );
};

export default Dashboard;
