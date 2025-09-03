import z from "zod";

export const firstSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters long"),
  authorName: z.string().min(1, "Please Enter Author Name"),
});
export const secondScheme = z.object({
  summary: z.string().min(10, "Please Input Summary For The Blog"),
  category: z.string().nonempty("Please select an option."),
});
export const thirdScheme = z.object({
  content: z
    .string()
    .min(20, "Content must be at leaset 20 more characters long"),
});

export const newDealSchema = z.object({
  ...firstSchema.shape,
  ...secondScheme.shape,
  ...thirdScheme.shape,
});

export const newDealInitialValuesSchema = z.object({
  title: z.string().optional(),
  authorName: z.string().optional(),
  summary: z.string().optional(),
  category: z.string().optional(),
  content: z.string().optional(),
});
