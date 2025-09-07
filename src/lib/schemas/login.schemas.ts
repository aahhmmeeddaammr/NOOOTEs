import z from "zod";

export const loginSchama = z.object({
  password: z.string().regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/, "password must be more stronge"),
  email: z.email(),
});

export type loginFormType = z.infer<typeof loginSchama>;
