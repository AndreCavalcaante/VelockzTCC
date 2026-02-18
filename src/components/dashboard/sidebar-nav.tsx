"use client";

import { cn } from "@/lib/utils";
import { LayoutDashboard, Car, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
    {
        title: "Overview",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Vehicles",
        href: "/dashboard/vehicles",
        icon: Car,
    },
    {
        title: "Settings",
        href: "/dashboard/settings",
        icon: Settings,
    },
];

export function SidebarNav() {
    const pathname = usePathname();

    return (
        <nav className="space-y-1 px-3">
            {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            "group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200",
                            isActive
                                ? "bg-indigo-600 text-white"
                                : "text-slate-300 hover:bg-slate-800 hover:text-white"
                        )}
                    >
                        <item.icon
                            className={cn(
                                "mr-3 h-5 w-5 flex-shrink-0 transition-colors",
                                isActive ? "text-white" : "text-slate-400 group-hover:text-white"
                            )}
                        />
                        {item.title}
                    </Link>
                );
            })}
        </nav>
    );
}
