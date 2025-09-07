"use client";
import React, { useRef } from "react";
import { Button } from "../ui/button";
import { useNotes } from "@/hooks/useNote";

const Search = () => {
  const { notes, setNotes, getUserNotes } = useNotes();
  const ref = useRef<HTMLInputElement>(null);
  const search = () => {
    if (!ref.current?.value) {
      return;
    }
    const filterd =
      notes?.filter((note) => note.title.toLowerCase().includes(ref.current?.value.toLocaleLowerCase() as string)) || [];
    setNotes(filterd);
  };
  return (
    <div className="flex items-stretch gap-1">
      <div className="w-10/11">
        <input
          ref={ref}
          type="text"
          onChange={(e) => {
            if (e.target.value == "") {
              getUserNotes();
            }
          }}
          className="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
        />
      </div>
      <div className="w-1/11">
        <Button onClick={search} className="w-full h-full">
          Search
        </Button>
      </div>
    </div>
  );
};

export default Search;
