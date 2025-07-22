import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./User_profile.css";
const User_Profile = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("userData"));
  const param = useParams();
  const id = param.id;
  if (id !== user.id) {
    navigate("/Dashboard");
  }
  return (
    <div className="profilePage">
      <img className="bigImage" src={user.image} />
      <h2>{user.name}</h2>
      <p>
        {param.id}
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Profile:</strong> {user.profile}
      </p>
      <button onClick={() => navigate("/Dashboard")}>Back to Dashboard</button>
    </div>
  );
};

export default User_Profile;
