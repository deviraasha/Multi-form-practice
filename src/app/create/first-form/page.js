"use client";
import Box from "@/components/Box";
import SubmitButton from "@/components/Button/SubmitButton";
import Input from "@/components/Input/Input";
import { stepOneFormAction } from "@/constant/actions";
import React, { useActionState } from "react";

function FirstForm() {
  const [serverErrors, formAction] = useActionState(stepOneFormAction, {
    title: "",
    authorName: "",
  });
  return (
    <form action={formAction} className="grid place-items-center h-screen">
      <Box>
        <h1 className="flex justify-center m-6">ADD DATA</h1>
        <Input
          label="Title"
          id="title"
          type="text"
          errorMsg={serverErrors?.title}
        />
        <Input
          label="AuthorName"
          id="authorName"
          type="text"
          errorMsg={serverErrors?.authorName}
        />
        <div className="grid grid-flow-col justify-items-end w-full">
          <SubmitButton text={"Next"} />
        </div>
      </Box>
    </form>
  );
}

export default FirstForm;
