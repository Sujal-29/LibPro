import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./styles/LoginModal.css";
import eyeIcon from "./eye.svg";
import closeEyeIcon from "./close eye.svg";

const LoginModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login"); // Modes: login, register, forgot, reset
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // State to toggle password visibility for each password input
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const generateUserId = () => {
    return 'user_' + Math.random().toString(36).substr(2, 9);
  };

  const storeUserData = (userData) => {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    users.push(userData);
    localStorage.setItem('users', JSON.stringify(users));
  };

  const validatePassword = (pwd) => {
    const minLength = 8;
    const specialCharRegex = /[!@#$%^&*(),.?":{}|<>]/;
    if (pwd.length < minLength) {
      return "Password must be at least 8 characters long.";
    }
    if (!specialCharRegex.test(pwd)) {
      return "Password must include at least one special character.";
    }
    return "";
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find((u) => u.email === email);
    if (!user) {
      setError("Account not found. Please register first.");
      return;
    }
    if (user.password !== password) {
      setError("Invalid email or password");
      return;
    }
    localStorage.setItem('loggedInUser', JSON.stringify(user));
    alert("Login successful!");
    onClose();
    navigate('/dashboard');
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setPasswordError("");
    setError("");
    const pwdError = validatePassword(password);
    if (pwdError) {
      setPasswordError(pwdError);
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    const userId = generateUserId();
    const userData = { id: userId, name, email, password };
    storeUserData(userData);
    alert("Registration successful!");
    setMode("login");
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find((u) => u.email === email);
    if (user) {
      alert("Password reset link sent to your email.");
      setMode("reset");
    } else {
      setError("Email not found");
    }
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex((u) => u.email === email);
    if (userIndex !== -1) {
      users[userIndex].password = newPassword;
      localStorage.setItem('users', JSON.stringify(users));
      alert("Password reset successful!");
      setMode("login");
    } else {
      setError("Email not found");
    }
  };

  const stopPropagation = (e) => e.stopPropagation();

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={stopPropagation}>
        <button className="close-modal-btn" onClick={onClose}>X</button>
             
        {mode === "login" && (
          <>
            <h2>Welcome Back!</h2>
            <div className="login-logo" role="img" aria-label="logo">📚</div>
            <form className="login-form" onSubmit={handleLogin}>
              <label>Email Address</label>
              <input type="email" placeholder="name@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <label>Password</label>
              <div className="password-container">
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  required 
                />
                <img 
                  src={showPassword ? closeEyeIcon : eyeIcon} 
                  alt="Toggle Password Visibility" 
                  className="eye-icon" 
                  onClick={() => setShowPassword(!showPassword)} 
                />
              </div>
              {error && <p className="error-message">{error}</p>}
              <div className="remember-forgot">
                <div>
                  <input type="checkbox" id="remember" />
                  <label htmlFor="remember"> Remember me</label>
                </div>
                <a href="#" onClick={() => setMode("forgot")}>Forgot password?</a>
              </div>
              <button type="submit" className="modal-login-btn">Login</button>
              <div className="register-link">
                <p>Don’t have an account? <a href="#" onClick={() => setMode("register")}>Register</a></p>
              </div>
              </form>
            </>
        )}

        {mode === "register" && (
          <>
            <h2>Create an Account</h2>
            <div className="login-logo" role="img" aria-label="logo">📚</div>
            <form className="login-form" onSubmit={handleRegister}>
              <label>Name</label>
              <input type="text" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} required />
              <label>Email Address</label>
              <input type="email" placeholder="name@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <label>Password</label>
              <div className={"password-container " + (passwordError ? "input-error" : "")}>
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  required 
                />
                <img 
                  src={showPassword ? closeEyeIcon : eyeIcon} 
                  alt="Toggle Password Visibility" 
                  className="eye-icon" 
                  onClick={() => setShowPassword(!showPassword)} 
                />
              </div>
              {passwordError && <p className="error-message">{passwordError}</p>}
              <label>Confirm Password</label>
              <div className="password-container">
                <input 
                  type={showConfirmPassword ? "text" : "password"} 
                  placeholder="Confirm Password" 
                  value={confirmPassword} 
                  onChange={(e) => setConfirmPassword(e.target.value)} 
                  required 
                />
                <img 
                  src={showConfirmPassword ? closeEyeIcon : eyeIcon} 
                  alt="Toggle Password Visibility" 
                  className="eye-icon" 
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)} 
                />
              </div>
              {error && <p className="error-message">{error}</p>}
              <button type="submit" className="modal-login-btn">Register</button>
              <div className="register-link">
                <p>Already have an account? <a href="#" onClick={() => setMode("login")}>Login</a></p>
              </div>
              </form>
            </>
        )}

        {mode === "forgot" && (
          <>
            <h2>Forgot Password</h2>
            <div className="login-logo" role="img" aria-label="logo">📚</div>
            <form className="login-form" onSubmit={handleForgotPassword}>
              <label>Email Address</label>
              <input type="email" placeholder="name@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <button type="submit" className="modal-login-btn">Send Reset Link</button>
              <div className="register-link">
                <p>Remember your password? <a href="#" onClick={() => setMode("login")}>Login</a></p>
              </div>
              {error && <p className="error-message">{error}</p>}
            </form>
          </>
        )}

        {mode === "reset" && (
          <>
            <h2>Reset Password</h2>
            <div className="login-logo" role="img" aria-label="logo">📚</div>
            <form className="login-form" onSubmit={handleResetPassword}>
              <label>New Password</label>
              <div className="password-container">
                <input 
                  type={showNewPassword ? "text" : "password"} 
                  placeholder="New Password" 
                  value={newPassword} 
                  onChange={(e) => setNewPassword(e.target.value)} 
                  required 
                />
                <img 
                  src={showNewPassword ? closeEyeIcon : eyeIcon} 
                  alt="Toggle Password Visibility" 
                  className="eye-icon" 
                  onClick={() => setShowNewPassword(!showNewPassword)} 
                />
              </div>
              <label>Confirm New Password</label>
              <div className="password-container">
                <input 
                  type={showConfirmPassword ? "text" : "password"} 
                  placeholder="Confirm New Password" 
                  value={confirmPassword} 
                  onChange={(e) => setConfirmPassword(e.target.value)} 
                  required 
                />
                <img 
                  src={showConfirmPassword ? closeEyeIcon : eyeIcon} 
                  alt="Toggle Password Visibility" 
                  className="eye-icon" 
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)} 
                />
              </div>
              <button type="submit" className="modal-login-btn">Reset Password</button>
              <div className="register-link">
                <p>Go back to <a href="#" onClick={() => setMode("login")}>Login</a></p>
              </div>
              {error && <p className="error-message">{error}</p>}
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default LoginModal;

