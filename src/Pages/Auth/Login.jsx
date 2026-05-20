import React, { useState } from "react";
import { IoMdPerson } from "react-icons/io";
import { RiLockPasswordFill } from "react-icons/ri";
import "../../Styles/Login.css";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [loginDetails, setLoginDetails] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setLoginDetails((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const email = loginDetails.email.trim();
    const password = loginDetails.password.trim();

    const isValidEmail =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);

    let hasError = false;

    if (email === "") {
      setError((prev) => ({
        ...prev,
        email: "Please enter your email.",
      }));
      hasError = true;
    } else if (!isValidEmail) {
      setError((prev) => ({
        ...prev,
        email: "Invalid email address.",
      }));
      hasError = true;
    }

    if (password === "") {
      setError((prev) => ({
        ...prev,
        password: "Please enter your password.",
      }));
      hasError = true;
    } else if (password.length < 8) {
      setError((prev) => ({
        ...prev,
        password: "Password must be at least 8 characters.",
      }));
      hasError = true;
    }

    if (!hasError) {
      alert("Login successful!");
      navigate("/dashboard");
    }
  };

  return (
    <section className="login_container">
      <form className="login_holder" onSubmit={handleLogin}>
        <div className="Top_text">
          <h2>Bank Login</h2>
          <p>Secure Access to your account</p>
        </div>

        <h3>EMAIL ADDRESS</h3>
        <div className="login_input">
          <IoMdPerson className="input_icon" />
          <input
            type="text"
            name="email"
            placeholder="Enter your email"
            value={loginDetails.email}
            onChange={handleChange}
          />
        </div>
        {error.email && <p className="error_text">{error.email}</p>}

        <h3>PASSWORD</h3>
        <div className="login_input">
          <RiLockPasswordFill className="input_icon" />
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Enter your password"
            value={loginDetails.password}
            onChange={handleChange}
          />

          {showPassword ? (
            <FaRegEye
              className="eye_icon"
              onClick={() => setShowPassword(false)}
            />
          ) : (
            <FaRegEyeSlash
              className="eye_icon"
              onClick={() => setShowPassword(true)}
            />
          )}
        </div>

        {error.password && <p className="error_text">{error.password}</p>}

        <div className="rememberMe">
          <div className="checkbox">
            <input type="checkbox" />
            <p>Remember me</p>
          </div>
          <div className="forget">
            <p>Forget Password?</p>
          </div>
        </div>

        <div className="btnholder">
          <button type="submit">Login</button>

          <p>
            Don't have an account?
            <Link to="/signup" style={{ textDecoration: "none" }}>
              <span> Sign Up here</span>
            </Link>
          </p>
        </div>
      </form>
    </section>
  );
};

export default Login;
