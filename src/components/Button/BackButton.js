"use client";
import { useRouter } from "next/navigation";

export default function BackButton({ text, url }) {
  const router = useRouter()

  const actionButton = () => {
    router.push(url)
  };

  return (
    <button
      className="rounded-lg bg-blue-800 py-4 text-lg text-white disabled:bg-teal-600/30 lg:py-7 lg:text-2xl max-w-md w-full cursor-pointer hover:bg-blue-900"
      type="button" onClick={actionButton}
    >
      {text}
    </button>
  );
}
