import React from "react";

export default function PageHeader({ title }) {
  return (
    <div className="grid items-center mx-4 justify-center">
      <h1 className=" text-4xl font-semibold  md:text-7xl">{title}</h1>
    </div>
  );
}
