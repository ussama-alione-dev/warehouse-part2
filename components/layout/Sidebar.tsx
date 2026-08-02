"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Users,
    Settings,
    LogOut,
} from "lucide-react";
import { signOut } from "next-auth/react";

const navigation = [
    {
        title: "Overview",
        items: [
            {
                name: "Dashboard",
                href: "/dashboard",
                icon: LayoutDashboard,
            },
        ],
    },
    {
        title: "Inventory",
        items: [
            {
                name: "Products",
                href: "/products",
                icon: Package,
            },
        ],
    },
    {
        title: "Sales",
        items: [
            {
                name: "Orders",
                href: "/orders",
                icon: ShoppingCart,
            },
        ],
    },
    {
        title: "People",
        items: [
            {
                name: "Customers",
                href: "/customers",
                icon: Users,
            },
        ],
    },
    {
        title: "System",
        items: [
            {
                name: "Settings",
                href: "/settings",
                icon: Settings,
            },
        ],
    },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="flex h-full flex-col">
            {/* Logo */}
            <div className="border-b border-zinc-200 px-6 py-6">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white font-bold">
                        W
                    </div>

                    <div>
                        <h1 className="text-base font-semibold text-zinc-900">
                            WarehouseOS
                        </h1>

                        <p className="text-xs text-zinc-500">
                            Inventory Platform
                        </p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto px-4 py-6">
                {navigation.map((section) => (
                    <div key={section.title} className="mb-8">
                        <h3 className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                            {section.title}
                        </h3>

                        <div className="space-y-1">
                            {section.items.map((item) => {
                                const Icon = item.icon;

                                const active =
                                    pathname === item.href ||
                                    pathname.startsWith(item.href + "/");

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                                            active
                                                ? "bg-black text-white"
                                                : "text-zinc-600 hover:bg-zinc-100 hover:text-black"
                                        }`}
                                    >
                                        <Icon size={18} />

                                        <span>{item.name}</span>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer */}
            <div className="border-t border-zinc-200 p-4">
                <button
                    onClick={() =>
                        signOut({
                            callbackUrl: "/login",
                        })
                    }
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-600 transition hover:bg-red-50 hover:text-red-600"
                >
                    <LogOut size={18} />
                    Logout
                </button>
            </div>
        </div>
    );
}
