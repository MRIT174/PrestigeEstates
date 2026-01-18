"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { postUser } from "@/actions/server/auth";
import { signIn } from "next-auth/react";
import Swal from "sweetalert2";
import Link from "next/link";

export const RegisterForm = () => {
  const router = useRouter();
  const params = useSearchParams();
  const callbackUrl = params.get("callbackUrl") || "/";

  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await postUser(form);
    if (!result.acknowledged) {
      Swal.fire("Error", result.error || "Something went wrong", "error");
      return;
    }

    const loginRes = await signIn("credentials", {
      email: form.email,
      password: form.password,
      redirect: false,
    });

    if (loginRes.ok) {
      Swal.fire("Success", "Registered successfully", "success");
      router.push(callbackUrl);
    } else {
      Swal.fire("Error", loginRes.error || "Login failed", "error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="card w-full max-w-sm shadow-xl bg-base-100">
        <div className="card-body">
          <h2 className="text-2xl font-bold text-center">Create Account</h2>
          <form onSubmit={handleSubmit} className="space-y-3">
            <input type="text" name="name" placeholder="Full Name" className="input input-bordered w-full" onChange={handleChange} required />
            <input type="email" name="email" placeholder="Email" className="input input-bordered w-full" onChange={handleChange} required />
            <input type="password" name="password" placeholder="Password" className="input input-bordered w-full" onChange={handleChange} required />
            <button type="submit" className="btn btn-primary w-full">Register</button>
          </form>
          <p className="text-center text-sm mt-4">
            Already have an account? <Link href="/login" className="link link-primary">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};
