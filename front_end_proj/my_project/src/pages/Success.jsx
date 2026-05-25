import { useNavigate } from "react-router-dom";
import './Success.css';

const Success = () => {
  const navigate = useNavigate();

  return (
    <div className="success-wrapper">
      <div className="success-container">
        </div>

        <h1 className="success-title">Registration Successful!</h1>

        <p className="success-subtitle">
          Welcome to our platform! Your account has been created successfully.
        </p>

        <button className="success-button" onClick={() => navigate("/home")}>
          Go to Home
        </button>
      </div>
  );
};

export default Success; 