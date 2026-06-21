import "./Login.css";
import { useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import { LOGIN_API } from "../../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const onSubmitForm = async (e) => {
    e.preventDefault();

    setError("");

    try {
      const response = await axios.post(LOGIN_API, {
        email,
        password,
      });

      const token = response.data.data.token;

      Cookies.set("jwt_token", token, {
        expires: 7,
      });

      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message || "Login Failed"
      );
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="brand">Go Business</h1>

        <p className="tagline">
          Sign in to open your referral dashboard.
        </p>

        <form onSubmit={onSubmitForm}>
          <div className="input-group">
            <label htmlFor="email">Email</label>

            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <p className="error-message">{error}</p>}

          <button type="submit">Sign In</button>
        </form>
      </div>
    </div>
  );
}

export default Login;