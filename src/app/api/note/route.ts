import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const jwt = await getToken({ req });
  if (!jwt) return NextResponse.json({ message: "in-valid token" });
  const { token } = jwt;
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/notes`, {
    method: "GET",
    headers: {
      token: `3b8ny__${token}`,
    },
  });
  const data = await res.json();
  return NextResponse.json(data);
}
