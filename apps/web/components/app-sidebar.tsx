"use client";

import { useEffect, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  LogOut,
  Loader2,
} from "lucide-react";
import * as React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@workspace/ui/components/sidebar";
import { Button } from "@workspace/ui/components/button";
import LogoutModal from "./logoutmodel";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/public/Logo.png";
import { usePathname, useRouter } from "next/navigation";
import * as Icons from "lucide-react";
import { fetchMenus, getUserRoleMappingById } from "@/services/api-service";
import Cookies from "js-cookie";
import { DecodedToken, getUserFromToken } from "@/Utils/helper";

type MenuDto = {
  id: number;
  title: string;
  url?: string;
  icon?: string;
  parentId?: number;
  group?: string;
  children?: MenuDto[];
};

export function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();
  const [showModal, setShowModal] = useState(false);
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});
  const [navData, setNavData] = useState<MenuDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [user, setUser] = useState<DecodedToken | null>(null);
  const router = useRouter();

  const getIconByName = (name?: string) => {
    if (!name) return null;
    const Icon = (Icons as any)[name];
    return Icon ?? Icons["Circle"];
  };

  useEffect(() => {
    const decodedUser = getUserFromToken();

    if (!decodedUser) {
      setNavData([]);
      setLoading(false);
      setIsAdmin(false);
      setUser(null);
      router.replace("/login");
      return;
    }

    setUser(decodedUser);

    const userId = decodedUser.id;
    if (!userId) {
      setNavData([]);
      setLoading(false);
      setIsAdmin(false);
      return;
    }

    getUserRoleMappingById(userId.toString())
      .then((rolesData) => {
        const found = Array.isArray(rolesData?.data)
          ? rolesData.data.some((role: any) => role.role_name === "Admin")
          : false;
        setIsAdmin(found);
      })
      .catch((err) => {
        console.error("[Sidebar] Failed to fetch user roles:", err);
        if (err?.response?.status === 401) {
          router.replace("/login");
        }
        setIsAdmin(false);
      });

    const loadMenus = async () => {
      try {
        setLoading(true);
        const data = await fetchMenus(Number(userId));
        if (!data) throw new Error("Failed to fetch menus");
        const menuTree = buildMenuTree(data);
        setNavData(menuTree);
      } catch (err: any) {
        console.error("[Sidebar] Failed to fetch menu data:", err);
        if (err?.response?.status === 401) {
          router.replace("/login");
        }
      } finally {
        setLoading(false);
      }
    };
    loadMenus();
  }, []);

  function buildMenuTree(menus: MenuDto[]) {
    const map = new Map<number, MenuDto>();
    const roots: MenuDto[] = [];
    menus.forEach((menu) => {
      map.set(menu.id, { ...menu, children: [] });
    });
    map.forEach((menu) => {
      if (menu.parentId && map.has(menu.parentId)) {
        map.get(menu.parentId)!.children!.push(menu);
      } else {
        roots.push(menu);
      }
    });
    return roots;
  }

  const handleLogoutClick = () => setShowModal(true);

  const handleConfirmLogout = () => {
    setShowModal(false);
    Cookies.remove("token");
    router.replace("/login");
  };

  const handleCloseModal = () => setShowModal(false);

  const toggleMenu = (key: string) => {
    setOpenMenus((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center space-x-2 bg-white z-50">
        <h2 className="text-xl"><span className="loader" /></h2>
      </div>
    );
  }

  const topLevelMenus = navData.filter((menu) => !menu.group);
  const groupedMenus = navData
    .filter((menu) => menu.group)
    .reduce(
      (acc, menu) => {
        const group = menu.group!;
        if (!acc[group]) acc[group] = [];
        acc[group].push(menu);
        return acc;
      },
      {} as Record<string, MenuDto[]>
    );

  const renderMenuItem = (item: MenuDto) => {
    if (item.url === "/role-menu-mapping" && !isAdmin) return null;

    const isActive = pathname === item.url;
    const hasChildren = item.children && item.children.length > 0;

    const filteredChildren = hasChildren
      ? item.children!.map(renderMenuItem).filter(Boolean)
      : [];

    if (hasChildren && filteredChildren.length === 0 && !item.url) return null;

    return (
      <div key={item.id}>
        <Link
          href="#"
          className={`flex items-center gap-2 px-3 py-2 mt-1 rounded-lg text-sm font-medium transition-all
          ${isActive ? "bg-gray-200 text-black" : "text-gray-800 hover:bg-gray-100"}`}
          onClick={(e) => {
            e.preventDefault();
            if (item.title === "User Manual") {
              const fileUrl = "/User Manual_Phase.pdf";
              const link = document.createElement("a");
              link.href = fileUrl;
              link.download = "User Manual_Phase.pdf";
              link.click();
              return;
            }
            if (hasChildren) {
              toggleMenu(item.id.toString());
            } else if (item.url) {
              router.push(item.url);
            }
          }}
        >
          {/* Radio button - removed Icon rendering */}
          <input
            type="radio"
            name="sidebar-menu"
            checked={isActive}
            onChange={() => { }}
            className="w-4 h-4 cursor-pointer accent-[#6374D4]"
            aria-label={item.title}
          />
          {item.title}
          {hasChildren &&
            (openMenus[item.id.toString()] ? (
              <ChevronUp size={16} />
            ) : (
              <ChevronDown size={16} />
            ))}
        </Link>
        {hasChildren && openMenus[item.id.toString()] && (
          <div className="ml-5 mt-1 flex flex-col gap-1 border-l border-gray-200 pl-3">
            {filteredChildren}
          </div>
        )}
      </div>
    );
  };

  const filteredTopLevelMenus = topLevelMenus.filter(
    (menu) => menu.url !== "/role-menu-mapping" || isAdmin
  );

  const filteredGroupedMenus: typeof groupedMenus = {};
  Object.entries(groupedMenus).forEach(([groupName, menus]) => {
    const filteredMenus = menus.filter(
      (menu) => menu.url !== "/role-menu-mapping" || isAdmin
    );
    if (filteredMenus.length > 0) {
      filteredGroupedMenus[groupName] = filteredMenus;
    }
  });

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-4 py-3">
          <Image src={Logo} alt="Logo" width={58} height={41} />
          <span className="text-[#6374D4] font-extrabold text-xl tracking-wide">
            NUVAMA
          </span>
        </div>
      </SidebarHeader>

      <SidebarContent className="overflow-y-auto px-2">
        {isAdmin && (
          <Link
            href="/role-menu-mapping"
            className={`flex items-center gap-2 px-3 py-2 mt-1 rounded-lg text-sm font-medium transition-all
            ${pathname === "/role-menu-mapping" ? "bg-gray-200 text-black" : "text-gray-800 hover:bg-gray-100"}`}
          >
            <input
              type="radio"
              name="sidebar-menu"
              checked={pathname === "/role-menu-mapping"}
              onChange={() => { }}
              className="w-4 h-4 cursor-pointer accent-[#6374D4]"
              aria-label="ROLE MENU MAPPING"
            />
            ROLE MENU MAPPING
          </Link>
        )}

        {filteredTopLevelMenus.map(renderMenuItem)}

        {Object.entries(filteredGroupedMenus).map(([groupName, menus]) => (
          <div key={groupName} className="mt-3">
            <button
              onClick={() => toggleMenu(groupName)}
              className={`flex items-center justify-between w-full px-3 py-2 text-sm font-semibold rounded-lg transition-all
              ${openMenus[groupName] ? "bg-gray-200 text-black" : "text-gray-800 hover:bg-gray-100"}`}
            >
              <span className="flex items-center gap-2">
                <Icons.Folder size={16} />
                {groupName}
              </span>
              {openMenus[groupName] ? (
                <ChevronUp size={16} />
              ) : (
                <ChevronDown size={16} />
              )}
            </button>

            {openMenus[groupName] && (
              <div className="ml-4 mt-2 flex flex-col gap-1 border-l border-gray-200 pl-3">
                {menus.map(renderMenuItem)}
              </div>
            )}
          </div>
        ))}
      </SidebarContent>

      <SidebarFooter className="px-2 pb-3">
        <Button
          variant="ghost"
          size="lg"
          onClick={handleLogoutClick}
          className="w-full justify-start px-2 text-gray-700 hover:bg-gray-100 rounded-md"
        >
          <LogOut className="mr-2" />
          <span>LOGOUT</span>
        </Button>
      </SidebarFooter>

      <LogoutModal
        isOpen={showModal}
        onClose={handleCloseModal}
        onConfirm={handleConfirmLogout}
      />

      <SidebarRail />
    </Sidebar>
  );
}
