import React from "react";
import { useNavigate } from "react-router";
import "../../shared/form/form.scss";
import Login from "./Login";
import { Link } from "react-router";

const Register = () => {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    // login logic here

    navigate("/login");
  };

  return (
    <main className="login-page">
      <div className="form-container">
        <p>Register Form :-</p>
        <div>
          <form onSubmit={handleRegister}>
            <input type="text" placeholder="Enter Email" />
            <input type="text" placeholder="Enter Username" />
            <input type="password" placeholder="Enter Password" />

            <button type="submit">Register</button>
          </form>
        </div>
        <p>
          Already Registered ? <Link to="/login">Login</Link>
        </p>
      </div>
    </main>
  );
};

export default Register;
