import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux"; 
import { toast } from "react-toastify";
import bcrypt from 'bcryptjs';
import {login} from "../redux/actions/userActions";
import './Auth.css'
import '../App.css'
const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user"); 
  const [error, setError] = useState(""); 
  
  const dispatch=useDispatch();
  const navigate = useNavigate();

  const checkEmailExists = async (emailValue) => {
  try {
    const response = await fetch("http://localhost:3001/users");
    const users = await response.json();
    return users.some(u => u.email === emailValue);
  } catch (err) {
    console.error(err);
    return false;
  }
};

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(""); 

    const emailExists = await checkEmailExists(email);
    if (emailExists) {
      setError("Email already in use");
      toast.error("Email already in use");
      return;
    }

    try {
      const hashPass = await bcrypt.hash(password, 10);

      const response = await fetch("http://localhost:3001/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          email, 
          password: hashPass, 
          role: role 
        }),
      });

      if (response.ok) {
        const data = await response.json();
        dispatch(login(data)); 
        navigate("/success");
        toast.success("Registration successful!");
      } else {
        const errorData = await response.json().catch(() => ({}));
        setError(errorData.error || "Registration failed");
        toast.error("Registration failed");
      }
    } catch (err) {
      console.error(err);
      setError("Server unavailable");
      toast.error("Server unavailable");
    }
  };

return (
  <div className="auth-container">
    <form className="auth-card" onSubmit={handleRegister}>
      
      <h1>Registration</h1>

      {error && <p className="error">{error}</p>}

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

    

      <button type="submit">Create Account</button>

      <p className="auth-link">
        Already have an account? <span onClick={()=>navigate("/login")}>Log in</span>
      </p>

    </form>
  </div>
);
};

export default Register;