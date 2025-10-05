import { z } from "zod";

export const usernameValidation = z
  .string()
  .min(2, "Username must be atleast w2 charater")
  .max(20, "Username must be more than 20 chararter")
  .regex(/^[a-zA-Z0-9_]+$/, "user name must not contain special charater");

export const signUpschema = z.object({
  username: usernameValidation,
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6,"Password must be atleast 6 charater")
});
