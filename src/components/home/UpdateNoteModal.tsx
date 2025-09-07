"use client";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AddNoteFormType, addNoteSchema } from "@/lib/schemas/addNote.schema";
import { useNotes } from "@/hooks/useNote";
import { useEffect } from "react";
const UpdateNoteModal = ({ id, onClose }: { id: string; onClose: () => void }) => {
  const { getUserNotes } = useNotes();

  const form = useForm<AddNoteFormType>({
    defaultValues: {
      title: "",
      content: "",
    },
    resolver: zodResolver(addNoteSchema),
  });

  const { handleSubmit, control } = form;
  const updateNote = (values: AddNoteFormType) => {
    console.log(values);
  };
  const getNoteDetails = async () => {
    const res = await fetch(`/api/note/${id}`);
    const data: INote = await res.json();
    form.reset({
      content: data.content,
      title: data.title,
    });
    console.log(data);
  };
  useEffect(() => {
    if (id) {
      getNoteDetails();
    }
  }, [id]);
  return (
    <Dialog open={!!id} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New One now</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={handleSubmit(updateNote)} className="space-y-6">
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
              Update
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateNoteModal;
