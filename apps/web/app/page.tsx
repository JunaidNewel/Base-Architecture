import { redirect } from "next/navigation";

export default async function Page() {
  const isAuthenticated = false;

  if (isAuthenticated) {
    return redirect("/dashboard");
  }
  return redirect("/login");
}
