"use client";
import BackButton from "@/components/Button/BackButton";
import { initialValueForm } from "@/constant/enum";
import { useFormStorage } from "@/context/StepFormProvider";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

function DetailPage() {
  //additional
  const { data } = useFormStorage();
  const params = useParams();
  const { id } = params;
  const [valueDetail, setValueDetail] = useState({ initialValueForm });

  useEffect(() => {
    if (data) {
      setValueDetail(data[id]);
    }
  }, [data]);

  return (
    <div className="mt-10">
      <div className="w-50">
        <BackButton text={"Back"} url={'/'} />
      </div>
      <div className="relative flex flex-wrap my-6 bg-white shadow-sm border border-slate-200 rounded-lg w-2xl">
        <div className="p-4 grid justify-items-center w-full">
          <h5 className="flex mb-2 text-slate-800 text-xl font-semibold w-full justify-center">
            {valueDetail?.title}
          </h5>
          <div className="mx-2 mb-3 border-b border-slate-200 pt-3 px-1 w-full">
            <span className="text-sm font-medium text-slate-600">
              Author Name : {valueDetail?.authorName}
            </span>
          </div>
          <p className="text-slate-600 leading-normal font-light ">
            {valueDetail?.content}
          </p>
          <br />
          <p className="text-slate-600 leading-normal font-light ">
            {valueDetail?.summary}
          </p>
        </div>

        <div className="mx-3 border-t border-slate-200 pb-3 pt-2 px-1">
          <span className="text-sm text-slate-600 uppercase font-bold">
            Category : {valueDetail?.category}
          </span>
        </div>
      </div>
    </div >
  );
}

export default DetailPage;
