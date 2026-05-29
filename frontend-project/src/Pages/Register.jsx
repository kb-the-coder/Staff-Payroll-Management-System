import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const API_URL = "http://localhost:8001/api/auth";
   const nav = useNavigate();
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleData = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/register`, data);
      if (!res.data.success) {
        return toast.error(res.data.message);
      }

      nav("/login");

      return toast.success(res.data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };
  return (
    <div>
      <div className="w-full h-screen flex items-center justify-center bg-linear-to-tl from-lime-500 via-lime-400 to-lime-800">
        <div className="w-120 p-4 items-center justify-center bg-white rounded-lg">
          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-2">
            <div className="p-2">
              <h1 className="text-2xl text-center text-lime-500 font-bold">
                Create New Account
              </h1>
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="" className="text-lime-500 font-semibold">
                User Name:
              </label>
              <input
                type="text"
                name="name"
                onChange={handleData}
                className="w-full p-1.5 rounded-md border border-lime-500 focus:outline-lime-600"
                placeholder="Your User Name"
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="" className="text-lime-500 font-semibold">
                Email:
              </label>
              <input
                type="email"
                name="email"
                onChange={handleData}
                className="w-full p-1.5 border border-lime-500 focus:outline-lime-600 rounded-md"
                placeholder="Your Email...."
                required
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="" className="text-lime-500 font-semibold">
                Password:
              </label>
              <input
                type="password"
                name="password"
                onChange={handleData}
                className="w-full p-1.5 border border-lime-500 focus:outline-lime-600 rounded-md"
                placeholder="*****"
                required
              />
            </div>
            <button
              className="p-2 text-white font-semibold bg-lime-500 rounded-md"
              type="submit"
            >
              Create Account
            </button>
            <p className="flex gap-1.5">
              Already Have Account?{" "}
              <Link
                to="/login"
                className="text-blue-500 hover:underline font-semibold"
              >
                Log in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
