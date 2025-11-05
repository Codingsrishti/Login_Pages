import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../../components/ui/AuthCard.jsx";
import TextInput from "../../components/ui/TextInput.jsx";
import PasswordInput from "../../components/ui/PasswordInput.jsx";
import Button from "../../components/ui/Button.jsx";
import { validateEmail, validatePassword } from "../../utils/Validation.jsx";

export default function Signup() {
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { id, value } = e.target;
    setForm((f) => ({ ...f, [id]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    const emailErr = validateEmail(form.email);
    const pwErr = validatePassword(form.password);
    if (!form.name) errs.name = "Name is required";
    if (emailErr) errs.email = emailErr;
    if (pwErr) errs.password = pwErr;
    if (form.password !== form.confirm) errs.confirm = "Passwords do not match";

    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      localStorage.setItem(
        "aruba_demo_user",
        JSON.stringify({ name: form.name, email: form.email, password: form.password })
      );
      nav("/login");
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <AuthCard
        title="Create your account"
        subtitle="Sign up with your email and a strong password"
        footer={
          <span>
            Already have an account?{" "}
            <Link to="/login" className="text-orange-600 hover:underline">Log in</Link>
          </span>
        }
      >
        <form className="space-y-4" onSubmit={handleSubmit} noValidate>
          <TextInput id="name" label="Full name" placeholder="Jane Doe" value={form.name} onChange={handleChange} error={errors.name} />
          <TextInput id="email" label="Email" type="email" placeholder="jane@company.com" value={form.email} onChange={handleChange} error={errors.email} />
          <PasswordInput id="password" label="Password" value={form.password} onChange={handleChange} error={errors.password} />
          <PasswordInput id="confirm" label="Confirm password" value={form.confirm} onChange={handleChange} error={errors.confirm} />
          <Button type="submit" className="w-full">Create account</Button>
        </form>
      </AuthCard>
    </main>
  );
}