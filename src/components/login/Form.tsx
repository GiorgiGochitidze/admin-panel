"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

type AuthType = {
  authType: string;
};

const Form = ({ authType }: AuthType) => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const endpoint =
      authType === "signIn" ? "/api/auth/signIn" : "/api/auth/signUp";

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message ?? "Something went wrong");
      }

      setMessage(data.message);

      setTimeout(() => {
        setMessage("");
        router.push("/dashboard");
      }, 1200);
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="w-75 mt-15 h-auto flex flex-col items-start max-xss:w-full!"
    >
      <h2 className="font-bold text-2xl mx-auto mb-5">
        {authType === "signIn"
          ? "Welcome Back!"
          : "Hello, Sign Up To Continue!"}
      </h2>

      <label htmlFor="email">Email address</label>
      <input
        type="email"
        name="email"
        id="email"
        placeholder="example@gmail.com"
        className="bg-[#F1F1F1] w-full rounded px-2.5 py-3 mt-2 outline-none"
      />

      <label htmlFor="password" className="mt-2.5">
        Password
      </label>
      <div className="w-full h-auto relative mt-2">
        {showPassword ? (
          <FaEye
            size={25}
            className="absolute top-[50%] transform-[translateY(-50%)] right-2.5 hover:cursor-pointer"
            onClick={() => setShowPassword(!showPassword)}
          />
        ) : (
          <FaEyeSlash
            size={25}
            className="absolute top-[50%] transform-[translateY(-50%)] right-2.5 hover:cursor-pointer"
            onClick={() => setShowPassword(!showPassword)}
          />
        )}
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          id="password"
          placeholder="Password"
          className="bg-[#F1F1F1] w-full rounded px-2.5 py-3 outline-none"
          minLength={8}
        />
      </div>
      <p className="text-[#8E8E93] text-start mt-2.5 text-sm">
        Use at least 8 characters with 1 number, <br /> and one special
        character.
      </p>
      <p className="mt-2.5">{message}</p>
      <button
        type="submit"
        className="w-full px-2.5 py-2 bg-[#27AE60] rounded-full mt-2.5 text-white hover:cursor-pointer"
      >
        {authType === "signIn" ? "SIGN IN" : "SIGN UP"}
      </button>
      <div className="mx-auto mt-2.5 w-full flex justify-between items-center">
        <p className="text-[#8E8E93] underline hover:cursor-pointer">
          Forgot password?
        </p>

        <Link href={authType === "signIn" ? "/signup" : "/"}>
          <p className="text-[#8E8E93] underline hover:cursor-pointer">
            {authType === "signIn" ? "Sign Up" : "Sign In"}
          </p>
        </Link>
      </div>
    </form>
  );
};

export default Form;
