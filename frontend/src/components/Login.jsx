import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    axios.post("http://localhost:7000/userlog", {
      username,
      password
    })
    .then((res) => {
      alert("Login successful ");
     navigate("/test");
    
    })
    .catch((err) => {
     alert("Invalid credentials ");
      console.log(err);
    });
  };

  return (
    <>
    <form onSubmit={handleLogin} className="form">
      <div className="login-card">
        <h1>Login</h1>

        <input type="text" placeholder="username" onChange={(e) => setName(e.target.value)} required /><br /><br />

        <input type="password" placeholder="password" onChange={(e) => setPassword(e.target.value)} required /><br /><br />

        <button type="submit" className="submit-btn">Login</button>
        
      </div>
    </form>

    </>
  );
}

export default Login;