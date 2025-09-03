"use client";
import { useFormStorage } from "@/context/StepFormProvider";
import React from "react";

function Input({
  label,
  id,
  required,
  pattern,
  type,
  minLength,
  min,
  max,
  description,
  errorMsg,
  options,
  tagType,
}) {
  const { formData, updateFormData } = useFormStorage();
  const handleInputChange = (e) => {
    updateFormData(e.target.name, e.target.value);
  };
  return (
    <div>
      <label className="block text-lg" htmlFor={id}>
        {label}
        {description && (
          <span className="text-sm text-slate-200 block mb-1">
            {description}
          </span>
        )}
      </label>

      {tagType === "select" ? (
        <div className="relative">
          <select
            className="w-full rounded-md py-4 px-2 text-slate-900 cursor-pointer outline outline-slate-300"
            type={type}
            name={id}
            id={id}
            required={required}
            onChange={handleInputChange}
            value={formData[id]}
          >
            {options !== null &&
              options.map((item, index) => {
                return (
                  <option value={item.value} key={index}>
                    {item.label}
                  </option>
                );
              })}
          </select>
        </div>
      ) : tagType === "textarea" ? (
        <div className="w-96">
          <div className="relative w-full">
            <textarea
              className="h-full min-h-[185px] w-full rounded-md py-4 px-2 text-slate-900 outline outline-slate-300"
              placeholder="Content ..."
              type={type}
              name={id}
              id={id}
              min={min}
              onChange={handleInputChange}
              defaultValue={formData[id]}
            />
          </div>
        </div>
      ) : (
        <input
          className={`w-full rounded-md py-4 px-2 text-slate-900 ${errorMsg ? "border-red-500" : "border-slate-300"
            } border-2`}
          type={type}
          name={id}
          id={id}
          required={required}
          pattern={pattern}
          minLength={minLength}
          min={min}
          max={max}
          onChange={handleInputChange}
          defaultValue={formData[id]}
        />
      )}
      <div className="min-h-8 mt-1">
        {errorMsg && (
          <span className="text-red-500 text-sm block ">{errorMsg}</span>
        )}
      </div>
    </div>
  );
}

export default Input;
