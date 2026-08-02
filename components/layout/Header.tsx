"use client";

import { useSession, signOut } from "next-auth/react";

export default function Header() {
    const { data: session } = useSession();

    return (
        <div className="border-b border-zinc-200 bg-zinc-50 p-5">
            <div className="flex items-center gap-3">
                {/* Avatar */}
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
                    {session?.user?.name?.charAt(0).toUpperCase() ?? "U"}
                </div>

                {/* User Info */}
                <div className="min-w-0 flex-1">
                    <h2 className="truncate text-sm font-semibold text-zinc-900">
                        {session?.user?.name}
                    </h2>

                    <p className="truncate text-xs text-zinc-500">
                        {session?.user?.email}
                    </p>
                </div>
            </div>
        </div>
    );
}
