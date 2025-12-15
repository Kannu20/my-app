"use client";

import { useState } from "react";
import { userSchema } from "../../schemas/user.schema";


export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
  });

  const [errors, setErrors] = useState<any>({});
  const [serverError, setServerError] = useState("");

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setErrors({});
    setServerError("");

    const parsed = userSchema.safeParse({
      ...form,
      age: Number(form.age),
    });

    if (!parsed.success) {
      setErrors(parsed.error.flatten().fieldErrors);
      return;
    }

    // Frontend validation passed → call API
    const res = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
    });

    const data = await res.json();

    if (!res.ok) {
      setServerError(JSON.stringify(data.errors));
    } else {
      alert("Registration Successful");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" onChange={handleChange} />
      {errors.name && <p>{errors.name[0]}</p>}

      <input name="email" placeholder="Email" onChange={handleChange} />
      {errors.email && <p>{errors.email[0]}</p>}

      <input name="password" type="password" placeholder="Password" onChange={handleChange} />
      {errors.password && <p>{errors.password[0]}</p>}

      <input name="age" placeholder="Age" onChange={handleChange} />
      {errors.age && <p>{errors.age[0]}</p>}

      <button type="submit">Register</button>

      {serverError && <p>{serverError}</p>}
    </form>
  );
}
