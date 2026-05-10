"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Library, 
  Settings, 
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  PlusCircle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/stores/uiStore";
import { Button } from "@/components/ui/button";
import { UserButton } from "@clerk/nextjs";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Library", href: "/library", icon: Library },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen, toggleSidebar } = useUIStore();

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen transition-all duration-300 ease-in-out border-r bg-card",
        sidebarOpen ? "w-64" : "w-20"
      )}
    >
      <div className="flex h-full flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between mb-8">
            <Link href="/dashboard" className="flex items-center gap-3 overflow-hidden">
              <div className="bg-primary p-2 rounded-xl text-primary-foreground">
                <GraduationCap size={24} />
              </div>
              <span className={cn(
                "font-bold text-xl transition-opacity duration-300",
                sidebarOpen ? "opacity-100" : "opacity-0 w-0"
              )}>
                LearnForge
              </span>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSidebar}
              className="hidden lg:flex"
            >
              {sidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
            </Button>
          </div>

          <nav className="space-y-2">
            <Link
              href="/dashboard/new"
              className={cn(
                "flex items-center gap-3 p-3 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-all mb-6",
                !sidebarOpen && "justify-center px-0"
              )}
            >
              <PlusCircle size={22} />
              <span className={cn(
                "font-medium transition-opacity duration-300",
                sidebarOpen ? "opacity-100" : "opacity-0 w-0"
              )}>
                New Material
              </span>
            </Link>

            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-xl transition-all duration-200",
                    isActive 
                      ? "bg-secondary text-secondary-foreground" 
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                    !sidebarOpen && "justify-center px-0"
                  )}
                >
                  <Icon size={22} />
                  <span className={cn(
                    "font-medium transition-opacity duration-300",
                    sidebarOpen ? "opacity-100" : "opacity-0 w-0"
                  )}>
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className={cn(
          "flex items-center gap-3 border-t pt-4",
          !sidebarOpen && "justify-center"
        )}>
          <UserButton />
          <div className={cn(
            "flex flex-col transition-opacity duration-300",
            sidebarOpen ? "opacity-100" : "opacity-0 w-0"
          )}>
            <span className="text-sm font-medium">My Account</span>
            <span className="text-xs text-muted-foreground">Manage profile</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
