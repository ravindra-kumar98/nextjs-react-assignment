import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const res = await fetch("https://api.escuelajs.co/api/v1/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    return NextResponse.json(
      { message: "Invalid credentials" },
      { status: 401 }
    );
  }

  const data = await res.json();

  const response = NextResponse.json({ success: true });

  response.cookies.set("token", data.access_token, {
    httpOnly: true,
    sameSite: "strict",
    path: "/",
  });

  return response;
}
