import * as z from "zod";

export const registerSchema = z
  .object({
    name: z
      .string()
      .nonempty("Name is Required")
      .min(3, "Minimum length is 3 characters")
      .max(15, "Maximum length is 15 characters"),
    email: z
      .string()
      .nonempty("Email is Required")
      .email("Please enter a valid email address"),
    password: z
      .string()
      .nonempty("Password is Required")
      .min(6, "Password must be at least 6 characters"),
    rePassword: z.string().nonempty("Confirm password is Required"),
    phone: z
      .string()
      .nonempty("Phone number is Required")
      .regex(/^01[0215][0-9]{8}$/, "Please enter a valid Egyptian phone number"),
  })
  .refine((object) => object.password === object.rePassword, {
    path: ["rePassword"],
    message: "Passwords do not match",
  });

export type RegisterFormData = z.infer<typeof registerSchema>;
