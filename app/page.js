"use client"
import { useState } from "react";
import React from 'react'
import { useRouter } from "next/navigation";

function Quiz() {
  const [name, setName] = useState("");
  const router = useRouter();
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Please enter a name");
      return;
    }

    localStorage.setItem("Username", name);
    localStorage.setItem("Password", password);
    router.push("/language");
  };

  return (
    <>
      <div className="flex flex-col items-center gap-3 pt-40 w-screen h-screen bg-[url('/pencil.webp')] bg-no-repeat bg-center bg-cover">
        
        <h2 className="font-bold text-3xl">Enter Your Details</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">

         <div className="flex flex-col">
          <label className="text-white text-lg font-semibold">
            Username:
          </label>
          <input
            type="text"
            className="px-10 py-5 text-lg rounded-lg bg-white text-black outline-0"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          </div>

         <div className="flex flex-col">
          <label className="text-white font-semibold text-lg">
            Password:
          </label>
          <input
            type="password"
            className="px-10 py-5 text-lg rounded-lg text-black bg-white  focus:border-red-900 outline-0"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          </div>

        
          <button
            type="submit"
            className="px-6 py-2 bg-white text-black rounded  mt-0.5 text-lg"
          >
            Submit
          </button>

        </form>
      </div>
    </>
  );
}

export default Quiz;
