'use client'
import Box from "@/components/Box";
import BackButton from "@/components/Button/BackButton";
import SubmitButton from "@/components/Button/SubmitButton";
import Input from "@/components/Input/Input";
import { secondFormAction } from "@/constant/actions";
import { selectValue } from "@/constant/enum";
import React, { useActionState } from "react";

function SecondForm() {
  const [serverErrors, formAction] = useActionState(
    secondFormAction,
    {summary: '', category: ''}
  );
  return (
    <form action={formAction} className="grid place-items-center h-screen">
      <Box>
        <Input
          label="Summary"
          id="summary"
          type="text"
          errorMsg={serverErrors?.summary}
        />
        <Input
          label={"Category"}
          tagType={"select"}
          options={selectValue}
          id="category"
          errorMsg={serverErrors?.category}
          type="text"
        />
        <div className="grid w-full grid-cols-2 gap-4">
          <BackButton text={"Back"} url={'/create/first-form'}/>
          <SubmitButton text={"Next"} />
        </div>
      </Box>
    </form>
  );
}

export default SecondForm;
