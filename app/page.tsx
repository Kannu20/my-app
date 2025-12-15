"use client";

import { useState } from "react";
import { userSchema } from "@/schemas/user.schema";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
  });

  const [errors, setErrors] = useState<any>({});
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setErrors({});
    setServerError("");
    setSuccess("");

    const parsed = userSchema.safeParse({
      ...form,
      age: Number(form.age),
    });

    // ❌ Frontend validation
    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors);
      return;
    }

    // ✅ Backend call
    const res = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
    });

    const data = await res.json();

    if (!res.ok) {
      setServerError("Backend validation failed");
    } else {
      setSuccess("Registration completed successfully");
      setForm({ name: "", email: "", password: "", age: "" });
    }
  };

  return (
    <div className="register-wrapper">
      <div className="register-card">
        <h2>Create Account</h2>
        <p className="subtitle">Fill the form to register</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="input-group">
            <label>Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />
            {errors.name && <span className="error">{errors.name[0]}</span>}
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
            {errors.email && <span className="error">{errors.email[0]}</span>}
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
            />
            {errors.password && (
              <span className="error">{errors.password[0]}</span>
            )}
          </div>

          <div className="input-group">
            <label>Age</label>
            <input
              name="age"
              value={form.age}
              onChange={handleChange}
              placeholder="18+ only"
            />
            {errors.age && <span className="error">{errors.age[0]}</span>}
          </div>

          <button type="submit">Register</button>
        </form>

        {serverError && <p className="error center">{serverError}</p>}
        {success && <p className="success center">{success}</p>}
      </div>
    </div>
  );
}
