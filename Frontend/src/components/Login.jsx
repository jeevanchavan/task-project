import React, { useState } from "react";
import API from "../api.js";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const res = await API.post("/auth/login", {
      email,
      password
    });

    localStorage.setItem("token", res.data.token);
    window.location = "/dashboard";
  };

  return (
    <div className="bg-black h-screen w-screen flex items-center justify-center ">
      <div className="flex flex-col items-center justify-center h-150 w-100 bg-gray-800 rounded-xl">
        <div className="absolute top-40">
            <h2 className="text-4xl font-bold ">Login</h2>
        </div>

        <input className="border border-gray-300 p-2 rounded"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
        />

        <input className="border border-gray-300 p-2 rounded mt-2"
            placeholder="Password"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
        />

        <button className="rounded bg-green-700 px-18 py-2 mt-5 outline-none cursor-pointer font-medium active:scale-95 border-none "
             onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default Login;
