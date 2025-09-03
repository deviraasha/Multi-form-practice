'use client';
import { useFormStatus } from 'react-dom';
import Loader from '../Loader/Loader';

export default function SubmitButton({ text }) {
  const { pending } = useFormStatus();
  return (
    <button
      className="rounded-lg bg-blue-800 py-4 text-lg text-white disabled:bg-teal-600/30 lg:py-7 lg:text-2xl max-w-md w-full cursor-pointer hover:bg-blue-900"
      type='submit'
    >
      {pending ? <Loader /> : text}
    </button>
  );
}

