import Cookies from "js-cookie";

export const loginUser = async (email: string, password: string) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_SERVER}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Login failed");
  }

  const data = await res.json();

  Cookies.set("token", data.access_token, {
    secure: process.env.NODE_ENV === "production",
    sameSite: "Strict",
    expires: 7,
  });

  return data;
};
