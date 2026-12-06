"use client";
import Link from "next/link";
import React from "react";
import { useForm } from "react-hook-form";

const LoginPage = () => {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm();
  const handleLoginForm = (data) => {
    console.log(data);
    // console.log(email, password);
  };
  console.log(errors);
  // console.log(errors.password.message);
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

        <label className="label">Password</label>
        <input
          type="password"
          className="input w-full"
          placeholder="Password"
          {...register("password", { required: "Password cannot be empty" })}
        />

        <button className="btn btn-neutral mt-4">Login</button>
        <p>
          Don&#39;t have an account?{" "}
          <Link className="text-red-500" href={"/register"}>
            Register Here
          </Link>
        </p>
        {errors.password && (
          <p className=" text-red-500">{errors.password.message}</p>
        )}
      </form>
    </div>
  );
};

export default LoginPage;
