"use client";
import { useRouter } from "next/navigation";


export default function LanguagePage() {
  const router = useRouter();

  const handleLang = (lang) => {
    router.push(`/difficulty?lang=${lang}`);
  };

  return (
    <div className="flex flex-col items-center gap-4 mt-10">
      <h1 className="text-3xl font-bold text-black">Select a Language</h1>

      <button
        onClick={() => handleLang("HTML")}
        className="bg-black text-white font-bold mt-10 text-2xl w-60 text-center px-20 py-10 rounded-3xl"
      >
        Html
      </button>

      <button
        onClick={() => handleLang("CSS")}
        className="bg-black text-white font-bold mt-10 text-2xl w-60 text-center px-20 py-10 rounded-3xl"
      >
        Css
      </button>

      <button
        onClick={() => handleLang("JS")}
        className="bg-black text-white font-bold mt-10 text-2xl w-60 text-center px-20 py-10 rounded-3xl"
      >
        Javascript
      </button>
    </div>
  );
}
