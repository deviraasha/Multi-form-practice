"use client";
import CardList from "@/components/CardList/CardList";
import PageHeader from "@/components/Header/PageHeader";
import { useFormStorage } from "@/context/StepFormProvider";
import { redirect } from "next/navigation";

export default function Home() {
  const { formData, updateFormData, clearFormData, data } = useFormStorage();
  console.log("DATAA>>", typeof data, data);
  console.log("FORMDATA>>", formData);

  return (
    <div className="container flex flex-wrap h-screen ">
      <PageHeader title={"Multi-Form"} subtitle={"Testing"} />
      <div className="flex flex-wrap w-full gap-4">
        <button
          className="h-15 rounded-md bg-slate-800 py-1.5 px-3 border border-transparent text-center text-sm text-white transition-all shadow-sm hover:shadow focus:bg-slate-700 focus:shadow-none active:bg-slate-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
          onClick={() => redirect("/create/first-form")}
        >
          Create
        </button>
      </div>
      <div className="flex flex-wrap gap-4">
        {data.length != 0 &&
          data.map((items, index) => {
            return (
              <div key={index}>
                <CardList data={items} id={index} />
              </div>
            );
          })}
      </div>
    </div>
  );
}
