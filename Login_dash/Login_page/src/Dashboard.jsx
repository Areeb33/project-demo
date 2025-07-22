import React from "react";
import "./Dashboard.css";
import { Dashboard_component } from "./Dashboard_component";

const Dashboard = () => {
  return (
    <div className="Main">
      <div className="loginDetails">
        <p className="p">logindetails</p>
      </div>
      <div className="allComps">
        <Dashboard_component />
      </div>
    </div>
  );
};

export default Dashboard;
