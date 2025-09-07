"use client";
import { useNotes } from "@/hooks/useNote";
import React, { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { deleteNoteAction } from "@/lib/actions/AddNote.action";
import { toast } from "sonner";
import UpdateNoteModal from "./UpdateNoteModal";

const UserNotes = () => {
  const { getUserNotes, notes } = useNotes();
  const [updatedNoteId, setUpdatedNoteId] = useState("");
  useEffect(() => {
    getUserNotes();
  }, []);

  const deletenote = async (id: string) => {
    try {
      await deleteNoteAction(id);
      await getUserNotes();
      toast.success("deleted successfully");
    } catch {
      toast.error("Error while deleting note");
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {notes?.map((note) => {
        return (
          <div key={note._id} className="flex justify-between items-center border-b-2 border-blue-500 py-2">
            <div className="">
              <h2 className="text-2xl font-semibold">{note.title}</h2>
              <p className="text-sm text-gray-600">{note.content}</p>
            </div>
            <div className="flex gap-1">
              <Button
                variant={"outline"}
                onClick={() => {
                  setUpdatedNoteId(note._id);
                }}
              >
                Update
              </Button>
              <Button onClick={() => deletenote(note._id)} variant={"default"} className="bg-red-700">
                delete
              </Button>
            </div>
          </div>
        );
      })}
      {updatedNoteId && <UpdateNoteModal id={updatedNoteId} onClose={() => setUpdatedNoteId("")} />}
    </div>
  );
};

export default UserNotes;
