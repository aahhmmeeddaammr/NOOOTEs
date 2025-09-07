"use client";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { AddNoteAction } from "@/lib/actions/AddNote.action";
import { zodResolver } from "@hookform/resolvers/zod";
import { AddNoteFormType, addNoteSchema } from "@/lib/schemas/addNote.schema";
import { toast } from "sonner";
import { useNotes } from "@/hooks/useNote";
import { useState } from "react";
const AddNoteModal = () => {
  const { getUserNotes } = useNotes();
  const [open, setOpen] = useState(false);

  const form = useForm<AddNoteFormType>({
    defaultValues: {
      title: "",
      content: "",
    },
    resolver: zodResolver(addNoteSchema),
  });

  const { handleSubmit, control } = form;

  const addNote = async (values: AddNoteFormType) => {
    try {
      await AddNoteAction(values);
      await getUserNotes();
      setOpen(false);
      toast.success("note added successfully");
    } catch {
      toast.error("Error in adding note");
    }
  };
  return (
    <Dialog
      open={open}
      onOpenChange={() => {
        setOpen((prev) => !prev);
      }}
    >
      <DialogTrigger asChild>
        <Button className="w-full">Add</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New One now</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={handleSubmit(addNote)} className="space-y-6">
            <FormField
              control={control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Note Title:</FormLabel>
                  <FormControl>
                    <input
                      type="text"
                      {...field}
                      className="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Task Content:</FormLabel>
                  <FormControl>
                    <input
                      type="text"
                      {...field}
                      className="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button className="w-full" type="submit">
              Add
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default AddNoteModal;
