"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
export default function Difficulty() {
    const [userName, setUserName] = useState("");
    const searchParams = useSearchParams();
    const lang = searchParams.get("lang");
    const router = useRouter();
    useEffect(() => {
        const stored = localStorage.getItem("Username");
        setUserName(stored || "Guest");
    }, []);
    const handleClick = (level) => { router.push(`/quiz/${lang}/${level}`); };
    return (<div className="flex flex-col items-center mt-10 gap-4">
        <h1 className="text-black text-3xl font-extrabold"> Welcome {userName}, Please Select a Difficulty Level </h1>
        <button onClick={() => handleClick("easy")} className="bg-green-400 text-white font-bold mt-10 text-2xl w-60 text-center px-20 py-10 rounded-3xl" > Easy </button>
        <button onClick={() => handleClick("medium")} className="bg-orange-400 text-white font-bold text-2xl w-60 text-center px-20 py-10 rounded-3xl" > Medium </button>
        <button onClick={() => handleClick("hard")} className="bg-red-500 text-white font-bold text-2xl w-60 text-center px-20 py-10 rounded-3xl" > Hard </button> </div>);
}