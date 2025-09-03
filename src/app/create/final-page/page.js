"use client";
import BackButton from "@/components/Button/BackButton";
import { useFormStorage } from "@/context/StepFormProvider";
import { useRouter } from "next/navigation";
import React from "react";
import Swal from "sweetalert2";

function FinalPage() {
  const { formData, clearFormData, pushDataList } = useFormStorage();
  const router = useRouter();
  const { title, authorName, summary, content } = formData;

  const handleOpen = () => {
    Swal.fire({
      title: "Good job!",
      text: "You clicked the button!",
      icon: "success",
    }).then(() => {
      pushDataList()
      clearFormData()
      router.push("/");
    });
  };

  return (
    <div className="grid place-items-center h-screen">
      <div className="flex w-full p-4 max-w-lg flex-col rounded-lg bg-white shadow-sm border border-slate-200 my-6">
        <div className="flex items-center gap-4 text-slate-800">
          <div className="flex w-full flex-col">
            <div className="flex items-center justify-between">
              <h5 className="text-xl font-semibold text-slate-800">
                Title : {title}
              </h5>
            </div>
            <p className="text-xs uppercase font-bold text-slate-500 mt-0.5">
              Author Name : {authorName}
            </p>
          </div>
        </div>
        <div className="mt-6">
          <p>Summary : </p>
          <p className="text-base text-slate-600 font-light leading-normal">
            {summary}
          </p>
        </div>
        <div className="mt-6 ">
          <p>Content : </p>
          <div className="border border-slate-200 p-6 rounded-lg">
            <p className="text-base text-slate-600 font-light leading-normal">
              {content}
            </p>
          </div>
        </div>
        <div className="grid w-full grid-cols-2 gap-4 mt-4">
          <BackButton text={"Back"} url={"/create/third-form"} />
          <button className="p-4 cursor-pointer bg-blue-800 hover:bg-blue-900 rounded text-white" onClick={handleOpen}>
            SUBMIT
          </button>
        </div>
      </div>
    </div>
  );
}

export default FinalPage;
