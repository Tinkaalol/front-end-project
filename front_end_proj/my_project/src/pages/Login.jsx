import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import bcrypt from 'bcryptjs'; 
import {login} from "../redux/actions/userActions";
import './Auth.css';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  

  const dispatch=useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
  

    try {
      const response = await fetch("http://localhost:3001/users");
      const users = await response.json();

      const user = users.find(u => u.email === email);

      if (user) {
        const isMatch = await bcrypt.compare(password, user.password);

        if (isMatch) {
          localStorage.setItem("currentUser",JSON.stringify(user));
          dispatch(login(user)); 
          toast.success("Login successful!");
          if(user.role === "admin"){
            navigate("/admin/movies");
          }else{
            navigate("/home");
          }
          
        } else {
          toast.error("Incorrect password");
        }
      } else {
        toast.error("User not found");
      }
    } catch (err) {
      console.error(err);
      toast.error("Server error");
    }
  };

  return (
  <div className="auth-container">
    <form className="auth-card" onSubmit={handleLogin}>

      <h1>Login</h1>

      <label>Email:</label>
      <input 
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <label>Password:</label>
      <input 
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">Log In</button>

      <p className="auth-link">
        <span onClick={()=>navigate("/register")}>Create an account</span>
      </p>

    </form>
  </div>
);
};

export default Login;