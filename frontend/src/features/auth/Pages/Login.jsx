import React from "react";
import { useNavigate } from "react-router";
import "../../shared/form/form.scss";
import { Link } from "react-router";
 

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // login logic here

    navigate("/");
  };

  return (
    <main className="login-page">
      <div className="form-container">
        <p>Login Form :-</p>
        <div>
          <form onSubmit={handleLogin}>
            <input type="text" placeholder="Enter Username or Email" />

            <input type="password" placeholder="Enter Password" />

            <button type="submit">Login</button>
          </form>
        </div>
        <p>
            Create A new Account ? <Link to="/register">Register</Link>
        </p>
      </div>
    </main>
  );
};

export default Login;
