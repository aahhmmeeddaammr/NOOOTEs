"use client";
import { createContext, Dispatch, PropsWithChildren, SetStateAction, useState } from "react";

interface INoteContext {
  notes: INote[] | null;
  getUserNotes(): Promise<void>;
  setNotes: Dispatch<SetStateAction<INote[] | null>>;
}

export const NoteContext = createContext<INoteContext | null>(null);

export const NoteContextProvider = ({ children }: PropsWithChildren) => {
  const [notes, setNotes] = useState<INote[] | null>(null);
  const getUserNotes = async () => {
    const res = await fetch("/api/note");
    const data = await res.json();
    console.log(data);
    setNotes(data.notes);
  };
  return <NoteContext.Provider value={{ notes, getUserNotes, setNotes }}>{children}</NoteContext.Provider>;
};
