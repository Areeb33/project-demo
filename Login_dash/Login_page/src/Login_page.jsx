import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login_page.css";
// import Green_bg from '../src/assets/green_bg';
import Background from "./assets/images/background_img.jpg";
export default function Login_page() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("users"));

    if (storedUser?.email === email && storedUser?.password === password) {
      setMessage("Login successful!");
      setTimeout(() => navigate("/Dashboard"), 2500);
    }
    //  else {
    //   setMessage("Invalid credentials.");
    //   navigate("/Error_dash");
    // }
    // if (email === 'areeb@gmail.com' && password === '12345') {
    //   setMessage("Login succesful")
    //   setTimeout(() => navigate("/Dashboard"), 2500);
    // }
    else {
      setMessage("Invalid email or password");
    }
  };

  // const noAcc = () => {
  //   navigate('/Sign_up');
  // };

  return (
    <div className="firstDiv">
      {/* <img src={Green_bg}/> */}
      <div className="backgroundd">
        <div className="loginbox">
          <p className="txt">Welcome Back!</p>
          <p className="txt2"> Enter your credentials to acces your account</p>
          <form onSubmit={handleLogin}>
            <div>
              <label className="email">Email</label>
            </div>
            <input
              className="mailin"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <div>
              <label className="password">Password</label>
            </div>
            <input
              className="passin"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button className="loginbutt" type="submit">
              Login
            </button>
          </form>
          {message && <p className="para">{message}</p>}
          <p>
            ----------------------------------------Or----------------------------------------
          </p>
          <div className="signInops">
            <a href="https://www.google.com">
              <button className="gbutt">
                <img
                  style={{ height: "12px", width: "12px" }}
                  src="https://developers.google.com/identity/images/g-logo.png"
                />{" "}
                Sign in with Google
              </button>
            </a>
            <a href="https://www.apple.com">
              <button className="abutt">
                <img
                  style={{ height: "12px", width: "12px", marginTop: "5px" }}
                  src="https://static.vecteezy.com/system/resources/previews/002/520/838/original/apple-logo-black-isolated-on-transparent-background-free-vector.jpg"
                />
                Sign in with Apple
              </button>
            </a>
            <p
              style={{
                marginLeft: "40px",
                marginTop: "50px",
                fontFamily: "poppins",
              }}
            >
              Don't have an account?
              <a
                style={{ fontFamily: "poppins", color: "#0F3DDE" }}
                href="/Sign_up"
              >
                Sign Up
              </a>
            </p>
          </div>
        </div>
      </div>
      <div>
        <img src={Background} />
      </div>
    </div>
  );
}
