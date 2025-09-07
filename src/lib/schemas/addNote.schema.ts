import z from "zod";

export const addNoteSchema = z.object({
  title: z.string().nonempty(),
  content: z.string().nonempty(),
});

export type AddNoteFormType = z.infer<typeof addNoteSchema>;
