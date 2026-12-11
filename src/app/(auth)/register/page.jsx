"use client";
import Social_SignIn from "@/Components/Shared/Social_SignIn";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm();

  const handleRegisterForm = async (data) => {
    // console.log(data);

    const { name, email, photo, password } = data;

    // console.log(email, password);
    const { data: res, error } = await authClient.signUp.email({
      name: name,
      email: email,
      password: password,
      image: photo,
      callbackURL: "/",
    });
    // console.log(res, error);
    if (error) {
      alert("User already exists. Use another email");
    }
    if (res) {
      alert("Registration Successful");
    }
  };
  return (
    <div className="conatiner bg-slate-300 mx-auto min-h-[80vh] flex justify-center items-center">
      <form
        noValidate
        onSubmit={handleSubmit(handleRegisterForm)}
        className="fieldset bg-base-200 border-base-300 rounded-box  border p-10 md:min-w-[25vw]"
      >
        <header className="text-2xl font-semibold text-center mb-2">
          Register
        </header>
        <label className="label">Email</label>
        <input
          type="email"
          className="input w-full"
          placeholder="Email"
          {...register("email", { required: "Email cannot be empty" })}
        />
        <label className="label">Name</label>
        <input
          type="email"
          className="input w-full"
          placeholder="Name"
          {...register("name", { required: "Name cannot be empty" })}
        />
        <label className="label">Photo URL</label>
        <input
          type="email"
          className="input w-full"
          placeholder="Photo URL"
          {...register("photo", { required: "A valid photo URL is required" })}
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
        </div>

        <button className="btn btn-neutral mt-4">Register</button>
        <p>
          Already have an account?{" "}
          <Link className="text-red-500" href={"/login"}>
            Login Here
          </Link>
        </p>
        {errors.password && (
          <p className=" text-red-500">{errors.password.message}</p>
        )}
        {errors.email && (
          <p className=" text-red-500">{errors.email.message}</p>
        )}
        {errors.name && <p className=" text-red-500">{errors.name.message}</p>}
        {errors.photo && (
          <p className=" text-red-500">{errors.photo.message}</p>
        )}
        <h4 className="my-2 text-center font-semibold">OR</h4>
        <Social_SignIn></Social_SignIn>
      </form>
    </div>
  );
};

export default RegisterPage;
