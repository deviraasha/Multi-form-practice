import React from "react";

function Box({children}) {
  return (
    <div className="flex w-full p-4 max-w-lg flex-col rounded-lg bg-white shadow-sm border border-slate-200 my-6">
        {children}
    </div>
  );
}

export default Box;
