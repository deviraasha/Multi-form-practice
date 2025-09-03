import Link from "next/link";
import React from "react";

function CardList({ data, id }) {
  const { title, authorName, category, summary } = data;
  return (
    <div className="flex w-full p-4 max-w-lg flex-col rounded-lg bg-white shadow-sm border border-slate-200 my-6">
      <div className="flex items-center gap-4 text-slate-800">
        <div className="flex w-full flex-col">
          <div className="flex items-center justify-between">
            <h5 className="text-xl font-semibold text-slate-800">{title}</h5>
          </div>
          <p className="text-xs uppercase font-bold text-slate-500 mt-0.5">
            {authorName} || {category}
          </p>
        </div>
      </div>
      <div className="mt-6 w-80  h-24">
        <p className="text-base text-slate-600 font-light leading-normal line-clamp-3">
          {summary}
        </p>
      </div>
      <div>
        <Link
          href={`/detail/${id}`}
          className="text-slate-800 font-semibold text-sm hover:underline flex items-center"
        >
          Learn More
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="ml-2 h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
}

export default CardList;
