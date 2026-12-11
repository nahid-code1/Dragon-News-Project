"use client";
import Social_SignIn from "@/Components/Shared/Social_SignIn";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import React, { useState } from "react";
import { useForm } from "react-hook-form";

import { IoMdEye, IoMdEyeOff } from "react-icons/io";

const LoginPage = () => {
  const [authError, setAuthError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm();
  const handleLoginForm = async (data) => {
    // console.log(data);
    setAuthError("");
    const { email, password } = data;

    const { data: res, error } = await authClient.signIn.email({
      email: email,
      password: password,
      rememberMe: true,
      callbackURL: "/",
    });
    if (error) {
      setAuthError(error.message); // "Invalid email or password"
      return;
    }
    console.log(res, error);
  };

  return (
    <div className="conatiner bg-slate-300 mx-auto min-h-[80vh] flex justify-center items-center">
      <form
        noValidate
        onSubmit={handleSubmit(handleLoginForm)}
        className="fieldset bg-base-200 border-base-300 rounded-box  border p-10 md:min-w-[25vw]"
      >
        <header className="text-2xl font-semibold text-center mb-2">
          Login
        </header>
        <label className="label">Email</label>
        <input
          type="email"
          className="input w-full"
          placeholder="Email"
          {...register("email", { required: "Email cannot be empty" })}
        />
        <div className="relative">
          <label className="label mb-2">Password</label>
          <input
            type={showPassword ? "text" : "password"}
            className="input w-full"
            placeholder="Password"
            {...register("password", { required: "Password cannot be empty" })}
          />
          <span
            className="cursor-pointer"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <IoMdEyeOff size={16} className="absolute top-9 right-4" />
            ) : (
              <IoMdEye size={16} className="absolute top-9 right-4" />
            )}
          </span>
          {authError && <p className="text-red-500 mt-2">{authError}</p>}
        </div>
        <button className="btn btn-neutral mt-2">Login</button>
        <p>
          Don&#39;t have an account?{" "}
          <Link className="text-red-500" href={"/register"}>
            Register Here
          </Link>
        </p>
        {errors.password && (
          <p className=" text-red-500">{errors.password.message}</p>
        )}
        <h4 className="my-2 text-center font-semibold">OR</h4>
        <Social_SignIn></Social_SignIn>
      </form>
    </div>
  );
};

export default LoginPage;
