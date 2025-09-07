"use server";

import { getToken } from "next-auth/jwt";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";

export const AddNoteAction = async (data: { title: string; content: string }): Promise<INote> => {
  const cookieStore = await cookies();

  const jwt = await getToken({
    req: {
      cookies: cookieStore,
    } as unknown as NextRequest,
  });

  if (!jwt) {
    throw new Error("Unauthorized: No valid token found");
  }
  const { token } = jwt;
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/notes`, {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "content-type": "application/json",
      token: `3b8ny__${token}`,
    },
  });
  if (!res.ok) {
    throw new Error();
  }
  const result = await res.json();

  return result.note;
};

export const deleteNoteAction = async (id: string) => {
  const cookieStore = await cookies();

  const jwt = await getToken({
    req: {
      cookies: cookieStore,
    } as unknown as NextRequest,
  });

  if (!jwt) {
    throw new Error("Unauthorized: No valid token found");
  }
  const { token } = jwt;
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/notes/${id}`, {
    method: "DELETE",
    headers: {
      token: `3b8ny__${token}`,
    },
  });
  
  if (!res.ok) {
    throw new Error("");
  }
  
  const result = await res.json();
  console.log(result);

  return result;
};
