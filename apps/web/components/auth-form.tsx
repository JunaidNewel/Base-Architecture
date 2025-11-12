"use client";

import { cn } from "@workspace/ui/lib/utils";
import { Button } from "@workspace/ui/components/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { Input } from "@workspace/ui/components/input";
import { Label } from "@workspace/ui/components/label";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Cookies from "js-cookie";
import { loginUser } from "@/services/auth";
import { trackUserJourney } from "@/Utils/helper";

interface AuthFormProps {
  path: string;
}

export function AuthForm({
  className,
  path,
  ...props
}: React.ComponentPropsWithoutRef<"div"> & AuthFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const invitationToken = searchParams.get("invitationToken");

  const isLogin = path === "login";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      if (isLogin) {
        // ✅ LOGIN FLOW
        const data = await loginUser(email, password);

        if (data?.access_token) {
          Cookies.set("token", data.access_token); // store JWT in cookies
          await trackUserJourney("User Login", data.user?.id, "Auth");
          router.replace("/dashboard");
        } else {
          setError("Invalid credentials");
        }
      } else {
        // ✅ REGISTER FLOW
        const url = invitationToken
          ? `${process.env.NEXT_PUBLIC_API_SERVER}/auth/register?invitationToken=${invitationToken}`
          : `${process.env.NEXT_PUBLIC_API_SERVER}/auth/register`;

        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        if (res.ok) {
          // auto-login after registration
          const data = await loginUser(email, password);
          if (data?.access_token) {
            Cookies.set("token", data.access_token);
            await trackUserJourney("User Registration", data.user?.id, "Auth");
            router.replace("/dashboard");
          }
        } else {
          const data = await res.json();
          setError(data?.message || "Registration failed");
        }
      }
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">
            {isLogin ? "Login" : invitationToken ? "Accept invitation" : "Create an account"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-6">
              <div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
                <span className="relative z-10 bg-background px-3 text-muted-foreground font-medium">
                  Algo Workflow
                </span>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  placeholder="m@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? <span className="loader" /> : isLogin ? "Login" : "Sign up"}
              </Button>

              {error && <div className="text-red-500 text-center text-sm">{error}</div>}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}