import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { username, password } = await req.json();

  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_SERVER;
    console.log("Received login request:", apiUrl);
    if (!apiUrl) {
      return NextResponse.json({ success: false, message: "API URL not set in environment." }, { status: 500 });
    }
    const apiRes = await fetch(apiUrl + "/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    if (!apiRes.ok) {
      const errorData = await apiRes.json().catch(() => ({}));
      return NextResponse.json({ success: false, message: errorData.message || "Backend error" }, { status: apiRes.status });
    }
    const data = await apiRes.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ success: false, message: (error as Error).message || "Server error" }, { status: 500 });
  }
}
