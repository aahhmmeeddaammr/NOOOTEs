import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const jwt = await getToken({ req });
  if (!jwt) return NextResponse.json({ message: "in-valid token" });
  const { token } = jwt;
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/notes`, {
    method: "GET",
    headers: {
      token: `3b8ny__${token}`,
    },
  });
  const data: { notes: INote[] } = await res.json();
  console.log({ data });

  const note = data.notes.filter((note) => note._id == id);
  return NextResponse.json(note[0]);
}
