import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../../components/ui/AuthCard.jsx";
import TextInput from "../../components/ui/TextInput.jsx";
import PasswordInput from "../../components/ui/PasswordInput.jsx";
import Button from "../../components/ui/Button.jsx";
import { validateEmail } from "../../utils/Validation.jsx";

export default function Login() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  function handleChange(e) {
    const { id, value } = e.target;
    setForm((f) => ({ ...f, [id]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    const emailErr = validateEmail(form.email);
    if (emailErr) errs.email = emailErr;
    if (!form.password) errs.password = "Password is required";
    setErrors(errs);

    if (Object.keys(errs).length === 0) {
      const raw = localStorage.getItem("aruba_demo_user");
      const user = raw ? JSON.parse(raw) : null;
      if (user && user.email === form.email && user.password === form.password) {
        setMessage("Login successful. Redirecting…");
        setTimeout(() => nav("/dashboard"), 500);
      } else {
        setMessage("Invalid credentials or user not found.");
      }
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <AuthCard
        title="Welcome back"
        subtitle="Log in to continue"
        footer={
          <span>
            New here?{" "}
            <Link to="/signup" className="text-orange-600 hover:underline">Create an account</Link>
          </span>
        }
      >
        <form className="space-y-4" onSubmit={handleSubmit} noValidate>
          <TextInput id="email" label="Email" type="email" placeholder="you@company.com" value={form.email} onChange={handleChange} error={errors.email} />
          <PasswordInput id="password" label="Password" value={form.password} onChange={handleChange} error={errors.password} />
          {message && <p className="text-sm text-zinc-700">{message}</p>}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-zinc-700">
              <input type="checkbox" className="h-4 w-4 rounded border-zinc-300" />
              Remember me
            </label>
            <Link to="#" className="text-sm text-orange-600 hover:underline">Forgot password?</Link>
          </div>
          <Button type="submit" className="w-full">Log in</Button>
        </form>
      </AuthCard>
    </main>
  );
}