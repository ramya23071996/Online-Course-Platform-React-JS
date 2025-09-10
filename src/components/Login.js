import React, { useContext } from "react";
import { useForm } from "../hooks/useForm";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

export function Login() {
  const [form, handleChange] = useForm({ name: "", email: "" });
  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setUser({ name: form.name, email: form.email });
    navigate("/"); // Redirect to home after login
    document.title = `Welcome, ${form.name}`;
  };

  return (
    <form onSubmit={handleLogin}>
      <div>
        <label>Name:</label>
        <input name="name" value={form.name} onChange={handleChange} required />
      </div>
      <div>
        <label>Email:</label>
        <input name="email" type="email" value={form.email} onChange={handleChange} required />
      </div>
      <button type="submit">Login</button>
    </form>
  );
}
