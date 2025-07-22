import React from "react";
import "./Dashboard.css";
import { useNavigate } from "react-router";

export const Dashboard_component = () => {
  const users = [
    {
      name: "John Doe",
      email: "john.doe@example.com",
      profile: "Admin",
      image: "https://randomuser.me/api/portraits/men/1.jpg",
      id: 1,
    },
    {
      name: "Jane Smith",
      email: "jane.smith@example.com",
      profile: "Editor",
      image: "https://randomuser.me/api/portraits/women/2.jpg",
      id: 2,
    },
    {
      name: "Alice Johnson",
      email: "alice.johnson@example.com",
      profile: "Contributor",
      image: "https://randomuser.me/api/portraits/women/3.jpg",
      id: 3,
    },
    {
      name: "Bob Brown",
      email: "bob.brown@example.com",
      profile: "Subscriber",
      image: "https://randomuser.me/api/portraits/men/4.jpg",
      id: 4,
    },
    {
      name: "Emily Davis",
      email: "emily.davis@example.com",
      profile: "Moderator",
      image: "https://randomuser.me/api/portraits/women/5.jpg",
      id: 5,
    },
    {
      name: "Michael Wilson",
      email: "michael.wilson@example.com",
      profile: "Admin",
      image: "https://randomuser.me/api/portraits/men/6.jpg",
      id: 6,
    },
    {
      name: "Sarah Thompson",
      email: "sarah.thompson@example.com",
      profile: "Editor",
      image: "https://randomuser.me/api/portraits/women/7.jpg",
      id: 7,
    },
    {
      name: "Chris Martin",
      email: "chris.martin@example.com",
      profile: "Contributor",
      image: "https://randomuser.me/api/portraits/men/8.jpg",
      id: 8,
    },
    {
      name: "Jessica Lee",
      email: "jessica.lee@example.com",
      profile: "Subscriber",
      image: "https://randomuser.me/api/portraits/women/9.jpg",
      id: 9,
    },
    {
      name: "Daniel Garcia",
      email: "daniel.garcia@example.com",
      profile: "Moderator",
      image: "https://randomuser.me/api/portraits/men/10.jpg",
      id: 10,
    },
    {
      name: "Laura Martinez",
      email: "laura.martinez@example.com",
      profile: "Admin",
      image: "https://randomuser.me/api/portraits/women/11.jpg",
      id: 11,
    },
    {
      name: "James Rodriguez",
      email: "james.rodriguez@example.com",
      profile: "Editor",
      image: "https://randomuser.me/api/portraits/men/12.jpg",
      id: 12,
    },
    {
      name: "Karen Lewis",
      email: "karen.lewis@example.com",
      profile: "Contributor",
      image: "https://randomuser.me/api/portraits/women/13.jpg",
      id: 13,
    },
    {
      name: "Kevin Walker",
      email: "kevin.walker@example.com",
      profile: "Subscriber",
      image: "https://randomuser.me/api/portraits/men/14.jpg",
      id: 14,
    },
  ];
  const navigate = useNavigate();

  const handleCardClick = (user, id) => {
    localStorage.setItem("userData", JSON.stringify(user));
    navigate(`/Dashboard/${id}`);
  };

  return (
    <>
      <div className="cardContainer">
        {users.map((user, index) => (
          <div
            key={index}
            className="userCard"
            onClick={() => handleCardClick(user, user.id)}
          >
            <img className="profilePicture" src={user.image} />
            <p>{user.name}</p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Profile:</strong> {user.profile}
            </p>
          </div>
        ))}
      </div>
    </>
  );
};
