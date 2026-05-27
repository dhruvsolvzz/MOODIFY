import React, { useState } from "react";
import { useNavigate, Link } from "react-router";
import "../../shared/form/form.scss";
import { useAuth } from "../hooks/useAuth";

const Login = () => {
  const navigate = useNavigate();

  const { loading, handleLogin } = useAuth();

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      await handleLogin({ username, email, password });

      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <main className="login-page">
      <div className="form-container">
        <p>Login Form :-</p>

        <div>
          <form onSubmit={onSubmitHandler}>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="text"
              placeholder="Enter  Email"
            />
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              type="text"
              placeholder="Enter Username "
            />

            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Enter Password"
            />

            <button type="submit" disabled={loading}>
              {loading ? "Loading..." : "Login"}
            </button>
          </form>
        </div>

        <p>
          Create A new Account ?{" "}
          <Link to="/register">Register</Link>
        </p>
      </div>
    </main>
  );
};

export default Login;