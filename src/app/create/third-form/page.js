"use client";
import Box from "@/components/Box";
import BackButton from "@/components/Button/BackButton";
import SubmitButton from "@/components/Button/SubmitButton";
import Input from "@/components/Input/Input";
import { thirdFormAction } from "@/constant/actions";
import React, { useActionState } from "react";

function ThirdForm() {
  const [serverErrors, formAction] = useActionState(thirdFormAction, {
    content: "",
  });

  return (
    <form action={formAction} className="grid place-items-center h-screen">
      <Box>
        <Input
          label={"Content"}
          tagType={"textarea"}
          id="content"
          type="text"
          errorMsg={serverErrors?.content}
          min={20}
        />
        <div className="grid w-full grid-cols-2 gap-4">
          <BackButton text={"Back"} url={"/create/second-form"} />
          <SubmitButton text={"Next"} />
        </div>
      </Box>

    </form>
  );
}

export default ThirdForm;
