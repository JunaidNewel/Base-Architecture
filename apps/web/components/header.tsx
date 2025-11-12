"use client";

import { useState, useEffect } from "react";
import { SidebarTrigger } from "@workspace/ui/components/sidebar";
import { Separator } from "@workspace/ui/components/separator";
import { Bell } from "lucide-react";
import Image from "next/image";
import InfoCircle from "@/public/icons/InfoCircle.svg";
import Profile from "@/public/icons/Profile.svg";
import { NavBreadcrumb } from "@/components/nav-breadcrumb";
import { storage } from "@/Utils/helper";

export function Header() {
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [userInfo, setUserInfo] = useState<{
    name: string;
    email: string;
    role?: string;
  } | null>(null);

  const breadcrumbItems = [
    { title: "Dashboard", url: "/dashboard" },
    {
      title: "Masters",
      url: "#",
      items: [
        { title: "User Master", url: "/user-master" },
        { title: "Role Master", url: "/role-master" },
        { title: "User Role Mapping", url: "/user-role-mapping" },
      ],
    },
    {
      title: "Role Menu Mapping",
      url: "/role-menu-mapping",
    },
  ];

  useEffect(() => {
    const user = storage.getUser();
    if (user) {
      const nameFromEmail = user.email?.split("@")[0] || "User";
      setUserInfo({
        name: user.first_name || nameFromEmail,
        email: user.email,
        // role: user.role || "User",
      });

      // ⏳ expiry comes from JWT `exp`
      const expiry = user.exp ? user.exp * 1000 : Date.now() + 3600 * 1000;
      const now = Date.now();
      const diffSeconds = Math.max(Math.floor((expiry - now) / 1000), 0);
      setTimeLeft(diffSeconds);
    }
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}m ${secs
      .toString()
      .padStart(2, "0")}s`;
  };

  return (
    <header className="sticky top-0 z-5 flex h-16 items-center justify-between border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="-ml-2" />
        <Separator orientation="vertical" className="h-6" />
        <NavBreadcrumb items={breadcrumbItems} />
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          {timeLeft > 0 && (
            <div className="flex gap-2 bg-session-expiry text-red-600 px-4 py-1.5 rounded-md text-[12px]">
              <Image src={InfoCircle} alt="Info" width={12} height={16} />
              <span className="text-gray-500">Session Expires in</span>{" "}
              {formatTime(timeLeft)}
            </div>
          )}
          <span className="text-gray-500 text-xs">Last updated: just now</span>
          <Bell className="w-5 h-5 text-muted-foreground cursor-pointer" />
          <div className="flex items-center gap-2">
            <Image
              src={Profile}
              alt="Profile"
              width={32}
              height={32}
              className="rounded-full"
            />
            <div className="text-right text-xs leading-tight">
              <p className="font-medium text-gray-900">
                {userInfo?.name || "Loading..."}
              </p>
              <p className="text-gray-500 capitalize">
                {userInfo?.role || "User"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
