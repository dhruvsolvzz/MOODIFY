import React, { useState } from "react";
import { useNavigate, Link } from "react-router";
import "../../shared/form/form.scss";
import { useAuth } from "../hooks/useAuth";

const Register = () => {
  const navigate = useNavigate();

  const { loading, handleRegister } = useAuth();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      await handleRegister({
        username,
        email,
        password,
      });

      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <main className="login-page">
      <div className="form-container">
        <p>Register Form :-</p>

        <form onSubmit={onSubmitHandler}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Loading..." : "Register"}
          </button>
        </form>

        <p>
          Already Registered ? <Link to="/login">Login</Link>
        </p>
      </div>
    </main>
  );
};

export default Register;