"use client";
import { firstSchema, secondScheme, thirdScheme } from "./Schema";
import { redirect } from "next/navigation";

export const stepOneFormAction = (prevState, formData) => {
  const data = Object.fromEntries(formData.entries());
  const validated = firstSchema.safeParse(data);
  if (!validated.success) {
    const errors = validated.error.issues.reduce((acc, issue) => {
      const path = issue.path[0];
      acc[path] = issue.message;
      return acc;
    }, {});
    return errors;
  }
    redirect('/create/second-form');
};

export const secondFormAction = (prevState, formData) => {
  const data = Object.fromEntries(formData.entries());
  const validatedSecond = secondScheme.safeParse(data);

  if (!validatedSecond.success) {
    const errors = validatedSecond.error.issues.reduce((acc, issue) => {
      const path = issue.path[0];
      acc[path] = issue.message;
      return acc;
    }, {});
    return errors;
  }

  redirect("/create/third-form");
};

export const thirdFormAction = (prevState, formData) => {
  const data = Object.fromEntries(formData.entries());
  const validatedThird = thirdScheme.safeParse(data);

  if (!validatedThird.success) {
    const errors = validatedThird.error.issues.reduce((acc, issue) => {
      const path = issue.path[0];
      acc[path] = issue.message;
      return acc;
    }, {});
    return errors;
  }
  redirect("/create/final-page");
};